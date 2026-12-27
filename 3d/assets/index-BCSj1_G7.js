(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},t={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},n=1e3,r=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,T=1022,E=1023,D=1026,O=1027,k=1028,A=1029,j=1030,ee=1031,te=1033,M=33776,ne=33777,N=33778,re=33779,P=35840,ie=35841,ae=35842,oe=35843,se=36196,ce=37492,F=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,De=36492,Oe=36494,ke=36495,Ae=36283,je=36284,Me=36285,Ne=36286,I=2300,Pe=2301,Fe=2302,Ie=2303,L=2400,Le=2401,R=2402,z=3200,Re=`srgb`,ze=`srgb-linear`,Be=`linear`,Ve=`srgb`,He=7680,Ue=35044,We=2e3;function Ge(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ke(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function qe(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Je(){let e=qe(`canvas`);return e.style.display=`block`,e}var Ye={};function Xe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ze(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=Ze(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=Ze(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Qe(...e){let t=e.join(` `);t in Ye||(Ye[t]=!0,B(...e))}function $e(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var et={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},tt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rt=1234567,it=Math.PI/180,at=180/Math.PI;function ot(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(nt[e&255]+nt[e>>8&255]+nt[e>>16&255]+nt[e>>24&255]+`-`+nt[t&255]+nt[t>>8&255]+`-`+nt[t>>16&15|64]+nt[t>>24&255]+`-`+nt[n&63|128]+nt[n>>8&255]+`-`+nt[n>>16&255]+nt[n>>24&255]+nt[r&255]+nt[r>>8&255]+nt[r>>16&255]+nt[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function st(e,t){return(e%t+t)%t}function ct(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function lt(e,t,n){return e===t?0:(n-e)/(t-e)}function ut(e,t,n){return(1-n)*e+n*t}function dt(e,t,n,r){return ut(e,t,1-Math.exp(-n*r))}function ft(e,t=1){return t-Math.abs(st(e,t*2)-t)}function pt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function mt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function ht(e,t){return e+Math.floor(Math.random()*(t-e+1))}function gt(e,t){return e+Math.random()*(t-e)}function _t(e){return e*(.5-Math.random())}function vt(e){e!==void 0&&(rt=e);let t=rt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yt(e){return e*it}function bt(e){return e*at}function xt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function St(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Ct(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function wt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Tt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Et(e,t){if(t.constructor===Float32Array)return e;let n=Tt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Dt(e,t){if(t.constructor===Float32Array)return e;let n=Tt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Ot={DEG2RAD:it,RAD2DEG:at,generateUUID:ot,clamp:H,euclideanModulo:st,mapLinear:ct,inverseLerp:lt,lerp:ut,damp:dt,pingpong:ft,smoothstep:pt,smootherstep:mt,randInt:ht,randFloat:gt,randFloatSpread:_t,seededRandom:vt,degToRad:yt,radToDeg:bt,isPowerOfTwo:xt,ceilPowerOfTwo:St,floorPowerOfTwo:Ct,setQuaternionFromProperEuler:wt,normalize:Dt,denormalize:Et},U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return At.copy(this).projectOnVector(e),this.sub(At)}reflect(e){return this.sub(At.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},At=new W,jt=new kt,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Qe(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Mt.makeScale(e,t)),this}rotate(e){return Qe(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Mt.makeRotation(-e)),this}translate(e,t){return Qe(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Mt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mt=new G,Nt=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pt=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ft(){let e={enabled:!0,workingColorSpace:ze,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=It(e.r),e.g=It(e.g),e.b=It(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Lt(e.r),e.g=Lt(e.g),e.b=Lt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Be:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ze]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:Nt,fromXYZ:Pt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:Nt,fromXYZ:Pt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),e}var K=Ft();function It(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Lt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Rt,zt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rt===void 0&&(Rt=qe(`canvas`)),Rt.width=e.width,Rt.height=e.height;let t=Rt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Rt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=qe(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=It(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(It(t[e]/255)*255):t[e]=It(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Bt=0,Vt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bt++}),this.uuid=ot(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ht(r[t].image)):e.push(Ht(r[t]))}else e=Ht(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ht(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?zt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var Ut=0,Wt=new W,Gt=class e extends tt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=r,a=r,o=c,s=u,l=E,f=d,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ut++}),this.uuid=ot(),this.name=``,this.source=new Vt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=l,this.internalFormat=null,this.type=f,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wt).x}get height(){return this.source.getSize(Wt).y}get depth(){return this.source.getSize(Wt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case n:e.x-=Math.floor(e.x);break;case r:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case n:e.y-=Math.floor(e.y);break;case r:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null,Gt.DEFAULT_MAPPING=300,Gt.DEFAULT_ANISOTROPY=1;var Kt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qt=class extends tt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Gt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Vt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Jt=class extends qt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yt=class extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Xt=class extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Zt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Qt.setFromMatrixColumn(e,0).length(),i=1/Qt.setFromMatrixColumn(e,1).length(),a=1/Qt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(en,e,tn)}lookAt(e,t,n){let r=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),nn.crossVectors(n,an),nn.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),nn.crossVectors(n,an)),nn.normalize(),rn.crossVectors(an,nn),r[0]=nn.x,r[4]=rn.x,r[8]=an.x,r[1]=nn.y,r[5]=rn.y,r[9]=an.y,r[2]=nn.z,r[6]=rn.z,r[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Qt.set(r[0],r[1],r[2]).length(),o=Qt.set(r[4],r[5],r[6]).length(),s=Qt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),$t.copy(this);let c=1/a,l=1/o,u=1/s;return $t.elements[0]*=c,$t.elements[1]*=c,$t.elements[2]*=c,$t.elements[4]*=l,$t.elements[5]*=l,$t.elements[6]*=l,$t.elements[8]*=u,$t.elements[9]*=u,$t.elements[10]*=u,t.setFromRotationMatrix($t),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Qt=new W,$t=new Zt,en=new W(0,0,0),tn=new W(1,1,1),nn=new W,rn=new W,an=new W,on=new Zt,sn=new kt,cn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return on.makeRotationFromQuaternion(e),this.setFromRotationMatrix(on,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sn.setFromEuler(this),this.setFromQuaternion(sn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER=`XYZ`;var ln=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},un=0,dn=new W,fn=new kt,pn=new Zt,mn=new W,hn=new W,gn=new W,_n=new kt,vn=new W(1,0,0),yn=new W(0,1,0),bn=new W(0,0,1),xn={type:`added`},Sn={type:`removed`},Cn={type:`childadded`,child:null},wn={type:`childremoved`,child:null},Tn=class e extends tt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:un++}),this.uuid=ot(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new cn,r=new kt,i=new W(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Zt},normalMatrix:{value:new G}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ln,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fn.setFromAxisAngle(e,t),this.quaternion.multiply(fn),this}rotateOnWorldAxis(e,t){return fn.setFromAxisAngle(e,t),this.quaternion.premultiply(fn),this}rotateX(e){return this.rotateOnAxis(vn,e)}rotateY(e){return this.rotateOnAxis(yn,e)}rotateZ(e){return this.rotateOnAxis(bn,e)}translateOnAxis(e,t){return dn.copy(e).applyQuaternion(this.quaternion),this.position.add(dn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vn,e)}translateY(e){return this.translateOnAxis(yn,e)}translateZ(e){return this.translateOnAxis(bn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mn.copy(e):mn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),hn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(hn,mn,this.up):pn.lookAt(mn,hn,this.up),this.quaternion.setFromRotationMatrix(pn),r&&(pn.extractRotation(r.matrixWorld),fn.setFromRotationMatrix(pn),this.quaternion.premultiply(fn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(V(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xn),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sn),wn.child=e,this.dispatchEvent(wn),wn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xn),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hn,e,gn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hn,_n,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Tn.DEFAULT_UP=new W(0,1,0),Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=class extends Tn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Dn={type:`move`},On=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new En;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},kn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},An={h:0,s:0,l:0},jn={h:0,s:0,l:0};function Mn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Re){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,K.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=K.workingColorSpace){return this.r=e,this.g=t,this.b=n,K.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=K.workingColorSpace){if(e=st(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Mn(i,r,e+1/3),this.g=Mn(i,r,e),this.b=Mn(i,r,e-1/3)}return K.colorSpaceToWorking(this,r),this}setStyle(e,t=Re){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Re){let n=kn[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=It(e.r),this.g=It(e.g),this.b=It(e.b),this}copyLinearToSRGB(e){return this.r=Lt(e.r),this.g=Lt(e.g),this.b=Lt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Re){return K.workingToColorSpace(Nn.copy(this),e),Math.round(H(Nn.r*255,0,255))*65536+Math.round(H(Nn.g*255,0,255))*256+Math.round(H(Nn.b*255,0,255))}getHexString(e=Re){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=K.workingColorSpace){K.workingToColorSpace(Nn.copy(this),t);let n=Nn.r,r=Nn.g,i=Nn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=K.workingColorSpace){return K.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=Re){K.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,n=Nn.g,r=Nn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(An),this.setHSL(An.h+e,An.s+t,An.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(An),e.getHSL(jn);let n=ut(An.h,jn.h,t),r=ut(An.s,jn.s,t),i=ut(An.l,jn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new q;q.NAMES=kn;var Pn=class extends Tn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fn=new W,In=new W,Ln=new W,Rn=new W,zn=new W,Bn=new W,Vn=new W,Hn=new W,Un=new W,Wn=new W,Gn=new Kt,Kn=new Kt,qn=new Kt,Jn=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Fn.subVectors(e,t),r.cross(Fn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Fn.subVectors(r,t),In.subVectors(n,t),Ln.subVectors(e,t);let a=Fn.dot(Fn),o=Fn.dot(In),s=Fn.dot(Ln),c=In.dot(In),l=In.dot(Ln),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Rn)!==null&&Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Rn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Rn.x),s.addScaledVector(a,Rn.y),s.addScaledVector(o,Rn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Gn.setScalar(0),Kn.setScalar(0),qn.setScalar(0),Gn.fromBufferAttribute(e,t),Kn.fromBufferAttribute(e,n),qn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Gn,i.x),a.addScaledVector(Kn,i.y),a.addScaledVector(qn,i.z),a}static isFrontFacing(e,t,n,r){return Fn.subVectors(n,t),In.subVectors(e,t),Fn.cross(In).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),Fn.cross(In).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;zn.subVectors(r,n),Bn.subVectors(i,n),Hn.subVectors(e,n);let s=zn.dot(Hn),c=Bn.dot(Hn);if(s<=0&&c<=0)return t.copy(n);Un.subVectors(e,r);let l=zn.dot(Un),u=Bn.dot(Un);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(zn,a);Wn.subVectors(e,i);let f=zn.dot(Wn),p=Bn.dot(Wn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Bn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Vn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Vn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(zn,a).addScaledVector(Bn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yn=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Zn):Zn.fromBufferAttribute(r,t),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Qn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Qn.copy(e.boundingBox)),Qn.applyMatrix4(e.matrixWorld),this.union(Qn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ar),or.subVectors(this.max,ar),$n.subVectors(e.a,ar),er.subVectors(e.b,ar),tr.subVectors(e.c,ar),nr.subVectors(er,$n),rr.subVectors(tr,er),ir.subVectors($n,tr);let t=[0,-nr.z,nr.y,0,-rr.z,rr.y,0,-ir.z,ir.y,nr.z,0,-nr.x,rr.z,0,-rr.x,ir.z,0,-ir.x,-nr.y,nr.x,0,-rr.y,rr.x,0,-ir.y,ir.x,0];return!lr(t,$n,er,tr,or)||(t=[1,0,0,0,1,0,0,0,1],!lr(t,$n,er,tr,or))?!1:(sr.crossVectors(nr,rr),t=[sr.x,sr.y,sr.z],lr(t,$n,er,tr,or))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xn=[new W,new W,new W,new W,new W,new W,new W,new W],Zn=new W,Qn=new Yn,$n=new W,er=new W,tr=new W,nr=new W,rr=new W,ir=new W,ar=new W,or=new W,sr=new W,cr=new W;function lr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){cr.fromArray(e,a);let o=i.x*Math.abs(cr.x)+i.y*Math.abs(cr.y)+i.z*Math.abs(cr.z),s=t.dot(cr),c=n.dot(cr),l=r.dot(cr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ur=new W,dr=new U,fr=0,pr=class extends tt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ue,this.updateRanges=[],this.gpuType=_,this.version=0,this._normalizationScale=e===void 0?void 0:Tt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix3(e),this.setXY(t,dr.x,dr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ur.fromBufferAttribute(this,t),ur.applyMatrix3(e),this.setXYZ(t,ur.x,ur.y,ur.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ur.fromBufferAttribute(this,t),ur.applyMatrix4(e),this.setXYZ(t,ur.x,ur.y,ur.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ur.fromBufferAttribute(this,t),ur.applyNormalMatrix(e),this.setXYZ(t,ur.x,ur.y,ur.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ur.fromBufferAttribute(this,t),ur.transformDirection(e),this.setXYZ(t,ur.x,ur.y,ur.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Et(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Dt(e,this.array):Math.round(e*t)}},mr=class extends pr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},hr=class extends pr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},gr=class extends pr{constructor(e,t,n){super(new Float32Array(e),t,n)}},_r=new Yn,vr=new W,yr=new W,br=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?_r.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vr.subVectors(e,this.center);let t=vr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(vr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vr.copy(e.center).add(yr)),this.expandByPoint(vr.copy(e.center).sub(yr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xr=0,Sr=new Zt,Cr=new Tn,wr=new W,Tr=new Yn,Er=new Yn,Dr=new W,Or=class e extends tt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=ot(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ge(e)?hr:mr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Sr.makeRotationFromQuaternion(e),this.applyMatrix4(Sr),this}rotateX(e){return Sr.makeRotationX(e),this.applyMatrix4(Sr),this}rotateY(e){return Sr.makeRotationY(e),this.applyMatrix4(Sr),this}rotateZ(e){return Sr.makeRotationZ(e),this.applyMatrix4(Sr),this}translate(e,t,n){return Sr.makeTranslation(e,t,n),this.applyMatrix4(Sr),this}scale(e,t,n){return Sr.makeScale(e,t,n),this.applyMatrix4(Sr),this}lookAt(e){return Cr.lookAt(e),Cr.updateMatrix(),this.applyMatrix4(Cr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new gr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Tr.setFromBufferAttribute(n),this.morphTargetsRelative?(Dr.addVectors(this.boundingBox.min,Tr.min),this.boundingBox.expandByPoint(Dr),Dr.addVectors(this.boundingBox.max,Tr.max),this.boundingBox.expandByPoint(Dr)):(this.boundingBox.expandByPoint(Tr.min),this.boundingBox.expandByPoint(Tr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new br);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(Tr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Er.setFromBufferAttribute(n),this.morphTargetsRelative?(Dr.addVectors(Tr.min,Er.min),Tr.expandByPoint(Dr),Dr.addVectors(Tr.max,Er.max),Tr.expandByPoint(Dr)):(Tr.expandByPoint(Er.min),Tr.expandByPoint(Er.max))}Tr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Dr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Dr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Dr.fromBufferAttribute(a,t),o&&(wr.fromBufferAttribute(e,t),Dr.add(wr)),r=Math.max(r,n.distanceToSquared(Dr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new pr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new pr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dr.fromBufferAttribute(e,t),Dr.normalize(),e.setXYZ(t,Dr.x,Dr.y,Dr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new pr(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},kr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ue,this.updateRanges=[],this.version=0,this.uuid=ot()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ar(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ar(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ar(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ot()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var jr=new W,Mr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Tt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.applyMatrix4(e),this.setXYZ(t,jr.x,jr.y,jr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.applyNormalMatrix(e),this.setXYZ(t,jr.x,jr.y,jr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.transformDirection(e),this.setXYZ(t,jr.x,jr.y,jr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Xe(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new pr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xe(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Et(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Dt(e,this.data.array):Math.round(e*t)}},Nr=new W,Pr=new W,Fr=new G,Ir=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Nr.subVectors(n,t).cross(Pr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Nr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fr.getNormalMatrix(e),r=this.coplanarPoint(Nr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Lr=0,Rr=class extends tt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lr++}),this.uuid=ot(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=He,this.stencilZFail=He,this.stencilZPass=He,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Ir().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},zr=class extends Rr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Br,Vr=new W,Hr=new W,Ur=new W,Wr=new U,Gr=new U,Kr=new Zt,qr=new W,Jr=new W,Yr=new W,Xr=new U,Zr=new U,Qr=new U,$r=class extends Tn{constructor(e=new zr){if(super(),this.isSprite=!0,this.type=`Sprite`,Br===void 0){Br=new Or;let e=new kr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Br.setIndex([0,1,2,0,2,3]),Br.setAttribute(`position`,new Mr(e,3,0,!1)),Br.setAttribute(`uv`,new Mr(e,2,3,!1))}this.geometry=Br,this.material=e,this.center=new U(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&V(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Hr.setFromMatrixScale(this.matrixWorld),Kr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ur.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hr.multiplyScalar(-Ur.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ei(qr.set(-.5,-.5,0),Ur,a,Hr,r,i),ei(Jr.set(.5,-.5,0),Ur,a,Hr,r,i),ei(Yr.set(.5,.5,0),Ur,a,Hr,r,i),Xr.set(0,0),Zr.set(1,0),Qr.set(1,1);let o=e.ray.intersectTriangle(qr,Jr,Yr,!1,Vr);if(o===null&&(ei(Jr.set(-.5,.5,0),Ur,a,Hr,r,i),Zr.set(0,1),o=e.ray.intersectTriangle(qr,Yr,Jr,!1,Vr),o===null))return;let s=e.ray.origin.distanceTo(Vr);s<e.near||s>e.far||t.push({distance:s,point:Vr.clone(),uv:Jn.getInterpolation(Vr,qr,Jr,Yr,Xr,Zr,Qr,new U),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ei(e,t,n,r,i,a){Wr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Gr.copy(Wr):(Gr.x=a*Wr.x-i*Wr.y,Gr.y=i*Wr.x+a*Wr.y),e.copy(t),e.x+=Gr.x,e.y+=Gr.y,e.applyMatrix4(Kr)}var ti=new W,ni=new W,ri=new W,ii=new W,ai=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ni.copy(e).add(t).multiplyScalar(.5),ri.copy(t).sub(e).normalize(),ii.copy(this.origin).sub(ni);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ri),o=ii.dot(this.direction),s=-ii.dot(ri),c=ii.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ni).addScaledVector(ri,d),f}intersectSphere(e,t){if(e.radius<0)return null;ti.subVectors(e.center,this.origin);let n=ti.dot(this.direction),r=ti.dot(ti)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,P=E-ne*D,ie=O-M*A,ae=k-ne*A,oe=j-M*te,se=ee-ne*te,ce=oe*ae-se*ie,F=re*se-P*oe,le=ie*P-ae*re;if(r){if(ce<0||F<0||le<0)return null}else if((ce<0||F<0||le<0)&&(ce>0||F>0||le>0))return null;let ue=ce+F+le;if(ue===0)return null;let de=N*(ce*D+F*A+le*te);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends Rr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},si=new Zt,ci=new ai,li=new br,ui=new W,di=new W,fi=new W,pi=new W,mi=new W,hi=new W,gi=new W,_i=new W,vi=class extends Tn{constructor(e=new Or,t=new oi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){hi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(mi.fromBufferAttribute(s,e),a?hi.addScaledVector(mi,r):hi.addScaledVector(mi.sub(t),r))}t.add(hi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),li.copy(n.boundingSphere),li.applyMatrix4(i),ci.copy(e.ray).recast(e.near),li.containsPoint(ci.origin)===!1&&(ci.intersectSphere(li,ui)===null||ci.origin.distanceToSquared(ui)>(e.far-e.near)**2)||(si.copy(i).invert(),ci.copy(e.ray).applyMatrix4(si),(n.boundingBox===null||ci.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ci)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=bi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=bi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=bi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=bi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function yi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;_i.copy(s),_i.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(_i);return l<n.near||l>n.far?null:{distance:l,point:_i.clone(),object:e}}function bi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,di),e.getVertexPosition(c,fi),e.getVertexPosition(l,pi);let u=yi(e,t,n,r,di,fi,pi,gi);if(u){let e=new W;Jn.getBarycoord(gi,di,fi,pi,e),i&&(u.uv=Jn.getInterpolatedAttribute(i,s,c,l,e,new U)),a&&(u.uv1=Jn.getInterpolatedAttribute(a,s,c,l,e,new U)),o&&(u.normal=Jn.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};Jn.getNormal(di,fi,pi,t.normal),u.face=t,u.barycoord=e}return u}var xi=class extends Gt{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Si=new br,Ci=new U(.5,.5),wi=new W,Ti=class{constructor(e=new Ir,t=new Ir,n=new Ir,r=new Ir,i=new Ir,a=new Ir){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=We,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(e){return Si.center.set(0,0,0),Si.radius=.7071067811865476+Ci.distanceTo(e.center),Si.applyMatrix4(e.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(wi.x=r.normal.x>0?e.max.x:e.min.x,wi.y=r.normal.y>0?e.max.y:e.min.y,wi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ei=new Zt,Di=class e{constructor(){this.coordinateSystem=We,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ei.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ti),n[e].setFromProjectionMatrix(Ei,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ti),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Oi=class extends Rr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ki=new W,Ai=new W,ji=new Zt,Mi=new ai,Ni=new br,Pi=new W,Fi=new W,Ii=class extends Tn{constructor(e=new Or,t=new Oi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ki.fromBufferAttribute(t,e-1),Ai.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ki.distanceTo(Ai);e.setAttribute(`lineDistance`,new gr(n,1))}else B(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ni.copy(n.boundingSphere),Ni.applyMatrix4(r),Ni.radius+=i,e.ray.intersectsSphere(Ni)===!1)return;ji.copy(r).invert(),Mi.copy(e.ray).applyMatrix4(ji);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Li(this,e,Mi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Li(this,e,Mi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Li(this,e,Mi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Li(this,e,Mi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Li(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ki.fromBufferAttribute(s,i),Ai.fromBufferAttribute(s,a),n.distanceSqToSegment(ki,Ai,Pi,Fi)>r)return;Pi.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Pi);if(!(c<t.near||c>t.far))return{distance:c,point:Fi.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Ri=class extends Gt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zi=class extends Gt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bi=class extends Gt{constructor(e,t,n=g,r,i,o,s=a,c=a,l,u=D,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Vi=class extends Bi{constructor(e,t=g,n=301,r,i,o=a,s=a,c,l=D){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Hi=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ui=class e extends Or{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new gr(c,3)),this.setAttribute(`normal`,new gr(l,3)),this.setAttribute(`uv`,new gr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Wi=class e extends Or{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new gr(p,3)),this.setAttribute(`normal`,new gr(m,3)),this.setAttribute(`uv`,new gr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Gi=class e extends Or{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new gr(p,3)),this.setAttribute(`normal`,new gr(m,3)),this.setAttribute(`uv`,new gr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ki(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Ji(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Ji(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function qi(e){let t={};for(let n=0;n<e.length;n++){let r=Ki(e[n]);for(let e in r)t[e]=r[e]}return t}function Ji(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Yi(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Xi(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:K.workingColorSpace}var Zi={clone:Ki,merge:qi},Qi=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$i=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ea=class extends Rr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qi,this.fragmentShader=$i,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=Yi(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Kt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Zt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ta=class extends ea{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},na=class extends Rr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ra=class extends Rr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=z,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ia=class extends Rr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function aa(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function oa(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var sa=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ca=class extends sa{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:L,endingEnd:L}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Le:i=e,o=2*t-n;break;case R:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Le:a=e,s=2*n-t;break;case R:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},la=class extends sa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ua=class extends sa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},da=class extends sa{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ma(n,t,g,y,r);i[p]=fa(x,o,_,b,m)}return i}};function fa(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function pa(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ma(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=fa(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=pa(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ha=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=aa(t,this.TimeBufferType),this.values=aa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:aa(e.times,Array),values:aa(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),oa(e.settings)&&(n.settings={inTangents:aa(e.settings.inTangents,Array),outTangents:aa(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new da(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case I:t=this.InterpolantFactoryMethodDiscrete;break;case Pe:t=this.InterpolantFactoryMethodLinear;break;case Fe:t=this.InterpolantFactoryMethodSmooth;break;case Ie:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return I;case this.InterpolantFactoryMethodLinear:return Pe;case this.InterpolantFactoryMethodSmooth:return Fe;case this.InterpolantFactoryMethodBezier:return Ie}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;oa(this.settings)&&(ga(this.settings.inTangents,e),ga(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;oa(this.settings)&&(_a(this.settings.inTangents,e),_a(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ke(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Fe,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,oa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ga(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function _a(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ha.prototype.ValueTypeName=``,ha.prototype.TimeBufferType=Float32Array,ha.prototype.ValueBufferType=Float32Array,ha.prototype.DefaultInterpolation=Pe;var va=class extends ha{constructor(e,t,n){super(e,t,n)}};va.prototype.ValueTypeName=`bool`,va.prototype.ValueBufferType=Array,va.prototype.DefaultInterpolation=I,va.prototype.InterpolantFactoryMethodLinear=void 0,va.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends ha{constructor(e,t,n,r){super(e,t,n,r)}};ya.prototype.ValueTypeName=`color`;var ba=class extends ha{constructor(e,t,n,r){super(e,t,n,r)}};ba.prototype.ValueTypeName=`number`;var xa=class extends sa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)kt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Sa=class extends ha{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xa(this.times,this.values,this.getValueSize(),e)}};Sa.prototype.ValueTypeName=`quaternion`,Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends ha{constructor(e,t,n){super(e,t,n)}};Ca.prototype.ValueTypeName=`string`,Ca.prototype.ValueBufferType=Array,Ca.prototype.DefaultInterpolation=I,Ca.prototype.InterpolantFactoryMethodLinear=void 0,Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends ha{constructor(e,t,n,r){super(e,t,n,r)}};wa.prototype.ValueTypeName=`vector`;var Ta=class extends Tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ea=class extends Ta{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Da=new Zt,Oa=new W,ka=new W,Aa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=d,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ti,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Oa.setFromMatrixPosition(e.matrixWorld),t.position.copy(Oa),ka.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ka),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Da.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Da,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Da)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ja=new W,Ma=new kt,Na=new W,Pa=class extends Tn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=We,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ja,Ma,Na),Na.x===1&&Na.y===1&&Na.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Ma,Na.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ja,Ma,Na),Na.x===1&&Na.y===1&&Na.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Ma,Na.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fa=new W,Ia=new U,La=new U,Ra=class extends Pa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=at*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(it*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return at*2*Math.atan(Math.tan(it*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fa.x,Fa.y).multiplyScalar(-e/Fa.z),Fa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fa.x,Fa.y).multiplyScalar(-e/Fa.z)}getViewSize(e,t){return this.getViewBounds(e,Ia,La),t.subVectors(La,Ia)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(it*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},za=class extends Pa{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ba=class extends Aa{constructor(){super(new za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Va=class extends Ta{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new Ba}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ha=-90,Ua=1,Wa=class extends Tn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ra(Ha,Ua,e,t);r.layers=this.layers,this.add(r);let i=new Ra(Ha,Ua,e,t);i.layers=this.layers,this.add(i);let a=new Ra(Ha,Ua,e,t);a.layers=this.layers,this.add(a);let o=new Ra(Ha,Ua,e,t);o.layers=this.layers,this.add(o);let s=new Ra(Ha,Ua,e,t);s.layers=this.layers,this.add(s);let c=new Ra(Ha,Ua,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ga=class extends Ra{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ka=`\\[\\]\\.:\\/`,qa=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ja=`[^\\[\\]\\.:\\/]`,Ya=`[^`+Ka.replace(`\\.`,``)+`]`,Xa=`((?:WC+[\\/:])*)`.replace(`WC`,Ja),Za=`(WCOD+)?`.replace(`WCOD`,Ya),Qa=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ja),$a=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ja),eo=RegExp(`^`+Xa+Za+Qa+$a+`$`),to=[`material`,`materials`,`bones`,`map`],no=class{constructor(e,t,n){let r=n||ro.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ro=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(qa,``)}static parseTrackName(e){let t=eo.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);to.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ro.Composite=no,ro.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ro.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ro.prototype.GetterByBindingType=[ro.prototype._getValue_direct,ro.prototype._getValue_array,ro.prototype._getValue_arrayElement,ro.prototype._getValue_toArray],ro.prototype.SetterByBindingTypeAndVersioning=[[ro.prototype._setValue_direct,ro.prototype._setValue_direct_setNeedsUpdate,ro.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ro.prototype._setValue_array,ro.prototype._setValue_array_setNeedsUpdate,ro.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ro.prototype._setValue_arrayElement,ro.prototype._setValue_arrayElement_setNeedsUpdate,ro.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ro.prototype._setValue_fromArray,ro.prototype._setValue_fromArray_setNeedsUpdate,ro.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var io=new Zt,ao=class{constructor(e,t,n=0,r=1/0){this.ray=new ai(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ln,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):V(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return io.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(io),this}intersectObject(e,t=!0,n=[]){return so(e,this,n,t),n.sort(oo),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)so(e[r],this,n,t);return n.sort(oo),n}};function oo(e,t){return e.distance-t.distance}function so(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)so(r[e],t,n,!0)}}var co=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=H(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(H(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var lo=class extends tt{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function uo(e,t,n,r){let i=fo(r);switch(n){case w:return e*t;case k:case A:return e*t/i.components*i.byteLength;case j:case ee:return e*t*2/i.components*i.byteLength;case T:return e*t*3/i.components*i.byteLength;case E:case te:return e*t*4/i.components*i.byteLength;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ie:case oe:return Math.max(e,16)*Math.max(t,8)/4;case P:case ae:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case F:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case De:case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ae:case je:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Me:case Ne:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function fo(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function po(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function mo(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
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
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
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
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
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
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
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
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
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
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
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
#include <envmap_physical_pars_fragment>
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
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
#include <envmap_physical_pars_fragment>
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
	#include <premultiplied_alpha_fragment>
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
}`},Y={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},ho={basic:{uniforms:qi([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:qi([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:qi([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:qi([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:qi([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new q(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:qi([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:qi([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:qi([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:qi([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:qi([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:qi([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:qi([Y.common,Y.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:qi([Y.lights,Y.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};ho.physical={uniforms:qi([ho.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var go={r:0,b:0,g:0},_o=new Zt,vo=new G;vo.set(-1,0,0,0,1,0,0,0,1);function yo(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new vi(new Ui(1,1,1),new ea({name:`BackgroundCubeMaterial`,uniforms:Ki(ho.backgroundCube.uniforms),vertexShader:ho.backgroundCube.vertexShader,fragmentShader:ho.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_o.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(vo),l.material.toneMapped=K.getTransfer(i.colorSpace)!==Ve,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new vi(new Wi(2,2),new ea({name:`BackgroundMaterial`,uniforms:Ki(ho.background.uniforms),vertexShader:ho.background.vertexShader,fragmentShader:ho.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=K.getTransfer(i.colorSpace)!==Ve,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(go,Xi(e)),n.buffers.color.setClear(go.r,go.g,go.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function bo(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function xo(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function So(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(B(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Co(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ir,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var wo=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ri(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ui(5,5,5),i=new ea({name:`CubemapFromEquirect`,uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new vi(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new Wa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},To=256,Eo=3,Do=20,Oo=256,ko=16,Ao=3,jo=new W,Mo=new q,No=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Wa(1,10,null),this._boxMesh=new vi(new Ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=jo}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Mo));let h=new Wa(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(To,Ct(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?To:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Po(e,!1,!1),n=Math.log2(e)-Eo;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Po(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bo()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zo()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Io(),this._integrationMaterial=Lo());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ko);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Ao)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Oo*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ro());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Po(e,t,n){return new wo(e,{minFilter:u,generateMipmaps:t,type:v,colorSpace:ze,depthBuffer:n})}function Fo(e,t,n){return new ea({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Io(){return Fo(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Oo}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Lo(){return Fo(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ko}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ro(){return Fo(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Do}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function zo(){return Fo(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Bo(){return Fo(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Vo(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new wo(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new No(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new No(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Ho(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Qe(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Uo(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?hr:mr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Wo(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Go(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Ko(e,t,n){let r=new WeakMap,i=new Kt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Yt(h,p,m,u);g.type=_,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new U(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function qo(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Jo={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Yo(e,t,n,r,i,a){let o=new Jt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Or;u.setAttribute(`position`,new gr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new gr([0,2,0,0,2,0],2));let d=new ta({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new vi(u,d),p=new za(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,y=null,b=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,S=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new Jt(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new Jt(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Bi(t,n),a===!0&&(l.format=O,l.type=x)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},K.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Jo[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Xo=new Gt,Zo=new Bi(1,1),Qo=new Vi(1),$o=new Yt,es=new Xt,ts=new Ri,ns=[],rs=[],is=new Float32Array(16),as=new Float32Array(9),os=new Float32Array(4);function ss(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ns[i];if(a===void 0&&(a=new Float32Array(i),ns[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function cs(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ls(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function us(e,t){let n=rs[t];n===void 0&&(n=new Int32Array(t),rs[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ds(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function fs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cs(n,t))return;e.uniform2fv(this.addr,t),ls(n,t)}}function ps(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(cs(n,t))return;e.uniform3fv(this.addr,t),ls(n,t)}}function ms(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cs(n,t))return;e.uniform4fv(this.addr,t),ls(n,t)}}function hs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cs(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ls(n,t)}else{if(cs(n,r))return;os.set(r),e.uniformMatrix2fv(this.addr,!1,os),ls(n,r)}}function gs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cs(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ls(n,t)}else{if(cs(n,r))return;as.set(r),e.uniformMatrix3fv(this.addr,!1,as),ls(n,r)}}function _s(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cs(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ls(n,t)}else{if(cs(n,r))return;is.set(r),e.uniformMatrix4fv(this.addr,!1,is),ls(n,r)}}function vs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ys(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cs(n,t))return;e.uniform2iv(this.addr,t),ls(n,t)}}function bs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(cs(n,t))return;e.uniform3iv(this.addr,t),ls(n,t)}}function xs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cs(n,t))return;e.uniform4iv(this.addr,t),ls(n,t)}}function Ss(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Cs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cs(n,t))return;e.uniform2uiv(this.addr,t),ls(n,t)}}function ws(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(cs(n,t))return;e.uniform3uiv(this.addr,t),ls(n,t)}}function Ts(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cs(n,t))return;e.uniform4uiv(this.addr,t),ls(n,t)}}function Es(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Ds(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Es(Zo):Xo,n.setTexture2D(t||a,i)}function Os(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||es,i)}function ks(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Es(Qo):ts,n.setTextureCube(t||a,i)}function As(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||$o,i)}function js(e){switch(e){case 5126:return ds;case 35664:return fs;case 35665:return ps;case 35666:return ms;case 35674:return hs;case 35675:return gs;case 35676:return _s;case 5124:case 35670:return vs;case 35667:case 35671:return ys;case 35668:case 35672:return bs;case 35669:case 35673:return xs;case 5125:return Ss;case 36294:return Cs;case 36295:return ws;case 36296:return Ts;case 35678:case 36198:case 36298:case 36306:case 35682:return Ds;case 35679:case 36299:case 36307:return Os;case 35680:case 36300:case 36308:case 36293:return ks;case 36289:case 36303:case 36311:case 36292:return As}}function Ms(e,t){e.uniform1fv(this.addr,t)}function Ns(e,t){let n=ss(t,this.size,2);e.uniform2fv(this.addr,n)}function Ps(e,t){let n=ss(t,this.size,3);e.uniform3fv(this.addr,n)}function Fs(e,t){let n=ss(t,this.size,4);e.uniform4fv(this.addr,n)}function Is(e,t){let n=ss(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ls(e,t){let n=ss(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Rs(e,t){let n=ss(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function zs(e,t){e.uniform1iv(this.addr,t)}function Bs(e,t){e.uniform2iv(this.addr,t)}function Vs(e,t){e.uniform3iv(this.addr,t)}function Hs(e,t){e.uniform4iv(this.addr,t)}function Us(e,t){e.uniform1uiv(this.addr,t)}function Ws(e,t){e.uniform2uiv(this.addr,t)}function Gs(e,t){e.uniform3uiv(this.addr,t)}function Ks(e,t){e.uniform4uiv(this.addr,t)}function qs(e,t,n){let r=this.cache,i=t.length,a=us(n,i);cs(r,a)||(e.uniform1iv(this.addr,a),ls(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Es(Zo):Xo;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Js(e,t,n){let r=this.cache,i=t.length,a=us(n,i);cs(r,a)||(e.uniform1iv(this.addr,a),ls(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||es,a[e])}function Ys(e,t,n){let r=this.cache,i=t.length,a=us(n,i);cs(r,a)||(e.uniform1iv(this.addr,a),ls(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Es(Qo):ts;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Xs(e,t,n){let r=this.cache,i=t.length,a=us(n,i);cs(r,a)||(e.uniform1iv(this.addr,a),ls(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||$o,a[e])}function Zs(e){switch(e){case 5126:return Ms;case 35664:return Ns;case 35665:return Ps;case 35666:return Fs;case 35674:return Is;case 35675:return Ls;case 35676:return Rs;case 5124:case 35670:return zs;case 35667:case 35671:return Bs;case 35668:case 35672:return Vs;case 35669:case 35673:return Hs;case 5125:return Us;case 36294:return Ws;case 36295:return Gs;case 36296:return Ks;case 35678:case 36198:case 36298:case 36306:case 35682:return qs;case 35679:case 36299:case 36307:return Js;case 35680:case 36300:case 36308:case 36293:return Ys;case 36289:case 36303:case 36311:case 36292:return Xs}}var Qs=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=js(t.type)}},$s=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zs(t.type)}},ec=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},tc=/(\w+)(\])?(\[|\.)?/g;function nc(e,t){e.seq.push(t),e.map[t.id]=t}function rc(e,t,n){let r=e.name,i=r.length;for(tc.lastIndex=0;;){let a=tc.exec(r),o=tc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){nc(n,l===void 0?new Qs(s,e,t):new $s(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ec(s),nc(n,e)),n=e}}}var ic=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);rc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ac(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var oc=37297,sc=0;function cc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var lc=new G;function uc(e){K._getMatrix(lc,K.workingColorSpace,e);let t=`mat3( ${lc.elements.map(e=>e.toFixed(4))} )`;switch(K.getTransfer(e)){case Be:return[t,`LinearTransferOETF`];case Ve:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function dc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+cc(e.getShaderSource(t),r)}return i}function fc(e,t){let n=uc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var pc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function mc(e,t){let n=pc[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var hc=new W;function gc(){return K.getLuminanceCoefficients(hc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${hc.x.toFixed(4)}, ${hc.y.toFixed(4)}, ${hc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function _c(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(bc).join(`
`)}function vc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function yc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function bc(e){return e!==``}function xc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cc=/^[ \t]*#include +<([\w\d./]+)>/gm;function wc(e){return e.replace(Cc,Tc)}function Tc(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return wc(n)}var Ec=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dc(e){return e.replace(Ec,Oc)}function Oc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function kc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Ac={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function jc(e){return Ac[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Mc={302:`ENVMAP_MODE_REFRACTION`};function Nc(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Mc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Pc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Fc(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Pc[e.combine]||`ENVMAP_BLENDING_NONE`}function Ic(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=jc(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Nc(n),d=Fc(n),f=_c(n),p=vc(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(bc).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(bc).join(`
`),g.length>0&&(g+=`
`)):(h=[kc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(bc).join(`
`),g=[kc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:mc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,fc(`linearToOutputTexel`,n.outputColorSpace),gc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(bc).join(`
`)),o=wc(o),o=xc(o,n),o=Sc(o,n),s=wc(s),s=xc(s,n),s=Sc(s,n),o=Dc(o),s=Dc(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ac(i,i.VERTEX_SHADER,v),x=ac(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=dc(i,b,`vertex`),n=dc(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ic(i,m),w=yc(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,oc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=sc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Lc=0,Rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zc(e),t.set(e,n)),n}},zc=class{constructor(e){this.id=Lc++,this.code=e,this.usedTimes=0}};function Bc(e){return e===1030||e===37490||e===36285}function Vc(e,t,n,r,i,a){let o=new ln,s=new Rc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=ho[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,ne=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,P=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,F=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,De=!!i.specularMap,Oe=!!i.specularColorMap,ke=!!i.specularIntensityMap,Ae=_e&&!!i.transmissionMap,je=_e&&!!i.thicknessMap,Me=!!i.gradientMap,Ne=!!i.alphaMap,I=i.alphaTest>0,Pe=!!i.alphaHash,Fe=!!i.extensions,Ie=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let L=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Le={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:K.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?L.length-1:null,envMapSize:re?L[0].width:null,aoMap:P,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&Bc(i.normalMap.format),metalnessMap:F,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:Oe,specularIntensityMap:ke,transmission:_e,transmissionMap:Ae,thicknessMap:je,gradientMap:Me,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ne,alphaTest:I,alphaHash:Pe,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:P&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:F&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:De&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:ke&&p(i.specularIntensityMap.channel),transmissionMapUv:Ae&&p(i.transmissionMap.channel),thicknessMapUv:je&&p(i.thicknessMap.channel),alphaMapUv:Ne&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(oe||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Ne),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&K.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&K.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Fe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Fe&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=ho[t];n=Zi.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Ic(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Hc(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Uc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Wc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Gc(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Uc),r.length>1&&r.sort(t||Wc),i.length>1&&i.sort(t||Wc)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Kc(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Gc,e.set(t,[i])):n>=r.length?(i=new Gc,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function qc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new q};break;case`SpotLight`:n={position:new W,direction:new W,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function Jc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Yc=0;function Xc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Zc(e){let t=new qc,n=Jc(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new Zt,o=new Zt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Xc);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Yc++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Qc(e){let t=new Zc(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function $c(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Qc(e),t.set(n,[a])):r>=i.length?(a=new Qc(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var el=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tl=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,nl=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],rl=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],il=new Zt,al=new W,ol=new W;function sl(e,t,n){let r=new Ti,i=new U,o=new U,s=new Kt,l=new ra,u=new ia,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new ea({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:el,fragmentShader:tl}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new Or;y.setAttribute(`position`,new pr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new vi(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){B(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let y=p.getFrameExtents();i.multiply(y),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/y.x),i.x=o.x*y.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/y.y),i.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Jt(i.x,i.y,{format:j,type:v,minFilter:c,magFilter:c,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Bi(i.x,i.y,_),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=D,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else d.isPointLight?(p.map=new wo(i.x),p.map.depthTexture=new Vi(i.x,g)):(p.map=new Jt(i.x,i.y),p.map.depthTexture=new Bi(i.x,i.y,g)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=D,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),al.setFromMatrixPosition(d.matrixWorld),e.position.copy(al),ol.copy(e.position),ol.add(nl[t]),e.up.copy(rl[t]),e.lookAt(ol),e.updateMatrixWorld(),n.makeTranslation(-al.x,-al.y,-al.z),il.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(il,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new Jt(i.x,i.y,{format:j,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function cl(e,t){function n(){let t=!1,n=new Kt,r=null,i=new Kt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=et[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,M=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),te=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(ne)[1]),te=M>=1);let N=null,re={},P=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new Kt().fromArray(P),oe=new Kt().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),F(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),F(e.CULL_FACE),he(0);function F(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function le(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function de(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};pe[103]=e.MIN,pe[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(le(e.BLEND),g=!1);else if(g===!1&&(F(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(pe[n],pe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?le(e.CULL_FACE):F(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ve(t){t===0?le(e.CULL_FACE):(F(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ye(t){t!==k&&(te&&e.lineWidth(t),k=t)}function be(t,n,r){t?(F(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):le(e.POLYGON_OFFSET_FILL)}function xe(t){t?F(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+ee-1),N!==t&&(e.activeTexture(t),N=t)}function Ce(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+ee-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function we(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function De(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function je(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Me(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ne(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function I(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Pe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Fe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ie(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function L(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function R(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function z(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:F,disable:le,bindFramebuffer:ue,drawBuffers:de,useProgram:fe,setBlending:he,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:Se,bindTexture:Ce,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:Ne,texImage3D:I,pixelStorei:Fe,getParameter:Pe,updateUBOMapping:Le,uniformBlockBinding:R,texStorage2D:je,texStorage3D:Me,texSubImage2D:De,texSubImage3D:Oe,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ae,scissor:Ie,viewport:L,reset:z}}function ll(e,t,d,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new U,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):qe(`canvas`)}function D(e,t,n){let r=1,i=Ae(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(t){e.generateMipmap(t)}function j(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ee(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Be:K.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function te(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ie(e.target)}function P(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,re),N(e),oe(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ae(e){e.removeEventListener(`dispose`,P),N(e),ce(e)}function oe(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&se(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function se(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function ce(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ie(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let F=0;function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(t,n){let r=f.get(t);if(t.isVideoTexture&&Oe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function de(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?be(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let fe={[n]:e.REPEAT,[r]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},pe={[a]:e.NEAREST,[o]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[l]:e.LINEAR_MIPMAP_NEAREST,[u]:e.LINEAR_MIPMAP_LINEAR},me={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function he(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&B(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,fe[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,fe[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,fe[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,pe[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,pe[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,me[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function ge(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),ne(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=le(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&se(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=_e(r.start,n.width,4),c=_e(t.start,n.width,4);r.start<=i+1&&s===c&&_e(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function ye(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=ge(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=K.getPrimaries(K.workingColorSpace),r=n.colorSpace===``?null:K.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=D(n.image,!1,p.maxTextureSize);t=ke(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=ee(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);he(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=M(n,t);if(n.isDepthTexture)u=te(n.format===O,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&ve(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=uo(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=uo(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Ae(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=Ae(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function be(t,n,r){if(n.image.length!==6)return;let i=ge(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=K.getPrimaries(K.workingColorSpace),s=n.colorSpace===``?null:K.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=D(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=ke(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=ee(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=M(n,h);he(e.TEXTURE_CUBE_MAP,n);let C;if(n.isDepthTexture){if(v=te(n.format===O,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=Ae(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function xe(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=ee(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),De(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,Ee(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function Se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=te(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;De(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=ee(a.internalFormat,o,s,a.normalized,a.colorSpace);De(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ce(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?de(n.depthTexture,0):ue(n.depthTexture,0);let s=a.__webglTexture,c=Ee(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)De(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)De(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function we(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)Ce(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ce(n.__webglFramebuffer[0],t,0):Ce(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),Se(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),Se(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let Te=[];function Ee(e){return Math.min(p.maxSamples,e.samples)}function De(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Oe(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function ke(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(K.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ae(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=F;return e>=p.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),F+=1,e},this.resetTextureUnits=function(){F=0},this.getTextureUnits=function(){return F},this.setTextureUnits=function(e){F=e},this.setTexture2D=ue,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?ye(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?ye(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=de,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&xe(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&we(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,P),ne(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&De(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=ee(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=Ee(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),Se(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),he(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)xe(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else xe(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),he(s,i),xe(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),he(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)xe(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else xe(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&we(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(De(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(Te.length=0,Te.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Te.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Te))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=De,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}C.clear(),b.clear()}}function ul(e,t){function n(n,r=``){let i,a=K.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var dl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fl=`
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

}`,pl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Hi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ea({vertexShader:dl,fragmentShader:fl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vi(new Wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ml=class extends tt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new pl,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],T=new U,k=null,A=null,j=new Ra;j.viewport=new Kt;let ee=new Ra;ee.viewport=new Kt;let te=[j,ee],M=new Ga,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new On,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new On,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new On,C[e]=t),t.getHandSpace()};function re(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function P(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,P),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,P),r.addEventListener(`inputsourceschange`,ie),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?O:D,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Jt(f.textureWidth,f.textureHeight,{format:E,type:d,depthTexture:new Bi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Jt(p.framebufferWidth,p.framebufferHeight,{format:E,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=ee.near=j.near=t,M.far=ee.far=j.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,j.layers.mask=M.layers.mask&-5,ee.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;ae(M,i);for(let e=0;e<a.length;e++)ae(a[e],i);M.projectionMatrix.copy(j.projectionMatrix),M.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,M,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=at*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let se=null;function ce(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new Ra,o.layers.enable(n),o.viewport=new Kt,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Hi,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let F=new po;F.setAnimationLoop(ce),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},hl=new Zt,gl=new G;gl.set(-1,0,0,0,1,0,0,0,1);function _l(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Xi(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(hl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(gl),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function vl(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var yl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bl=null;function xl(){return bl===null&&(bl=new xi(yl,16,16,j,v),bl.name=`DFG_LUT`,bl.minFilter=c,bl.magFilter=c,bl.wrapS=r,bl.wrapT=r,bl.generateMipmaps=!1,bl.needsUpdate=!0),bl}var Sl=class{constructor(e={}){let{canvas:t=Je(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:h=d}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=a;let S=h,C=new Set([te,ee,A]),w=new Set([d,g,m,x,y,b]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,k=null,j=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,P=null,ie=null,ae=null,oe=null;this._outputColorSpace=Re;let se=0,ce=0,F=null,le=-1,ue=null,de=new Kt,fe=new Kt,pe=null,me=new q(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new Kt(0,0,ge,_e),Se=new Kt(0,0,ge,_e),Ce=!1,we=new Ti,Te=new Di,Ee=!1,De=!1,Oe=new Zt,ke=new W,Ae=new Kt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ne(){return F===null?ve:1}let I=n;function Pe(e,n){return t.getContext(e,n)}let Fe,Ie,L,Le,R,z,ze,Be,Ve,He,Ue,Ge,Ke,qe,Ye,Ze,Qe,et,tt,nt,rt,it,at;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,st,!1),t.addEventListener(`webglcontextrestored`,ct,!1),t.addEventListener(`webglcontextcreationerror`,lt,!1),I===null){let t=`webgl2`;if(I=Pe(t,e),I===null)throw Pe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ot()}catch(e){throw t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),V(`WebGLRenderer: `+e.message),e}function ot(){Fe=new Ho(I),Fe.init(),rt=new ul(I,Fe),Ie=new So(I,Fe,e,rt),L=new cl(I,Fe),Ie.reversedDepthBuffer&&p&&L.buffers.depth.setReversed(!0),ie=I.createFramebuffer(),ae=I.createFramebuffer(),oe=I.createFramebuffer(),Le=new Go(I),R=new Hc,z=new ll(I,Fe,L,R,Ie,rt,Le),ze=new Vo(N),Be=new mo(I),it=new bo(I,Be),Ve=new Uo(I,Be,Le,it),He=new qo(I,Ve,Be,it,Le),et=new Ko(I,Ie,z),Ye=new Co(R),Ue=new Vc(N,ze,Fe,Ie,it,Ye),Ge=new _l(N,R),Ke=new Kc,qe=new $c(Fe),Qe=new yo(N,ze,L,He,_,s),Ze=new sl(N,He,Ie),at=new vl(I,Le,Ie,L),tt=new xo(I,Fe,Le),nt=new Wo(I,Fe,Le),Le.programs=Ue.programs,N.capabilities=Ie,N.extensions=Fe,N.properties=R,N.renderLists=Ke,N.shadowMap=Ze,N.state=L,N.info=Le}S!==1009&&(ne=new Yo(S,t.width,t.height,o,r,i));let H=new ml(N,I);this.xr=H,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){H.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),L.viewport(de.copy(xe).multiplyScalar(Ne()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),L.scissor(fe.copy(Se).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){L.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=C.has(t)}if(e){let e=F.texture.type,t=w.has(e),n=Qe.getClearColor(),r=Qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,I.clearBufferuiv(I.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferiv(I.COLOR,0,E))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),Qe.dispose(),Ke.dispose(),qe.dispose(),z.dispose(),R.dispose(),ze.dispose(),He.dispose(),Ve.dispose(),it.dispose(),at.dispose(),Ue.dispose(),H.dispose(),H.removeEventListener(`sessionstart`,gt),H.removeEventListener(`sessionend`,_t),vt.stop()};function st(e){e.preventDefault(),Xe(`WebGLRenderer: Context Lost.`),re=!0}function ct(){Xe(`WebGLRenderer: Context Restored.`),re=!1;let e=Le.autoReset,t=Ze.enabled,n=Ze.autoUpdate,r=Ze.needsUpdate,i=Ze.type;ot(),Le.autoReset=e,Ze.enabled=t,Ze.autoUpdate=n,Ze.needsUpdate=r,Ze.type=i}function lt(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ut(e){let t=e.target;t.removeEventListener(`dispose`,ut),dt(t)}function dt(e){ft(e),R.remove(e)}function ft(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){Ue.releaseProgram(e)}),e.isShaderMaterial&&Ue.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=je);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=U(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ve.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;it.setup(i,r,s,n,c);let h,g=tt;if(c!==null&&(h=Be.get(c),g=nt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Ne()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Ne()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(Fe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Be.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pt(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),Ee===!0&&Ye.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tt(e,t,r),e.side=0,e.needsUpdate=!0,Tt(e,t,r),e.side=2):Tt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),k=qe.get(n),k.init(t),M.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),P!==null&&P.updateLights(k.state.lightsArray),De=this.localClippingEnabled,Ee=Ye.init(this.clippingPlanes,De),Ee===!0&&Ye.setGlobalState(this.clippingPlanes,t),P!==null&&Ze.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pt(o,n,t,e),r.add(o)}else pt(i,n,t,e),r.add(i)}}),k=M.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Fe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mt=null;function ht(e){mt&&mt(e)}function gt(){vt.stop()}function _t(){vt.start()}let vt=new po;vt.setAnimationLoop(ht),typeof self<`u`&&vt.setContext(self),this.setAnimationLoop=function(e){mt=e,H.setAnimationLoop(e),e===null?vt.stop():vt.start()},H.addEventListener(`sessionstart`,gt),H.addEventListener(`sessionend`,_t),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;P!==null&&P.renderStart(e,t);let n=H.enabled===!0&&H.isPresenting===!0,r=ne!==null&&(F===null||n)&&ne.begin(N,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(H.cameraAutoUpdate===!0&&H.updateCamera(t),t=H.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,F),k=qe.get(e,M.length),k.init(t),k.state.textureUnits=z.getTextureUnits(),M.push(k),Oe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(Oe,We,t.reversedDepth),De=this.localClippingEnabled,Ee=Ye.init(this.clippingPlanes,De),O=Ke.get(e,j.length),O.init(),j.push(O),this.info.render.frame++,H.enabled===!0&&H.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&yt(e,t,-1/0,N.sortObjects)}yt(e,t,0,N.sortObjects),O.finish(),P!==null&&P.updateLights(k.state.lightsArray),N.sortObjects===!0&&O.sort(ye,be),Me=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,Me&&Qe.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&Ye.beginShadows();let i=k.state.shadowsArray;if(Ze.render(i,e,t),Ee===!0&&Ye.endShadows(),(r&&ne.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)xt(n,r,e,i[t]);Me&&Qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bt(O,e,n,n.viewport)}}else r.length>0&&xt(n,r,e,t),Me&&Qe.render(e),bt(O,e,t)}F!==null&&ce===0&&(z.updateMultisampleRenderTarget(F),z.updateRenderTargetMipmap(F)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),it.resetDefaultState(),le=-1,ue=null,M.pop(),M.length>0?(k=M[M.length-1],z.setTextureUnits(k.state.textureUnits),Ee===!0&&Ye.setGlobalState(N.clippingPlanes,k.state.camera)):k=null,j.pop(),O=j.length>0?j[j.length-1]:null,P!==null&&P.renderEnd()};function yt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ae.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Oe);let i=He.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Ae.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=He.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ae.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ae.copy(e.boundingSphere.center)),Ae.applyMatrix4(e.matrixWorld).applyMatrix4(Oe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Ae.z,s,t)}}else a.visible&&O.push(e,i,a,n,Ae.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yt(i[e],t,n,r)}function bt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Ee===!0&&Ye.setGlobalState(N.clippingPlanes,n),r&&L.viewport(de.copy(r)),i.length>0&&St(i,t,n),a.length>0&&St(a,t,n),o.length>0&&St(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function xt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Fe.has(`EXT_color_buffer_half_float`)||Fe.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new Jt(1,1,{generateMipmaps:!0,type:e?v:d,minFilter:u,samples:Math.max(4,Ie.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:K.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(me),he=N.getClearAlpha(),he<1&&N.setClearColor(0xffffff,.5),N.clear(),Me&&Qe.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Ee===!0&&Ye.setGlobalState(N.clippingPlanes,r),St(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),Fe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ct(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(me,he),p!==void 0&&(r.viewport=p),N.toneMapping=f}function St(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ct(o,t,n,s,l,c)}}function Ct(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function wt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tt(e,t,n){t.isScene!==!0&&(t=je);let r=R.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Ue.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Ue.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ze.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ut),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ot(e,s),d}else s.uniforms=Ue.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,N),d=Ue.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ye.uniform),Ot(e,s),r.needsLights=At(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wt(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Et(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ic.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ot(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function U(e,t,n,r,i){t.isScene!==!0&&(t=je),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?N.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:K.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ze.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),y=k.state.lights;if(Ee===!0&&(De===!0||e!==ue)){let t=e===ue&&r.id===le;Ye.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ye.numPlanes||v.numIntersection!==Ye.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wt(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Et(r,t,i,s,h):Tt(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(L.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==le&&(le=r.id,w=!0),C||ue!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(I,`projectionMatrix`,e.projectionMatrix),E.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(I,ke.setFromMatrixPosition(e.matrixWorld)),Ie.logarithmicDepthBuffer&&E.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(I,`sunShadowMap`,y.state.sunShadowMap,z),y.state.directionalShadowMap.length>0&&E.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,z),y.state.spotShadowMap.length>0&&E.setValue(I,`spotShadowMap`,y.state.spotShadowMap,z),y.state.pointShadowMap.length>0&&E.setValue(I,`pointShadowMap`,y.state.pointShadowMap,z)),i.isSkinnedMesh){E.setOptional(I,i,`bindMatrix`),E.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(I,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(E.setOptional(I,i,`batchingTexture`),E.setValue(I,`batchingTexture`,i._matricesTexture,z),E.setOptional(I,i,`batchingIdTexture`),E.setValue(I,`batchingIdTexture`,i._indirectTexture,z),E.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(I,`batchingColorTexture`,i._colorsTexture,z));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&et.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=xl()),w){if(E.setValue(I,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&kt(O,T),a&&r.fog===!0&&Ge.refreshFogUniforms(O,a),Ge.refreshMaterialUniforms(O,r,ve,_e,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}ic.upload(I,Dt(v),O,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ic.upload(I,Dt(v),O,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(I,`center`,i.center),E.setValue(I,`modelViewMatrix`,i.modelViewMatrix),E.setValue(I,`normalMatrix`,i.normalMatrix),E.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];at.update(n,S),at.bind(n,S)}}return S}function kt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function At(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,L.viewport(de),L.scissor(fe),L.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).floor(),fe.copy(Se).multiplyScalar(ve).floor(),pe=Ce;if(n!==0&&(r=ie),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(de),L.scissor(fe),L.setScissorTest(pe),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}le=-1};function jt(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ie.textureFormatReadable(e.format),t.__typeReadable=Ie.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=jt(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,rt.convert(c),rt.convert(l),a)}finally{let e=F===null?null:R.get(F).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=jt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,rt.convert(l),rt.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=F===null?null:R.get(F).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await $e(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=rt.convert(t.format),_=rt.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,ae),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){se=0,ce=0,F=null,L.reset(),it.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return We}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=K._getDrawingBufferColorSpace(e),t.unpackColorSpace=K._getUnpackColorSpace()}},Cl={type:`change`},wl={type:`start`},Tl={type:`end`},El=new ai,Dl=new Ir,Ol=Math.cos(70*Ot.DEG2RAD),kl=new W,Al=2*Math.PI,X={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},jl=1e-6,Ml=class extends lo{constructor(n,r=null){super(n,r),this.state=X.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:e.ROTATE,MIDDLE:e.DOLLY,RIGHT:e.PAN},this.touches={ONE:t.ROTATE,TWO:t.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new kt,this._lastTargetPosition=new W,this._quat=new kt().setFromUnitVectors(n.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new co,this._sphericalDelta=new co,this._scale=1,this._panOffset=new W,this._rotateStart=new U,this._rotateEnd=new U,this._rotateDelta=new U,this._panStart=new U,this._panEnd=new U,this._panDelta=new U,this._dollyStart=new U,this._dollyEnd=new U,this._dollyDelta=new U,this._dollyDirection=new W,this._mouse=new U,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Pl.bind(this),this._onPointerDown=Nl.bind(this),this._onPointerUp=Fl.bind(this),this._onContextMenu=Hl.bind(this),this._onMouseWheel=Rl.bind(this),this._onKeyDown=zl.bind(this),this._onTouchStart=Bl.bind(this),this._onTouchMove=Vl.bind(this),this._onMouseDown=Il.bind(this),this._onMouseMove=Ll.bind(this),this._interceptControlDown=Ul.bind(this),this._interceptControlUp=Wl.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=X.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Cl),this.update(),this.state=X.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;kl.copy(t).sub(this.target),kl.applyQuaternion(this._quat),this._spherical.setFromVector3(kl),this.autoRotate&&this.state===X.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Al:n>Math.PI&&(n-=Al),r<-Math.PI?r+=Al:r>Math.PI&&(r-=Al),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(kl.setFromSpherical(this._spherical),kl.applyQuaternion(this._quatInverse),t.copy(this.target).add(kl),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=kl.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new W(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new W(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=kl.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(El.origin.copy(this.object.position),El.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(El.direction))<Ol?this.object.lookAt(this.target):(Dl.setFromNormalAndCoplanarPoint(this.object.up,this.target),El.intersectPlane(Dl,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>jl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>jl||this._lastTargetPosition.distanceToSquared(this.target)>jl?(this.dispatchEvent(Cl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?Al/60/60*this.autoRotateSpeed:Al/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){kl.setFromMatrixColumn(t,0),kl.multiplyScalar(-e),this._panOffset.add(kl)}_panUp(e,t){this.screenSpacePanning===!0?kl.setFromMatrixColumn(t,1):(kl.setFromMatrixColumn(t,0),kl.crossVectors(this.object.up,kl)),kl.multiplyScalar(e),this._panOffset.add(kl)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;kl.copy(r).sub(this.target);let i=kl.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Al*this._rotateDelta.x/t.clientHeight),this._rotateUp(Al*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Al*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Al*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Al*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Al*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Al*this._rotateDelta.x/t.clientHeight),this._rotateUp(Al*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new U,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Nl(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function Pl(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function Fl(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(Tl),this.state=X.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function Il(t){let n;switch(t.button){case 0:n=this.mouseButtons.LEFT;break;case 1:n=this.mouseButtons.MIDDLE;break;case 2:n=this.mouseButtons.RIGHT;break;default:n=-1}switch(n){case e.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=X.DOLLY;break;case e.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=X.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=X.ROTATE}break;case e.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=X.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=X.PAN}break;default:this.state=X.NONE}this.state!==X.NONE&&this.dispatchEvent(wl)}function Ll(e){switch(this.state){case X.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case X.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case X.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function Rl(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===X.NONE&&(e.preventDefault(),this.dispatchEvent(wl),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Tl))}function zl(e){this.enabled!==!1&&this._handleKeyDown(e)}function Bl(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case t.ROTATE:if(this.enableRotate===!1){this.state=X.NONE;break}this._handleTouchStartRotate(e),this.state=X.TOUCH_ROTATE;break;case t.PAN:if(this.enablePan===!1){this.state=X.NONE;break}this._handleTouchStartPan(e),this.state=X.TOUCH_PAN;break;default:this.state=X.NONE}break;case 2:switch(this.touches.TWO){case t.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=X.TOUCH_DOLLY_PAN;break;case t.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=X.TOUCH_DOLLY_ROTATE;break;default:this.state=X.NONE}break;default:this.state=X.NONE}this.state!==X.NONE&&this.dispatchEvent(wl)}function Vl(e){switch(this._trackPointer(e),this.state){case X.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case X.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case X.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case X.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=X.NONE}}function Hl(e){this.enabled!==!1&&e.preventDefault()}function Ul(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function Wl(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var Z=e=>e/100,Gl=e=>e*100,Kl=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function ql(e,t,n){let r=n*Math.PI/180,i=Math.cos(r),a=Math.sin(r);return[e*i+t*a,-e*a+t*i]}function Jl(e,t){let n=n=>{let r=t.get(n);if(!r)throw Error(`Unknown shelf type "${n}" in unit ${e.id}`);return r},r=e.modules.map(n),i=e.head?n(e.head.type):null,a=r.reduce((e,t)=>e+t.width,0),o=i?i.depth:0,s=a+o,c=Math.max(...r.map(e=>e.depth),i?i.width:0),l=Math.max(...r.map(e=>e.height),i?i.height:0),u=-s/2+(e.head&&e.head.end===`start`?o:0);return{length:s,depth:c,height:l,bodyLength:a,modules:r.map(e=>{let t=u+e.width/2;return u+=e.width,{type:e,x:t}}),head:i&&e.head?{type:i,end:e.head.end,x:e.head.end===`start`?-s/2+o/2:s/2-o/2}:null}}function Yl(e,t){let n=new Map,r=(e,t)=>{let r=e??``;n.set(r,(n.get(r)??0)+t)};e.modules.forEach((n,i)=>{let a=t.get(n);if(!a||a.kind!==`single`&&a.kind!==`double`)return;let o=a.kind===`double`?2-new Set((e.blocked??[]).filter(e=>e.part===i).map(e=>e.side)).size:1;r(e.cats?.[i],a.width*o)});let i=e.head?t.get(e.head.type):void 0;return i&&(i.kind===`single`||i.kind===`double`)&&r(e.headCat,i.width),n}function Xl(e,t){let{length:n,depth:r}=Jl(e,t),i=n/2,a=r/2;return[[-i,-a],[i,-a],[i,a],[-i,a]].map(([t,n])=>{let[r,i]=ql(t,n,e.rotation);return[e.x+r,e.z+i]})}function Zl(e){let t=e.map(e=>e[0]),n=e.map(e=>e[1]);return{minX:Math.min(...t),maxX:Math.max(...t),minZ:Math.min(...n),maxZ:Math.max(...n)}}function Ql(e,t){return Zl(Xl(e,t))}function $l(e,t,n=.01){return e.minX<t.maxX-n&&t.minX<e.maxX-n&&e.minZ<t.maxZ-n&&t.minZ<e.maxZ-n}function eu(e,t,n,r=.01){let i=n.minX+r,a=n.maxX-r,o=n.minZ+r,s=n.maxZ-r;if(i>=a||o>=s)return!1;let c=0,l=1,u=t[0]-e[0],d=t[1]-e[1],f=(e,t)=>{if(e===0)return t>=0;let n=t/e;if(e<0){if(n>l)return!1;n>c&&(c=n)}else{if(n<c)return!1;n<l&&(l=n)}return!0};return f(-u,e[0]-i)&&f(u,a-e[0])&&f(-d,e[1]-o)&&f(d,s-e[1])&&c<l}function tu(e,t,n,r){let i=Ql(e,r);for(let n of t)if(n.id!==e.id&&$l(i,Ql(n,r)))return!1;for(let e of n)for(let t=0;t+1<e.points.length;t++)if(eu(e.points[t],e.points[t+1],i))return!1;return!0}var nu=(e,t)=>t>0?Math.round(e/t)*t:e;function ru(e,t,n,r){let i=0,a=r;for(let r of n)for(let n of[e,t]){let e=r-n;Math.abs(e)<a&&(a=Math.abs(e),i=e)}return i}function iu(e,t,n=.01){let r={left:null,right:null,up:null,down:null},i=(e,t)=>{t>=-n&&(r[e]===null||t<r[e])&&(r[e]=Math.max(0,t))};for(let r of t){let t=r.minZ<e.maxZ-n&&r.maxZ>e.minZ+n,a=r.minX<e.maxX-n&&r.maxX>e.minX+n;t&&(i(`left`,e.minX-r.maxX),i(`right`,r.minX-e.maxX)),a&&(i(`up`,e.minZ-r.maxZ),i(`down`,r.minZ-e.maxZ))}return r}var au=e=>e.flatMap(e=>e.points.slice(0,-1).map((t,n)=>[t,e.points[n+1]]).filter(([e,t])=>e[0]===t[0]||e[1]===t[1]).map(([e,t])=>Zl([e,t]))),ou={_note:`All measurements in centimeters. null = not measured yet; never replace a null with a guess. Source of every wall length: reference/old_sketch.pdf (the shelf supplier's plan, a draft, not to scale). The PDF shows the store as two halves (right side, left side) and does not say how they connect, so the walls are stored as open chains of points, not one closed room. A segment with source 'pdf' has its length from the PDF; 'placeholder' means the length is NOT known and is drawn red. All corners are assumed to be right angles (the PDF draws them so; not measured).`,name:`Klir Market`,origin:{status:`proposed by Claude, not confirmed by the owner yet`,description:`Inside corner where the front wall with the sliding door (the 440 wall) meets the 540 wall, on the right side of the store`,x_axis_runs_along:`the front wall; x grows to the right as in the PDF (the sliding door is at x = -440)`,z_axis_runs_along:`the 540 wall; z grows toward the front of the store (down on the PDF page), so the inside of the store is at negative z`},ceiling_height:null,ceiling_height_placeholder:250,wall_thickness:null,walls:{chains:[{id:`right`,label:`צד ימין`,points:[[-440,0],[0,0],[0,-540],[140,-540],[140,-745],[-520,-745],[-520,-925],[-760,-925]],segments:[{length:440,source:`pdf`},{length:540,source:`pdf`},{length:140,source:`pdf`},{length:205,source:`pdf`},{length:660,source:`pdf`},{length:180,source:`pdf`},{length:240,source:`pdf`}]},{id:`left-top`,label:`צד שמאל`,points:[[-1940,-999.7056275],[-1590,-999.7056275],[-1590,-1399.7056275],[-1420,-1399.7056275],[-1420,-1299.7056275],[-1060,-1299.7056275],[-1060,-1009.7056275]],segments:[{length:350,source:`pdf`,note:`Which wall the 350 belongs to is not clear in the PDF`},{length:400,source:`pdf`},{length:170,source:`pdf`},{length:100,source:`placeholder`,note:`The PDF draws a slanted piece here with no size. 170 + 360 = 530 leaves no width for it.`},{length:360,source:`pdf`},{length:290,source:`pdf`}]},{id:`left-bottom`,label:`צד שמאל`,_points_note:`2026-12-02: the whole left side was moved 169.7056275 toward the back so that the 600 wall (unit 18) stands on the same line (z = 0) as the 440 wall (unit 2): the owner said the glass door is between those two walls.`,points:[[-1940,-999.7056275],[-1940,-819.7056275],[-1863,-819.7056275],[-1863,-169.7056275],[-1693.2943725,0],[-1093.2943725,0]],segments:[{length:180,source:`pdf`},{length:77,source:`pdf`},{length:650,source:`owner`,note:`Owner, 2026-12-02: the wall unit 17 stands on is 650 NOT including the connector.`},{length:240,source:`owner`,note:`Owner, 2026-12-02: the corner between units 17 and 18 is not a corner; a 240 cm connector wall joins the two walls ('like a hexagon corner'). It has built-in shelves going into its depth, to be used for product placement later (photo and the list of cells to come). The 240 is his measurement. NOT given: its angle; drawn at 45 degrees (240 / sqrt(2) = 169.7056275 in each direction).`},{length:600,source:`owner`,note:`Owner, 2026-12-02: the wall unit 18 stands on is 600 NOT including the connector.`}]},{id:`front-left-of-door`,label:`חזית`,points:[[-1093.2943725,0],[-946.64718625,0]],segments:[{length:146.64718625,source:`placeholder`,note:`Front wall from the end of the 600 wall to the glass door. Not measured: it only fills the drawn gap up to the drawn door (see outside.entrance).`}]},{id:`front-right-of-door`,label:`חזית`,points:[[-586.64718625,0],[-440,0]],segments:[{length:146.64718625,source:`placeholder`,note:`Front wall from the glass door to the start of the 440 wall. Not measured (see outside.entrance).`}]},{id:`left-125`,label:`צד שמאל`,points:[[-1590,-999.7056275],[-1590,-874.7056275]],segments:[{length:125,source:`owner`,note:`Owner, 2026-12-02: this wall is the continuation of the 400 wall past the end of the 350 wall, 125 long (the PDF's covered label '1..' is this 125). Between the end of the 400 wall and this wall there is a door, 'a few cm' along the 350 wall's direction; the door's width and exact spot are not given, so only a label marks it. Unit 13 (125 wide) stands on this wall.`}]}]},placement_placeholders:{_note:`The left side is drawn 300 cm to the left of the right side with the two front lines on one line. Both are placeholders: the PDF does not say how the two sides connect.`,gap_between_sides:300},floor_tiles:{tile_size_x:30,tile_size_z:30,_tile_size_source:`owner, 2026-12-01 (he first said 28, then corrected it to 30)`,grout_width:null,first_full_tile_start_x:null,first_full_tile_start_z:null,_start_note:`Not measured: the grid is drawn starting at the origin.`,pattern:`grid`,color:`#d8d1c2`,grout_color:`#a8a194`,_color_source:`photos (beige tiles with some grey and terracotta ones)`},wall_color:`#eeeeea`,labels:[{text:`כניסה`,x:-766,z:-70,kind:`note`},{text:`דלת`,x:-1640,z:-970,kind:`note`},{text:`מחיצת זכוכית עם דלת (מיקום לא נמדד)`,x:330,z:-560,kind:`missing`},{text:`עמוד (לא נמדד)`,x:-1460,z:-730,kind:`missing`},{text:`עמוד (לא נמדד)`,x:-1610,z:-700,kind:`missing`},{text:`החיבור בין שני הצדדים לא נמדד`,x:-910,z:-420,kind:`missing`}],shelf_holes_seed:{_note:`Owner, 2026-12-06: gondolas 20 and 21 'are not complete shelves in reality', each has an unusable 'hole' because 'there is something there' (photos: reference/photos/store/20-hole-side.jpeg, 21-hole-side.jpeg: a white column of the building stands in the place of the shelves of one bay on one side; the back panels behind it are blank). In his words, looking from the top view: for 20 'the left shelves side, 3rd one from the bottom, is not there'; for 21 'the right shelves side, 3rd from the bottom, is not there'. The app marks that side of that part once in a layout (unit.blocked); it then moves with the shelf. NOT given: the size of the column and where in the bay it stands: drawn in the middle of the bay, as deep as one side of the gondola, up to the ceiling.`,holes:[{unit:`20`,part_from_bottom_in_top_view:3,side_in_top_view:`left`},{unit:`21`,part_from_bottom_in_top_view:3,side_in_top_view:`right`}],column_width_placeholder:45,column_color:`#f1f0ea`},registers_seed:{_note:`Owner, 2026-12-02: '5 registers, seperated, between shelf 1 and shelf 3. facing shelf 6'. In his layout (data/layouts/owner-2026-12-02.json) shelf 1 ends at x = -610 and shelf 3 starts at x = -55, both around z = -285; shelf 6 is on the back wall (z = -725), so the registers face -z (rotation 180). They are put into a layout once, evenly spaced on that line, as movable units he can drag or delete. NOT given: the size of a register, the spacing and the exact line; these are drawing values.`,type:`REG`,label:`קופה`,units:[{x:-537.5,z:-285,rotation:180},{x:-435,z:-285,rotation:180},{x:-332.5,z:-285,rotation:180},{x:-230,z:-285,rotation:180},{x:-127.5,z:-285,rotation:180}]},outside:{_note:`Owner, 2026-12-02. The outside is a big parking lot on the front side of the store (beyond the walls of units 18 and 2, where the glass door is; photo reference/photos/store/outside-to-inside.jpeg). Only this matters there: two tents of 8 x 12 m joined into one 8 x 24 m, 'a few meters' after the glass door, the 24 m side parallel to the walls of units 18 and 2. Inside: products in cartons on pallets of 100 x 120 cm, the top boxes opened. Tent photo: reference/photos/store/tent.jpeg.`,ground_color:`#8d9094`,ground_depth_placeholder:2200,_ground_note:`How far the lot is drawn from the front line; only a drawing size.`,tents:[{id:`tent-2`,label:`אוהל 8×12`,length:1200,depth:800},{id:`tent-1`,label:`אוהל 8×10`,length:1e3,depth:800}],_tents_note:`Owner, 2026-12-06: the first tent is 8 x 10 m, the second one (the one closest to the inside entrance) is 8 x 12 m. In the top view the 8 x 12 is the left one (the side of the wall of unit 18) and the 8 x 10 the right one (the side of the wall of unit 2). They stand side by side along the front line, joined: 1200 + 1000 = 2200 long, 800 deep. The list is in drawing order, from the left (low x) to the right.`,entrance_meets_tent:{tent_id:`tent-2`,from_left_end_placeholder:500},_meets_note:`Owner, 2026-12-06: only the 8 x 12 tent connects to the inside entrance, at its 'middle-ish point ... more towards the end of the middle of it'. NOT given: the exact spot. Drawn 500 from the tent's left end (100 past its middle, toward the end away from the 8 x 10); which end he meant is Claude's reading.`,distance_from_front_placeholder:400,_distance_note:`NOT given: the owner said 'a few meters after' the glass door. Drawn 400.`,eave_height_placeholder:230,ridge_height_placeholder:380,_height_note:`NOT given: tent heights. Drawing values only.`,entrance:{_note:`The way in, from reference/photos/store/outside-to-inside.jpeg: a glass sliding door (4 glass panels, the middle two slide) set in the front wall between the walls of units 18 and 2, and in front of it a concrete path with a handrail on each side, leading out toward the tents. NO size of it is given; every number here is a drawing value. The door is drawn in the middle of the gap between the two walls.`,door_center_x_placeholder:-766.64718625,door_width_placeholder:360,door_height_placeholder:220,door_panels:4,path_width_far_placeholder:520,ramp_length_placeholder:200,_ramp_note:`Owner, 2026-12-06: the ramp and its handrails do NOT reach the tents: they 'are finished half way from the tent' and end about together. Between their end and the tents there is a sidewalk with a curb ('there is space to walk there'); the tents stand on what was the parking lot. Drawn: ramp 200 = half of the drawn 400; the sidewalk fills the other half, the curb at its lot side, the tents right after it. None of it is measured.`,rail_height_placeholder:90,glass_color:`#9fd3e6`,frame_color:`#d9dde2`,path_color:`#c9c7c1`,rail_color:`#b8bcc2`},sidewalk_color:`#b3aa98`,curb_color:`#dedbd2`,bed_color:`#8a8f6a`,_strips_note:`Colours only, from outside-to-inside.jpeg: paving stones for the sidewalk, plants along the wall on both sides of the ramp.`,tent_color:`#f4f4f1`,post_color:`#c9ccd1`},doors:[{id:`entrance`,_note:`Sliding door at the end of the 440 wall (x = -440, z = 0). Width, height and exact position not measured.`,width:null,height:null,type:`sliding`}],windows:[],columns:[],fixtures:[{id:`hive`,kind:`built_in_shelves`,label:`כוורת מדפים`,_note:`Owner, 2026-12-02: the 240 connector wall 'is a wall with built in shleves inside (to the deep) so we can actually use it for the products layout and placement later'; 'its really shelves too, so we can use that, just don't make it part of the movaeble stuff'. Photo: reference/photos/store/hive-shelves.jpeg: a white built-in unit of 3 columns x 6 rows = 18 cells on a low base, between unit 17 (on its left) and unit 18 (on its right). FIXED: part of the building, never movable. The columns and rows are counted in the photo. Owner, 2026-12-06: each cell is 75 wide and 35 high, and the top row (the 6th from the bottom) CANNOT be used: it is too high. NOT given: the depth, the base and the board thickness, which are drawing values; it is drawn in the middle of the wall. The whole width and height follow from the cells and the boards.`,wall:{chain:`left-bottom`,segment:3,front_normal_sign:1},_wall_note:`segment 3 of that chain is the 240 wall. front_normal_sign 1: for the segment's direction (dx, dz) the front faces (dz, -dx), which is the inside of the store; the depth goes the other way, into the wall.`,columns:3,rows:6,cell_width:75,cell_height:35,unusable_rows:[5],_unusable_note:`Rows are counted from 0 at the bottom: 5 is the top row.`,depth_placeholder:45,base_height_placeholder:10,board_thickness_placeholder:3,offset_along_wall_placeholder:0,color:`#eeeee8`}],markers:[],settings:{min_aisle_width:null,snap_step:5}},su={_note:`All measurements in centimeters. null = not measured; never guess. Source: reference/old_sketch.pdf (the supplier's table). A type is one MODULE (one bay). A supplier unit (01 to 21) is a run of modules standing side by side and is listed in data/layouts/. For double-sided modules 'depth' is both sides together.`,common:{base_height:13,_base_height_source:`Worked out from the PDF, not measured: back parts 2 x 15 + 4 x 40 = 190, and 203 - 190 = 13. Same for the low units: 2 x 15 + 3 x 40 = 150, and 163 - 150 = 13.`,level_heights:null,_level_heights_note:`Shelf heights are not in the PDF (the shelves are adjustable). They are drawn evenly spaced, with the top shelf at the top of the unit.`,upright_thickness:null,shelf_thickness:null,back_panel_thickness:null,drawing_placeholders:{_note:`Only for drawing, not measured. They sit inside the module size and do not change any footprint.`,upright_thickness:3,shelf_thickness:3,back_panel_thickness:2},joined_overlap:0,_joined_overlap_note:`The PDF gives module widths that add up along the walls exactly (e.g. 400 + 40 = 440), so a run is drawn as the sum of its modules.`,pallet_drawing:{_note:`Only for drawing a pallet, not measured.`,base_height:15,wood_color:`#a9824f`,carton_color:`#c8a374`,open_top_color:`#e9dcc3`,packs_color:`#f3f1f6`,packs_band_color:`#6d4bb3`,packs_height:185,low_height:85,layer_height:30,_packs_note:`From reference/photos/tents-area: packs without cartons (toilet paper) stand as one tall wrapped stack, white with a purple print. The heights (a tall stack 185, a low stack of the middle row 85, a carton layer 30) are drawing values, not measured.`},register_drawing:{_note:`Only for drawing a register, not measured.`,body_color:`#3d4a5c`,top_color:`#d5d9de`,screen_color:`#0f172a`},color:`#1c1c1f`,price_strip_color:`#c5c8cd`,_color_source:`photos (black units, silver price strip on each shelf front)`},types:[{id:`W100-203`,label:`מדף קיר גבוה`,description:`Single-sided, 100 wide, tall`,kind:`single`,width:100,depth:40,height:203,shelves_above_base:5},{id:`W125-203`,label:`מדף קיר גבוה`,description:`Single-sided, 125 wide, tall`,kind:`single`,width:125,depth:40,height:203,shelves_above_base:5},{id:`W66.5-203`,label:`מדף קיר גבוה`,description:`Single-sided, 66.5 wide, tall`,kind:`single`,width:66.5,depth:40,height:203,shelves_above_base:5},{id:`W100-163`,label:`מדף קיר נמוך`,description:`Single-sided, 100 wide, low`,kind:`single`,width:100,depth:40,height:163,shelves_above_base:4},{id:`G100-163`,label:`גונדולה דו־צדדית`,head_type:`H91-163`,description:`Gondola (double-sided), 100 wide, low`,kind:`double`,width:100,depth:80,_depth_note:`40 per side per the PDF; the thickness of the middle is not given`,height:163,shelves_above_base:4},{id:`P100x120`,label:`משטח (קרטונים)`,description:`Pallet with cartons, for the tents outside. 100 x 120 from the owner (2026-12-02). The height is NOT given: 120 is only a drawing value.`,kind:`pallet`,width:100,depth:120,height:120,shelves_above_base:0},{id:`REG`,label:`קופה`,description:`A register (checkout) stand. Owner, 2026-12-02: '5 registers, seperated, between shelf 1 and shelf 3. facing shelf 6'. NO size is given: 60 x 60 x 100 are drawing values.`,kind:`register`,width:60,depth:60,height:100,shelves_above_base:0},{id:`H91-163`,label:`ראש גונדולה`,description:`Gondola head, 91 wide, low`,kind:`single`,width:91,depth:40,height:163,shelves_above_base:4}]},cu={_note:`The supplier's plan (reference/old_sketch.pdf), units 01 to 21. x/z = center of the unit's footprint in cm from the origin. rotation = degrees (0 = front faces +Z). 'modules' are listed along the run. 'position': 'measured' = measured on site; 'fit' = NOT measured, worked out from the PDF because the unit sizes add up exactly to the wall lengths; 'placeholder' = NOT known, put roughly where the PDF sketch shows it. 'unverified' lists what the PDF itself marks as not readable.`,name:`Current`,units:[{id:`01`,modules:[`W100-163`,`W100-163`],x:-460,z:-160,rotation:90,position:`placeholder`,note:`ליד דלת ההזזה`},{id:`02`,modules:[`W100-203`,`W100-203`,`W100-203`,`W100-203`],x:-240,z:-20,rotation:180,position:`fit`,note:`400 + 40 = 440`},{id:`03`,modules:[`W100-203`,`W100-203`,`W100-203`,`W100-203`,`W100-203`],x:-20,z:-290,rotation:270,position:`fit`,note:`500 + 40 = 540`},{id:`04`,modules:[`W100-203`],x:50,z:-560,rotation:180,position:`fit`,note:`100 + 40 = 140`},{id:`05`,modules:[`W125-203`],x:120,z:-642.5,rotation:270,position:`fit`,note:`40 + 125 + 40 = 205`},{id:`06`,modules:[`W100-203`,`W100-203`,`W100-203`,`W100-203`,`W100-203`,`W100-203`],x:-200,z:-725,rotation:0,position:`fit`,note:`600 + 40 = 640 על קיר 660; לא ידוע איפה 20 הס״מ שנשארים`},{id:`07`,modules:[`W100-203`,`W100-203`,`W100-203`,`W66.5-203`],x:-540,z:-741.75,rotation:270,position:`fit`,unverified:[`height`],note:`גובה לא קריא ב-PDF`},{id:`08`,modules:[`W100-203`,`W100-203`],x:-660,z:-905,rotation:0,position:`fit`,note:`200 + 40 = 240`},{id:`09`,modules:[`G100-163`,`G100-163`,`G100-163`],head:{type:`H91-163`,end:`start`},x:-700,z:-630,rotation:270,position:`placeholder`,note:`גונדולה דו־צדדית + ראש 91`},{id:`10`,modules:[`W125-203`,`W125-203`],x:-1080,z:-1134.7056275,rotation:270,position:`fit`,note:`40 + 250 = 290`},{id:`11`,modules:[`W66.5-203`,`W100-203`,`W100-203`,`W100-203`,`W100-203`],x:-1316.75,z:-1279.7056275,rotation:0,position:`fit`,note:`סימון מושחר בקצה לא ברור`},{id:`12`,modules:[`W100-203`,`W100-203`,`W100-203`],x:-1570,z:-1149.7056275,rotation:90,position:`fit`},{id:`13`,modules:[`W125-203`],x:-1570,z:-937.2056275,rotation:90,position:`fit`,note:`על קיר ה-125 (המשך קיר ה-400)`},{id:`14`,modules:[`W100-203`,`W100-203`,`W100-203`],x:-1790,z:-1019.7056275,rotation:180,position:`placeholder`},{id:`15`,modules:[`W100-203`],x:-1920,z:-929.7056275,rotation:90,position:`placeholder`},{id:`16`,modules:[`W66.5-203`],x:-1906.75,z:-839.7056275,rotation:180,position:`placeholder`},{id:`17`,modules:[`W100-203`,`W100-203`,`W100-203`,`W100-203`,`W100-203`,`W100-203`],x:-1883,z:-494.7056275,rotation:270,position:`placeholder`},{id:`18`,modules:[`W100-203`,`W100-203`,`W100-203`,`W100-203`,`W100-203`],x:-1443,z:-20,rotation:180,position:`placeholder`},{id:`19`,modules:[`W100-163`,`W100-163`],x:-1173,z:-299.7056275,rotation:270,position:`placeholder`,note:`ליד הכניסה, גב כפול`},{id:`20`,modules:[`G100-163`,`G100-163`,`G100-163`,`G100-163`],head:{type:`H91-163`,end:`start`},x:-1460,z:-529.7056275,rotation:270,position:`placeholder`,note:`גונדולה דו־צדדית + ראש 91`},{id:`21`,modules:[`G100-163`,`G100-163`,`G100-163`],head:{type:`H91-163`,end:`start`},x:-1610,z:-499.7056275,rotation:270,position:`placeholder`,unverified:[`height`],note:`גובה חתוך ב-PDF`}],products:[]},lu={name:`Current`,walls_version:2,units:[{id:`02`,modules:[`W100-203`,`W100-203`,`W100-203`,`W100-203`],x:-240,z:-20,rotation:180,position:`manual`,note:`400 + 40 = 440`},{id:`03`,modules:[`W100-203`,`W100-203`,`W100-203`],x:-35,z:-265,rotation:270,position:`manual`,note:`500 + 40 = 540`},{id:`04`,modules:[`W100-203`],x:120,z:-640,rotation:270,position:`manual`,note:`100 + 40 = 140`,label:`5`},{id:`05`,modules:[`W125-203`],x:62.5,z:-560,rotation:180,position:`manual`,note:`40 + 125 + 40 = 205`,label:`4`},{id:`06`,modules:[`W100-203`,`W100-203`,`W100-203`,`W100-203`,`W100-203`,`W100-203`],x:-200,z:-725,rotation:0,position:`fit`,note:`600 + 40 = 640 על קיר 660; לא ידוע איפה 20 הס״מ שנשארים`},{id:`07`,modules:[`W100-203`,`W100-203`,`W100-203`],x:-540,z:-775,rotation:270,position:`manual`,unverified:[`height`],note:`גובה לא קריא ב-PDF`},{id:`09`,modules:[`G100-163`,`G100-163`,`G100-163`],head:null,x:-820,z:-765,rotation:270,position:`manual`,note:`גונדולה דו־צדדית + ראש 91`},{id:`10`,modules:[`W125-203`,`W125-203`,`W100-203`,`W100-203`,`W100-203`],x:-1080,z:-984.71,rotation:270,position:`manual`,note:`40 + 250 = 290`},{id:`11`,modules:[`W66.5-203`,`W100-203`,`W100-203`,`W100-203`],x:-1331.75,z:-1279.71,rotation:0,position:`manual`,note:`סימון מושחר בקצה לא ברור`},{id:`12`,modules:[`W100-203`,`W100-203`,`W100-203`],x:-1570,z:-1149.71,rotation:90,position:`fit`},{id:`13`,modules:[`W125-203`],x:-1610,z:-897.21,rotation:270,position:`manual`},{id:`14`,modules:[`W100-203`,`W100-203`],x:-1730,z:-979.71,rotation:0,position:`manual`},{id:`16`,modules:[`W66.5-203`,`W100-203`],x:-1920,z:-916.46,rotation:90,position:`manual`,label:`15/16`},{id:`17`,modules:[`W100-203`,`W100-203`,`W100-203`,`W100-203`,`W100-203`,`W100-203`],x:-1843,z:-499.71,rotation:90,position:`manual`},{id:`18`,modules:[`W100-203`,`W100-203`,`W100-203`,`W100-203`,`W100-203`],x:-1373,z:-20,rotation:180,position:`manual`},{id:`19`,modules:[`W100-163`,`W100-163`],x:-710,z:-420,rotation:0,position:`manual`,note:`ליד הכניסה, גב כפול`},{id:`20`,modules:[`G100-163`,`G100-163`,`G100-163`,`G100-163`],head:{type:`H91-163`,end:`start`},x:-1225,z:-439.71,rotation:270,position:`manual`,note:`גונדולה דו־צדדית + ראש 91`},{id:`21`,modules:[`G100-163`,`G100-163`,`G100-163`],head:{type:`H91-163`,end:`start`},x:-1480,z:-384.71,rotation:270,position:`manual`,unverified:[`height`],note:`גובה חתוך ב-PDF`},{id:`22`,label:`1`,modules:[`W100-163`,`W100-163`],x:-630,z:-300,rotation:270,position:`manual`},{id:`24`,label:`8`,modules:[`W100-203`,`W66.5-203`],x:-665,z:-905,rotation:0,position:`manual`}],products:[]},uu={_note:`Built by research/layout-2026-12-06/make_layout.py from the business owner's Google Sheet (tab "קובץ על ופלנוגרמה", rows marked ✓ / ✓!) and his shelf-space page. have = ✓ (in the store now); false = ✓! (coming). share = the page's number; actual / meters = what the full layout gives the category (percent of everything counted / metres of shelf counted level by level, a pallet = 1 m, a built-in cell = 0.75 m); actual_now / meters_now = the same in the temporary layout. Do not edit by hand: change plan.json and run the script.`,source:{notes:`reference/products-layout-notes.txt`,page:`https://noble-zenith-hpdzfk.pages.grok.bot/`,sheet:`https://docs.google.com/spreadsheets/d/14Pr-kvuMvn1-u0Piu2FJJm9EfBd1ntwC_FxCyKytbnQ/edit`,sheet_copy:`reference/products-layout-2026-12-06/google-sheet-2026-12-06.xlsx`},categories:[{id:`A01`,name:`ניקוי הבית`,code:`A01`,color:`#2563eb`,share:5.8,group:`A`,actual:5.8,meters:23.5,actual_now:12.7,meters_now:51.7,pallets:2,store_n:17},{id:`A02`,name:`אקונומיקה, אסלה ואמבטיה`,code:`A02`,color:`#0e7490`,share:5.4,group:`A`,actual:5.4,meters:22,actual_now:3.4,meters_now:13.9,pallets:4,store_n:5},{id:`A03`,name:`שטיפת כלים`,code:`A03`,color:`#0d9488`,share:3.5,group:`A`,actual:3.5,meters:14.3,actual_now:4.4,meters_now:18.1,pallets:1,store_n:5},{id:`A04`,name:`כביסה`,code:`A04`,color:`#1d4ed8`,share:10.3,group:`A`,actual:10.4,meters:42.2,actual_now:7.9,meters_now:32,pallets:5,store_n:9},{id:`A05`,name:`נייר`,code:`A05`,color:`#7c3aed`,share:16.8,group:`A`,actual:16,meters:65.2,actual_now:11.6,meters_now:47.2,pallets:16,store_n:15},{id:`A06`,name:`חד-פעמי ואירוח`,code:`A06`,color:`#dc2626`,share:12.1,group:`A`,actual:12.2,meters:49.6,actual_now:20.1,meters_now:81.8,pallets:9,store_n:32},{id:`A07`,name:`אלומיניום, אריזה ואפייה`,code:`A07`,color:`#ea580c`,share:4.1,group:`A`,actual:4.1,meters:16.6,actual_now:5.1,meters_now:20.8,pallets:1,store_n:10},{id:`A08`,name:`שקיות אשפה`,code:`A08`,color:`#57534e`,share:2.7,group:`A`,actual:2.7,meters:11,actual_now:1.8,meters_now:7.4,pallets:3,store_n:2},{id:`A09`,name:`כלי ניקוי ואביזרים`,code:`A09`,color:`#15803d`,share:5.6,group:`A`,actual:5.6,meters:22.9,actual_now:9.2,meters_now:37.4,pallets:0,store_n:19},{id:`A10`,name:`מטהרי אויר`,code:`A10`,color:`#65a30d`,share:.5,group:`A`,actual:.6,meters:2.2,actual_now:.6,meters_now:2.2,pallets:0,store_n:2},{id:`A11`,name:`הדברה`,code:`A11`,color:`#a16207`,share:.5,group:`A`,actual:.6,meters:2.2,actual_now:0,meters_now:0,pallets:0,store_n:0},{id:`A12`,name:`נרות, סוללות ומנגל`,code:`A12`,color:`#b45309`,share:1.8,group:`A`,actual:2,meters:8,actual_now:1.2,meters_now:4.7,pallets:0,store_n:2},{id:`B01`,name:`טיפוח שיער`,code:`B01`,color:`#db2777`,share:3.5,group:`B`,actual:3.4,meters:13.8,actual_now:2.6,meters_now:10.6,pallets:0,store_n:4},{id:`B02`,name:`רחצה וסבונים`,code:`B02`,color:`#c026d3`,share:2.7,group:`B`,actual:2.7,meters:11,actual_now:2.7,meters_now:11.1,pallets:0,store_n:6},{id:`B03`,name:`דאודורנטים`,code:`B03`,color:`#9333ea`,share:2.1,group:`B`,actual:2.1,meters:8.8,actual_now:1.8,meters_now:7.4,pallets:0,store_n:10},{id:`B04`,name:`היגיינת הפה`,code:`B04`,color:`#0891b2`,share:4,group:`B`,actual:4,meters:16.2,actual_now:1.9,meters_now:7.6,pallets:0,store_n:3},{id:`B05`,name:`גילוח והסרת שיער`,code:`B05`,color:`#4f46e5`,share:1.3,group:`B`,actual:1.4,meters:5.8,actual_now:.4,meters_now:1.5,pallets:0,store_n:2},{id:`B06`,name:`טיפוח עור ופנים`,code:`B06`,color:`#e11d48`,share:1.7,group:`B`,actual:1.7,meters:6.9,actual_now:5.2,meters_now:21.1,pallets:0,store_n:23},{id:`B07`,name:`הגנה מהשמש`,code:`B07`,color:`#f59e0b`,share:.5,group:`B`,actual:.5,meters:2,actual_now:0,meters_now:0,pallets:0,store_n:0},{id:`B08`,name:`היגיינה נשית ומבוגרים`,code:`B08`,color:`#be185d`,share:3,group:`B`,actual:3,meters:12.4,actual_now:1.2,meters_now:4.8,pallets:0,store_n:3},{id:`B09`,name:`תינוקות`,code:`B09`,color:`#f472b6`,share:6.3,group:`B`,actual:6.4,meters:26.2,actual_now:1.5,meters_now:6,pallets:0,store_n:2},{id:`B10`,name:`צמר גפן ומקלונים`,code:`B10`,color:`#a78bfa`,share:.5,group:`B`,actual:.5,meters:2.2,actual_now:0,meters_now:0,pallets:0,store_n:0},{id:`B11`,name:`פארם כללי`,code:`B11`,color:`#64748b`,share:.5,group:`B`,actual:.6,meters:2.3,actual_now:0,meters_now:0,pallets:0,store_n:0},{id:`C01`,name:`מוצרים לעסקים`,code:`C01`,color:`#334155`,share:5,group:`C`,actual:4.9,meters:20,actual_now:4.9,meters_now:20,pallets:20,store_n:16},{id:`BARGAINS`,name:`אזור מציאות`,code:``,color:`#ca8a04`,group:`X`}],groups:[{id:`A`,name:`אזור A, ניקיון ובית`,target:69.1},{id:`B`,name:`אזור B, פארם וטיפוח`,target:25.9},{id:`C`,name:`C01, מוצרים לעסקים`,target:5}],totals:{inside_m:335.3,front_m:71.8,cells:15,cells_m:11.25,store_pallets:41,biz_pallets:20,counted_m:407.5},products:[{id:`p8`,name:`דלי מגבונים`,cat:`A01`,loc:`A01-01`,sub:`ניקוי רצפות`,have:!0},{id:`p9`,name:`מנקה רצפות דוחה חרקים`,cat:`A01`,loc:`A01-01`,sub:`ניקוי רצפות`,have:!0,barcode:`7290005423635`},{id:`p10`,name:`מנקה רצפות - אביב`,cat:`A01`,loc:`A01-01`,sub:`ניקוי רצפות`,have:!0},{id:`p11`,name:`נוזל רצפות למכונת שטיפה`,cat:`A01`,loc:`A01-01`,sub:`ניקוי רצפות`,have:!0,barcode:`7290108353242`},{id:`p12`,name:`מבריק ומבשם`,cat:`A01`,loc:`A01-01`,sub:`ניקוי רצפות`,have:!0},{id:`p13`,name:`מנקה רצפות בניחוח מרכך - ורוד / כחול`,cat:`A01`,loc:`A01-01`,sub:`ניקוי רצפות`,have:!0},{id:`p15`,name:`נוזל לניקוי רצפות - EXTRA`,cat:`A01`,loc:`A01-01`,sub:`ניקוי רצפות`,have:!0},{id:`p16`,name:`מנקה רצפות - פרחי שדה`,cat:`A01`,loc:`A01-01`,sub:`ניקוי רצפות`,have:!0},{id:`p17`,name:`ווקס לרצפה`,cat:`A01`,loc:`A01-01`,sub:`ניקוי רצפות`,have:!0},{id:`p18`,name:`מנקה רצפות - פרחי גן עדן`,cat:`A01`,loc:`A01-01`,sub:`ניקוי רצפות`,have:!0,barcode:`7290011920647`},{id:`p20`,name:`קלין מגבוני חיטוי`,cat:`A01`,loc:`A01-02`,sub:`ניקוי כללי ומרססים`,have:!0},{id:`p21`,name:`מנקה הכל גדול`,cat:`A01`,loc:`A01-02`,sub:`ניקוי כללי ומרססים`,have:!0},{id:`p22`,name:`נוזל לבישום וטיהור בניחוח בזוקה 1 ליטר`,cat:`A01`,loc:`A01-02`,sub:`ניקוי כללי ומרססים`,have:!0},{id:`p23`,name:`נוזל לבישום וטיהור בניחוח אקזוטי 1 ליטר`,cat:`A01`,loc:`A01-02`,sub:`ניקוי כללי ומרססים`,have:!0},{id:`p24`,name:`מנקה הכל בתרסיס`,cat:`A01`,loc:`A01-02`,sub:`ניקוי כללי ומרססים`,have:!0,barcode:`7290112497000`},{id:`p25`,name:`תרסיס נרוסטה`,cat:`A01`,loc:`A01-02`,sub:`ניקוי כללי ומרססים`,have:!0},{id:`p27`,name:`מסיר שומנים קלין תרסיס`,cat:`A01`,loc:`A01-03`,sub:`מסיר שומנים`,have:!0,barcode:`7290002814016`},{id:`p29`,name:`קלין מסיר שומנים קשים 750 סמ"ק`,cat:`A01`,loc:`A01-03`,sub:`מסיר שומנים`,have:!0},{id:`p31`,name:`EXTRA 660 נוזל לניקוי והברקת חלונות בתרס`,cat:`A01`,loc:`A01-04`,sub:`חלונות`,have:!0},{id:`p32`,name:`צמד מנקה חלונות`,cat:`A01`,loc:`A01-04`,sub:`חלונות`,have:!0,barcode:`7290005425646`},{id:`p34`,name:`פותח סטימות`,cat:`A01`,loc:`A01-05`,sub:`ניקוי מיוחד`,have:!0,barcode:`7290012117916`},{id:`p37`,name:`מטהר אויר בניחוח לימון / אוקיאנוס`,cat:`A01`,loc:`A01-05`,sub:`ניקוי מיוחד`,have:!0,barcode:`7290019014812`},{id:`p40`,name:`לובן גל 4 ליטר`,cat:`A02`,loc:`A02-01`,sub:`אקונומיקה`,have:!0,barcode:`7290000294780`},{id:`p41`,name:`לובן ללא בישום - 1 ל'`,cat:`A02`,loc:`A02-01`,sub:`אקונומיקה`,have:!0},{id:`p42`,name:`לובן קלין אקונומיקה 4 ליטר`,cat:`A02`,loc:`A02-01`,sub:`אקונומיקה`,have:!0,barcode:`7290000341224, 7290000288024, 7291025309534`},{id:`p44`,name:`תרסיס אקונמיקה 750 מ״ל`,cat:`A02`,loc:`A02-01`,sub:`אקונומיקה`,have:!0,barcode:`8720181673603`},{id:`p46`,name:`אבקת הפלא מקציפה לאסלה 400גר`,cat:`A02`,loc:`A02-02`,sub:`ניקוי אסלות`,have:!0,barcode:`7290109923697`},{id:`p47`,name:`מחטא אסלות`,cat:`A02`,loc:`A02-02`,sub:`ניקוי אסלות`,have:!0,barcode:`5010182997918`},{id:`p48`,name:`קלין מנקה ומחטא אסלות צהוב לימון`,cat:`A02`,loc:`A02-02`,sub:`ניקוי אסלות`,have:!0,barcode:`7290000412481`},{id:`p49`,name:`קלין שלישיית סבון אסלה מוצק כחול`,cat:`A02`,loc:`A02-02`,sub:`ניקוי אסלות`,have:!0,barcode:`7290013809063`},{id:`p51`,name:`חומצה`,cat:`A02`,loc:`A02-03`,sub:`אמבטיה ואבנית`,have:!0},{id:`p52`,name:`דורגול נוסחה מרוכזת למקלחון 600 מ״ל`,cat:`A02`,loc:`A02-03`,sub:`אמבטיה ואבנית`,have:!0,barcode:`7290109923512`},{id:`p54`,name:`מסיר כל אבנית בתרסיס`,cat:`A02`,loc:`A02-03`,sub:`אמבטיה ואבנית`,have:!0,barcode:`7290011920715`},{id:`p57`,name:`נוזל להדחת כלים ידנית 4 ק"ג`,cat:`A03`,loc:`A03-01`,sub:`נוזל כלים`,have:!0},{id:`p58`,name:`משחת קלין`,cat:`A03`,loc:`A03-01`,sub:`נוזל כלים`,have:!0},{id:`p59`,name:`נוזל כלים ברבור ירוק / צהוב`,cat:`A03`,loc:`A03-01`,sub:`נוזל כלים`,have:!0,barcode:`7290107280761`},{id:`p61`,name:`קלין לכלים בניחוח לימון צהוב 1.5 ליטר`,cat:`A03`,loc:`A03-01`,sub:`נוזל כלים`,have:!0},{id:`p62`,name:`נוזל כלים קטן צהוב`,cat:`A03`,loc:`A03-01`,sub:`נוזל כלים`,have:!0},{id:`p63`,name:`נוזל כלים קטן ירוק`,cat:`A03`,loc:`A03-01`,sub:`נוזל כלים`,have:!0},{id:`p66`,name:`פיניש הברקה 800 מ״ל`,cat:`A03`,loc:`A03-02`,sub:`למדיח`,have:!0,barcode:`7290101865261`},{id:`p67`,name:`פיניש מלח למדיח 2 ק"ג`,cat:`A03`,loc:`A03-02`,sub:`למדיח`,have:!0,barcode:`8410104045111`},{id:`p68`,name:`פיניש פאוור 72 יח׳`,cat:`A03`,loc:`A03-02`,sub:`למדיח`,have:!0,barcode:`7290112005953`},{id:`p69`,name:`פיניש קוואנטום 15 טבליות`,cat:`A03`,loc:`A03-02`,sub:`למדיח`,have:!0,barcode:`8682539003749`},{id:`p70`,name:`פיניש קוואנטום 80 קפסולות`,cat:`A03`,loc:`A03-02`,sub:`למדיח`,have:!0,barcode:`7290112006530`},{id:`p73`,name:`אבקת כביסה 1.25 קלין`,cat:`A04`,loc:`A04-01`,sub:`ג'ל ואבקת כביסה`,have:!0,barcode:`7290012117091`},{id:`p74`,name:`אבקת כביסה אריאל 4.5 ק"ג`,cat:`A04`,loc:`A04-01`,sub:`ג'ל ואבקת כביסה`,have:!0,barcode:`8700216965668, 8700216965705`},{id:`p75`,name:`אבקת כביסה 5 ק"ג`,cat:`A04`,loc:`A04-01`,sub:`ג'ל ואבקת כביסה`,have:!0},{id:`p76`,name:`אבקת כביסה 7 קג`,cat:`A04`,loc:`A04-01`,sub:`ג'ל ואבקת כביסה`,have:!0},{id:`p77`,name:`אריאל טבליות כביסה 19 יח׳`,cat:`A04`,loc:`A04-01`,sub:`ג'ל ואבקת כביסה`,have:!1},{id:`p79`,name:`אריאל קפסולות 23 יח׳ בניחוח לינור`,cat:`A04`,loc:`A04-01`,sub:`ג'ל ואבקת כביסה`,have:!0,barcode:`8006540951903`},{id:`p80`,name:`אריאל טבליות כביסה+כדוריות לנור 41 יח׳`,cat:`A04`,loc:`A04-01`,sub:`ג'ל ואבקת כביסה`,have:!1},{id:`p81`,name:`אריאל טבליות גל כביסה 60`,cat:`A04`,loc:`A04-01`,sub:`ג'ל ואבקת כביסה`,have:!0,barcode:`8700216804288, 8700216803960`},{id:`p82`,name:`אריאל ג'ל כביסה 1.775 ליטר`,cat:`A04`,loc:`A04-01`,sub:`ג'ל ואבקת כביסה`,have:!1},{id:`p84`,name:`אריאל ג'ל כביסה 2.79L`,cat:`A04`,loc:`A04-01`,sub:`ג'ל ואבקת כביסה`,have:!1},{id:`p85`,name:`פרסיל גל ירוק 2.5 ליטר`,cat:`A04`,loc:`A04-01`,sub:`ג'ל ואבקת כביסה`,have:!0,barcode:`7290016509786`},{id:`p86`,name:`פרסיל גל קולור 2.5 ליטר`,cat:`A04`,loc:`A04-01`,sub:`ג'ל ואבקת כביסה`,have:!0,barcode:`7290016509809`},{id:`p87`,name:`מבשם כביסה בתרסיס`,cat:`A04`,loc:`A04-01`,sub:`ג'ל ואבקת כביסה`,have:!0},{id:`p89`,name:`בדין בייבי 2 ליטר`,cat:`A04`,loc:`A04-02`,sub:`מרכך כביסה`,have:!1,barcode:`7290000341071`},{id:`p90`,name:`בדין מרכך כביסה אקסטרא 960 מ״ל`,cat:`A04`,loc:`A04-02`,sub:`מרכך כביסה`,have:!1,barcode:`7290116536279, 7290116536316, 7290116536927, 7290116537207, 7290116536323, 7290116537191, 7290116536934, 7290116537214, 7290116538181, 7290116538174, 86831300649, 7290116536347, 7290116536262, 8683130064962`},{id:`p91`,name:`לנור מרכך כביסה 525ס2 מיל`,cat:`A04`,loc:`A04-02`,sub:`מרכך כביסה`,have:!1},{id:`p92`,name:`מרכך כביסה מרוכז קלין`,cat:`A04`,loc:`A04-02`,sub:`מרכך כביסה`,have:!0,barcode:`7290013268020`},{id:`p93`,name:`מרכך גדול - כחול`,cat:`A04`,loc:`A04-02`,sub:`מרכך כביסה`,have:!0,barcode:`7290011097004`},{id:`p94`,name:`קלין מרכך כביסה ורוד מלטף 4 ליטר`,cat:`A04`,loc:`A04-02`,sub:`מרכך כביסה`,have:!0},{id:`p95`,name:`Downy 13 tabs Bag`,cat:`A04`,loc:`A04-02`,sub:`מרכך כביסה`,have:!1},{id:`p96`,name:`Downy Laundry 2.2 L PHC`,cat:`A04`,loc:`A04-02`,sub:`מרכך כביסה`,have:!1},{id:`p97`,name:`Downy Zero 2.2 L`,cat:`A04`,loc:`A04-02`,sub:`מרכך כביסה`,have:!1},{id:`p98`,name:`Downy gel 1.9 L`,cat:`A04`,loc:`A04-02`,sub:`מרכך כביסה`,have:!1},{id:`p99`,name:`מרכך גדול - ורוד`,cat:`A04`,loc:`A04-02`,sub:`מרכך כביסה`,have:!0},{id:`p100`,name:`מרכך מרוכז - ורוד`,cat:`A04`,loc:`A04-02`,sub:`מרכך כביסה`,have:!0},{id:`p101`,name:`מרכך מרוכז - כחול`,cat:`A04`,loc:`A04-02`,sub:`מרכך כביסה`,have:!0},{id:`p104`,name:`סנו אוקסיג'ן מסיר כתמים מרסס 750`,cat:`A04`,loc:`A04-03`,sub:`מסירי כתמים`,have:!1,barcode:`7290005430602`},{id:`p105`,name:`סנו אוקסיג'ן 3 ליטר`,cat:`A04`,loc:`A04-03`,sub:`מסירי כתמים`,have:!1,barcode:`7290013268891`},{id:`p106`,name:`מסיר כל כתם`,cat:`A04`,loc:`A04-03`,sub:`מסירי כתמים`,have:!0,barcode:`7290011920722`},{id:`p107`,name:`מסיר כל כתם`,cat:`A04`,loc:`A04-03`,sub:`מסירי כתמים`,have:!0},{id:`p109`,name:`אטבי כביסה 50 יח׳ איכותי`,cat:`A04`,loc:`A04-04`,sub:`נלווים לכביסה`,have:!1,barcode:`7290016387391`},{id:`p110`,name:`בדין דפים למייבש- כחול 40 יח׳`,cat:`A04`,loc:`A04-04`,sub:`נלווים לכביסה`,have:!1,barcode:`7290116531779`},{id:`p111`,name:`דזיטול נוזל מחטא בגדים בכביסה 1.5 ליטר`,cat:`A04`,loc:`A04-04`,sub:`נלווים לכביסה`,have:!1,barcode:`3045206360807`},{id:`p112`,name:`כדוריות לכביסה 270 גרם - לנור`,cat:`A04`,loc:`A04-04`,sub:`נלווים לכביסה`,have:!0,barcode:`8700216708500, 8700216708623, 8700216708807, 8700216708388`},{id:`p116`,name:`מגבוני נייר טואלט -נופר`,cat:`A05`,loc:`A05-01`,sub:`נייר טואלט`,have:!1,barcode:`7290111341984`},{id:`p117`,name:`נייר טואלט ברבורים רוחב 10`,cat:`A05`,loc:`A05-01`,sub:`נייר טואלט`,have:!1,barcode:`7290000187938`},{id:`p118`,name:`נייר טואלט כפול - דובונים`,cat:`A05`,loc:`A05-01`,sub:`נייר טואלט`,have:!0,barcode:`7290000190853`},{id:`p120`,name:`מגבת נייר - זמיר`,cat:`A05`,loc:`A05-02`,sub:`מגבות נייר`,have:!0},{id:`p122`,name:`קלינקס בלסם טישו בקופסה 64 יח׳`,cat:`A05`,loc:`A05-03`,sub:`ממחטות`,have:!1,barcode:`5029053579504`},{id:`p123`,name:`קלינקס טישו 70 יח׳ סופט וואיט`,cat:`A05`,loc:`A05-03`,sub:`ממחטות`,have:!1,barcode:`5029053039688`},{id:`p124`,name:`קלינקס לושן - 3 שכבות,120 דף`,cat:`A05`,loc:`A05-03`,sub:`ממחטות`,have:!1,barcode:`36000516890`},{id:`p125`,name:`נייר טואלט לשבת - ארז`,cat:`A05`,loc:`A05-03`,sub:`ממחטות`,have:!0},{id:`p126`,name:`צץ רץ - רותם`,cat:`A05`,loc:`A05-03`,sub:`ממחטות`,have:!0},{id:`p127`,name:`נייר טישו כיס 10X10 דף - תלת שכבתי`,cat:`A05`,loc:`A05-03`,sub:`ממחטות`,have:!1,barcode:`7290020443762`},{id:`p128`,name:`ממחטות טישו - מורן`,cat:`A05`,loc:`A05-03`,sub:`ממחטות`,have:!0},{id:`p130`,name:`דלי מגבונים`,cat:`A05`,loc:`A05-04`,sub:`מגבונים לניקוי`,have:!0},{id:`p131`,name:`מגבונים לחים לתינוק`,cat:`A05`,loc:`A05-04`,sub:`מגבונים לניקוי`,have:!0},{id:`p132`,name:`מגבונים לניקוי רצפה`,cat:`A05`,loc:`A05-04`,sub:`מגבונים לניקוי`,have:!0},{id:`p133`,name:`מילוי לדלי מגבונים`,cat:`A05`,loc:`A05-04`,sub:`מגבונים לניקוי`,have:!0},{id:`p134`,name:`מגבוני מנקה הכל`,cat:`A05`,loc:`A05-04`,sub:`מגבונים לניקוי`,have:!0},{id:`p135`,name:`רביעיית חבילת מגבונים - דילוקס`,cat:`A05`,loc:`A05-04`,sub:`מגבונים לניקוי`,have:!0},{id:`p136`,name:`שלישיית מגבונים נישטף באסלה`,cat:`A05`,loc:`A05-04`,sub:`מגבונים לניקוי`,have:!0},{id:`p140`,name:`מזלג איכותי 100 יח׳ PP`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290011431341`},{id:`p141`,name:`סכין איכותי 100 יח׳ PP`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290011431365`},{id:`p142`,name:`כפות אמריקאי איכותי 100 יח׳ PP`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290102611904`},{id:`p143`,name:`100 מזלגות - אירוחית`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p144`,name:`כף PP גמישה פלסטיק חד פעמית`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p145`,name:`כפות צבעוני 192 יח׳`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7291025295653`},{id:`p146`,name:`מזלגות איכותיות קרם 120 יח_`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7291025295646`},{id:`p148`,name:`50 מזלגות - happy`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,barcode:`7290015008662`},{id:`p149`,name:`100 כפיות - אירוחית`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,barcode:`7290011431358`},{id:`p150`,name:`מזלגות`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p151`,name:`כף`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p152`,name:`כף ניצן`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p153`,name:`מזלג שקוף 10 יח׳`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p154`,name:`סכין שקוף ארוז 50 יח׳ סדרה 4`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290015008679`},{id:`p155`,name:`כפיות שקוף ארוז 50 יח׳ סדרה 4`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,barcode:`7290015008686`},{id:`p160`,name:`מזלג דימונד איכותי`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p161`,name:`כף מעוצב`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p163`,name:`מארז כפיות - DIAMOND`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p164`,name:`סט מזלגות - מיכל`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p165`,name:`סט מזלגות - ניצן`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p166`,name:`סט מזלגות - תדמור`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p167`,name:`סט כפות - מיכל`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p168`,name:`סט כפות - תדמור`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p169`,name:`סט כפיות - מיכל`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p170`,name:`צלחות 9' 1 קילו PP גדולות 66 יח׳ לבן`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290017969787`},{id:`p171`,name:`צלחות גדולות 1 קילו 66 יח׳ לבן PS`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290016102819`},{id:`p172`,name:`צלחות קטנות (שמנת)`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p173`,name:`צלחת 7 ארוז 100`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,barcode:`7290020253750`},{id:`p174`,name:`צלחת גדולה לבן`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,barcode:`7290018204207`},{id:`p175`,name:`סט צלחות ספירלה`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p176`,name:`סט צלחות פנינים (שקוף זהב / שקוף כסף) - DIAMOND`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p177`,name:`סט צלחות פנינים`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p187`,name:`צלחות גדול שקופות קריסטל 25 יח׳`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290016102697`},{id:`p188`,name:`צלחות ענק שקופות קריסטל 25 יח׳`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290016102680`},{id:`p189`,name:`צלחות קטן שקופות קריסטל 25 יח׳`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290016102703`},{id:`p191`,name:`ליפתניה אובלית מעוצבת`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p192`,name:`לפתניות שקופות קריסטל 25 יח׳`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290016102727, 7290017969091`},{id:`p193`,name:`ליפתניה (שמנת)`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p194`,name:`מרקיות 25 יח׳ PP אקו`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290017969084`},{id:`p195`,name:`מרקיה100 יח׳`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p196`,name:`מרקיה`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p197`,name:`מרקיה`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p198`,name:`מרקיות שקופות קריסטל 25 יח׳`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290016102710`},{id:`p199`,name:`סלטיות גדולות צבעוני לבן 10 יח׳`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290016898279`},{id:`p201`,name:`קערות אובליות - קטלוג`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p202`,name:`קעריות אובלי שקופות קריסטל 25 יח׳`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290016102734, 7290017969107`},{id:`p203`,name:`קערה עמוקה קרם`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p204`,name:`קינוחית פרח שקופה 20 יח׳`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290016102413`},{id:`p205`,name:`גביע 180cc מארז ג'מבו 30 יח׳ + מכסה PP`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290020253781`},{id:`p206`,name:`גביע 270cc מארז ג'מבו 30 יח׳ + מכסה PP`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290020253798`},{id:`p207`,name:`גביע 500cc מארז ג'מבו 30 יח׳ + מכסה PP`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290020253804`},{id:`p208`,name:`גביע 1000cc מארז ג'מבו 20 יח׳ + מכסה PP`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290020253828`},{id:`p209`,name:`גביע 1/4 אמריקאי ארוז 8`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290016102796`},{id:`p210`,name:`גביע 1/2 אמריקאי ארוז 6`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290106098282`},{id:`p211`,name:`גביע קילו אמריקאי ארוז 4`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290016102802`},{id:`p212`,name:`שרוול גביעים (500 סמ"ק) - 25 יח`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p213`,name:`שרוול מיכסים לגביע (500 סמ"ק) - 50 יח`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p214`,name:`שרוול כוסות קטנות לשתייה חמה`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p215`,name:`כוס נייר 8 OZ לשתיה חמה- 50 יח׳`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p216`,name:`שרוול כוסות נטורל 330 מ"ל`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p217`,name:`כוסות יהלום PET שקוף 40 יח׳`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290018204276`},{id:`p218`,name:`כוסות יהלום קרם 40 יח׳ PP`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290018204283`},{id:`p219`,name:`כוסות יהלום שקוף 40 יח׳ PP`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290020130471`},{id:`p220`,name:`כוס יהלום`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,barcode:`7290015641067`},{id:`p221`,name:`כוס ח.פ לשתיה קרה PP`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p222`,name:`שרוול כוסות לונג`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p223`,name:`כוסות חדש פלסטיק איכותי 180cc פסים 100 יח׳`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,barcode:`7290015008273`},{id:`p224`,name:`כוסות פלסטיק 220cc יהלומים 75 יח׳`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,barcode:`7290020130501`},{id:`p225`,name:`כוס קריסטל`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p226`,name:`כוס מרוקאית 5`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p227`,name:`כוס מרוקאית מעוטרות`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p229`,name:`כוסיות ליקר מרובעות 20 יח׳`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290015008365`},{id:`p230`,name:`כוסית קטנה שרוול 100`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p231`,name:`שרוול כוסות לשתייה חמה`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p232`,name:`שרוול כוסות לשתייה קלה`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p233`,name:`שרוול כוסות מרוקאיות מעוטרות`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p234`,name:`שרוול כוסות גדולות לשתייה חמה`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p235`,name:`כוס נייר 12 OZ לשתיה חמה-שרוול`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p236`,name:`מגש`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p238`,name:`מגש אובלי עמוק צבעוני לבן 12 יח׳`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290016102758`},{id:`p239`,name:`מגש אובלי צבעוני 25 יח׳ לבן`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290011431426`},{id:`p240`,name:`מגש אובלי עמוק שקופות קריסטל 12 יח׳`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290020253996`},{id:`p241`,name:`מגש אובלי שקופות קריסטל 12 יח׳`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290018935972`},{id:`p242`,name:`מיכל מלבני 1 ק' ארוז שלשות`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290011431532`},{id:`p243`,name:`מיכל מלבני 2 ק' ארוז שלשות`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290011431587`},{id:`p244`,name:`מיכל מרובע 3 ק' ארוז זוגות`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290011431570`},{id:`p245`,name:`פח שחור - 60 ליטר`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0},{id:`p246`,name:`קיסמי שיניים במלחיה עגולה (300 יח׳)`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!1,barcode:`7290014945418, 7290015008525`},{id:`p248`,name:`מפת ניילון בגליל 40מטר`,cat:`A06`,loc:`A06-02`,sub:`מפות ומפיות`,have:!1,barcode:`835811000143`},{id:`p249`,name:`גליל מפה 16 מ' לבן עם ראנר כסף`,cat:`A06`,loc:`A06-02`,sub:`מפות ומפיות`,have:!1,barcode:`7290014945579`},{id:`p250`,name:`גליל מפת אלבד 25 מטר`,cat:`A06`,loc:`A06-02`,sub:`מפות ומפיות`,have:!1,barcode:`7290014945029`},{id:`p251`,name:`מפה 15 מטר מוטבע 1.4 אורך`,cat:`A06`,loc:`A06-02`,sub:`מפות ומפיות`,have:!1,barcode:`7290018213162`},{id:`p252`,name:`מפה אל-בד 16 מטר מעוטר לבן זהב`,cat:`A06`,loc:`A06-02`,sub:`מפות ומפיות`,have:!1,barcode:`7290016102673`},{id:`p253`,name:`מפה חתוך פלנל מוטבעת 1.38X2.75 מ'`,cat:`A06`,loc:`A06-02`,sub:`מפות ומפיות`,have:!1},{id:`p254`,name:`מפה מהודרת מוטבעת (270X120) מעורב צבעים`,cat:`A06`,loc:`A06-02`,sub:`מפות ומפיות`,have:!1,barcode:`7290018213414`},{id:`p255`,name:`מפה מובלט חתוך נשם`,cat:`A06`,loc:`A06-02`,sub:`מפות ומפיות`,have:!1},{id:`p256`,name:`מפות שישיות שקוף עבה כתום 3X1.4 מ'`,cat:`A06`,loc:`A06-02`,sub:`מפות ומפיות`,have:!1,barcode:`7290011431860`},{id:`p257`,name:`מפות שמיניות שקוף עבה כתום 2.4X1.4 מ'`,cat:`A06`,loc:`A06-02`,sub:`מפות ומפיות`,have:!1,barcode:`7290011431853`},{id:`p258`,name:`מפות חד פעמיות שולחן`,cat:`A06`,loc:`A06-02`,sub:`מפות ומפיות`,have:!0},{id:`p259`,name:`גליל אלבד - שמיר`,cat:`A06`,loc:`A06-02`,sub:`מפות ומפיות`,have:!0,barcode:`835811004226`},{id:`p260`,name:`מפיות מודפסות תלת שכבתי`,cat:`A06`,loc:`A06-02`,sub:`מפות ומפיות`,have:!0,barcode:`7290018608685`},{id:`p261`,name:`מפיות צבעיוניות 3 שכבות ארוז 34- מוטבע`,cat:`A06`,loc:`A06-02`,sub:`מפות ומפיות`,have:!1},{id:`p262`,name:`מפיות צבעיוניות 3 שכבות ארוז 34- מוטבע -מזל טוב`,cat:`A06`,loc:`A06-02`,sub:`מפות ומפיות`,have:!1},{id:`p263`,name:`מפיות 80 יח׳ צבעוני מעורב`,cat:`A06`,loc:`A06-02`,sub:`מפות ומפיות`,have:!1,barcode:`7290019251439`},{id:`p267`,name:`רדיד אלומיניום`,cat:`A07`,loc:`A07-01`,sub:`רדיד אלומיניום`,have:!0},{id:`p268`,name:`דיאמונד רדיד אלומיניום 30*61 מטר`,cat:`A07`,loc:`A07-01`,sub:`רדיד אלומיניום`,have:!1,barcode:`7290002259664`},{id:`p269`,name:`דיאמונד רדיד אלומיניום עבה 45*7.6 מטר`,cat:`A07`,loc:`A07-01`,sub:`רדיד אלומיניום`,have:!1,barcode:`7290012938405`},{id:`p270`,name:`רדיד אלומיניום 200 מטר`,cat:`A07`,loc:`A07-01`,sub:`רדיד אלומיניום`,have:!1,barcode:`7290011431198`},{id:`p271`,name:`נייר כסף קצר זוגות`,cat:`A07`,loc:`A07-01`,sub:`רדיד אלומיניום`,have:!1,barcode:`7290015008075`},{id:`p273`,name:`תבנית אלומיניום בינונית D90 / R2 21×32, 5 יח׳`,cat:`A07`,loc:`A07-02`,sub:`תבניות אפייה`,have:!1,barcode:`7290113051386, 7290018608500`},{id:`p275`,name:`תבנית אלומיניום גדולה D105 / R31 26×33, 6 יח׳`,cat:`A07`,loc:`A07-02`,sub:`תבניות אפייה`,have:!1,barcode:`7290113051423, 7290018608494`},{id:`p278`,name:`תבנית אלומיניום עמוקה 8A / R64 19×26, 6 יח׳`,cat:`A07`,loc:`A07-02`,sub:`תבניות אפייה`,have:!1,barcode:`7290113051393, 7290018608517`},{id:`p279`,name:`תבניות אינגליש R88 מוצמדות נייר אפיה 4 יח׳`,cat:`A07`,loc:`A07-02`,sub:`תבניות אפייה`,have:!1,barcode:`7290018204405`},{id:`p280`,name:`אינגליש קייק 10 יח׳`,cat:`A07`,loc:`A07-02`,sub:`תבניות אפייה`,have:!0,barcode:`7290113051430, 7290018608531, 7290016898071`},{id:`p281`,name:`תבנית אלומיניום - אינגליש קייק`,cat:`A07`,loc:`A07-02`,sub:`תבניות אפייה`,have:!0},{id:`p282`,name:`תבנית אלומיניום ענק D210 / R99 33×40, 3 יח׳`,cat:`A07`,loc:`A07-02`,sub:`תבניות אפייה`,have:!1,barcode:`7290113051447, 7290018608487`},{id:`p283`,name:`דוגנס - מארז תבנית אלומ' D1 אמריקאי עמוק - 3 יח׳`,cat:`A07`,loc:`A07-02`,sub:`תבניות אפייה`,have:!1,barcode:`7290113052017`},{id:`p284`,name:`תבניות אלומיניום "לקוח" ארוז 3 יח׳ דגם DP200 פרימיום`,cat:`A07`,loc:`A07-02`,sub:`תבניות אפייה`,have:!1,barcode:`7290011431600`},{id:`p285`,name:`דוגנס - מארז תבנית אלומ' D2 רוסטר אמריקאי - 3 יח׳`,cat:`A07`,loc:`A07-02`,sub:`תבניות אפייה`,have:!1,barcode:`7290113052024`},{id:`p286`,name:`דוגנס - מארז תבנית אלומ' D3 גסטרונום ביתי - 3 יח׳`,cat:`A07`,loc:`A07-02`,sub:`תבניות אפייה`,have:!1,barcode:`7290113052031, 7290016898613`},{id:`p287`,name:`תבנית אלומיניום גדולה - 270`,cat:`A07`,loc:`A07-02`,sub:`תבניות אפייה`,have:!0},{id:`p288`,name:`מכסה תבנית אלומיניום גדולה - 270`,cat:`A07`,loc:`A07-02`,sub:`תבניות אפייה`,have:!0},{id:`p289`,name:`דוגנס - מארז תבנית אלומיניום 28 עגול (ארוז 4 יח׳)`,cat:`A07`,loc:`A07-02`,sub:`תבניות אפייה`,have:!1,barcode:`7290113051409`},{id:`p290`,name:`תבניות אלומיניום "לקוח" ארוז 5 יח׳ דגם DP100 פרימיום`,cat:`A07`,loc:`A07-02`,sub:`תבניות אפייה`,have:!1},{id:`p291`,name:`דוגנס - מארז תבנית אלומיניום (ארוז 10 יח׳) B8 17X23`,cat:`A07`,loc:`A07-02`,sub:`תבניות אפייה`,have:!1,barcode:`7290113051416`},{id:`p293`,name:`שאר תבניות אלומניום קליר`,cat:`A07`,loc:`A07-02`,sub:`תבניות אפייה`,have:!0},{id:`p294`,name:`מיכסים לתבניות 100 יח׳`,cat:`A07`,loc:`A07-02`,sub:`תבניות אפייה`,have:!0},{id:`p295`,name:`תבנית אלומיניום בינונית - 398`,cat:`A07`,loc:`A07-02`,sub:`תבניות אפייה`,have:!0},{id:`p296`,name:`שרוול קוקוט מאפינס`,cat:`A07`,loc:`A07-02`,sub:`תבניות אפייה`,have:!0},{id:`p298`,name:`שקית ואקום 50X70 L`,cat:`A07`,loc:`A07-03`,sub:`ניילון נצמד`,have:!1,barcode:`7290018929414`},{id:`p299`,name:`שקית ואקום 80X100 XL`,cat:`A07`,loc:`A07-03`,sub:`ניילון נצמד`,have:!1,barcode:`7290018929421`},{id:`p300`,name:`ניילון כיסוי למזון עם גומי L ארוז 30 יח׳`,cat:`A07`,loc:`A07-03`,sub:`ניילון נצמד`,have:!1,barcode:`7290019251644`},{id:`p301`,name:`ניילון כיסוי למזון עם גומי M ארוז 30 יח׳`,cat:`A07`,loc:`A07-03`,sub:`ניילון נצמד`,have:!1,barcode:`7290019251637`},{id:`p303`,name:`ניילון נצמד 150 מ' רוחב 30 ס"מ`,cat:`A07`,loc:`A07-03`,sub:`ניילון נצמד`,have:!0,barcode:`7290014945739, 7290015008136`},{id:`p304`,name:`שייני - זוג ניילון נצמד 30מ' רוחב 30ס"מ`,cat:`A07`,loc:`A07-03`,sub:`ניילון נצמד`,have:!1,barcode:`7290019627678, 7290016102512`},{id:`p305`,name:`ניילון נצמד 100 מטר 45 ס"מ + סכין חיתוך`,cat:`A07`,loc:`A07-03`,sub:`ניילון נצמד`,have:!1,barcode:`7290019375340`},{id:`p306`,name:`מארז ניילון ניצמד`,cat:`A07`,loc:`A07-03`,sub:`ניילון נצמד`,have:!0},{id:`p307`,name:`נילון ניצמד ארוז 3`,cat:`A07`,loc:`A07-03`,sub:`ניילון נצמד`,have:!0},{id:`p309`,name:`קלין שלישיית שקיות אוכל 18/25 בקופסא`,cat:`A07`,loc:`A07-04`,sub:`שקיות אוכל`,have:!0,barcode:`7290011920142`},{id:`p310`,name:`ניקול שקיות זיפר מארז משולב M+L`,cat:`A07`,loc:`A07-04`,sub:`שקיות אוכל`,have:!1,barcode:`7290111344565`},{id:`p311`,name:`ניקול שקיות מזון+ידיות קשירה א.לארג 200י - 7290000194837`,cat:`A07`,loc:`A07-04`,sub:`שקיות אוכל`,have:!1,barcode:`7290000194837`},{id:`p312`,name:`סושי שקיות אוכל נקשרות א.לארג 250 יח׳ - 7290108353006`,cat:`A07`,loc:`A07-04`,sub:`שקיות אוכל`,have:!1,barcode:`7290108353006`},{id:`p313`,name:`שקיות דאבל זיפר בגדלים M ו-L (16 יח׳)`,cat:`A07`,loc:`A07-04`,sub:`שקיות אוכל`,have:!1,barcode:`7290019627821`},{id:`p314`,name:`שקיות סליידר בגדלים M ו-L (16 יח׳)`,cat:`A07`,loc:`A07-04`,sub:`שקיות אוכל`,have:!1,barcode:`7290019627838`},{id:`p315`,name:`שקיות ריצ'רץ קטן 18X25 ס"מ 25 יח׳ L.D`,cat:`A07`,loc:`A07-04`,sub:`שקיות אוכל`,have:!1,barcode:`7290017969466`},{id:`p317`,name:`שקיות הקפאה רב שימושיות 35*25 (200 יח׳)`,cat:`A07`,loc:`A07-04`,sub:`שקיות אוכל`,have:!1,barcode:`7290018929803`},{id:`p324`,name:`שקיות צליה 12 יח׳ 25X38 ס"מ`,cat:`A07`,loc:`A07-05`,sub:`אריזה אחר`,have:!1,barcode:`7290015008631`},{id:`p325`,name:`שקיות נייר 12/32 לכריכים ארוכים (חצי בגט) 50 יח׳`,cat:`A07`,loc:`A07-05`,sub:`אריזה אחר`,have:!1,barcode:`7290020443182`},{id:`p326`,name:`שקיות ירוקות 77/90`,cat:`A07`,loc:`A07-05`,sub:`אריזה אחר`,have:!0},{id:`p327`,name:`ניילון לשולחן`,cat:`A07`,loc:`A07-05`,sub:`אריזה אחר`,have:!0},{id:`p328`,name:`סטרץ גלילית`,cat:`A07`,loc:`A07-05`,sub:`אריזה אחר`,have:!0},{id:`p329`,name:`גליל סטרץ 3 קילו`,cat:`A07`,loc:`A07-05`,sub:`אריזה אחר`,have:!0},{id:`p330`,name:`נייר לעטיפת כריכים בקופסא 30/40 100 יח׳`,cat:`A07`,loc:`A07-05`,sub:`אריזה אחר`,have:!1,barcode:`7290018204672`},{id:`p332`,name:`נייר אפייה סיליקון 33/52 ( S )`,cat:`A07`,loc:`A07-05`,sub:`אריזה אחר`,have:!0},{id:`p339`,name:`קלין שקיות אשפה LD 52/70 בגליל`,cat:`A08`,loc:`A08-01`,sub:`שקיות אשפה`,have:!0},{id:`p340`,name:`קלין שקיות אשפה LD 75/85 בגליל`,cat:`A08`,loc:`A08-01`,sub:`שקיות אשפה`,have:!0},{id:`p341`,name:`קלין שקיות אשפה LD 77/90 בגליל`,cat:`A08`,loc:`A08-01`,sub:`שקיות אשפה`,have:!0},{id:`p343`,name:`שקיות אשפתון חרצית`,cat:`A08`,loc:`A08-01`,sub:`שקיות אשפה`,have:!0},{id:`p344`,name:`שקיות אשפה עם ידיות נשלפות בקלות`,cat:`A08`,loc:`A08-01`,sub:`שקיות אשפה`,have:!0,barcode:`7290012801105`},{id:`p346`,name:`שקיות אשפה XXL שחור ניקול(לעשות בחברון )`,cat:`A08`,loc:`A08-01`,sub:`שקיות אשפה`,have:!1,barcode:`7290111344527`},{id:`p347`,name:`שקית אשפה יוצאת מהאמצע`,cat:`A08`,loc:`A08-01`,sub:`שקיות אשפה`,have:!1,barcode:`7290000295404`},{id:`p352`,name:`צמר פלדה 3 ק"ג`,cat:`A09`,loc:`A09-01`,sub:`ספוגים וקירצוף`,have:!0},{id:`p353`,name:`12 ממרקות ברזל 50 גרם`,cat:`A09`,loc:`A09-01`,sub:`ספוגים וקירצוף`,have:!1,barcode:`7290012931437`},{id:`p354`,name:`2 ממרקות ברזל 30 גרם`,cat:`A09`,loc:`A09-01`,sub:`ספוגים וקירצוף`,have:!1,barcode:`7290010711666`},{id:`p355`,name:`ממרקות`,cat:`A09`,loc:`A09-01`,sub:`ספוגים וקירצוף`,have:!0},{id:`p356`,name:`קלין כריות יפניות`,cat:`A09`,loc:`A09-01`,sub:`ספוגים וקירצוף`,have:!0,barcode:`7290011920098`},{id:`p357`,name:`3 כריות ברזל לקרצוף חזק`,cat:`A09`,loc:`A09-01`,sub:`ספוגים וקירצוף`,have:!1,barcode:`7290012931611`},{id:`p359`,name:`קלין כריות לקירצוף`,cat:`A09`,loc:`A09-01`,sub:`ספוגים וקירצוף`,have:!0},{id:`p361`,name:`ספוג הפלא קוביות`,cat:`A09`,loc:`A09-01`,sub:`ספוגים וקירצוף`,have:!0,barcode:`7290017969152`},{id:`p363`,name:`סקוטש אדום ברייט`,cat:`A09`,loc:`A09-01`,sub:`ספוגים וקירצוף`,have:!0},{id:`p367`,name:`כפפות ניטריל שחור ללא אבקה L`,cat:`A09`,loc:`A09-02`,sub:`כפפות`,have:!0,barcode:`7290113470958`},{id:`p368`,name:`כפפות גומי M צבע אחד`,cat:`A09`,loc:`A09-02`,sub:`כפפות`,have:!0},{id:`p369`,name:`כפפות אלוורה S`,cat:`A09`,loc:`A09-02`,sub:`כפפות`,have:!1,barcode:`6935673035612`},{id:`p371`,name:`כפפות משק בית רגילות`,cat:`A09`,loc:`A09-02`,sub:`כפפות`,have:!0},{id:`p373`,name:`כפפות ניטריל שחור ללא אבקה XL`,cat:`A09`,loc:`A09-02`,sub:`כפפות`,have:!0},{id:`p376`,name:`מטליות 9 יח׳ פרימיום`,cat:`A09`,loc:`A09-03`,sub:`מטליות`,have:!1,barcode:`7290016387353`},{id:`p377`,name:`שייני - גליל מטליות מיקרופייבר Daily Clean)30 יח׳)`,cat:`A09`,loc:`A09-03`,sub:`מטליות`,have:!1,barcode:`7290020173027`},{id:`p378`,name:`מטליות רב שימושיות 40 יח׳ בגליל 26X27`,cat:`A09`,loc:`A09-03`,sub:`מטליות`,have:!1,barcode:`7290018935828`},{id:`p383`,name:`מטליות רב פעמיות`,cat:`A09`,loc:`A09-03`,sub:`מטליות`,have:!0},{id:`p384`,name:`מטליות מיקרופייבר - קטן`,cat:`A09`,loc:`A09-03`,sub:`מטליות`,have:!0},{id:`p385`,name:`מטליות קלין רב שימושיות 1/9`,cat:`A09`,loc:`A09-03`,sub:`מטליות`,have:!0},{id:`p387`,name:`דלי מטליות לחות לרצפה`,cat:`A09`,loc:`A09-04`,sub:`מטליות רצפה`,have:!0},{id:`p388`,name:`מטליות מיקרופייבר - גדול`,cat:`A09`,loc:`A09-04`,sub:`מטליות רצפה`,have:!0},{id:`p389`,name:`ניקול מטליות רצפה 3 יח׳`,cat:`A09`,loc:`A09-04`,sub:`מטליות רצפה`,have:!1,barcode:`7290000193076`},{id:`p391`,name:`3 מטליות רב שימושיות Classic`,cat:`A09`,loc:`A09-04`,sub:`מטליות רצפה`,have:!1,barcode:`7290000599304`},{id:`p392`,name:`סחבה 50X70 ס"מ זוגות איכותי`,cat:`A09`,loc:`A09-04`,sub:`מטליות רצפה`,have:!1,barcode:`7290017470009`},{id:`p394`,name:`מגב אלומיניום ללא הברגה - 40 ס"מ`,cat:`A09`,loc:`A09-05`,sub:`מטאטאים ומגבים`,have:!0},{id:`p395`,name:`מגב אלומיניום ללא הברגה - 60 ס"מ`,cat:`A09`,loc:`A09-05`,sub:`מטאטאים ומגבים`,have:!0},{id:`p398`,name:`מגב לשיש`,cat:`A09`,loc:`A09-05`,sub:`מטאטאים ומגבים`,have:!0},{id:`p399`,name:`מגב סיליקון להב`,cat:`A09`,loc:`A09-05`,sub:`מטאטאים ומגבים`,have:!0},{id:`p400`,name:`מגב פלסטיק עם הברגה - 40 ס"מ`,cat:`A09`,loc:`A09-05`,sub:`מטאטאים ומגבים`,have:!0},{id:`p401`,name:`מגב פלסטיק עם הברגה - 40 ס"מ`,cat:`A09`,loc:`A09-05`,sub:`מטאטאים ומגבים`,have:!0},{id:`p402`,name:`מגב קלינג CLING עם תפסן (40 ס"מ)`,cat:`A09`,loc:`A09-05`,sub:`מטאטאים ומגבים`,have:!1,barcode:`7290017682617`},{id:`p403`,name:`מגב קלינג CLING עם תפסן (50 ס"מ)`,cat:`A09`,loc:`A09-05`,sub:`מטאטאים ומגבים`,have:!1,barcode:`7290017682624`},{id:`p404`,name:`מגב קליפס 60 ס"מ אחת שתיים`,cat:`A09`,loc:`A09-05`,sub:`מטאטאים ומגבים`,have:!1,barcode:`7290018204436`},{id:`p405`,name:`מגב המילניום - 60 ס"מ`,cat:`A09`,loc:`A09-05`,sub:`מטאטאים ומגבים`,have:!0},{id:`p406`,name:`מטאטא כביש`,cat:`A09`,loc:`A09-05`,sub:`מטאטאים ומגבים`,have:!0},{id:`p410`,name:`מטאטא סינטטי`,cat:`A09`,loc:`A09-05`,sub:`מטאטאים ומגבים`,have:!0},{id:`p411`,name:`מקל עץ 1.5 מטר עם הברגה`,cat:`A09`,loc:`A09-05`,sub:`מטאטאים ומגבים`,have:!0},{id:`p412`,name:`יעה יפני עם מקל`,cat:`A09`,loc:`A09-05`,sub:`מטאטאים ומגבים`,have:!0},{id:`p413`,name:`יעה עשפה`,cat:`A09`,loc:`A09-05`,sub:`מטאטאים ומגבים`,have:!0},{id:`p415`,name:`מגבת נייר - זמיר`,cat:`A09`,loc:`A09-06`,sub:`כלי ניקוי`,have:!0},{id:`p416`,name:`ספוג הפלא מארז 6יח`,cat:`A09`,loc:`A09-06`,sub:`כלי ניקוי`,have:!0},{id:`p417`,name:`שלישיית ספוגי רחצה`,cat:`A09`,loc:`A09-06`,sub:`כלי ניקוי`,have:!0},{id:`p418`,name:`דלי לשטיפה`,cat:`A09`,loc:`A09-06`,sub:`כלי ניקוי`,have:!0},{id:`p420`,name:`מגבת צבעונית`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p421`,name:`מגבות בריכה ריינבו - 5 יח`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p422`,name:`מגבת בריכה בודדת - סקיי`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p423`,name:`מגבת בריכה ריינבו - Welspun soft`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p424`,name:`מגבות צבעוניות - 5 יח`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p425`,name:`מגבות ציבעוניות 5 יח`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p426`,name:`מגבת צבעונית 1 יח`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p427`,name:`מגבת צבעונית בודדת`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p428`,name:`מגבת צבעונית יחידה`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p429`,name:`מגבת פנים`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p430`,name:`מגבת פנים 6 יח 50/70`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p431`,name:`Welspun soft מגבת רחצה 68/140(5)`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p432`,name:`מגבת רחצה 68/140 - Welspun soft`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p433`,name:`מגבת רחצה 98/140 - Welspun elite`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p434`,name:`מגבת רחצה 140/98`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p435`,name:`סופר מגבת לניקוי כללי`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p436`,name:`Welspun soft מגבת ידיים 30/30 (12)`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p437`,name:`מגבות 30/30 - 12 יח`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p438`,name:`מגבת 30/30 בודד`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p439`,name:`מגבת ידיים 30/30 - Welspun soft`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p440`,name:`מגבות 50/70 - 6 יח`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p441`,name:`מגבת 50\\70`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p442`,name:`מגבת פנים 50/70 - Welspun soft`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p443`,name:`מגבות 68/140 - 5 יח`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p444`,name:`מגבת בודדת 68/140`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p445`,name:`מגבת 6יח70\\50`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p446`,name:`מגבות 98/140 - 4 יח`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p447`,name:`מגבת בודדת 98/140`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p448`,name:`קלין מגבוני חיטוי`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0},{id:`p451`,name:`איירוויק מקלות ריחניים בניחוח כביסה 30 מ״ל`,cat:`A10`,loc:`A10-01`,sub:`מטהרי אויר`,have:!1,barcode:`5011417547885`},{id:`p452`,name:`יעקובי מטהר אוויר משב הכותנה`,cat:`A10`,loc:`A10-01`,sub:`מטהרי אויר`,have:!1,barcode:`8697659225186`},{id:`p453`,name:`מבשם אויר ובדים לבנדר מרגיע Lavender (250 מ״ל)`,cat:`A10`,loc:`A10-01`,sub:`מטהרי אויר`,have:!1,barcode:`7290017682983`},{id:`p454`,name:`מטהר אויר בניחוח אוקיאנוס`,cat:`A10`,loc:`A10-01`,sub:`מטהרי אויר`,have:!0},{id:`p455`,name:`מטהר אויר בניחוח לימון`,cat:`A10`,loc:`A10-01`,sub:`מטהרי אויר`,have:!0},{id:`p456`,name:`סנו מיסט מפיץ ריח חשמלי מטהר אוויר מכשיר לבן`,cat:`A10`,loc:`A10-01`,sub:`מטהרי אויר`,have:!1,barcode:`7290108358674`},{id:`p457`,name:`סנו מיסט מפיץ ריח חשמלי מטהר אוויר מכשיר שחור`,cat:`A10`,loc:`A10-01`,sub:`מטהרי אויר`,have:!1,barcode:`7290108356434`},{id:`p462`,name:`סנומט 30 טבליות`,cat:`A11`,loc:`A11-01`,sub:`קוטלי חרקים`,have:!1,barcode:`7290000288291`},{id:`p468`,name:`דוחה יתושים`,cat:`A11`,loc:`A11-01`,sub:`קוטלי חרקים`,have:!0},{id:`p469`,name:`דוחה יתושים - novo`,cat:`A11`,loc:`A11-01`,sub:`קוטלי חרקים`,have:!0},{id:`p477`,name:`תרסיס דוחה יתושים`,cat:`A11`,loc:`A11-01`,sub:`קוטלי חרקים`,have:!0},{id:`p487`,name:`קוטל חרקים`,cat:`A11`,loc:`A11-01`,sub:`קוטלי חרקים`,have:!0},{id:`p488`,name:`קוטל חרקים מעופפים ז-אפס 4`,cat:`A11`,loc:`A11-01`,sub:`קוטלי חרקים`,have:!0},{id:`p489`,name:`קיי 300 תרסיס משמיד זוחלים`,cat:`A11`,loc:`A11-01`,sub:`קוטלי חרקים`,have:!1,barcode:`7290000288352`},{id:`p492`,name:`מארז נר נשמה`,cat:`A12`,loc:`A12-01`,sub:`נרות וגפרורים`,have:!1,barcode:`7291025178345`},{id:`p493`,name:`נר זיכרון 9 ימים יחידה`,cat:`A12`,loc:`A12-01`,sub:`נרות וגפרורים`,have:!1,barcode:`44164369962`},{id:`p494`,name:`נר נשמה`,cat:`A12`,loc:`A12-01`,sub:`נרות וגפרורים`,have:!0},{id:`p495`,name:`נר נשמה 24 שעות בפחית-אני משלם -0.81`,cat:`A12`,loc:`A12-01`,sub:`נרות וגפרורים`,have:!1,barcode:`7290019627692, 7290015008020`},{id:`p496`,name:`נר נשמה 48-`,cat:`A12`,loc:`A12-01`,sub:`נרות וגפרורים`,have:!0},{id:`p497`,name:`נר נשמה 72`,cat:`A12`,loc:`A12-01`,sub:`נרות וגפרורים`,have:!0},{id:`p500`,name:`נרות חימום כ-8 שעות בפח 30 יח׳- חזק`,cat:`A12`,loc:`A12-01`,sub:`נרות וגפרורים`,have:!1,barcode:`7290019375562`},{id:`p501`,name:`נרות חימום כ-8 שעות בפלסטיק 30 יח׳-חזק`,cat:`A12`,loc:`A12-01`,sub:`נרות וגפרורים`,have:!1,barcode:`7290019375555`},{id:`p502`,name:`נרות חימום בפלסטיק 40 יח׳ 4 שעות -חזק`,cat:`A12`,loc:`A12-01`,sub:`נרות וגפרורים`,have:!1,barcode:`7290019375548`},{id:`p503`,name:`נרית קלין בשקית 50 יח׳ - 20 חבילות במארז`,cat:`A12`,loc:`A12-01`,sub:`נרות וגפרורים`,have:!0},{id:`p513`,name:`דורסל סימפלי שמניות AA`,cat:`A12`,loc:`A12-02`,sub:`סוללות`,have:!1,barcode:`5000394002272`},{id:`p514`,name:`ורטא סוללת אלקליין 10 יח׳ - 4008496884896`,cat:`A12`,loc:`A12-02`,sub:`סוללות`,have:!1,barcode:`4008496884896`},{id:`p515`,name:`סוללה AA 1.5V רביעיות אלקליין`,cat:`A12`,loc:`A12-02`,sub:`סוללות`,have:!1,barcode:`7290018608692`},{id:`p516`,name:`סוללה AAA 1.5V אלקליין רביעיות`,cat:`A12`,loc:`A12-02`,sub:`סוללות`,have:!1,barcode:`7290018608708`},{id:`p517`,name:`סוללה מארז מיקס AA ארוז 8 יח׳ + AAA ארוז 4 יח׳ 1.5V אלקליין`,cat:`A12`,loc:`A12-02`,sub:`סוללות`,have:!1,barcode:`7290019375234`},{id:`p522`,name:`מדליק פחם`,cat:`A12`,loc:`A12-03`,sub:`ציוד למנגל`,have:!0},{id:`p523`,name:`מנגל`,cat:`A12`,loc:`A12-03`,sub:`ציוד למנגל`,have:!0},{id:`p524`,name:`פחם`,cat:`A12`,loc:`A12-03`,sub:`ציוד למנגל`,have:!0},{id:`p525`,name:`פחם הדרים`,cat:`A12`,loc:`A12-03`,sub:`ציוד למנגל`,have:!0},{id:`p528`,name:`שיפודים במבוק יקיטורי 15 ס"מ 3/9 מ"מ 100 יח׳ (2X25)`,cat:`A12`,loc:`A12-03`,sub:`ציוד למנגל`,have:!1,barcode:`7290018204566`},{id:`p529`,name:`שמרדפים`,cat:`A12`,loc:`A12-03`,sub:`ציוד למנגל`,have:!0},{id:`p533`,name:`TOP 501 שמפו ריחני לשיער 4 ק"ג-1`,cat:`B01`,loc:`B01-01`,sub:`שמפו`,have:!0},{id:`p534`,name:`אלביב גליקוליק גלוס שמפו 500 מ״ל`,cat:`B01`,loc:`B01-01`,sub:`שמפו`,have:!1,barcode:`3600524230456`},{id:`p535`,name:`דאב שמפו 2 ב 1 יום יום 400 EUמל`,cat:`B01`,loc:`B01-01`,sub:`שמפו`,have:!1,barcode:`8712561384704`},{id:`p536`,name:`דאב שמפו יום יום 400 EUמל`,cat:`B01`,loc:`B01-01`,sub:`שמפו`,have:!1,barcode:`8712561384841`},{id:`p537`,name:`דאב שמפו שיקום אינטנסיב 400 EUמל`,cat:`B01`,loc:`B01-01`,sub:`שמפו`,have:!1,barcode:`8712561488280`},{id:`p538`,name:`הוואי שמפו לשיער רגיל 700 מ״ל - 7290117860045`,cat:`B01`,loc:`B01-01`,sub:`שמפו`,have:!1,barcode:`7290117860045`},{id:`p541`,name:`נטורל פורמולה קרטין אינטנס שמפו 400 מ״ל`,cat:`B01`,loc:`B01-01`,sub:`שמפו`,have:!1,barcode:`7290104961878`},{id:`p542`,name:`נטורל פורמולה שמפו שמן קיק 400 מ״ל`,cat:`B01`,loc:`B01-01`,sub:`שמפו`,have:!1,barcode:`7290104966453`},{id:`p546`,name:`פינוק 2 ב 1 שמפו יבש 700 מ״ל`,cat:`B01`,loc:`B01-01`,sub:`שמפו`,have:!1,barcode:`7290112492470`},{id:`p547`,name:`פינוק 2 ב-1 רגיל 700 מ״ל`,cat:`B01`,loc:`B01-01`,sub:`שמפו`,have:!1,barcode:`7290112492463`},{id:`p548`,name:`פינוק שמפו רגיל 700 מ״ל (כחול)`,cat:`B01`,loc:`B01-01`,sub:`שמפו`,have:!1,barcode:`7290112492449`},{id:`p549`,name:`פינוק שמפו שמן קוקוס 700 מ״ל - 7290112492500`,cat:`B01`,loc:`B01-01`,sub:`שמפו`,have:!1,barcode:`7290112492500`},{id:`p550`,name:`שמפו פינוק לשיער שמן מרוקאי 700 מ״ל | 700 מ״ל`,cat:`B01`,loc:`B01-01`,sub:`שמפו`,have:!1,barcode:`7290112492487`},{id:`p551`,name:`שמפו ותחליב רחצה 3 ב1 - פלמוליב MEN`,cat:`B01`,loc:`B01-01`,sub:`שמפו`,have:!0},{id:`p552`,name:`שמפו ותחליב רחצה 4 ב1 - פלמוליב MEN`,cat:`B01`,loc:`B01-01`,sub:`שמפו`,have:!0},{id:`p553`,name:`פנטן שמפו לחות מוגברת 600 מ״ל`,cat:`B01`,loc:`B01-01`,sub:`שמפו`,have:!1,barcode:`8700216421881`},{id:`p554`,name:`פנטן שמפו קלאסי 600 מ״ל`,cat:`B01`,loc:`B01-01`,sub:`שמפו`,have:!1,barcode:`8700216527941`},{id:`p557`,name:`שמפו לשיער אביב 2 יח׳`,cat:`B01`,loc:`B01-01`,sub:`שמפו`,have:!0},{id:`p558`,name:`שמפו - נובו`,cat:`B01`,loc:`B01-01`,sub:`שמפו`,have:!0},{id:`p560`,name:`אלביב גליקוליק גלוס מרכך 500 מ״ל`,cat:`B01`,loc:`B01-02`,sub:`מרכך`,have:!1,barcode:`3600524230180`},{id:`p566`,name:`פינוק מרכך 700 מ״ל שמן קוקוס`,cat:`B01`,loc:`B01-02`,sub:`מרכך`,have:!1,barcode:`7290112492579`},{id:`p567`,name:`פינוק מרכך לשיער יבש 700 מ״ל`,cat:`B01`,loc:`B01-02`,sub:`מרכך`,have:!1,barcode:`7290112492548`},{id:`p568`,name:`פינוק מרכך לשיער רגיל 700 מ״ל`,cat:`B01`,loc:`B01-02`,sub:`מרכך`,have:!1,barcode:`7290112492531`},{id:`p569`,name:`פינוק מרכך שמן מרוקאי 700 מ״ל`,cat:`B01`,loc:`B01-02`,sub:`מרכך`,have:!1,barcode:`7290112499448`},{id:`p574`,name:`הד&שולדרס 2 ב-1 הנוסחה הקלאסית 625 מ״ל`,cat:`B01`,loc:`B01-03`,sub:`נגד קשקשים`,have:!1,barcode:`8700216418492`},{id:`p575`,name:`הד&שולדרס מנטול שמפו 625 מ״ל`,cat:`B01`,loc:`B01-03`,sub:`נגד קשקשים`,have:!1,barcode:`8700216418287`},{id:`p576`,name:`הד&שולדרס שמפו הנוסחה הקלאסית 625 מ״ל`,cat:`B01`,loc:`B01-03`,sub:`נגד קשקשים`,have:!1,barcode:`8700216418300`},{id:`p577`,name:`הד&שולדרס שמפו למגע משי 625 מ״ל`,cat:`B01`,loc:`B01-03`,sub:`נגד קשקשים`,have:!1,barcode:`8700216593694`},{id:`p578`,name:`נ.פורמולה שמפו קרטין אינטנס למניעת קשקשים 400 מ״ל`,cat:`B01`,loc:`B01-03`,sub:`נגד קשקשים`,have:!1,barcode:`7290108355208`},{id:`p579`,name:`שולדרס שמפו 2ב-1 קלאסיק קלין 400 מ״ל`,cat:`B01`,loc:`B01-03`,sub:`נגד קשקשים`,have:!1,barcode:`8700216208154`},{id:`p580`,name:`שולדרס שמפו קלאסיק קלין 400 מ״ל`,cat:`B01`,loc:`B01-03`,sub:`נגד קשקשים`,have:!1,barcode:`4015600745882`},{id:`p585`,name:`ה&ש 2 ב-1 נוסחה הקלאסית 400 מלSW`,cat:`B01`,loc:`B01-05`,sub:`עיצוב וטיפול`,have:!1,barcode:`5011321333253`},{id:`p586`,name:`הד&שולדרס 2ב-1 1 ליטר`,cat:`B01`,loc:`B01-05`,sub:`עיצוב וטיפול`,have:!1,barcode:`8006540968499`},{id:`p587`,name:`נטורל פורמולה ק.לחות ועיצוב ירוק אלוורה`,cat:`B01`,loc:`B01-05`,sub:`עיצוב וטיפול`,have:!1,barcode:`7290003401376`},{id:`p590`,name:`סרקל מתיר קשרים 340 מ״ל`,cat:`B01`,loc:`B01-05`,sub:`עיצוב וטיפול`,have:!1,barcode:`7290019501381`},{id:`p594`,name:`פאנטן קרם לחות לתלתלים 300 מ״ל`,cat:`B01`,loc:`B01-05`,sub:`עיצוב וטיפול`,have:!1,barcode:`4084500065598`},{id:`p595`,name:`מסכת קרטין פנטן`,cat:`B01`,loc:`B01-05`,sub:`עיצוב וטיפול`,have:!0},{id:`p600`,name:`אקסלנס קרם 5 חום טבעי`,cat:`B01`,loc:`B01-06`,sub:`צבע לשיער`,have:!1,barcode:`5601036205589`},{id:`p601`,name:`פאלט שחור_ 1-0, סמי קיט`,cat:`B01`,loc:`B01-06`,sub:`צבע לשיער`,have:!1,barcode:`3838824193915`},{id:`p604`,name:`שלישיית סבוני אסלה`,cat:`B02`,loc:`B02-01`,sub:`תחליב רחצה`,have:!0,barcode:`7290014649033`},{id:`p605`,name:`דאב`,cat:`B02`,loc:`B02-01`,sub:`תחליב רחצה`,have:!0},{id:`p606`,name:`דאב סבון נוזלי 500 מ״ל`,cat:`B02`,loc:`B02-01`,sub:`תחליב רחצה`,have:!1,barcode:`8712561611183, 8712561594240`},{id:`p607`,name:`דאב תחליב רחצה 750 מ״ל`,cat:`B02`,loc:`B02-01`,sub:`תחליב רחצה`,have:!1,barcode:`8712561594608, 8712561611411, 8712561626286, 8710908326691`},{id:`p608`,name:`כיף תחליב רחצה 1.4 ליטר`,cat:`B02`,loc:`B02-01`,sub:`תחליב רחצה`,have:!1,barcode:`7290108356243, 7290108356250`},{id:`p609`,name:`כיף תחליב רחצה 700 מ״ל`,cat:`B02`,loc:`B02-01`,sub:`תחליב רחצה`,have:!1,barcode:`7290108356168, 7290108356489, 7290108356151, 7290108356137, 7290108356120, 7290108357691, 7290108358568`},{id:`p610`,name:`פינוק תחליב רחצה בניחוח ורדים לבנים 700 מ״ל`,cat:`B02`,loc:`B02-01`,sub:`תחליב רחצה`,have:!1,barcode:`7290116533117`},{id:`p611`,name:`פינוק תחליב רחצה ניחוח פינוק 700 מ״ל`,cat:`B02`,loc:`B02-01`,sub:`תחליב רחצה`,have:!1,barcode:`7290112492593`},{id:`p612`,name:`ג'ל רחצה - פלמוליב`,cat:`B02`,loc:`B02-01`,sub:`תחליב רחצה`,have:!0},{id:`p613`,name:`ג'ל רחצה - פלמוליב כתום`,cat:`B02`,loc:`B02-01`,sub:`תחליב רחצה`,have:!0},{id:`p614`,name:`פלמוליב`,cat:`B02`,loc:`B02-01`,sub:`תחליב רחצה`,have:!0},{id:`p619`,name:`כיף שלישייה סבון נוזלי 3X צבעוני`,cat:`B02`,loc:`B02-02`,sub:`סבון ידיים`,have:!1,barcode:`7290004731472`},{id:`p620`,name:`כיף סבון נוזלי 1 ליטר`,cat:`B02`,loc:`B02-02`,sub:`סבון ידיים`,have:!1,barcode:`7290005424403, 7290004731083, 7290108357899, 7290012823251`},{id:`p622`,name:`פלמוליב סבון ידיים 300 מ״ל`,cat:`B02`,loc:`B02-02`,sub:`סבון ידיים`,have:!1,barcode:`8718951561267, 8003520013026, 8003520013040, 7290107973038`},{id:`p626`,name:`סבון נוזלי ורוד 4 ק"ג - TOP`,cat:`B02`,loc:`B02-02`,sub:`סבון ידיים`,have:!0},{id:`p627`,name:`סבון נוזלי 4 קג`,cat:`B02`,loc:`B02-02`,sub:`סבון ידיים`,have:!0},{id:`p628`,name:`סבון נוזלי כליל 500 סמ"ק`,cat:`B02`,loc:`B02-02`,sub:`סבון ידיים`,have:!0},{id:`p630`,name:`דאב סבון מוצק 4X90 לבן`,cat:`B02`,loc:`B02-03`,sub:`סבון מוצק`,have:!1,barcode:`8720181201332`},{id:`p631`,name:`דאב סבון מוצק 4X90 קלאסי`,cat:`B02`,loc:`B02-03`,sub:`סבון מוצק`,have:!1,barcode:`8720182256850`},{id:`p641`,name:`פלמוליב סבון מוצק רביעייה ירוק זית`,cat:`B02`,loc:`B02-03`,sub:`סבון מוצק`,have:!1,barcode:`8850006491591`},{id:`p650`,name:`אקס ס.נוזלי 400 לגבר אפולו`,cat:`B02`,loc:`B02-04`,sub:`סבון לגבר`,have:!1,barcode:`8711700796712`},{id:`p651`,name:`אקס ס.נוזלי 400 לגבר בלאק`,cat:`B02`,loc:`B02-04`,sub:`סבון לגבר`,have:!1,barcode:`8710447284117`},{id:`p656`,name:`קרמה מן שמפו וג'ל רחצה מנטה 700 מ״ל`,cat:`B02`,loc:`B02-04`,sub:`סבון לגבר`,have:!1,barcode:`7290012117428`},{id:`p659`,name:`דאודוראנט ורוד - רקסונה`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!0,barcode:`8683130069783`},{id:`p660`,name:`דאודוראנט תכלת - רקסונה`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!0,barcode:`8683130069738`},{id:`p661`,name:`רקסונה דאו ספריי(א) ברייט בוקט 150 מ״ל`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!1,barcode:`7290116534152`},{id:`p663`,name:`רקסונה דאו ספריי(א)שאוור פרש 150 מ״ל`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!1,barcode:`8717163655764`},{id:`p666`,name:`רקסונה דאו רול און (א) אסאי 50 מ״ל`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!1,barcode:`59037606`},{id:`p667`,name:`רקסונה דאו רול און (א) קוקוס 50 מ״ל`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!1,barcode:`59034865`},{id:`p668`,name:`רקסונה דאו רול און אפליפטינג אנד פרש (א) 50 מ״ל`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!1,barcode:`59095576`},{id:`p675`,name:`דאב דאו ספריי טלקו (א) 150 מ״ל`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!1,barcode:`8720181291869`},{id:`p676`,name:`דאב דאו ספריי(א) איבן טון 150 מ״ל`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!1,barcode:`7290116533698`},{id:`p677`,name:`דאב דאו ספריי(א) אינוויזיבל קר 150 מ״ל`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!1,barcode:`7290116533674`},{id:`p678`,name:`דאב דאו ספריי(א) מלפפון תה ירוק 150 מ״ל`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!1,barcode:`8710447320655`},{id:`p679`,name:`דאב דאו ספריי(א)גו פרש מלפפון 150 מ״ל`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!1,barcode:`7290003806591`},{id:`p680`,name:`דאב דאו ספריי(א)טאלק סופט 150 מ״ל`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!1,barcode:`8720181045639`},{id:`p681`,name:`דאב דאו ספריי(א)קוקוס ויסמין 150 מ״ל`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!1,barcode:`8717163714850`},{id:`p682`,name:`דאב ספריי אוריגינל לאישה 150 מ״ל`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!1,barcode:`8720181046605`},{id:`p689`,name:`דאב דאו רול(א)פרש טאצ מלפפונים 50 מ״ל`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!1,barcode:`59096900`},{id:`p690`,name:`דאודורנט לאשה רולאון אורגינל דאב 50 מ״ל`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!1,barcode:`600987000064`},{id:`p691`,name:`דאב דאו סטיק(א)אורגינל כחול 50 גר`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!1,barcode:`4800888219534`},{id:`p692`,name:`דאב דאו סטיק(א)פרש טאצ ירוק 50 גר`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!1,barcode:`4800888219510`},{id:`p697`,name:`ניואה רול און לאישה דרמה קונטרול 50 מ״ל`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!1,barcode:`4006000175812`},{id:`p701`,name:`ניוואה דאו רול פארל אנד ביוטי אישה 50 מ״ל`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!1,barcode:`8999777010973`},{id:`p702`,name:`ניואה דאו סטיק בלאק אנד וויט לאישה 50 מ״ל`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!1,barcode:`42429401`},{id:`p706`,name:`קרליין דאו רול(א)נושם כתום סנרייז`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!1,barcode:`7290006788429`},{id:`p708`,name:`אקס דאו ספריי נשים אנרכי 150 מ״ל`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!1,barcode:`8717163647196`},{id:`p709`,name:`ליידי ספיד סטיק לאישה`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!0},{id:`p712`,name:`לידי ספיסדסטיק`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!0},{id:`p713`,name:`ליידיי ספיד סטיק`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!0},{id:`p715`,name:`רול רוקסנה cotton`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!0},{id:`p716`,name:`רול רוקסנה shower`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!0},{id:`p717`,name:`רול רוקסנה sport`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!0},{id:`p718`,name:`רול רקסונה flower`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!0},{id:`p721`,name:`רקסונה דאו רול (ג) קוואנטום דריי 50 מ״ל`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!1,barcode:`59095460`},{id:`p722`,name:`רקסונה דאו רול קובלט דריי (ג) 50 מ״ל`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!1,barcode:`59095446`},{id:`p723`,name:`דאודוראנט ורוד - רקסונה`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!0},{id:`p724`,name:`דאודוראנט כחול - רקסונה`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!0},{id:`p725`,name:`דאודוראנט תכלת - רקסונה`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!0},{id:`p726`,name:`דאודוראנט ורוד - רקסונה`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!0},{id:`p727`,name:`דאודוראנט כחול - רקסונה`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!0},{id:`p728`,name:`ספריי דאב`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!0},{id:`p729`,name:`דאב דאו ספריי (ג) קלין קומפורט 150 מ״ל`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!1,barcode:`7290116533841`},{id:`p730`,name:`רול דאב`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!0},{id:`p732`,name:`ניואה דאו ספריי(ג) בלאק&וויט אוריגינל`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!1,barcode:`4005900036483`},{id:`p734`,name:`רול ניוואה`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!0},{id:`p737`,name:`ניואה רול און לגבר דרמה קונטרול 50 מ״ל`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!1,barcode:`4006000176970`},{id:`p739`,name:`ניוואה דאו רול אינביזבל בלאק אנד וויט גבר 50 מ״ל`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!1,barcode:`8999777010881`},{id:`p740`,name:`ניוואה דאו רול דריי אימפקט גבר 50 מ״ל`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!1,barcode:`8999777007270`},{id:`p741`,name:`ניואה דאו סטיק בלאק אנד וויט לגבר 50 מ״ל`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!1,barcode:`9005800352244`},{id:`p742`,name:`אקס דאו ספריי(ג) גולד`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!1,barcode:`8717163647257`},{id:`p743`,name:`AXE דאו ספריי אינטנס לגבר 150 מ״ל`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!1,barcode:`8901030907951`},{id:`p744`,name:`AXE דאו ספריי גולד לגבר 150 מ״ל`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!1,barcode:`8901030907876`},{id:`p745`,name:`AXE דאו ספריי דארק לגבר 150 מ״ל`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!1,barcode:`8901030907852`},{id:`p747`,name:`AXE דאו ספריי פולס לגבר 150 מ״ל`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!1,barcode:`8901030907845`},{id:`p749`,name:`אקס דאו ספריי מאסק 150 מ״ל`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!1,barcode:`7791293048901`},{id:`p751`,name:`אקס ספריי גוף אייס ציל 150 מ״ל`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!1,barcode:`8717163647264`},{id:`p752`,name:`אקס ספריי גוף אפולו 150 מ״ל`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!1,barcode:`8720181043093`},{id:`p753`,name:`אקס ספריי גוף בלאק 150 מ״ל`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!1,barcode:`8717163647226`},{id:`p754`,name:`אקס פרמיום דאו ספריי אקווה 150 מ״ל`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!1,barcode:`8720181482748`},{id:`p755`,name:`אקס פרמיום דאו ספריי לבנדר 150 מ״ל`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!1,barcode:`8720181483219`},{id:`p756`,name:`אקס פרמיום דאו ספריי פטצולי סגול 150 מ״ל`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!1,barcode:`8720181640544`},{id:`p768`,name:`ג'ילט דאודורנט קליר גל ספורט 70 מ״ל`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!1,barcode:`8006540544143`},{id:`p771`,name:`גילט פאוור ראש דאודורנט קליר גל 70 מ״ל`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!1,barcode:`8006540544105`},{id:`p772`,name:`דאודורנט קליר ג'ילט קול וייב 70 מ״ל`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!1,barcode:`8006540544068`},{id:`p800`,name:`קולגייט משחת שיניים גל משפחתי 100 מ״ל`,cat:`B04`,loc:`B04-01`,sub:`משחות שיניים`,have:!1,barcode:`7290002730811`},{id:`p801`,name:`פרודונטקס אורגינל 75 מ״ל`,cat:`B04`,loc:`B04-01`,sub:`משחות שיניים`,have:!1,barcode:`7290016866650`},{id:`p802`,name:`סנסודיין דואל קר 75 מ״ל`,cat:`B04`,loc:`B04-01`,sub:`משחות שיניים`,have:!1,barcode:`7290005084355`},{id:`p803`,name:`סנסודיין שיקום והגנה מלבינה 75 מ״ל`,cat:`B04`,loc:`B04-01`,sub:`משחות שיניים`,have:!1,barcode:`7290014059436`},{id:`p804`,name:`קולגייט אופטיק וייט סגול 75 מ״ל`,cat:`B04`,loc:`B04-01`,sub:`משחות שיניים`,have:!1,barcode:`8718951675681`},{id:`p805`,name:`קולגייט משחת שיניים טוטאל פסים מרעננים 100 מ״ל`,cat:`B04`,loc:`B04-01`,sub:`משחות שיניים`,have:!1,barcode:`8718951689756`},{id:`p806`,name:`קולגייט משחת שיניים מקסימום קאוויטי פרוטקשן 100 מ״ל`,cat:`B04`,loc:`B04-01`,sub:`משחות שיניים`,have:!1,barcode:`6920354826191`},{id:`p807`,name:`מרידול משחת שיניים קלאסית לחניכיים 75 מ״ל`,cat:`B04`,loc:`B04-01`,sub:`משחות שיניים`,have:!1,barcode:`8718951579545`},{id:`p813`,name:`קולגייט מש . שיניים מקס פרש קול מינט כחול 100 מ״ל`,cat:`B04`,loc:`B04-01`,sub:`משחות שיניים`,have:!1,barcode:`8718951291010`},{id:`p814`,name:`קולגייט משחת שיניים סנסיטיב מולטי פרוטקשן 75 מ״ל (- כשל פ)`,cat:`B04`,loc:`B04-01`,sub:`משחות שיניים`,have:!1,barcode:`8718951030206`},{id:`p839`,name:`קולגייט 360 זוג מברשות`,cat:`B04`,loc:`B04-01`,sub:`משחות שיניים`,have:!1},{id:`p849`,name:`א.בי ויטליטי פרו מברשת חשמלית נטענת-שחור`,cat:`B04`,loc:`B04-02`,sub:`מברשות שיניים`,have:!1,barcode:`4210201427124`},{id:`p850`,name:`א.בי ויטליטי פרו מברשת חשמלית נטענת-כחול`,cat:`B04`,loc:`B04-02`,sub:`מברשות שיניים`,have:!1,barcode:`4210201446453`},{id:`p851`,name:`קולגייט מברשת שיניים אקסטרא קלין *4`,cat:`B04`,loc:`B04-02`,sub:`מברשות שיניים`,have:!1,barcode:`8714789177229`},{id:`p852`,name:`אורל בי ראש חשמלי פרו סנסיטיב 4 יח׳`,cat:`B04`,loc:`B04-02`,sub:`מברשות שיניים`,have:!1,barcode:`8006540847961`},{id:`p853`,name:`אורל בי מברשת שיניים חשמלית IO2 ורודה`,cat:`B04`,loc:`B04-02`,sub:`מברשות שיניים`,have:!1,barcode:`8700216611831`},{id:`p854`,name:`אורל בי פרו רבעיית 4 ראשים למברשת חשמלית לניקוי יסודי`,cat:`B04`,loc:`B04-02`,sub:`מברשות שיניים`,have:!1,barcode:`8006540846810`},{id:`p855`,name:`קולגייט מברשת שיניים 360 זוג (2 יח׳)`,cat:`B04`,loc:`B04-02`,sub:`מברשות שיניים`,have:!1,barcode:`6001067390015`},{id:`p856`,name:`אורל בי פרו מברשת שיניים חשמלית ילדים ספיידרמן`,cat:`B04`,loc:`B04-02`,sub:`מברשות שיניים`,have:!1,barcode:`8006540772928`},{id:`p857`,name:`אורל בי מברשת שיניים חשמלית IO3 כחולה`,cat:`B04`,loc:`B04-02`,sub:`מברשות שיניים`,have:!1,barcode:`8006540731024`},{id:`p858`,name:`אורל בי שישיית מברשות שיניים קלאסיק סופט`,cat:`B04`,loc:`B04-02`,sub:`מברשות שיניים`,have:!1,barcode:`4987176231543`},{id:`p859`,name:`קולגייט שלישיית מברשות שיניים אקסטרא קלין`,cat:`B04`,loc:`B04-02`,sub:`מברשות שיניים`,have:!1,barcode:`6001067024446`},{id:`p860`,name:`קולגייט זוג מברשות שיניים גנטל אולטרה סופט`,cat:`B04`,loc:`B04-02`,sub:`מברשות שיניים`,have:!1,barcode:`8901314598202`},{id:`p865`,name:`אורל בי שלישיית מברשות שיניים קידס אקסטרה סופט`,cat:`B04`,loc:`B04-02`,sub:`מברשות שיניים`,have:!1,barcode:`4987176226532`},{id:`p879`,name:`קולגייט מברשת שיניים אקסטרה קלין מדיום`,cat:`B04`,loc:`B04-02`,sub:`מברשות שיניים`,have:!1,barcode:`8901314307316`},{id:`p892`,name:`קולגייט מברשת שיניים ילדים 2-5`,cat:`B04`,loc:`B04-02`,sub:`מברשות שיניים`,have:!1,barcode:`6281001510406`},{id:`p904`,name:`מברשת שיניים  קולגייט 2יח`,cat:`B04`,loc:`B04-02`,sub:`מברשות שיניים`,have:!0},{id:`p906`,name:`מי פה ליסטרין 500 מ'ל קולמינט`,cat:`B04`,loc:`B04-03`,sub:`מי פה וחוט דנטלי`,have:!1,barcode:`7290008116541`},{id:`p907`,name:`תיאדנט מי פה ירוק פלואוריד`,cat:`B04`,loc:`B04-03`,sub:`מי פה וחוט דנטלי`,have:!1,barcode:`7290002768043`},{id:`p908`,name:`שטיפת פה ליסטרין קול מינט אריזה כפולה 500 * 2 מ״ל`,cat:`B04`,loc:`B04-03`,sub:`מי פה וחוט דנטלי`,have:!1,barcode:`8991111153186`},{id:`p909`,name:`סנסודיין מי פה 500 קול מינט`,cat:`B04`,loc:`B04-03`,sub:`מי פה וחוט דנטלי`,have:!1,barcode:`7290014901896`},{id:`p910`,name:`אורל בי חוט דנטלי עם שעוה מנטה 50 מטר`,cat:`B04`,loc:`B04-03`,sub:`מי פה וחוט דנטלי`,have:!1,barcode:`5010622005029`},{id:`p914`,name:`ליסטרין זירו קול מינט מילדר טייסט 500 מ״ל`,cat:`B04`,loc:`B04-03`,sub:`מי פה וחוט דנטלי`,have:!1,barcode:`3574660649895`},{id:`p918`,name:`אורל בי חוט דנטלי סופר פלוס לניקוי גשרים וכתרים`,cat:`B04`,loc:`B04-03`,sub:`מי פה וחוט דנטלי`,have:!1,barcode:`4103330017369`},{id:`p927`,name:`חוט דנטלי`,cat:`B04`,loc:`B04-03`,sub:`מי פה וחוט דנטלי`,have:!1},{id:`p931`,name:`משחת שיניים - סנסודיין`,cat:`B04`,loc:`B04-03`,sub:`מי פה וחוט דנטלי`,have:!0},{id:`p933`,name:`מי פה - קולגייט`,cat:`B04`,loc:`B04-03`,sub:`מי פה וחוט דנטלי`,have:!0},{id:`p937`,name:`גילט סכיני פיוזן מארז מוגדל 12 יח׳-זה מוצר גדול`,cat:`B05`,loc:`B05-01`,sub:`גילוח גברים`,have:!1,barcode:`8006540986141`},{id:`p938`,name:`גל סירייס לעור רגיש`,cat:`B05`,loc:`B05-01`,sub:`גילוח גברים`,have:!1,barcode:`7702018980819`},{id:`p939`,name:`ג'ילט פיוז'ן מארז 12 סכינים קטן`,cat:`B05`,loc:`B05-01`,sub:`גילוח גברים`,have:!1,barcode:`7702018441075`},{id:`p940`,name:`אדג' ג'ל כתום לעור רגיש 198גרם`,cat:`B05`,loc:`B05-01`,sub:`גילוח גברים`,have:!1,barcode:`7290000560540`},{id:`p943`,name:`ניואה גל גילוח לרגיש`,cat:`B05`,loc:`B05-01`,sub:`גילוח גברים`,have:!1,barcode:`4005808817405`},{id:`p944`,name:`ג'ילט סכיני גילוח פיוז'ן סטארט רביעייה`,cat:`B05`,loc:`B05-01`,sub:`גילוח גברים`,have:!1,barcode:`7702018578252`},{id:`p945`,name:`ג'ילט מכשיר פיוז'ן 5+ סכין`,cat:`B05`,loc:`B05-01`,sub:`גילוח גברים`,have:!1,barcode:`4987176282927`},{id:`p946`,name:`קצף גילוח קרמה דליקט 200 מ״ל`,cat:`B05`,loc:`B05-01`,sub:`גילוח גברים`,have:!1,barcode:`7290011765118`},{id:`p947`,name:`גילט גל גילוח סייריס מעושר 200 מ״ל`,cat:`B05`,loc:`B05-01`,sub:`גילוח גברים`,have:!1,barcode:`7702018980833`},{id:`p948`,name:`גילט מאך 3 להבים 4 יח׳`,cat:`B05`,loc:`B05-01`,sub:`גילוח גברים`,have:!1,barcode:`4987176300485`},{id:`p969`,name:`מכשיר גילוח 5 להבים - ג'ילט`,cat:`B05`,loc:`B05-01`,sub:`גילוח גברים`,have:!0},{id:`p971`,name:`גילט 5`,cat:`B05`,loc:`B05-01`,sub:`גילוח גברים`,have:!0},{id:`p972`,name:`ידית למכשיר גילט`,cat:`B05`,loc:`B05-01`,sub:`גילוח גברים`,have:!1},{id:`p973`,name:`סכיני גילוח גילט`,cat:`B05`,loc:`B05-01`,sub:`גילוח גברים`,have:!1},{id:`p982`,name:`אולד ספייס אפטר שייב לושן קפטאין 100 מ״ל`,cat:`B05`,loc:`B05-01`,sub:`גילוח גברים`,have:!1,barcode:`8001090978752`},{id:`p989`,name:`ונוס סכיני סווירל 6 יח׳`,cat:`B05`,loc:`B05-02`,sub:`גילוח נשים`,have:!1,barcode:`7702018401383`},{id:`p990`,name:`גילט מארז ונוס סווירל עם ידית +2 סכינים`,cat:`B05`,loc:`B05-02`,sub:`גילוח נשים`,have:!1,barcode:`8700216941013`},{id:`p991`,name:`גילט מארז ונוס תות ידית + 2+מתלה`,cat:`B05`,loc:`B05-02`,sub:`גילוח נשים`,have:!1,barcode:`8700216940955`},{id:`p992`,name:`ונוס סכיני גילוח סנסיטיב 6 יח׳`,cat:`B05`,loc:`B05-02`,sub:`גילוח נשים`,have:!1,barcode:`8700216179836`},{id:`p993`,name:`ונוס 6 סכיני גילוח פרוגלייד דובדבן`,cat:`B05`,loc:`B05-02`,sub:`גילוח נשים`,have:!1,barcode:`7702018296088`},{id:`p994`,name:`גילט ונוס סכיני גילוח למכשיר 4 יח׳`,cat:`B05`,loc:`B05-02`,sub:`גילוח נשים`,have:!1,barcode:`3014260262709`},{id:`p995`,name:`ונוס 6 סכיני גילוח קומפורט גלייד טרופיקל - 8700216673938`,cat:`B05`,loc:`B05-02`,sub:`גילוח נשים`,have:!1,barcode:`8700216673938`},{id:`p996`,name:`ונוס סווירל דלוקס סמוט ידית מכשיר+8 סכינ`,cat:`B05`,loc:`B05-02`,sub:`גילוח נשים`,have:!1,barcode:`8006540959589`},{id:`p998`,name:`VENUS SMOTTE מילוי סכין גילוח 3 להבים רב פעמי 4 יח׳`,cat:`B05`,loc:`B05-02`,sub:`גילוח נשים`,have:!1,barcode:`4987176179173`},{id:`p1018`,name:`שיק אקסטרים3 ס.גילוח לאישה 4 יח׳`,cat:`B05`,loc:`B05-03`,sub:`סכינים חד-פעמיים`,have:!1,barcode:`4891228430092`},{id:`p1019`,name:`סכיני גילוח עדינים במיוחד לשיער הפנים`,cat:`B05`,loc:`B05-03`,sub:`סכינים חד-פעמיים`,have:!1,barcode:`7291025264291`},{id:`p1020`,name:`סכין גילוח חד פעמי 5 להבי 2 יח׳ נשים`,cat:`B05`,loc:`B05-03`,sub:`סכינים חד-פעמיים`,have:!1,barcode:`7291025361051`},{id:`p1021`,name:`סכיני גילוח חדפ דו להבי 12 יח׳ לנשים`,cat:`B05`,loc:`B05-03`,sub:`סכינים חד-פעמיים`,have:!1,barcode:`7291025298326`},{id:`p1022`,name:`גילט בלו פלוס סכין גילוח 2 להבי 10 יח׳`,cat:`B05`,loc:`B05-03`,sub:`סכינים חד-פעמיים`,have:!1,barcode:`7702018468447`},{id:`p1023`,name:`גילט 2 2 להבים חד פעמי - 5 סכינים`,cat:`B05`,loc:`B05-03`,sub:`סכינים חד-פעמיים`,have:!1,barcode:`3014260287030`},{id:`p1024`,name:`סכיני סימפלי ונוס מארז 6 סכינים`,cat:`B05`,loc:`B05-03`,sub:`סכינים חד-פעמיים`,have:!1,barcode:`7702018070794`},{id:`p1048`,name:`ויט רצועות לפנים לעור רגיש 16 יח׳`,cat:`B05`,loc:`B05-04`,sub:`הסרת שיער`,have:!1,barcode:`7290112005991`},{id:`p1049`,name:`ויט רצועות לפנים לעור רגיש 40 יח׳`,cat:`B05`,loc:`B05-04`,sub:`הסרת שיער`,have:!1,barcode:`7290112006004`},{id:`p1050`,name:`קרם הסרת שיער לעור רגיש - אריזת חסכון`,cat:`B05`,loc:`B05-04`,sub:`הסרת שיער`,have:!1,barcode:`3059944021197`},{id:`p1051`,name:`רצועות שעווה לעור יבש`,cat:`B05`,loc:`B05-04`,sub:`הסרת שיער`,have:!1,barcode:`8410104511340`},{id:`p1052`,name:`ויט רצועות שעווה לעור רגיש`,cat:`B05`,loc:`B05-04`,sub:`הסרת שיער`,have:!1,barcode:`5997321770307`},{id:`p1053`,name:`VEET רצועות שעווה הסרת שיער מועשר בחמאת שיאה לעור רגיל 12 יח׳`,cat:`B05`,loc:`B05-04`,sub:`הסרת שיער`,have:!1,barcode:`4053700292455`},{id:`p1059`,name:`פדים להסרת איפור 3*120 יח׳`,cat:`B06`,loc:`B06-01`,sub:`ניקוי פנים`,have:!1,barcode:`7291025305932`},{id:`p1060`,name:`בלונס פדים להסרת איפור מארז 3 * 80 יח׳`,cat:`B06`,loc:`B06-01`,sub:`ניקוי פנים`,have:!1,barcode:`7290003387410`},{id:`p1063`,name:`גרנייה - מסיר איפור 2 ב-1`,cat:`B06`,loc:`B06-01`,sub:`ניקוי פנים`,have:!0,barcode:`3600541029323`},{id:`p1065`,name:`דאב תרחיץ פנים לכול סוגי העור 180 מ״ל`,cat:`B06`,loc:`B06-01`,sub:`ניקוי פנים`,have:!1,barcode:`7290112494832`},{id:`p1071`,name:`מגבונים לניקוי פנים ורוד / כחול`,cat:`B06`,loc:`B06-01`,sub:`ניקוי פנים`,have:!0},{id:`p1072`,name:`מגבונים לניקוי פנים ורוד`,cat:`B06`,loc:`B06-01`,sub:`ניקוי פנים`,have:!0},{id:`p1073`,name:`מגבונים לניקוי פנים כחול`,cat:`B06`,loc:`B06-01`,sub:`ניקוי פנים`,have:!0},{id:`p1074`,name:`מים מיסלריים`,cat:`B06`,loc:`B06-01`,sub:`ניקוי פנים`,have:!0},{id:`p1075`,name:`מים מיסלריים (דו פאזיים) - גרנייה`,cat:`B06`,loc:`B06-01`,sub:`ניקוי פנים`,have:!0},{id:`p1076`,name:`מים מיסלריים (ויטמין C) - גרנייה`,cat:`B06`,loc:`B06-01`,sub:`ניקוי פנים`,have:!0},{id:`p1077`,name:`מים מיסלריים (חומצה היאלורונית) - גרנייה`,cat:`B06`,loc:`B06-01`,sub:`ניקוי פנים`,have:!0},{id:`p1087`,name:`GARNIER מים מיסלריים לכל סוגי העור עם פחם פעיל 400 מ״ל`,cat:`B06`,loc:`B06-01`,sub:`ניקוי פנים`,have:!1,barcode:`3600542450218`},{id:`p1089`,name:`גילי לניקוי ניוואה`,cat:`B06`,loc:`B06-01`,sub:`ניקוי פנים`,have:!0},{id:`p1090`,name:`ניוואה גיל לניקוי`,cat:`B06`,loc:`B06-01`,sub:`ניקוי פנים`,have:!0},{id:`p1091`,name:`ניוואה מסיר איפור`,cat:`B06`,loc:`B06-01`,sub:`ניקוי פנים`,have:!0},{id:`p1092`,name:`תרחיץ פנים גרנייה`,cat:`B06`,loc:`B06-01`,sub:`ניקוי פנים`,have:!0},{id:`p1094`,name:`ניוואה קיו10 קרם יום מזין 50 מ״ל`,cat:`B06`,loc:`B06-02`,sub:`קרם פנים`,have:!1,barcode:`4005900661364`},{id:`p1095`,name:`לוריאל דרמו פעולה משולשת לילה`,cat:`B06`,loc:`B06-02`,sub:`קרם פנים`,have:!1,barcode:`3600521720219`},{id:`p1096`,name:`ג'ל פטרוליום - וזלין`,cat:`B06`,loc:`B06-02`,sub:`קרם פנים`,have:!0},{id:`p1097`,name:`ניוואה מים`,cat:`B06`,loc:`B06-02`,sub:`קרם פנים`,have:!0},{id:`p1098`,name:`ג'ל קרם לחות - ניוטרוגינה`,cat:`B06`,loc:`B06-02`,sub:`קרם פנים`,have:!0},{id:`p1099`,name:`גרנייה - קרם יום`,cat:`B06`,loc:`B06-02`,sub:`קרם פנים`,have:!0},{id:`p1100`,name:`קרם פנים ליום - ניוואה`,cat:`B06`,loc:`B06-02`,sub:`קרם פנים`,have:!0},{id:`p1101`,name:`קרם לחות - ניוואה`,cat:`B06`,loc:`B06-02`,sub:`קרם פנים`,have:!0},{id:`p1102`,name:`קרם לחות - וזלין ALOE VERA s/h`,cat:`B06`,loc:`B06-02`,sub:`קרם פנים`,have:!0},{id:`p1103`,name:`קרם לחות - וזלין JELLY e/h`,cat:`B06`,loc:`B06-02`,sub:`קרם פנים`,have:!0},{id:`p1104`,name:`קרם פנים - לוריאל`,cat:`B06`,loc:`B06-02`,sub:`קרם פנים`,have:!0},{id:`p1105`,name:`קרם פנים לילה`,cat:`B06`,loc:`B06-02`,sub:`קרם פנים`,have:!0},{id:`p1106`,name:`קרם פנים לילה - ניוואה`,cat:`B06`,loc:`B06-02`,sub:`קרם פנים`,have:!0},{id:`p1107`,name:`קרם פנים לצימצום קמטים - ניוואה`,cat:`B06`,loc:`B06-02`,sub:`קרם פנים`,have:!0},{id:`p1122`,name:`וזלין שפתון אוריגינל 10 גרם`,cat:`B06`,loc:`B06-03`,sub:`גוף, ידיים ושפתיים`,have:!1,barcode:`7290116532776`},{id:`p1123`,name:`ואזלין שפורפרת לשפתיים בגוון ורוד 10 גרם`,cat:`B06`,loc:`B06-03`,sub:`גוף, ידיים ושפתיים`,have:!1,barcode:`7290116532783`},{id:`p1127`,name:`וזלין גלוטא גלואו זוהר 200 מ״ל`,cat:`B06`,loc:`B06-03`,sub:`גוף, ידיים ושפתיים`,have:!1,barcode:`8720181698934`},{id:`p1128`,name:`ואזלין פטרוליום אלוורה 88 גרם`,cat:`B06`,loc:`B06-03`,sub:`גוף, ידיים ושפתיים`,have:!1,barcode:`7290116535333`},{id:`p1131`,name:`ואזלין צהוב ת.גוף 600 מ״ל`,cat:`B06`,loc:`B06-03`,sub:`גוף, ידיים ושפתיים`,have:!1,barcode:`305213079004`},{id:`p1132`,name:`ואזלין אלוורה ת.גוף 600 מ״ל`,cat:`B06`,loc:`B06-03`,sub:`גוף, ידיים ושפתיים`,have:!1,barcode:`7290112497505`},{id:`p1133`,name:`לבלו כחול בליסטר 5.5 מ״ל`,cat:`B06`,loc:`B06-03`,sub:`גוף, ידיים ושפתיים`,have:!1,barcode:`4005808366392`},{id:`p1138`,name:`ניואה קרם רב שימושי 250 מ״ל`,cat:`B06`,loc:`B06-03`,sub:`גוף, ידיים ושפתיים`,have:!1,barcode:`4005808801053`},{id:`p1139`,name:`תחליב גוף Body Love - דאב (400 מ"ל)`,cat:`B06`,loc:`B06-03`,sub:`גוף, ידיים ושפתיים`,have:!0},{id:`p1140`,name:`תחליב גוף Restoring Care - דאב (250 מ"ל)`,cat:`B06`,loc:`B06-03`,sub:`גוף, ידיים ושפתיים`,have:!0},{id:`p1141`,name:`תחליב גוף Intense Care - דאב (250 מ"ל)`,cat:`B06`,loc:`B06-03`,sub:`גוף, ידיים ושפתיים`,have:!0},{id:`p1163`,name:`ספריי הגנה 30`,cat:`B07`,loc:`B07-01`,sub:`הגנה מהשמש`,have:!0},{id:`p1164`,name:`ספריי הגנה 50`,cat:`B07`,loc:`B07-01`,sub:`הגנה מהשמש`,have:!0},{id:`p1167`,name:`אולוויז תחבושות דואו לילה בטוח אקסטרה 16`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!1,barcode:`8700216800778`},{id:`p1168`,name:`אולוויז תחבושות דואו לילה בטוח 18 יח׳`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!1,barcode:`8700216800723`},{id:`p1169`,name:`קוטקס טמפון עם מוליך נורמל 16 יח׳`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!1,barcode:`5029053535227`},{id:`p1170`,name:`אולווייז אולטרה אולטימט לילה דואו מידה 6 עם כנפיים 14 יח׳`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!1,barcode:`8700216213868`},{id:`p1171`,name:`אולווייז אולטרה פלטינום לילה 16 יח׳ מידה 3`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!1,barcode:`8001090899255`},{id:`p1172`,name:`אולווייז אולטרה פלטינום נורמל 24 יח׳`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!1,barcode:`8001090899194`},{id:`p1175`,name:`אולווייז אולטרה לילה בטוח 12 יח׳`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!1,barcode:`4015400612469`},{id:`p1176`,name:`אולוויז אולטרה לונג 18 יח׳`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!1,barcode:`8700216171380`},{id:`p1177`,name:`אולוויז אולטרה נורמל 20 יח׳`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!1,barcode:`8006540995839`},{id:`p1180`,name:`Always 16pc - S3 (6D)`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!0},{id:`p1181`,name:`Always 18pc - S2 (5D)`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!0},{id:`p1182`,name:`EveryDay 18pc - 31cm`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!0},{id:`p1183`,name:`תחבושות`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!0},{id:`p1184`,name:`תחבושות - אולוויז`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!0},{id:`p1185`,name:`תחבושות - לא פעיל`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!0},{id:`p1186`,name:`תחבושות 12`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!0},{id:`p1187`,name:`תחבושות 12 יח׳ - לא פעיל`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!0},{id:`p1188`,name:`תחבושות 20 יח׳`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!0},{id:`p1189`,name:`תחבושות 20 יח׳ - לא פעיל`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!0},{id:`p1190`,name:`תחבושות אלוויז`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!0},{id:`p1191`,name:`תחבושת`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!0},{id:`p1192`,name:`תחבושת 24 יח׳`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!0},{id:`p1218`,name:`קוטקס תחבושות עם כנפיים לונג רגיל 18 יח׳`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!0,barcode:`8691900174049`},{id:`p1224`,name:`קוטקס תחבושות עם כנפיים לילה 16 יח׳`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!1,barcode:`8691900174056, 5029053523446`},{id:`p1239`,name:`אולוויז מגני תחתון אקסטרה לונג 58 יח׳`,cat:`B08`,loc:`B08-02`,sub:`מגיני תחתון`,have:!1,barcode:`8006540806494`},{id:`p1240`,name:`אולוויז מגני תחתון לונג 68 יח׳`,cat:`B08`,loc:`B08-02`,sub:`מגיני תחתון`,have:!1,barcode:`4015400564454`},{id:`p1241`,name:`אולווייז מגן תחתון לונג ביגפק 52 יח׳`,cat:`B08`,loc:`B08-02`,sub:`מגיני תחתון`,have:!1,barcode:`4015400564324`},{id:`p1242`,name:`אולווייז מגן תחתון נורמל מגה-פק נורמל 80`,cat:`B08`,loc:`B08-02`,sub:`מגיני תחתון`,have:!1,barcode:`4015400746812`},{id:`p1243`,name:`אולווייז מגן תחתון לונג ללא בישום ביגפק 48 יח׳`,cat:`B08`,loc:`B08-02`,sub:`מגיני תחתון`,have:!1,barcode:`8006540688892`},{id:`p1244`,name:`אולווייז מגן תחתון נורמל ביגפק 60 יח׳`,cat:`B08`,loc:`B08-02`,sub:`מגיני תחתון`,have:!1,barcode:`4015400563747`},{id:`p1251`,name:`קרפרי מגן תחתון טנגה 56 יח׳ (' פלקסי אוורירי)`,cat:`B08`,loc:`B08-02`,sub:`מגיני תחתון`,have:!1,barcode:`3574661552576`},{id:`p1252`,name:`קרפרי מגן תחתון פלוס לארג 48 יח׳`,cat:`B08`,loc:`B08-02`,sub:`מגיני תחתון`,have:!1,barcode:`3574661487625`},{id:`p1267`,name:`דיפנד גזרה גבוה _תחתון לארג' נשים 16יח`,cat:`B08`,loc:`B08-03`,sub:`היגיינת מבוגרים`,have:!1,barcode:`7290016437423`},{id:`p1268`,name:`מכנסון סופג גזרתי XL אובר`,cat:`B08`,loc:`B08-03`,sub:`היגיינת מבוגרים`,have:!1,barcode:`7290000194141`},{id:`p1273`,name:`האגיס פרידום פלוס שלב 6 27 יח`,cat:`B09`,loc:`B09-01`,sub:`חיתולים`,have:!1,barcode:`7290000197678`},{id:`p1274`,name:`האגיס פרידום דריי שלב 5 32יח`,cat:`B09`,loc:`B09-01`,sub:`חיתולים`,have:!1,barcode:`7290000197548`},{id:`p1275`,name:`האגיס פרידום דריי חיתולים שלב +5 28 יח`,cat:`B09`,loc:`B09-01`,sub:`חיתולים`,have:!1,barcode:`7290111346538`},{id:`p1276`,name:`האגיס פרידום דריי שלב 4+ 36יח`,cat:`B09`,loc:`B09-01`,sub:`חיתולים`,have:!1,barcode:`7290000197463`},{id:`p1277`,name:`פמפרס פרימיום מידה5 24יח`,cat:`B09`,loc:`B09-01`,sub:`חיתולים`,have:!1,barcode:`8700216891103`},{id:`p1278`,name:`האגיס אקסטרה קר מידה 2 42 יח`,cat:`B09`,loc:`B09-01`,sub:`חיתולים`,have:!1,barcode:`7290000191225`},{id:`p1280`,name:`מגבוני האגיס דיילי קר לא מבושם 4*56`,cat:`B09`,loc:`B09-02`,sub:`מגבונים`,have:!1,barcode:`7290000195537`},{id:`p1281`,name:`מגבונים עם בישום 64 יח׳ ארוז 4`,cat:`B09`,loc:`B09-02`,sub:`מגבונים`,have:!1,barcode:`7290111344206`},{id:`p1282`,name:`מגבונים ללא בישום 64 יחדידות ארוז 4`,cat:`B09`,loc:`B09-02`,sub:`מגבונים`,have:!1,barcode:`7290014855458`},{id:`p1283`,name:`מגבונים לחים לתינוק - לוקס`,cat:`B09`,loc:`B09-02`,sub:`מגבונים`,have:!0},{id:`p1284`,name:`מגבונים לחים לתינוק`,cat:`B09`,loc:`B09-02`,sub:`מגבונים`,have:!0},{id:`p1286`,name:`משטחי החתלה מיקי מיני 10 יח`,cat:`B09`,loc:`B09-03`,sub:`טיפוח תינוק`,have:!1,barcode:`7291025370763`},{id:`p1287`,name:`קמיל בלו סנסיטיב אל סבון עדין לתינוק 1 ל`,cat:`B09`,loc:`B09-03`,sub:`טיפוח תינוק`,have:!1,barcode:`7290003026036`},{id:`p1288`,name:`בייבי פסטה - ויטאמד 120 גר`,cat:`B09`,loc:`B09-03`,sub:`טיפוח תינוק`,have:!1,barcode:`7290008084956`},{id:`p1289`,name:`קמיל בלו משפחתי`,cat:`B09`,loc:`B09-03`,sub:`טיפוח תינוק`,have:!1,barcode:`7290002515371`},{id:`p1290`,name:`קמיל בלו סנסיטיב שמפו אלדמע 1 ליטר`,cat:`B09`,loc:`B09-03`,sub:`טיפוח תינוק`,have:!1,barcode:`7290003026227`},{id:`p1292`,name:`האגיס משטחי החתלה`,cat:`B09`,loc:`B09-03`,sub:`טיפוח תינוק`,have:!1,barcode:`7290000194288`},{id:`p1298`,name:`שמן תינוקות`,cat:`B09`,loc:`B09-03`,sub:`טיפוח תינוק`,have:!0},{id:`p1302`,name:`בלונס צמרונים בקופסא זוג`,cat:`B10`,loc:`B10-01`,sub:`צמר גפן ומקלונים`,have:!1,barcode:`7290004078263`},{id:`p1303`,name:`מקלוני אוזניים עץ שקית 300 יח׳`,cat:`B10`,loc:`B10-01`,sub:`צמר גפן ומקלונים`,have:!1,barcode:`7291025363277, 7290015008433`},{id:`p1304`,name:`בלונס צמר גפן פרוס`,cat:`B10`,loc:`B10-01`,sub:`צמר גפן ומקלונים`,have:!1,barcode:`7290002730941`},{id:`p1311`,name:`אלכוג'ל 500 מ״ל`,cat:`B11`,loc:`B11-01`,sub:`פלסטרים וחיטוי`,have:!1,barcode:`7290016094695`},{id:`p1315`,name:`גל הגייני אלוורה וקמומיל 100 מ״ל - 7291025196578`,cat:`B11`,loc:`B11-01`,sub:`פלסטרים וחיטוי`,have:!1,barcode:`7291025196578`},{id:`p1323`,name:`נייר טואלט - ברבור`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,biz:`לפתיחה`},{id:`p1324`,name:`נייר טואלט - ברבור`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,biz:`לפתיחה`},{id:`p1325`,name:`מגבות נייר 1/6 גליל כפול ברבור`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,biz:`לפתיחה`},{id:`p1326`,name:`נייר סופג כפול - ROYAL / קלין`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,biz:`לפתיחה`},{id:`p1327`,name:`גליל קופה`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`לפתיחה`},{id:`p1328`,name:`דפי A4`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`לפתיחה`},{id:`p1329`,name:`רדיד אלומיניום`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,biz:`לפתיחה`},{id:`p1330`,name:`נייר סופרא 72`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`לפתיחה`},{id:`p1331`,name:`נייר אפייה סיליקון 33/52 ( S )`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`לפתיחה`},{id:`p1332`,name:`צץ רץ רותם 1/4000- 12 מארזים`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`לפתיחה`},{id:`p1333`,name:`צץ רץ רותם 1/4000- 12 מארזים`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`לפתיחה`},{id:`p1334`,name:`לובן ג'ל`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,biz:`לפתיחה`},{id:`p1335`,name:`לובן ללא בישום - 4 ל'`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,biz:`לפתיחה`},{id:`p1336`,name:`מסיר שומנים`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,biz:`לפתיחה`},{id:`p1337`,name:`תרסיס אקונומיקה`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,biz:`לפתיחה`},{id:`p1338`,name:`קלין שקיות אשפה LD ירוקות בגליל 52/70`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,biz:`לפתיחה`},{id:`p1339`,name:`קלין שקיות אשפה LD ירוקות בגליל 52/70`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,biz:`לפתיחה`},{id:`p1340`,name:`קלין שקיות אשפה LD ירוקות בגליל 52/70`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,biz:`לפתיחה`},{id:`p1341`,name:`קלין שקיות אשפה LD ירוקות בגליל 77/90`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,biz:`לפתיחה`},{id:`p1342`,name:`מפיות מודפסות תלת שכבתי`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`לפתיחה`},{id:`p1343`,name:`מפיות מודפסות תלת שכבתי`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`לפתיחה`},{id:`p1344`,name:`ניילון ניצמד 45 סמ`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,biz:`לפתיחה`},{id:`p1345`,name:`בקבוק מים`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,biz:`לפתיחה`},{id:`p1346`,name:`בקבוק סודה / שישיית סודה`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,biz:`לפתיחה`},{id:`p1347`,name:`סט מזלגות מהודר זהב ice`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`לפתיחה`},{id:`p1348`,name:`שקיות גופיה לבנות בכרית`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,biz:`לפתיחה`},{id:`p1349`,name:`שקיות גופיה צבעוניות בכרית`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,biz:`לפתיחה`},{id:`p1351`,name:`קלין שקיות אשפה LD 52/70 בגליל`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1352`,name:`קרטונים – 3 דמים מובילים`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1353`,name:`גביע רוטב צמוד מכסה 30`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1354`,name:`גביע רוטב צמוד מכסה 50`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1355`,name:`גביע מרק COMBO 24 + מכסה`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1356`,name:`כוס ח.פ לשתיה קרה PP`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1357`,name:`מכסה לגביע 50 יח`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1358`,name:`כוס ח.פ לשתיה קרה PP`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1359`,name:`מיכל מלבני 1400 + מכסה TE-48-RE`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1360`,name:`מיכל סלט SLR 375 (כפיר)`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1361`,name:`מיכל 4.5 LT45AK`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1362`,name:`מכסה לגביע 50 יח`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1363`,name:`קערה אובלית קטנה 6ב 9`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1364`,name:`מכסה לגביע 50 יח`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1365`,name:`קערה אובלית קטנה 6ב 9`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1366`,name:`קערה אובלית קטנה 6ב 9`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1367`,name:`מכסה לגביע 50 יח`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1368`,name:`קערה אובלית קטנה 6ב 9`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1369`,name:`מיני בר 80`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1370`,name:`מיני בר 100`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1371`,name:`תבנית 398 מלבנית משופרת-1/100 (9-9046)`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1372`,name:`מכסה לגביע 50 יח`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1373`,name:`תבניות אלומיניום באריזה בודדת`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1374`,name:`תבנית 398 מלבנית משופרת-1/100 (9-9046)`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1375`,name:`קרטון`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1376`,name:`קרטוניה להמבורגר חום מחורר (פייפר)`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1377`,name:`קרטוניה לצ'יפס קרפט (מטוגנים פריכים)`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1386`,name:`שקיות נייר`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1387`,name:`חמגשיות מחולקות`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1388`,name:`יריעות פוליאתילן`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`p1389`,name:`כפפות ניטריל שחור ללא אבקה M`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,biz:`בהמשך`},{id:`p1390`,name:`ניילון פצפץ`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!1,biz:`בהמשך`},{id:`s8`,name:`דלי מגבונים`,cat:`A01`,loc:`A01-01`,sub:`ניקוי רצפות`,have:!0,store:!0},{id:`s9`,name:`מנקה רצפות דוחה חרקים`,cat:`A01`,loc:`A01-01`,sub:`ניקוי רצפות`,have:!0,store:!0},{id:`s10`,name:`מנקה רצפות - אביב`,cat:`A01`,loc:`A01-01`,sub:`ניקוי רצפות`,have:!0,store:!0},{id:`s11`,name:`נוזל רצפות למכונת שטיפה`,cat:`A01`,loc:`A01-01`,sub:`ניקוי רצפות`,have:!0,store:!0},{id:`s12`,name:`מבריק ומבשם`,cat:`A01`,loc:`A01-01`,sub:`ניקוי רצפות`,have:!0,store:!0},{id:`s13`,name:`מנקה רצפות בניחוח מרכך - ורוד / כחול`,cat:`A01`,loc:`A01-01`,sub:`ניקוי רצפות`,have:!0,store:!0},{id:`s15`,name:`נוזל לניקוי רצפות - EXTRA`,cat:`A01`,loc:`A01-01`,sub:`ניקוי רצפות`,have:!0,store:!0},{id:`s16`,name:`מנקה רצפות - פרחי שדה`,cat:`A01`,loc:`A01-01`,sub:`ניקוי רצפות`,have:!0,store:!0},{id:`s17`,name:`ווקס לרצפה`,cat:`A01`,loc:`A01-01`,sub:`ניקוי רצפות`,have:!0,store:!0},{id:`s18`,name:`מנקה רצפות - פרחי גן עדן`,cat:`A01`,loc:`A01-01`,sub:`ניקוי רצפות`,have:!0,store:!0},{id:`s20`,name:`קלין מגבוני חיטוי`,cat:`A01`,loc:`A01-02`,sub:`ניקוי כללי ומרססים`,have:!0,store:!0},{id:`s21`,name:`מנקה הכל גדול`,cat:`A01`,loc:`A01-02`,sub:`ניקוי כללי ומרססים`,have:!0,store:!0},{id:`s22`,name:`נוזל לבישום וטיהור בניחוח בזוקה 1 ליטר`,cat:`A01`,loc:`A01-02`,sub:`ניקוי כללי ומרססים`,have:!0,store:!0},{id:`s23`,name:`נוזל לבישום וטיהור בניחוח אקזוטי 1 ליטר`,cat:`A01`,loc:`A01-02`,sub:`ניקוי כללי ומרססים`,have:!0,store:!0},{id:`s24`,name:`מנקה הכל בתרסיס`,cat:`A01`,loc:`A01-02`,sub:`ניקוי כללי ומרססים`,have:!0,store:!0},{id:`s32`,name:`צמד מנקה חלונות`,cat:`A01`,loc:`A01-04`,sub:`חלונות`,have:!0,store:!0},{id:`s37`,name:`מטהר אויר בניחוח לימון / אוקיאנוס`,cat:`A01`,loc:`A01-05`,sub:`ניקוי מיוחד`,have:!0,store:!0},{id:`s47`,name:`מחטא אסלות`,cat:`A02`,loc:`A02-02`,sub:`ניקוי אסלות`,have:!0,store:!0},{id:`s48`,name:`קלין מנקה ומחטא אסלות צהוב לימון`,cat:`A02`,loc:`A02-02`,sub:`ניקוי אסלות`,have:!0,store:!0},{id:`s604`,name:`שלישיית סבוני אסלה`,cat:`A02`,loc:`A02-02`,sub:`ניקוי אסלות`,have:!0,store:!0},{id:`s51`,name:`חומצה`,cat:`A02`,loc:`A02-03`,sub:`אמבטיה ואבנית`,have:!0,store:!0},{id:`s54`,name:`מסיר כל אבנית בתרסיס`,cat:`A02`,loc:`A02-03`,sub:`אמבטיה ואבנית`,have:!0,store:!0},{id:`s57`,name:`נוזל להדחת כלים ידנית 4 ק"ג`,cat:`A03`,loc:`A03-01`,sub:`נוזל כלים`,have:!0,store:!0},{id:`s58`,name:`משחת קלין`,cat:`A03`,loc:`A03-01`,sub:`נוזל כלים`,have:!0,store:!0},{id:`s59`,name:`נוזל כלים ברבור ירוק / צהוב`,cat:`A03`,loc:`A03-01`,sub:`נוזל כלים`,have:!0,store:!0},{id:`s62`,name:`נוזל כלים קטן צהוב`,cat:`A03`,loc:`A03-01`,sub:`נוזל כלים`,have:!0,store:!0},{id:`s63`,name:`נוזל כלים קטן ירוק`,cat:`A03`,loc:`A03-01`,sub:`נוזל כלים`,have:!0,store:!0},{id:`s76`,name:`אבקת כביסה 7 קג`,cat:`A04`,loc:`A04-01`,sub:`ג'ל ואבקת כביסה`,have:!0,store:!0},{id:`s81`,name:`אריאל טבליות גל כביסה 60`,cat:`A04`,loc:`A04-01`,sub:`ג'ל ואבקת כביסה`,have:!0,store:!0},{id:`s87`,name:`מבשם כביסה בתרסיס`,cat:`A04`,loc:`A04-01`,sub:`ג'ל ואבקת כביסה`,have:!0,store:!0},{id:`s93`,name:`מרכך גדול - כחול`,cat:`A04`,loc:`A04-02`,sub:`מרכך כביסה`,have:!0,store:!0},{id:`s99`,name:`מרכך גדול - ורוד`,cat:`A04`,loc:`A04-02`,sub:`מרכך כביסה`,have:!0,store:!0},{id:`s100`,name:`מרכך מרוכז - ורוד`,cat:`A04`,loc:`A04-02`,sub:`מרכך כביסה`,have:!0,store:!0},{id:`s101`,name:`מרכך מרוכז - כחול`,cat:`A04`,loc:`A04-02`,sub:`מרכך כביסה`,have:!0,store:!0},{id:`s106`,name:`מסיר כל כתם`,cat:`A04`,loc:`A04-03`,sub:`מסירי כתמים`,have:!0,store:!0},{id:`s112`,name:`כדוריות לכביסה 270 גרם - לנור`,cat:`A04`,loc:`A04-04`,sub:`נלווים לכביסה`,have:!0,store:!0},{id:`s118`,name:`נייר טואלט כפול - דובונים`,cat:`A05`,loc:`A05-01`,sub:`נייר טואלט`,have:!0,store:!0},{id:`s120`,name:`מגבת נייר - זמיר`,cat:`A05`,loc:`A05-02`,sub:`מגבות נייר`,have:!0,store:!0},{id:`s125`,name:`נייר טואלט לשבת - ארז`,cat:`A05`,loc:`A05-03`,sub:`ממחטות`,have:!0,store:!0},{id:`s126`,name:`צץ רץ - רותם`,cat:`A05`,loc:`A05-03`,sub:`ממחטות`,have:!0,store:!0},{id:`s128`,name:`ממחטות טישו - מורן`,cat:`A05`,loc:`A05-03`,sub:`ממחטות`,have:!0,store:!0},{id:`s130`,name:`דלי מגבונים`,cat:`A05`,loc:`A05-04`,sub:`מגבונים לניקוי`,have:!0,store:!0},{id:`s131`,name:`מגבונים לחים לתינוק`,cat:`A05`,loc:`A05-04`,sub:`מגבונים לניקוי`,have:!0,store:!0},{id:`s132`,name:`מגבונים לניקוי רצפה`,cat:`A05`,loc:`A05-04`,sub:`מגבונים לניקוי`,have:!0,store:!0},{id:`s133`,name:`מילוי לדלי מגבונים`,cat:`A05`,loc:`A05-04`,sub:`מגבונים לניקוי`,have:!0,store:!0},{id:`s134`,name:`מגבוני מנקה הכל`,cat:`A05`,loc:`A05-04`,sub:`מגבונים לניקוי`,have:!0,store:!0},{id:`s135`,name:`רביעיית חבילת מגבונים - דילוקס`,cat:`A05`,loc:`A05-04`,sub:`מגבונים לניקוי`,have:!0,store:!0},{id:`s435`,name:`סופר מגבת לניקוי כללי`,cat:`A05`,loc:`A05-04`,sub:`מגבונים לניקוי`,have:!0,store:!0},{id:`s448`,name:`קלין מגבוני חיטוי`,cat:`A05`,loc:`A05-04`,sub:`מגבונים לניקוי`,have:!0,store:!0},{id:`s143`,name:`100 מזלגות - אירוחית`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s148`,name:`50 מזלגות - happy`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s149`,name:`100 כפיות - אירוחית`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s163`,name:`מארז כפיות - DIAMOND`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s164`,name:`סט מזלגות - מיכל`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s165`,name:`סט מזלגות - ניצן`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s166`,name:`סט מזלגות - תדמור`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s167`,name:`סט כפות - מיכל`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s168`,name:`סט כפות - תדמור`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s169`,name:`סט כפיות - מיכל`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s172`,name:`צלחות קטנות (שמנת)`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s174`,name:`צלחת גדולה לבן`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s175`,name:`סט צלחות ספירלה`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s176`,name:`סט צלחות פנינים (שקוף זהב / שקוף כסף) - DIAMOND`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s177`,name:`סט צלחות פנינים`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s193`,name:`ליפתניה (שמנת)`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s196`,name:`מרקיה`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s201`,name:`קערות אובליות - קטלוג`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s212`,name:`שרוול גביעים (500 סמ"ק) - 25 יח`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s213`,name:`שרוול מיכסים לגביע (500 סמ"ק) - 50 יח`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s214`,name:`שרוול כוסות קטנות לשתייה חמה`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s216`,name:`שרוול כוסות נטורל 330 מ"ל`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s222`,name:`שרוול כוסות לונג`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s231`,name:`שרוול כוסות לשתייה חמה`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s232`,name:`שרוול כוסות לשתייה קלה`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s233`,name:`שרוול כוסות מרוקאיות מעוטרות`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s234`,name:`שרוול כוסות גדולות לשתייה חמה`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s236`,name:`מגש`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s245`,name:`פח שחור - 60 ליטר`,cat:`A06`,loc:`A06-01`,sub:`כלים חד-פעמיים`,have:!0,store:!0},{id:`s258`,name:`מפות חד פעמיות שולחן`,cat:`A06`,loc:`A06-02`,sub:`מפות ומפיות`,have:!0,store:!0},{id:`s259`,name:`גליל אלבד - שמיר`,cat:`A06`,loc:`A06-02`,sub:`מפות ומפיות`,have:!0,store:!0},{id:`s260`,name:`מפיות מודפסות תלת שכבתי`,cat:`A06`,loc:`A06-02`,sub:`מפות ומפיות`,have:!0,store:!0},{id:`s267`,name:`רדיד אלומיניום`,cat:`A07`,loc:`A07-01`,sub:`רדיד אלומיניום`,have:!0,store:!0},{id:`s281`,name:`תבנית אלומיניום - אינגליש קייק`,cat:`A07`,loc:`A07-02`,sub:`תבניות אפייה`,have:!0,store:!0},{id:`s287`,name:`תבנית אלומיניום גדולה - 270`,cat:`A07`,loc:`A07-02`,sub:`תבניות אפייה`,have:!0,store:!0},{id:`s288`,name:`מכסה תבנית אלומיניום גדולה - 270`,cat:`A07`,loc:`A07-02`,sub:`תבניות אפייה`,have:!0,store:!0},{id:`s295`,name:`תבנית אלומיניום בינונית - 398`,cat:`A07`,loc:`A07-02`,sub:`תבניות אפייה`,have:!0,store:!0},{id:`s296`,name:`שרוול קוקוט מאפינס`,cat:`A07`,loc:`A07-02`,sub:`תבניות אפייה`,have:!0,store:!0},{id:`s309`,name:`קלין שלישיית שקיות אוכל 18/25 בקופסא`,cat:`A07`,loc:`A07-04`,sub:`שקיות אוכל`,have:!0,store:!0},{id:`s327`,name:`ניילון לשולחן`,cat:`A07`,loc:`A07-05`,sub:`אריזה אחר`,have:!0,store:!0},{id:`s328`,name:`סטרץ גלילית`,cat:`A07`,loc:`A07-05`,sub:`אריזה אחר`,have:!0,store:!0},{id:`s332`,name:`נייר אפייה סיליקון 33/52 ( S )`,cat:`A07`,loc:`A07-05`,sub:`אריזה אחר`,have:!0,store:!0},{id:`s343`,name:`שקיות אשפתון חרצית`,cat:`A08`,loc:`A08-01`,sub:`שקיות אשפה`,have:!0,store:!0},{id:`s344`,name:`שקיות אשפה עם ידיות נשלפות בקלות`,cat:`A08`,loc:`A08-01`,sub:`שקיות אשפה`,have:!0,store:!0},{id:`s356`,name:`קלין כריות יפניות`,cat:`A09`,loc:`A09-01`,sub:`ספוגים וקירצוף`,have:!0,store:!0},{id:`s359`,name:`קלין כריות לקירצוף`,cat:`A09`,loc:`A09-01`,sub:`ספוגים וקירצוף`,have:!0,store:!0},{id:`s384`,name:`מטליות מיקרופייבר - קטן`,cat:`A09`,loc:`A09-03`,sub:`מטליות`,have:!0,store:!0},{id:`s387`,name:`דלי מטליות לחות לרצפה`,cat:`A09`,loc:`A09-04`,sub:`מטליות רצפה`,have:!0,store:!0},{id:`s388`,name:`מטליות מיקרופייבר - גדול`,cat:`A09`,loc:`A09-04`,sub:`מטליות רצפה`,have:!0,store:!0},{id:`s394`,name:`מגב אלומיניום ללא הברגה - 40 ס"מ`,cat:`A09`,loc:`A09-05`,sub:`מטאטאים ומגבים`,have:!0,store:!0},{id:`s395`,name:`מגב אלומיניום ללא הברגה - 60 ס"מ`,cat:`A09`,loc:`A09-05`,sub:`מטאטאים ומגבים`,have:!0,store:!0},{id:`s399`,name:`מגב סיליקון להב`,cat:`A09`,loc:`A09-05`,sub:`מטאטאים ומגבים`,have:!0,store:!0},{id:`s400`,name:`מגב פלסטיק עם הברגה - 40 ס"מ`,cat:`A09`,loc:`A09-05`,sub:`מטאטאים ומגבים`,have:!0,store:!0},{id:`s405`,name:`מגב המילניום - 60 ס"מ`,cat:`A09`,loc:`A09-05`,sub:`מטאטאים ומגבים`,have:!0,store:!0},{id:`s406`,name:`מטאטא כביש`,cat:`A09`,loc:`A09-05`,sub:`מטאטאים ומגבים`,have:!0,store:!0},{id:`s410`,name:`מטאטא סינטטי`,cat:`A09`,loc:`A09-05`,sub:`מטאטאים ומגבים`,have:!0,store:!0},{id:`s411`,name:`מקל עץ 1.5 מטר עם הברגה`,cat:`A09`,loc:`A09-05`,sub:`מטאטאים ומגבים`,have:!0,store:!0},{id:`s412`,name:`יעה יפני עם מקל`,cat:`A09`,loc:`A09-05`,sub:`מטאטאים ומגבים`,have:!0,store:!0},{id:`s423`,name:`מגבת בריכה ריינבו - Welspun soft`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0,store:!0},{id:`s432`,name:`מגבת רחצה 68/140 - Welspun soft`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0,store:!0},{id:`s433`,name:`מגבת רחצה 98/140 - Welspun elite`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0,store:!0},{id:`s439`,name:`מגבת ידיים 30/30 - Welspun soft`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0,store:!0},{id:`s442`,name:`מגבת פנים 50/70 - Welspun soft`,cat:`A09`,loc:`A09-07`,sub:`מגבות`,have:!0,store:!0},{id:`s454`,name:`מטהר אויר בניחוח אוקיאנוס`,cat:`A10`,loc:`A10-01`,sub:`מטהרי אויר`,have:!0,store:!0},{id:`s455`,name:`מטהר אויר בניחוח לימון`,cat:`A10`,loc:`A10-01`,sub:`מטהרי אויר`,have:!0,store:!0},{id:`s523`,name:`מנגל`,cat:`A12`,loc:`A12-03`,sub:`ציוד למנגל`,have:!0,store:!0},{id:`s529`,name:`שמרדפים`,cat:`A12`,loc:`A12-03`,sub:`ציוד למנגל`,have:!0,store:!0},{id:`s551`,name:`שמפו ותחליב רחצה 3 ב1 - פלמוליב MEN`,cat:`B01`,loc:`B01-01`,sub:`שמפו`,have:!0,store:!0},{id:`s552`,name:`שמפו ותחליב רחצה 4 ב1 - פלמוליב MEN`,cat:`B01`,loc:`B01-01`,sub:`שמפו`,have:!0,store:!0},{id:`s558`,name:`שמפו - נובו`,cat:`B01`,loc:`B01-01`,sub:`שמפו`,have:!0,store:!0},{id:`s595`,name:`מסכת קרטין פנטן`,cat:`B01`,loc:`B01-05`,sub:`עיצוב וטיפול`,have:!0,store:!0},{id:`s417`,name:`שלישיית ספוגי רחצה`,cat:`B02`,loc:`B02-01`,sub:`תחליב רחצה`,have:!0,store:!0},{id:`s612`,name:`ג'ל רחצה - פלמוליב`,cat:`B02`,loc:`B02-01`,sub:`תחליב רחצה`,have:!0,store:!0},{id:`s613`,name:`ג'ל רחצה - פלמוליב כתום`,cat:`B02`,loc:`B02-01`,sub:`תחליב רחצה`,have:!0,store:!0},{id:`s614`,name:`פלמוליב`,cat:`B02`,loc:`B02-01`,sub:`תחליב רחצה`,have:!0,store:!0},{id:`s626`,name:`סבון נוזלי ורוד 4 ק"ג - TOP`,cat:`B02`,loc:`B02-02`,sub:`סבון ידיים`,have:!0,store:!0},{id:`s628`,name:`סבון נוזלי כליל 500 סמ"ק`,cat:`B02`,loc:`B02-02`,sub:`סבון ידיים`,have:!0,store:!0},{id:`s659`,name:`דאודוראנט ורוד - רקסונה`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!0,store:!0},{id:`s660`,name:`דאודוראנט תכלת - רקסונה`,cat:`B03`,loc:`B03-01`,sub:`דאודורנטים לנשים`,have:!0,store:!0},{id:`s716`,name:`רול רוקסנה shower`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!0,store:!0},{id:`s717`,name:`רול רוקסנה sport`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!0,store:!0},{id:`s718`,name:`רול רקסונה flower`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!0,store:!0},{id:`s723`,name:`דאודוראנט ורוד - רקסונה`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!0,store:!0},{id:`s724`,name:`דאודוראנט כחול - רקסונה`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!0,store:!0},{id:`s725`,name:`דאודוראנט תכלת - רקסונה`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!0,store:!0},{id:`s728`,name:`ספריי דאב`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!0,store:!0},{id:`s734`,name:`רול ניוואה`,cat:`B03`,loc:`B03-02`,sub:`דאודורנטים לגברים`,have:!0,store:!0},{id:`s904`,name:`מברשת שיניים  קולגייט 2יח`,cat:`B04`,loc:`B04-02`,sub:`מברשות שיניים`,have:!0,store:!0},{id:`s931`,name:`משחת שיניים - סנסודיין`,cat:`B04`,loc:`B04-03`,sub:`מי פה וחוט דנטלי`,have:!0,store:!0},{id:`s933`,name:`מי פה - קולגייט`,cat:`B04`,loc:`B04-03`,sub:`מי פה וחוט דנטלי`,have:!0,store:!0},{id:`s969`,name:`מכשיר גילוח 5 להבים - ג'ילט`,cat:`B05`,loc:`B05-01`,sub:`גילוח גברים`,have:!0,store:!0},{id:`s971`,name:`גילט 5`,cat:`B05`,loc:`B05-01`,sub:`גילוח גברים`,have:!0,store:!0},{id:`s1063`,name:`גרנייה - מסיר איפור 2 ב-1`,cat:`B06`,loc:`B06-01`,sub:`ניקוי פנים`,have:!0,store:!0},{id:`s1071`,name:`מגבונים לניקוי פנים ורוד / כחול`,cat:`B06`,loc:`B06-01`,sub:`ניקוי פנים`,have:!0,store:!0},{id:`s1072`,name:`מגבונים לניקוי פנים ורוד`,cat:`B06`,loc:`B06-01`,sub:`ניקוי פנים`,have:!0,store:!0},{id:`s1073`,name:`מגבונים לניקוי פנים כחול`,cat:`B06`,loc:`B06-01`,sub:`ניקוי פנים`,have:!0,store:!0},{id:`s1075`,name:`מים מיסלריים (דו פאזיים) - גרנייה`,cat:`B06`,loc:`B06-01`,sub:`ניקוי פנים`,have:!0,store:!0},{id:`s1076`,name:`מים מיסלריים (ויטמין C) - גרנייה`,cat:`B06`,loc:`B06-01`,sub:`ניקוי פנים`,have:!0,store:!0},{id:`s1077`,name:`מים מיסלריים (חומצה היאלורונית) - גרנייה`,cat:`B06`,loc:`B06-01`,sub:`ניקוי פנים`,have:!0,store:!0},{id:`s1091`,name:`ניוואה מסיר איפור`,cat:`B06`,loc:`B06-01`,sub:`ניקוי פנים`,have:!0,store:!0},{id:`s1092`,name:`תרחיץ פנים גרנייה`,cat:`B06`,loc:`B06-01`,sub:`ניקוי פנים`,have:!0,store:!0},{id:`s1096`,name:`ג'ל פטרוליום - וזלין`,cat:`B06`,loc:`B06-02`,sub:`קרם פנים`,have:!0,store:!0},{id:`s1097`,name:`ניוואה מים`,cat:`B06`,loc:`B06-02`,sub:`קרם פנים`,have:!0,store:!0},{id:`s1098`,name:`ג'ל קרם לחות - ניוטרוגינה`,cat:`B06`,loc:`B06-02`,sub:`קרם פנים`,have:!0,store:!0},{id:`s1099`,name:`גרנייה - קרם יום`,cat:`B06`,loc:`B06-02`,sub:`קרם פנים`,have:!0,store:!0},{id:`s1100`,name:`קרם פנים ליום - ניוואה`,cat:`B06`,loc:`B06-02`,sub:`קרם פנים`,have:!0,store:!0},{id:`s1101`,name:`קרם לחות - ניוואה`,cat:`B06`,loc:`B06-02`,sub:`קרם פנים`,have:!0,store:!0},{id:`s1102`,name:`קרם לחות - וזלין ALOE VERA s/h`,cat:`B06`,loc:`B06-02`,sub:`קרם פנים`,have:!0,store:!0},{id:`s1103`,name:`קרם לחות - וזלין JELLY e/h`,cat:`B06`,loc:`B06-02`,sub:`קרם פנים`,have:!0,store:!0},{id:`s1104`,name:`קרם פנים - לוריאל`,cat:`B06`,loc:`B06-02`,sub:`קרם פנים`,have:!0,store:!0},{id:`s1106`,name:`קרם פנים לילה - ניוואה`,cat:`B06`,loc:`B06-02`,sub:`קרם פנים`,have:!0,store:!0},{id:`s1107`,name:`קרם פנים לצימצום קמטים - ניוואה`,cat:`B06`,loc:`B06-02`,sub:`קרם פנים`,have:!0,store:!0},{id:`s1139`,name:`תחליב גוף Body Love - דאב (400 מ"ל)`,cat:`B06`,loc:`B06-03`,sub:`גוף, ידיים ושפתיים`,have:!0,store:!0},{id:`s1140`,name:`תחליב גוף Restoring Care - דאב (250 מ"ל)`,cat:`B06`,loc:`B06-03`,sub:`גוף, ידיים ושפתיים`,have:!0,store:!0},{id:`s1141`,name:`תחליב גוף Intense Care - דאב (250 מ"ל)`,cat:`B06`,loc:`B06-03`,sub:`גוף, ידיים ושפתיים`,have:!0,store:!0},{id:`s1180`,name:`Always 16pc - S3 (6D)`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!0,store:!0},{id:`s1181`,name:`Always 18pc - S2 (5D)`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!0,store:!0},{id:`s1182`,name:`EveryDay 18pc - 31cm`,cat:`B08`,loc:`B08-01`,sub:`תחבושות`,have:!0,store:!0},{id:`s1283`,name:`מגבונים לחים לתינוק - לוקס`,cat:`B09`,loc:`B09-02`,sub:`מגבונים`,have:!0,store:!0},{id:`s1284`,name:`מגבונים לחים לתינוק`,cat:`B09`,loc:`B09-02`,sub:`מגבונים`,have:!0,store:!0},{id:`s41`,name:`לובן ללא בישום - 1 ל'`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,store:!0},{id:`s367`,name:`כפפות ניטריל שחור ללא אבקה M / L / XL`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,store:!0},{id:`s1323`,name:`נייר טואלט - ברבור`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,store:!0},{id:`s1326`,name:`נייר סופג כפול - ROYAL / קלין`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,store:!0},{id:`s1329`,name:`רדיד אלומיניום`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,store:!0},{id:`s1334`,name:`לובן ג'ל`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,store:!0},{id:`s1335`,name:`לובן ללא בישום - 4 ל'`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,store:!0},{id:`s1336`,name:`מסיר שומנים`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,store:!0},{id:`s1337`,name:`תרסיס אקונומיקה`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,store:!0},{id:`s1338`,name:`קלין שקיות אשפה LD ירוקות בגליל 52/70`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,store:!0},{id:`s1341`,name:`קלין שקיות אשפה LD ירוקות בגליל 77/90`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,store:!0},{id:`s1344`,name:`ניילון ניצמד 45 סמ`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,store:!0},{id:`s1345`,name:`בקבוק מים`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,store:!0},{id:`s1346`,name:`בקבוק סודה / שישיית סודה`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,store:!0},{id:`s1348`,name:`שקיות גופיה לבנות בכרית`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,store:!0},{id:`s1349`,name:`שקיות גופיה צבעוניות בכרית`,cat:`C01`,loc:`C01`,sub:`מוצרים לעסקים`,have:!0,store:!0},{id:`x1`,name:`מגבת נייר - Combi`,cat:`A05`,loc:`A05-02`,sub:`מגבות נייר`,have:!0,store:!0},{id:`x2`,name:`מגבת נייר - שחף`,cat:`A05`,loc:`A05-02`,sub:`מגבות נייר`,have:!0,store:!0}]},du={_note:`Built by research/layout-2026-12-06/make_layout.py. faces: "<unit id>:<part or head>:<side>" (side 1 = the part's local +z face, -1 = the other face of a gondola). Everything on a face is written from LEFT TO RIGHT as seen by someone standing in front of it. full = the layout with everything that is coming (✓ and ✓!), now = the temporary layout with only what is in the store (✓). For each: cat / cat_now = the category the face mostly carries, segs / segs_now = its stretches [category code, cm, shelf category], full / now = the shelf levels from the base up, every level a list of [product id, cm of shelf]. cells = the built-in shelves. pallets = put once into a layout as movable pallets; pallets_prev = every place [x, z, rotation] a pallet had in the plans before this one.`,version:11,made:`2026-12-06`,units:{},fixtures:{},faces:JSON.parse(`{"09:2:1":{"cat":"A05","segs":[["A05",100.0,"נייר טואלט"]],"full":[[["p117",100.0]],[["p116",100.0]],[["p118",100.0]],[["p117",100.0]]],"cat_now":"A09","segs_now":[["A09",62.3,"מטליות"],["A09",37.7,"מטליות רצפה"]],"now":[[["s384",62.3],["s387",37.7]],[["s384",62.3],["s387",37.7]],[["s384",62.3],["s387",37.7]],[["s384",62.3],["s387",37.7]]]},"09:1:1":{"cat":"A05","segs":[["A05",100.0,"נייר טואלט"]],"full":[[["p117",100.0]],[["p116",100.0]],[["p118",100.0]],[["p117",100.0]]],"cat_now":"A09","segs_now":[["A09",100.0,"ספוגים וקירצוף"]],"now":[[["s356",100.0]],[["s356",100.0]],[["s356",100.0]],[["s359",100.0]]]},"09:0:1":{"cat":"A05","segs":[["A05",100.0,"נייר טואלט"]],"full":[[["p117",100.0]],[["p116",100.0]],[["p118",100.0]],[["p117",100.0]]],"cat_now":"A03","segs_now":[["A03",100.0,"נוזל כלים"]],"now":[[["s58",100.0]],[["s57",100.0]],[["s63",100.0]],[["s62",100.0]]]},"09:0:-1":{"cat":"A05","segs":[["A05",100.0,"נייר טואלט"]],"full":[[["p117",100.0]],[["p116",100.0]],[["p118",100.0]],[["p117",100.0]]],"cat_now":"A03","segs_now":[["A03",100.0,"נוזל כלים"]],"now":[[["s58",100.0]],[["s57",100.0]],[["s59",74.0],["s63",26.0]],[["s62",100.0]]]},"09:1:-1":{"cat":"A05","segs":[["A05",100.0,"נייר טואלט"]],"full":[[["p117",100.0]],[["p116",100.0]],[["p118",100.0]],[["p117",100.0]]],"cat_now":"A03","segs_now":[["A03",100.0,"נוזל כלים"]],"now":[[["s58",100.0]],[["s57",100.0]],[["s59",100.0]],[["s62",100.0]]]},"09:2:-1":{"cat":"A05","segs":[["A05",100.0,"מגבות נייר"]],"full":[[["p120",100.0]],[["p120",100.0]],[["p120",100.0]],[["p120",100.0]]],"cat_now":"A03","segs_now":[["A04",21.9,"נלווים לכביסה"],["A03",78.1,"נוזל כלים"]],"now":[[["s112",21.9],["s58",78.1]],[["s112",21.9],["s57",78.1]],[["s112",21.9],["s59",78.1]],[["s112",21.9],["s62",78.1]]]},"19:0:1":{"cat":"A12","segs":[["A12",100.0,"נרות וגפרורים"]],"full":[[["p493",20.0],["p495",20.0],["p500",20.0],["p501",20.0],["p502",20.0]],[["p496",50.0],["p497",50.0]],[["p492",50.0],["p494",50.0]],[["p503",100.0]]],"cat_now":"A09","segs_now":[["A09",69.1,"מטליות רצפה"],["A02",30.9,"ניקוי אסלות"]],"now":[[["s388",69.1],["s47",30.9]],[["s388",69.1],["s47",30.9]],[["s388",69.1],["s48",30.9]],[["s388",69.1],["s47",30.9]]]},"19:1:1":{"cat":"A12","segs":[["A12",39.4,"סוללות"],["A12",60.6,"ציוד למנגל"]],"full":[[["p517",39.4],["p522",20.2],["p524",40.4]],[["p516",39.4],["p525",60.6]],[["p514",19.7],["p515",19.7],["p523",60.6]],[["p513",39.4],["p528",30.3],["p529",30.3]]],"cat_now":"A02","segs_now":[["A02",100.0,"ניקוי אסלות"]],"now":[[["s47",100.0]],[["s47",100.0]],[["s48",100.0]],[["s47",100.0]]]},"20:3:-1":{"cat":"A04","segs":[["A04",100.0,"ג'ל ואבקת כביסה"]],"full":[[["p74",100.0]],[["p76",100.0]],[["p77",62.6],["p81",37.4]],[["p73",100.0]]],"cat_now":"A02","segs_now":[["A02",67.1,"ניקוי אסלות"],["A02",32.9,"אמבטיה ואבנית"]],"now":[[["s604",67.1],["s54",32.9]],[["s604",67.1],["s54",32.9]],[["s604",67.1],["s54",32.9]],[["s604",67.1],["s51",32.9]]]},"20:2:-1":{"cat":"A04","segs":[["A04",100.0,"ג'ל ואבקת כביסה"]],"full":[[["p74",50.3],["p75",49.7]],[["p76",87.9],["p80",12.1]],[["p81",25.3],["p86",74.7]],[["p73",25.3],["p79",74.7]]],"cat_now":"A02","segs_now":[["A02",100.0,"אמבטיה ואבנית"]],"now":[[["s54",100.0]],[["s54",100.0]],[["s54",100.0]],[["s51",100.0]]]},"20:1:-1":{"cat":"A04","segs":[["A04",100.0,"ג'ל ואבקת כביסה"]],"full":[[["p75",100.0]],[["p80",50.5],["p82",49.5]],[["p86",50.5],["p87",49.5]],[["p79",50.5],["p85",49.5]]],"cat_now":"A09","segs_now":[["A02",17.1,"אמבטיה ואבנית"],["A09",82.9,"מטאטאים ומגבים"]],"now":[[["s54",17.1],["s399",82.9]],[["s54",17.1],["s400",82.9]],[["s54",17.1],["s395",82.9]],[["s51",17.1],["s394",82.9]]]},"20:0:-1":{"cat":"A04","segs":[["A04",75.8,"ג'ל ואבקת כביסה"],["A04",24.2,"מרכך כביסה"]],"full":[[["p75",75.8],["p89",24.2]],[["p82",13.1],["p84",62.7],["p89",24.2]],[["p87",75.8],["p89",24.2]],[["p85",75.8],["p89",24.2]]],"cat_now":"A09","segs_now":[["A09",100.0,"מטאטאים ומגבים"]],"now":[[["s399",100.0]],[["s400",100.0]],[["s395",100.0]],[["s394",100.0]]]},"10:4:1":{"cat":"A04","segs":[["A04",100.0,"מרכך כביסה"]],"full":[[["p94",100.0]],[["p93",100.0]],[["p92",100.0]],[["p90",100.0]],[["p95",33.0],["p91",67.0]]],"cat_now":"A09","segs_now":[["A09",100.0,"מטאטאים ומגבים"]],"now":[[["s411",100.0]],[["s410",100.0]],[["s406",100.0]],[["s405",100.0]],[["s412",100.0]]]},"10:3:1":{"cat":"A04","segs":[["A04",100.0,"מרכך כביסה"]],"full":[[["p94",100.0]],[["p93",100.0]],[["p92",100.0]],[["p99",65.9],["p90",34.1]],[["p96",65.9],["p95",34.1]]],"cat_now":"A09","segs_now":[["A09",100.0,"מטאטאים ומגבים"]],"now":[[["s411",100.0]],[["s410",100.0]],[["s406",100.0]],[["s405",100.0]],[["s412",100.0]]]},"10:2:1":{"cat":"A04","segs":[["A04",31.8,"מסירי כתמים"],["A04",68.2,"מרכך כביסה"]],"full":[[["p105",31.8],["p98",53.7],["p94",14.5]],[["p106",31.8],["p93",68.2]],[["p107",31.8],["p101",68.2]],[["p104",31.8],["p100",68.2]],[["p106",31.8],["p97",68.2]]],"cat_now":"A09","segs_now":[["A09",80.7,"מגבות"],["A09",19.3,"מטאטאים ומגבים"]],"now":[[["s423",80.7],["s411",19.3]],[["s442",80.7],["s410",19.3]],[["s433",80.7],["s406",19.3]],[["s432",80.7],["s405",19.3]],[["s439",80.7],["s412",19.3]]]},"10:1:1":{"cat":"A04","segs":[["A04",52.3,"נלווים לכביסה"],["A04",72.7,"מסירי כתמים"]],"full":[[["p109",52.3],["p105",72.7]],[["p112",52.3],["p106",72.7]],[["p110",52.3],["p107",72.7]],[["p109",52.3],["p104",72.7]],[["p111",52.3],["p106",72.7]]],"cat_now":"A09","segs_now":[["A05",38.4,"מגבונים לניקוי"],["A09",86.6,"מגבות"]],"now":[[["s130",38.4],["s423",86.6]],[["s131",38.4],["s442",86.6]],[["s131",38.4],["s433",86.6]],[["s132",38.4],["s432",86.6]],[["s131",38.4],["s439",86.6]]]},"10:0:1":{"cat":"A03","segs":[["A03",125.0,"נוזל כלים"]],"full":[[["p58",125.0]],[["p57",125.0]],[["p59",125.0]],[["p61",125.0]],[["p61",125.0]]],"cat_now":"A05","segs_now":[["A05",125.0,"מגבונים לניקוי"]],"now":[[["s130",125.0]],[["s131",125.0]],[["s131",125.0]],[["s132",125.0]],[["s131",125.0]]]},"11:3:1":{"cat":"A03","segs":[["A03",43.1,"למדיח"],["A03",56.9,"נוזל כלים"]],"full":[[["p69",43.1],["p62",56.9]],[["p68",43.1],["p62",56.9]],[["p66",43.1],["p62",56.9]],[["p70",43.1],["p63",56.9]],[["p67",43.1],["p62",56.9]]],"cat_now":"A05","segs_now":[["A05",100.0,"מגבונים לניקוי"]],"now":[[["s133",100.0]],[["s448",100.0]],[["s135",100.0]],[["s134",100.0]],[["s435",100.0]]]},"11:2:1":{"cat":"A09","segs":[["A09",59.2,"ספוגים וקירצוף"],["A03",40.8,"למדיח"]],"full":[[["p373",14.8],["p369",14.8],["p367",14.8],["p352",14.8],["p69",40.8]],[["p361",19.7],["p357",19.8],["p354",19.7],["p68",40.8]],[["p368",19.7],["p363",19.8],["p359",19.7],["p66",40.8]],[["p356",59.2],["p70",40.8]],[["p371",19.7],["p355",19.8],["p353",19.7],["p67",40.8]]],"cat_now":"A05","segs_now":[["A05",100.0,"מגבונים לניקוי"]],"now":[[["s133",100.0]],[["s448",100.0]],[["s135",100.0]],[["s134",100.0]],[["s435",100.0]]]},"11:1:1":{"cat":"A09","segs":[["A02",22.0,"אקונומיקה"],["A09",37.1,"מטליות רצפה"],["A09",40.9,"מטליות"]],"full":[[["p40",22.0],["p387",37.1],["p378",40.9]],[["p40",22.0],["p392",37.1],["p377",40.9]],[["p40",22.0],["p389",37.1],["p383",40.9]],[["p41",22.0],["p388",37.1],["p384",40.9]],[["p40",22.0],["p391",37.1],["p385",20.4],["p376",20.5]]],"cat_now":"A05","segs_now":[["A01",39.0,"ניקוי רצפות"],["A05",61.0,"מגבונים לניקוי"]],"now":[[["s8",39.0],["s133",61.0]],[["s9",39.0],["s448",61.0]],[["s9",39.0],["s135",61.0]],[["s9",39.0],["s134",61.0]],[["s9",39.0],["s435",61.0]]]},"11:0:1":{"cat":"A02","segs":[["A02",66.5,"אקונומיקה"]],"full":[[["p40",66.5]],[["p40",66.5]],[["p40",66.5]],[["p41",66.5]],[["p40",66.5]]],"cat_now":"A01","segs_now":[["A01",66.5,"ניקוי רצפות"]],"now":[[["s8",66.5]],[["s9",66.5]],[["s9",66.5]],[["s9",66.5]],[["s9",66.5]]]},"12:2:1":{"cat":"A02","segs":[["A02",33.9,"ניקוי אסלות"],["A02",66.1,"אקונומיקה"]],"full":[[["p49",33.9],["p42",66.1]],[["p49",33.9],["p44",66.1]],[["p48",33.9],["p42",66.1]],[["p47",33.9],["p42",66.1]],[["p46",33.9],["p42",66.1]]],"cat_now":"A01","segs_now":[["A01",100.0,"ניקוי רצפות"]],"now":[[["s15",100.0]],[["s11",100.0]],[["s10",100.0]],[["s12",100.0]],[["s13",100.0]]]},"12:1:1":{"cat":"A02","segs":[["A02",17.9,"אמבטיה ואבנית"],["A02",82.1,"ניקוי אסלות"]],"full":[[["p54",17.9],["p49",82.1]],[["p54",17.9],["p49",82.1]],[["p52",17.9],["p48",82.1]],[["p51",17.9],["p47",82.1]],[["p54",17.9],["p46",82.1]]],"cat_now":"A01","segs_now":[["A01",100.0,"ניקוי רצפות"]],"now":[[["s15",100.0]],[["s11",100.0]],[["s10",100.0]],[["s12",100.0]],[["s13",100.0]]]},"12:0:1":{"cat":"A02","segs":[["A09",27.7,"מטאטאים ומגבים"],["A02",72.3,"אמבטיה ואבנית"]],"full":[[["p394",27.7],["p54",72.3]],[["p399",27.7],["p54",72.3]],[["p395",27.7],["p52",72.3]],[["p394",27.7],["p51",72.3]],[["p398",27.7],["p54",72.3]]],"cat_now":"A01","segs_now":[["A01",100.0,"ניקוי רצפות"]],"now":[[["s15",100.0]],[["s11",100.0]],[["s10",100.0]],[["s12",100.0]],[["s13",100.0]]]},"13:0:1":{"cat":"A09","segs":[["A09",84.6,"מטאטאים ומגבים"],["A09",28.1,"כלי ניקוי"],["A09",12.3,"מגבות"]],"full":[[["p406",21.2],["p411",63.4],["p418",28.1],["p421",12.3]],[["p410",84.6],["p415",28.1],["p420",12.3]],[["p400",28.2],["p412",28.2],["p413",28.2],["p417",28.1],["p421",12.3]],[["p401",56.4],["p405",28.2],["p415",28.1],["p421",12.3]],[["p402",28.2],["p403",28.2],["p404",28.2],["p416",28.1],["p421",12.3]]],"cat_now":"A01","segs_now":[["A01",125.0,"ניקוי רצפות"]],"now":[[["s17",125.0]],[["s16",125.0]],[["s17",125.0]],[["s17",125.0]],[["s17",125.0]]]},"14:1:1":{"cat":"A09","segs":[["A09",100.0,"מגבות"]],"full":[[["p440",33.0],["p423",33.5],["p422",33.5]],[["p446",16.3],["p442",27.9],["p428",27.9],["p427",27.9]],[["p433",16.3],["p432",27.9],["p429",27.9],["p425",27.9]],[["p431",52.2],["p424",47.8]],[["p438",16.3],["p437",27.9],["p430",27.9],["p426",27.9]]],"cat_now":"A01","segs_now":[["A01",30.5,"ניקוי כללי ומרססים"],["A01",69.5,"ניקוי רצפות"]],"now":[[["s20",30.5],["s18",69.5]],[["s20",30.5],["s18",69.5]],[["s20",30.5],["s18",69.5]],[["s21",30.5],["s18",69.5]],[["s20",30.5],["s18",69.5]]]},"14:0:1":{"cat":"A09","segs":[["A05",32.5,"מגבונים לניקוי"],["A09",67.5,"מגבות"]],"full":[[["p130",32.5],["p444",33.5],["p441",33.5]],[["p130",32.5],["p448",27.9],["p447",28.0],["p446",11.6]],[["p130",32.5],["p445",27.9],["p435",28.0],["p433",11.6]],[["p130",32.5],["p436",24.0],["p434",43.5]],[["p130",32.5],["p443",27.9],["p439",28.0],["p438",11.6]]],"cat_now":"A01","segs_now":[["A01",100.0,"ניקוי כללי ומרססים"]],"now":[[["s20",100.0]],[["s20",100.0]],[["s20",100.0]],[["s21",100.0]],[["s20",100.0]]]},"16:1:1":{"cat":"A05","segs":[["A05",100.0,"מגבונים לניקוי"]],"full":[[["p133",100.0]],[["p131",100.0]],[["p131",100.0]],[["p132",100.0]],[["p131",100.0]]],"cat_now":"A01","segs_now":[["A01",100.0,"ניקוי כללי ומרססים"]],"now":[[["s24",100.0]],[["s24",100.0]],[["s23",100.0]],[["s22",100.0]],[["s24",100.0]]]},"16:0:1":{"cat":"A05","segs":[["A05",66.5,"מגבונים לניקוי"]],"full":[[["p133",66.5]],[["p131",66.5]],[["p131",66.5]],[["p132",66.5]],[["p131",66.5]]],"cat_now":"A01","segs_now":[["A01",66.5,"ניקוי כללי ומרססים"]],"now":[[["s24",66.5]],[["s24",66.5]],[["s23",66.5]],[["s22",66.5]],[["s24",66.5]]]},"17:5:1":{"cat":"A05","segs":[["A05",100.0,"מגבונים לניקוי"]],"full":[[["p134",100.0]],[["p134",100.0]],[["p136",100.0]],[["p134",100.0]],[["p135",100.0]]],"cat_now":"A01","segs_now":[["A06",43.6,"כלים חד-פעמיים"],["A01",26.7,"ניקוי מיוחד"],["A01",29.7,"חלונות"]],"now":[[["s176",43.6],["s37",26.7],["s32",29.7]],[["s175",43.6],["s37",26.7],["s32",29.7]],[["s172",43.6],["s37",26.7],["s32",29.7]],[["s177",43.6],["s37",26.7],["s32",29.7]],[["s174",43.6],["s37",26.7],["s32",29.7]]]},"17:4:1":{"cat":"A05","segs":[["A01",29.5,"ניקוי רצפות"],["A05",70.5,"מגבונים לניקוי"]],"full":[[["p18",29.5],["p134",70.5]],[["p8",29.5],["p134",70.5]],[["p10",29.5],["p136",70.5]],[["p9",29.5],["p134",70.5]],[["p16",29.5],["p135",70.5]]],"cat_now":"A06","segs_now":[["A06",100.0,"כלים חד-פעמיים"]],"now":[[["s176",100.0]],[["s175",100.0]],[["s172",100.0]],[["s177",100.0]],[["s174",100.0]]]},"17:3:1":{"cat":"A01","segs":[["A01",100.0,"ניקוי רצפות"]],"full":[[["p18",100.0]],[["p17",13.4],["p15",58.0],["p8",28.6]],[["p13",13.4],["p11",58.0],["p10",28.6]],[["p12",42.4],["p9",57.6]],[["p16",100.0]]],"cat_now":"A06","segs_now":[["A06",100.0,"כלים חד-פעמיים"]],"now":[[["s176",100.0]],[["s175",100.0]],[["s172",100.0]],[["s177",100.0]],[["s174",100.0]]]},"17:2:1":{"cat":"A01","segs":[["A01",55.4,"ניקוי כללי ומרססים"],["A01",44.6,"ניקוי רצפות"]],"full":[[["p23",55.4],["p18",44.6]],[["p22",55.4],["p17",44.6]],[["p20",55.4],["p13",44.6]],[["p24",55.4],["p12",44.6]],[["p21",55.4],["p16",44.6]]],"cat_now":"A06","segs_now":[["A06",100.0,"כלים חד-פעמיים"]],"now":[[["s193",100.0]],[["s193",100.0]],[["s201",100.0]],[["s193",100.0]],[["s196",100.0]]]},"17:1:1":{"cat":"A01","segs":[["A01",16.1,"מסיר שומנים"],["A01",83.9,"ניקוי כללי ומרססים"]],"full":[[["p29",16.1],["p23",83.9]],[["p29",16.1],["p25",69.6],["p22",14.3]],[["p29",16.1],["p20",83.9]],[["p27",16.1],["p24",83.9]],[["p29",16.1],["p21",83.9]]],"cat_now":"A06","segs_now":[["A06",100.0,"כלים חד-פעמיים"]],"now":[[["s164",100.0]],[["s143",100.0]],[["s148",100.0]],[["s163",100.0]],[["s149",100.0]]]},"17:0:1":{"cat":"A01","segs":[["A01",23.2,"ניקוי מיוחד"],["A01",23.2,"חלונות"],["A01",53.6,"מסיר שומנים"]],"full":[[["p34",23.2],["p31",23.2],["p29",53.6]],[["p37",23.2],["p32",23.2],["p29",53.6]],[["p34",23.2],["p31",23.2],["p29",53.6]],[["p34",23.2],["p31",23.2],["p27",53.6]],[["p34",23.2],["p31",23.2],["p29",53.6]]],"cat_now":"A06","segs_now":[["A06",100.0,"כלים חד-פעמיים"]],"now":[[["s164",100.0]],[["s143",100.0]],[["s148",100.0]],[["s163",100.0]],[["s149",100.0]]]},"18:0:1":{"cat":"A06","segs":[["A06",100.0,"כלים חד-פעמיים"]],"full":[[["p187",26.8],["p188",26.9],["p189",26.8],["p204",19.5]],[["p170",40.3],["p171",40.2],["p198",19.5]],[["p174",40.3],["p175",40.2],["p193",19.5]],[["p172",40.3],["p177",40.2],["p191",19.5]],[["p173",40.3],["p176",40.2],["p192",19.5]]],"cat_now":"A06","segs_now":[["A06",100.0,"כלים חד-פעמיים"]],"now":[[["s222",100.0]],[["s213",100.0]],[["s214",100.0]],[["s216",100.0]],[["s212",100.0]]]},"18:1:1":{"cat":"A06","segs":[["A06",100.0,"כלים חד-פעמיים"]],"full":[[["p204",75.7],["p140",24.3]],[["p198",12.3],["p199",31.7],["p202",31.7],["p151",24.3]],[["p193",12.3],["p196",31.7],["p201",31.7],["p148",24.3]],[["p191",12.3],["p195",31.7],["p197",31.7],["p145",24.3]],[["p192",12.3],["p194",31.7],["p203",31.7],["p143",24.3]]],"cat_now":"A06","segs_now":[["A06",100.0,"כלים חד-פעמיים"]],"now":[[["s222",100.0]],[["s213",100.0]],[["s214",100.0]],[["s216",100.0]],[["s212",100.0]]]},"18:2:1":{"cat":"A06","segs":[["A06",100.0,"כלים חד-פעמיים"]],"full":[[["p140",7.5],["p141",31.7],["p142",31.7],["p154",29.1]],[["p151",13.8],["p164",38.1],["p165",38.1],["p167",10.0]],[["p148",13.8],["p149",38.1],["p150",38.1],["p160",10.0]],[["p145",51.9],["p146",48.1]],[["p143",13.8],["p144",38.1],["p152",38.1],["p153",10.0]]],"cat_now":"A06","segs_now":[["A06",100.0,"כלים חד-פעמיים"]],"now":[[["s222",70.7],["s166",29.3]],[["s213",70.7],["s168",29.3]],[["s214",70.7],["s167",29.3]],[["s216",70.7],["s169",29.3]],[["s212",70.7],["s165",29.3]]]},"18:3:1":{"cat":"A06","segs":[["A06",100.0,"כלים חד-פעמיים"]],"full":[[["p155",34.4],["p166",31.7],["p219",33.9]],[["p167",28.0],["p168",38.1],["p217",33.9]],[["p160",28.0],["p161",38.1],["p214",33.9]],[["p146",28.0],["p163",38.1],["p215",33.9]],[["p153",28.0],["p169",38.1],["p212",33.9]]],"cat_now":"A06","segs_now":[["A06",100.0,"כלים חד-פעמיים"]],"now":[[["s166",100.0]],[["s168",100.0]],[["s167",100.0]],[["s169",100.0]],[["s165",100.0]]]},"18:4:1":{"cat":"A06","segs":[["A06",100.0,"כלים חד-פעמיים"]],"full":[[["p219",10.8],["p223",44.6],["p224",44.6]],[["p217",10.8],["p218",44.6],["p222",44.6]],[["p214",10.8],["p216",44.6],["p220",44.6]],[["p215",10.8],["p221",89.2]],[["p212",10.8],["p213",44.6],["p225",44.6]]],"cat_now":"A06","segs_now":[["A06",100.0,"כלים חד-פעמיים"]],"now":[[["s166",100.0]],[["s168",100.0]],[["s167",100.0]],[["s169",100.0]],[["s165",100.0]]]},"20:3:1":{"cat":"A06","segs":[["A06",100.0,"כלים חד-פעמיים"]],"full":[[["p244",20.2],["p234",39.9],["p229",39.9]],[["p211",20.2],["p230",26.6],["p227",26.6],["p226",26.6]],[["p208",20.2],["p235",26.6],["p233",53.2]],[["p205",20.2],["p232",39.9],["p231",39.9]]],"cat_now":"A06","segs_now":[["A06",100.0,"כלים חד-פעמיים"]],"now":[[["s234",100.0]],[["s233",100.0]],[["s232",100.0]],[["s231",100.0]]]},"20:2:1":{"cat":"A06","segs":[["A06",100.0,"כלים חד-פעמיים"]],"full":[[["p245",28.7],["p244",71.3]],[["p241",28.7],["p243",30.5],["p242",30.5],["p211",10.3]],[["p239",28.7],["p210",30.5],["p209",30.5],["p208",10.3]],[["p236",28.7],["p207",30.5],["p206",30.5],["p205",10.3]]],"cat_now":"A06","segs_now":[["A06",100.0,"כלים חד-פעמיים"]],"now":[[["s234",100.0]],[["s233",100.0]],[["s232",100.0]],[["s231",100.0]]]},"20:0:1":{"cat":"A06","segs":[["A06",64.6,"מפות ומפיות"],["A06",35.4,"כלים חד-פעמיים"]],"full":[[["p260",33.5],["p258",31.1],["p245",35.4]],[["p255",25.7],["p254",38.9],["p246",35.4]],[["p251",25.7],["p250",38.9],["p240",35.4]],[["p249",25.7],["p248",38.9],["p238",35.4]]],"cat_now":"A06","segs_now":[["A06",100.0,"כלים חד-פעמיים"]],"now":[[["s245",23.4],["s236",46.2],["s234",30.4]],[["s245",23.4],["s236",46.2],["s233",30.4]],[["s245",23.4],["s236",46.2],["s232",30.4]],[["s245",23.4],["s236",46.2],["s231",30.4]]]},"20:head:1":{"cat":"A06","segs":[["A06",91.0,"מפות ומפיות"]],"full":[[["p263",31.1],["p262",31.1],["p261",28.8]],[["p257",38.9],["p256",38.9],["p255",13.2]],[["p253",38.9],["p252",38.9],["p251",13.2]],[["p259",77.8],["p249",13.2]]],"cat_now":"A06","segs_now":[["A07",39.4,"רדיד אלומיניום"],["A06",51.6,"כלים חד-פעמיים"]],"now":[[["s267",39.4],["s245",51.6]],[["s267",39.4],["s245",51.6]],[["s267",39.4],["s245",51.6]],[["s267",39.4],["s245",51.6]]]},"21:head:1":{"cat":"A07","segs":[["A07",34.2,"תבניות אפייה"],["A07",56.8,"רדיד אלומיניום"]],"full":[[["p286",34.2],["p271",56.8]],[["p279",11.9],["p278",22.3],["p270",28.4],["p268",28.4]],[["p275",11.9],["p273",22.3],["p269",56.8]],[["p280",34.2],["p267",56.8]]],"cat_now":"A07","segs_now":[["A07",55.4,"תבניות אפייה"],["A07",35.6,"רדיד אלומיניום"]],"now":[[["s287",55.4],["s267",35.6]],[["s288",55.4],["s267",35.6]],[["s281",55.4],["s267",35.6]],[["s295",55.4],["s267",35.6]]]},"21:1:-1":{"cat":"A07","segs":[["A07",100.0,"תבניות אפייה"]],"full":[[["p291",33.6],["p290",33.5],["p289",32.9]],[["p285",22.4],["p284",22.3],["p283",22.4],["p282",22.4],["p279",10.5]],[["p294",22.4],["p293",22.3],["p288",22.4],["p287",22.4],["p275",10.5]],[["p296",22.4],["p295",44.7],["p281",22.4],["p280",10.5]]],"cat_now":"A07","segs_now":[["A07",100.0,"תבניות אפייה"]],"now":[[["s287",100.0]],[["s288",100.0]],[["s296",58.7],["s281",41.3]],[["s295",100.0]]]},"21:2:-1":{"cat":"A07","segs":[["A07",32.4,"שקיות אוכל"],["A07",67.6,"ניילון נצמד"]],"full":[[["p315",13.5],["p313",18.9],["p304",67.6]],[["p312",32.4],["p303",22.6],["p301",22.5],["p300",22.5]],[["p309",32.4],["p306",22.6],["p299",22.5],["p298",22.5]],[["p310",32.4],["p307",45.1],["p305",22.5]]],"cat_now":"A07","segs_now":[["A07",21.3,"אריזה אחר"],["A07",40.8,"שקיות אוכל"],["A07",38.0,"תבניות אפייה"]],"now":[[["s327",21.3],["s309",40.7],["s287",38.0]],[["s328",21.3],["s309",40.7],["s288",38.0]],[["s332",21.3],["s309",40.7],["s296",38.0]],[["s327",21.3],["s309",40.7],["s295",38.0]]]},"21:2:1":{"cat":"A07","segs":[["A07",75.7,"אריזה אחר"],["A07",24.3,"שקיות אוכל"]],"full":[[["p330",25.2],["p329",25.3],["p325",25.2],["p317",24.3]],[["p328",25.2],["p326",25.3],["p324",25.2],["p314",24.3]],[["p332",75.7],["p311",24.3]],[["p327",75.7],["p310",24.3]]],"cat_now":"A07","segs_now":[["A07",100.0,"אריזה אחר"]],"now":[[["s327",100.0]],[["s328",100.0]],[["s332",100.0]],[["s327",100.0]]]},"21:1:1":{"cat":"A08","segs":[["A08",100.0,"שקיות אשפה"]],"full":[[["p341",100.0]],[["p347",33.3],["p340",66.7]],[["p343",100.0]],[["p339",100.0]]],"cat_now":"A07","segs_now":[["A08",35.0,"שקיות אשפה"],["A07",65.0,"אריזה אחר"]],"now":[[["s343",35.0],["s327",65.0]],[["s343",35.0],["s328",65.0]],[["s343",35.0],["s332",65.0]],[["s344",35.0],["s327",65.0]]]},"21:0:1":{"cat":"A08","segs":[["A08",100.0,"שקיות אשפה"]],"full":[[["p344",66.7],["p341",33.3]],[["p347",100.0]],[["p346",100.0]],[["p339",100.0]]],"cat_now":"A08","segs_now":[["A08",100.0,"שקיות אשפה"]],"now":[[["s343",100.0]],[["s343",100.0]],[["s343",100.0]],[["s344",100.0]]]},"22:0:1":{"cat":"B05","segs":[["B05",57.1,"גילוח גברים"],["B05",42.9,"גילוח נשים"]],"full":[[["p946",22.8],["p948",11.5],["p971",11.4],["p982",11.4],["p998",42.9]],[["p944",14.3],["p945",14.3],["p947",14.2],["p972",14.3],["p994",14.3],["p995",14.3],["p996",14.3]],[["p938",14.3],["p939",14.3],["p940",14.2],["p943",14.3],["p991",14.3],["p992",14.3],["p993",14.3]],[["p937",28.6],["p969",14.2],["p973",14.3],["p989",28.6],["p990",14.3]]],"cat_now":"B09","segs_now":[["B05",36.9,"גילוח גברים"],["B09",63.1,"מגבונים"]],"now":[[["s969",36.9],["s1283",63.1]],[["s969",36.9],["s1283",63.1]],[["s971",36.9],["s1283",63.1]],[["s969",36.9],["s1284",63.1]]]},"22:1:1":{"cat":"B10","segs":[["B05",20.9,"סכינים חד-פעמיים"],["B05",23.5,"הסרת שיער"],["B10",55.6,"צמר גפן ומקלונים"]],"full":[[["p1021",7.0],["p1023",7.0],["p1024",6.9],["p1053",23.5],["p1302",55.6]],[["p1019",10.5],["p1020",10.4],["p1051",11.8],["p1052",11.7],["p1303",55.6]],[["p1022",20.9],["p1049",11.8],["p1050",11.7],["p1304",55.6]],[["p1018",20.9],["p1048",23.5],["p1302",55.6]]],"cat_now":"B09","segs_now":[["B09",86.9,"מגבונים"],["B03",13.1,"דאודורנטים לנשים"]],"now":[[["s1283",86.9],["s659",13.1]],[["s1283",86.9],["s659",13.1]],[["s1283",86.9],["s659",13.1]],[["s1284",86.9],["s659",13.1]]]},"02:3:1":{"cat":"B09","segs":[["B09",100.0,"חיתולים"]],"full":[[["p1278",50.6],["p1277",49.4]],[["p1276",100.0]],[["p1274",100.0]],[["p1273",100.0]],[["p1275",100.0]]],"cat_now":"B03","segs_now":[["B03",85.9,"דאודורנטים לגברים"],["B03",14.1,"דאודורנטים לנשים"]],"now":[[["s717",85.9],["s660",14.1]],[["s725",85.9],["s660",14.1]],[["s724",24.5],["s716",61.4],["s660",14.1]],[["s728",24.5],["s723",61.4],["s660",14.1]],[["s734",24.5],["s718",61.4],["s660",14.1]]]},"02:2:1":{"cat":"B09","segs":[["B09",51.9,"מגבונים"],["B09",48.1,"חיתולים"]],"full":[[["p1284",51.9],["p1278",48.1]],[["p1282",51.9],["p1276",48.1]],[["p1280",51.9],["p1274",48.1]],[["p1283",51.9],["p1273",48.1]],[["p1281",51.9],["p1275",48.1]]],"cat_now":"B06","segs_now":[["B06",63.1,"ניקוי פנים"],["B03",36.9,"דאודורנטים לגברים"]],"now":[[["s1063",63.1],["s717",36.9]],[["s1071",63.1],["s725",36.9]],[["s1073",63.1],["s724",36.9]],[["s1076",63.1],["s728",36.9]],[["s1075",63.1],["s734",36.9]]]},"02:1:1":{"cat":"B09","segs":[["B09",100.0,"מגבונים"]],"full":[[["p1284",100.0]],[["p1282",100.0]],[["p1280",100.0]],[["p1283",100.0]],[["p1281",100.0]]],"cat_now":"B06","segs_now":[["B06",24.8,"קרם פנים"],["B06",75.2,"ניקוי פנים"]],"now":[[["s1098",24.8],["s1072",69.1],["s1063",6.1]],[["s1100",24.8],["s1091",69.1],["s1071",6.1]],[["s1097",24.8],["s1092",69.1],["s1073",6.1]],[["s1096",24.8],["s1076",75.2]],[["s1099",24.8],["s1077",69.1],["s1075",6.1]]]},"02:0:1":{"cat":"B09","segs":[["B09",50.0,"טיפוח תינוק"],["B09",50.0,"מגבונים"]],"full":[[["p1287",50.0],["p1284",50.0]],[["p1287",50.0],["p1282",50.0]],[["p1287",50.0],["p1280",50.0]],[["p1286",50.0],["p1283",50.0]],[["p1287",50.0],["p1281",50.0]]],"cat_now":"B06","segs_now":[["B06",100.0,"קרם פנים"]],"now":[[["s1098",100.0]],[["s1100",100.0]],[["s1101",62.4],["s1097",37.6]],[["s1096",100.0]],[["s1102",62.4],["s1099",37.6]]]},"03:2:1":{"cat":"B09","segs":[["B09",100.0,"טיפוח תינוק"]],"full":[[["p1292",100.0]],[["p1289",100.0]],[["p1288",100.0]],[["p1298",100.0]],[["p1290",100.0]]],"cat_now":"B06","segs_now":[["B06",16.0,"גוף, ידיים ושפתיים"],["B06",84.0,"קרם פנים"]],"now":[[["s1141",16.0],["s1104",84.0]],[["s1141",16.0],["s1106",84.0]],[["s1140",16.0],["s1107",84.0]],[["s1139",16.0],["s1104",84.0]],[["s1141",16.0],["s1103",84.0]]]},"03:1:1":{"cat":"B03","segs":[["B03",75.0,"דאודורנטים לנשים"],["B09",25.0,"טיפוח תינוק"]],"full":[[["p702",10.7],["p701",10.7],["p668",10.7],["p667",10.8],["p666",10.7],["p660",10.7],["p659",10.7],["p1292",25.0]],[["p713",10.7],["p697",10.7],["p689",10.7],["p681",10.8],["p678",10.7],["p677",10.7],["p676",10.7],["p1289",25.0]],[["p712",10.7],["p692",10.7],["p690",21.5],["p682",32.1],["p1288",25.0]],[["p709",42.9],["p679",32.1],["p1298",25.0]],[["p708",10.7],["p706",10.7],["p691",10.7],["p680",10.8],["p675",10.7],["p663",10.7],["p661",10.7],["p1290",25.0]]],"cat_now":"B06","segs_now":[["B04",40.5,"מברשות שיניים"],["B06",59.5,"גוף, ידיים ושפתיים"]],"now":[[["s904",40.5],["s1141",59.5]],[["s904",40.5],["s1141",59.5]],[["s904",40.5],["s1140",59.5]],[["s904",40.5],["s1139",59.5]],[["s904",40.5],["s1141",59.5]]]},"03:0:1":{"cat":"B03","segs":[["B03",100.0,"דאודורנטים לגברים"]],"full":[[["p756",15.6],["p749",15.5],["p742",15.6],["p740",13.3],["p739",13.3],["p737",13.4],["p721",13.3]],[["p747",11.7],["p745",11.6],["p744",11.7],["p743",11.7],["p741",13.3],["p725",13.3],["p722",13.4],["p717",13.3]],[["p772",35.0],["p768",11.7],["p728",13.3],["p726",13.3],["p724",13.4],["p723",13.3]],[["p753",28.0],["p752",18.7],["p732",13.3],["p730",13.3],["p729",13.4],["p727",13.3]],[["p771",11.7],["p755",11.6],["p754",11.7],["p751",11.7],["p734",13.3],["p718",13.3],["p716",13.4],["p715",13.3]]],"cat_now":"B04","segs_now":[["B04",80.5,"מי פה וחוט דנטלי"],["B04",19.5,"מברשות שיניים"]],"now":[[["s933",80.5],["s904",19.5]],[["s933",80.5],["s904",19.5]],[["s933",80.5],["s904",19.5]],[["s931",80.5],["s904",19.5]],[["s933",80.5],["s904",19.5]]]},"05:0:1":{"cat":"B06","segs":[["B06",30.5,"גוף, ידיים ושפתיים"],["B06",41.2,"קרם פנים"],["B06",53.3,"ניקוי פנים"]],"full":[[["p1138",30.5],["p1106",8.3],["p1105",8.2],["p1098",8.2],["p1095",8.3],["p1094",8.2],["p1090",8.9],["p1089",8.9],["p1087",8.9],["p1072",8.8],["p1071",8.9],["p1063",8.9]],[["p1133",15.3],["p1127",15.2],["p1103",13.7],["p1100",13.8],["p1099",13.7],["p1091",13.3],["p1077",13.4],["p1075",13.3],["p1065",13.3]],[["p1128",15.3],["p1123",15.2],["p1107",13.7],["p1104",27.5],["p1076",26.7],["p1059",26.6]],[["p1122",30.5],["p1096",41.2],["p1074",53.3]],[["p1132",15.3],["p1131",15.2],["p1102",13.7],["p1101",13.8],["p1097",13.7],["p1092",13.3],["p1073",13.4],["p1060",26.6]]],"cat_now":"B01","segs_now":[["B01",112.7,"שמפו"],["B04",12.3,"מי פה וחוט דנטלי"]],"now":[[["s551",112.7],["s933",12.3]],[["s552",112.7],["s933",12.3]],[["s551",112.7],["s933",12.3]],[["s551",112.7],["s933",12.3]],[["s551",112.7],["s933",12.3]]]},"04:0:1":{"cat":"B11","segs":[["B11",46.3,"פלסטרים וחיטוי"],["B07",40.6,"הגנה מהשמש"],["B06",13.1,"גוף, ידיים ושפתיים"]],"full":[[["p1311",46.3],["p1164",40.6],["p1141",13.1]],[["p1311",46.3],["p1164",40.6],["p1141",13.1]],[["p1311",46.3],["p1164",40.6],["p1140",13.1]],[["p1315",46.3],["p1163",40.6],["p1139",13.1]],[["p1311",46.3],["p1164",40.6],["p1141",13.1]]],"cat_now":"B01","segs_now":[["B01",60.3,"עיצוב וטיפול"],["B01",39.7,"שמפו"]],"now":[[["s595",60.3],["s558",39.7]],[["s595",60.3],["s558",39.7]],[["s595",60.3],["s558",39.7]],[["s595",60.3],["s558",39.7]],[["s595",60.3],["s558",39.7]]]},"06:5:1":{"cat":"B04","segs":[["B04",100.0,"משחות שיניים"]],"full":[[["p801",37.3],["p839",62.7]],[["p807",37.3],["p814",31.3],["p813",31.4]],[["p802",37.3],["p804",62.7]],[["p801",37.3],["p800",62.7]],[["p803",37.3],["p806",31.3],["p805",31.4]]],"cat_now":"B02","segs_now":[["B02",100.0,"תחליב רחצה"]],"now":[[["s417",100.0]],[["s614",100.0]],[["s613",100.0]],[["s417",100.0]],[["s612",100.0]]]},"06:4:1":{"cat":"B04","segs":[["B04",86.0,"מברשות שיניים"],["B04",14.0,"משחות שיניים"]],"full":[[["p892",34.7],["p857",51.3],["p801",14.0]],[["p865",34.7],["p856",25.6],["p854",25.7],["p807",14.0]],[["p851",34.7],["p850",51.3],["p802",14.0]],[["p904",34.7],["p849",51.3],["p801",14.0]],[["p859",10.0],["p858",24.7],["p853",25.6],["p852",25.7],["p803",14.0]]],"cat_now":"B02","segs_now":[["B02",62.0,"סבון ידיים"],["B02",38.0,"תחליב רחצה"]],"now":[[["s626",62.0],["s417",38.0]],[["s628",62.0],["s614",38.0]],[["s628",62.0],["s613",38.0]],[["s628",62.0],["s417",38.0]],[["s628",62.0],["s612",38.0]]]},"06:3:1":{"cat":"B04","segs":[["B04",60.6,"מי פה וחוט דנטלי"],["B04",39.4,"מברשות שיניים"]],"full":[[["p918",17.8],["p914",42.8],["p892",39.4]],[["p909",32.1],["p908",28.5],["p879",39.4]],[["p906",60.6],["p855",24.7],["p851",14.7]],[["p933",60.6],["p904",39.4]],[["p927",32.1],["p907",28.5],["p860",24.7],["p859",14.7]]],"cat_now":"B08","segs_now":[["B08",78.2,"תחבושות"],["B02",21.8,"סבון ידיים"]],"now":[[["s1182",16.2],["s1181",62.0],["s626",21.8]],[["s1182",16.2],["s1180",62.0],["s628",21.8]],[["s1182",16.2],["s1181",62.0],["s628",21.8]],[["s1182",16.2],["s1181",62.0],["s628",21.8]],[["s1182",16.2],["s1181",62.0],["s628",21.8]]]},"06:2:1":{"cat":"B01","segs":[["B01",75.1,"שמפו"],["B04",24.9,"מי פה וחוט דנטלי"]],"full":[[["p542",37.5],["p535",37.6],["p918",24.9]],[["p546",18.8],["p541",18.7],["p537",18.8],["p536",18.8],["p910",24.9]],[["p550",30.0],["p547",45.1],["p906",24.9]],[["p554",30.0],["p548",45.1],["p933",24.9]],[["p553",37.5],["p549",37.6],["p931",24.9]]],"cat_now":"A06","segs_now":[["A06",82.5,"מפות ומפיות"],["B08",17.5,"תחבושות"]],"now":[[["s259",82.5],["s1182",17.5]],[["s259",82.5],["s1182",17.5]],[["s260",82.5],["s1182",17.5]],[["s258",82.5],["s1182",17.5]],[["s259",82.5],["s1182",17.5]]]},"06:1:1":{"cat":"B01","segs":[["B01",33.4,"מרכך"],["B01",66.6,"שמפו"]],"full":[[["p568",33.4],["p533",66.6]],[["p566",33.4],["p552",66.6]],[["p567",33.4],["p551",22.2],["p538",44.4]],[["p560",33.4],["p557",22.2],["p534",44.4]],[["p569",33.4],["p558",66.6]]],"cat_now":"A12","segs_now":[["A12",50.9,"ציוד למנגל"],["A06",49.1,"מפות ומפיות"]],"now":[[["s523",50.9],["s259",49.1]],[["s529",50.9],["s259",49.1]],[["s529",50.9],["s260",49.1]],[["s529",50.9],["s258",49.1]],[["s529",50.9],["s259",49.1]]]},"06:0:1":{"cat":"B01","segs":[["B01",50.0,"עיצוב וטיפול"],["B01",50.0,"נגד קשקשים"]],"full":[[["p601",25.0],["p586",25.0],["p578",50.0]],[["p587",25.0],["p585",25.0],["p577",50.0]],[["p600",50.0],["p579",16.7],["p574",33.3]],[["p595",50.0],["p576",50.0]],[["p594",25.0],["p590",25.0],["p580",16.7],["p575",33.3]]],"cat_now":"A04","segs_now":[["A04",56.0,"ג'ל ואבקת כביסה"],["A12",44.0,"ציוד למנגל"]],"now":[[["s76",56.0],["s523",44.0]],[["s76",56.0],["s529",44.0]],[["s76",56.0],["s529",44.0]],[["s76",56.0],["s529",44.0]],[["s76",56.0],["s529",44.0]]]},"07:2:1":{"cat":"B02","segs":[["B02",100.0,"תחליב רחצה"]],"full":[[["p614",33.3],["p612",33.4],["p604",33.3]],[["p608",50.0],["p605",50.0]],[["p613",25.0],["p611",75.0]],[["p610",25.0],["p607",75.0]],[["p609",50.0],["p606",50.0]]],"cat_now":"A04","segs_now":[["A04",100.0,"ג'ל ואבקת כביסה"]],"now":[[["s87",100.0]],[["s87",100.0]],[["s87",100.0]],[["s81",100.0]],[["s87",100.0]]]},"07:1:1":{"cat":"B02","segs":[["B02",17.2,"סבון מוצק"],["B02",82.8,"סבון ידיים"]],"full":[[["p641",17.2],["p627",82.8]],[["p630",17.2],["p626",20.7],["p622",62.1]],[["p656",17.2],["p620",82.8]],[["p631",17.2],["p628",82.8]],[["p651",17.2],["p619",82.8]]],"cat_now":"A04","segs_now":[["A04",76.0,"מרכך כביסה"],["A04",24.0,"ג'ל ואבקת כביסה"]],"now":[[["s93",76.0],["s87",24.0]],[["s93",76.0],["s87",24.0]],[["s99",76.0],["s87",24.0]],[["s100",76.0],["s81",24.0]],[["s93",76.0],["s87",24.0]]]},"07:0:1":{"cat":"B08","segs":[["B08",80.7,"תחבושות"],["B02",19.3,"סבון מוצק"]],"full":[[["p1190",16.1],["p1184",16.2],["p1177",16.1],["p1176",16.2],["p1175",16.1],["p650",19.3]],[["p1180",26.9],["p1172",26.9],["p1171",26.9],["p630",19.3]],[["p1168",80.7],["p656",19.3]],[["p1167",80.7],["p631",19.3]],[["p1181",26.9],["p1170",53.8],["p651",19.3]]],"cat_now":"A04","segs_now":[["A04",100.0,"מרכך כביסה"]],"now":[[["s93",100.0]],[["s93",100.0]],[["s99",100.0]],[["s100",100.0]],[["s93",100.0]]]},"24:1:1":{"cat":"B08","segs":[["B08",66.5,"תחבושות"]],"full":[[["p1192",39.3],["p1224",27.2]],[["p1185",10.1],["p1182",29.2],["p1169",27.2]],[["p1191",19.8],["p1188",19.5],["p1224",27.2]],[["p1183",39.3],["p1218",27.2]],[["p1187",19.4],["p1186",19.5],["p1224",27.2]]],"cat_now":"A04","segs_now":[["A04",66.5,"מרכך כביסה"]],"now":[[["s101",66.5]],[["s101",66.5]],[["s101",66.5]],[["s101",66.5]],[["s101",66.5]]]},"24:0:1":{"cat":"B08","segs":[["B08",80.9,"מגיני תחתון"],["B08",19.1,"תחבושות"]],"full":[[["p1252",40.4],["p1251",40.5],["p1192",19.1]],[["p1268",40.4],["p1267",40.5],["p1185",19.1]],[["p1244",20.2],["p1240",60.7],["p1191",19.1]],[["p1243",20.2],["p1239",60.7],["p1183",19.1]],[["p1242",40.4],["p1241",40.5],["p1189",19.1]]],"cat_now":"A04","segs_now":[["A04",42.5,"נלווים לכביסה"],["A04",57.5,"מסירי כתמים"]],"now":[[["s112",42.5],["s106",57.5]],[["s112",42.5],["s106",57.5]],[["s112",42.5],["s106",57.5]],[["s112",42.5],["s106",57.5]],[["s112",42.5],["s106",57.5]]]}}`),cells:{hive:{0:{cat:`A10`,full:[`p451`,`p455`,`p457`],cat_now:`A10`,now:[`s455`]},1:{cat:`A10`,full:[`p452`,`p453`],cat_now:`A10`,now:[`s455`]},2:{cat:`A10`,full:[`p454`,`p456`],cat_now:`A10`,now:[`s454`]},3:{cat:`A05`,full:[`p122`],cat_now:`A05`,now:[`s128`]},4:{cat:`A05`,full:[`p123`],cat_now:`A05`,now:[`s128`]},5:{cat:`A05`,full:[`p127`],cat_now:`A05`,now:[`s128`]},6:{cat:`A05`,full:[`p125`],cat_now:`A05`,now:[`s125`]},7:{cat:`A05`,full:[`p128`],cat_now:`A05`,now:[`s125`]},8:{cat:`A05`,full:[`p128`],cat_now:`A05`,now:[`s128`]},9:{cat:`A05`,full:[`p126`],cat_now:`A05`,now:[`s126`]},10:{cat:`A05`,full:[`p126`],cat_now:`A05`,now:[`s125`]},11:{cat:`A05`,full:[`p124`],cat_now:`A05`,now:[`s125`]},12:{cat:`A11`,full:[`p468`,`p488`,`p489`],cat_now:`A05`,now:[`s126`]},13:{cat:`A11`,full:[`p477`,`p487`],cat_now:`A05`,now:[`s126`]},14:{cat:`A11`,full:[`p462`,`p469`],cat_now:`A05`,now:[`s126`]}}},pallets:[{id:`T2-L-01`,zone:`tent2`,cat:`A05`,x:-1216.65,z:1140,rotation:180,full:[`p130`],now:[`s130`],stack:`cartons`},{id:`T2-L-02`,zone:`tent2`,cat:`A05`,x:-1116.65,z:1140,rotation:180,full:[`p135`],now:[`s135`],stack:`cartons`},{id:`T2-L-03`,zone:`tent2`,cat:`A05`,x:-1016.65,z:1140,rotation:180,full:[`p125`],now:[`s131`],stack:`cartons`},{id:`T2-L-04`,zone:`tent2`,cat:`A05`,x:-916.65,z:1140,rotation:180,full:[`p117`],now:[`s125`],stack:`packs`},{id:`T2-L-05`,zone:`tent2`,cat:`A05`,x:-816.65,z:1140,rotation:180,full:[`p117`],now:[`s118`],stack:`packs`},{id:`T2-L-06`,zone:`tent2`,cat:`A05`,x:-716.65,z:1140,rotation:180,full:[`p117`],now:[`s118`],stack:`packs`},{id:`T2-L-07`,zone:`tent2`,cat:`A05`,x:-616.65,z:1140,rotation:180,full:[`p118`],now:[`s118`],stack:`packs`},{id:`T2-L-08`,zone:`tent2`,cat:`A05`,x:-516.65,z:1140,rotation:180,full:[`p118`],now:[`s118`],stack:`packs`},{id:`T2-L-09`,zone:`tent2`,cat:`A05`,x:-416.65,z:1140,rotation:180,full:[`p118`],now:[`s118`],stack:`packs`},{id:`T2-L-10`,zone:`tent2`,cat:`A05`,x:-316.65,z:1140,rotation:180,full:[`p118`],now:[`s120`],stack:`packs`},{id:`T2-L-11`,zone:`tent2`,cat:`A05`,x:-216.65,z:1140,rotation:180,full:[`p120`],now:[`x1`],stack:`packs`},{id:`T2-L-12`,zone:`tent2`,cat:`A05`,x:-116.65,z:1140,rotation:180,full:[`p120`],now:[`x2`],stack:`packs`},{id:`T2-E-01`,zone:`tent2`,cat:`A03`,x:-1206.65,z:600,rotation:90,full:[`p58`],now:[`s58`],stack:`cartons`},{id:`T2-E-02`,zone:`tent2`,cat:`A04`,x:-1206.65,z:700,rotation:90,full:[`p75`],now:[`s76`],stack:`cartons`},{id:`T2-E-03`,zone:`tent2`,cat:`A04`,x:-1206.65,z:800,rotation:90,full:[`p76`],now:[`s93`],stack:`cartons`},{id:`T2-E-04`,zone:`tent2`,cat:`A04`,x:-1206.65,z:900,rotation:90,full:[`p93`],now:[`s99`],stack:`cartons`},{id:`T2-E-05`,zone:`tent2`,cat:`A04`,x:-1206.65,z:1e3,rotation:90,full:[`p94`],now:[`s100`],stack:`cartons`},{id:`T2-SL-01`,zone:`tent2`,cat:`A02`,x:-1216.65,z:460,full:[`p40`],now:[`s57`],stack:`cartons`,cat_now:`A03`},{id:`T2-SL-02`,zone:`tent2`,cat:`A02`,x:-1116.65,z:460,full:[`p42`],now:[`s16`],stack:`cartons`,cat_now:`A01`},{id:`T2-SL-03`,zone:`tent2`,cat:`A02`,x:-1016.65,z:460,full:[`p42`],now:[`s21`],stack:`cartons`,cat_now:`A01`},{id:`T2-SR-01`,zone:`tent2`,cat:`A01`,x:-516.65,z:460,full:[`p18`],now:[`s18`],stack:`cartons`},{id:`T2-SR-02`,zone:`tent2`,cat:`A01`,x:-416.65,z:460,full:[`p18`],now:[`s15`],stack:`cartons`},{id:`T2-SR-03`,zone:`tent2`,cat:`A08`,x:-316.65,z:460,full:[`p339`],now:[`s343`],stack:`cartons`},{id:`T2-SR-04`,zone:`tent2`,cat:`A08`,x:-216.65,z:460,full:[`p340`],now:[`s344`],stack:`cartons`},{id:`T2-SR-05`,zone:`tent2`,cat:`A06`,x:-116.65,z:460,full:[`p174`],now:[`s174`],stack:`cartons`},{id:`T2-M-01`,zone:`tent2`,cat:`A06`,x:-566.65,z:850,rotation:270,full:[`p231`],now:[`s231`],stack:`cartons`,low:!0},{id:`T2-M-02`,zone:`tent2`,cat:`A06`,x:-446.65,z:850,rotation:90,full:[`p232`],now:[`s232`],stack:`cartons`,low:!0},{id:`T2-M-03`,zone:`tent2`,cat:`A06`,x:-326.65,z:850,rotation:90,full:[`p233`],now:[`s233`],stack:`cartons`,low:!0},{id:`T1-L-01`,zone:`tent1`,cat:`C01`,x:-16.65,z:1140,rotation:180,full:[`p1325`],now:[`s1326`],stack:`packs`},{id:`T1-L-02`,zone:`tent1`,cat:`C01`,x:83.35,z:1140,rotation:180,full:[`p1326`],now:[`s1326`],stack:`packs`},{id:`T1-L-03`,zone:`tent1`,cat:`C01`,x:183.35,z:1140,rotation:180,full:[`p1329`],now:[`s1329`],stack:`cartons`},{id:`T1-L-04`,zone:`tent1`,cat:`C01`,x:283.35,z:1140,rotation:180,full:[`p1344`],now:[`s1344`],stack:`cartons`},{id:`T1-L-05`,zone:`tent1`,cat:`C01`,x:383.35,z:1140,rotation:180,full:[`p1348`],now:[`s1348`],stack:`cartons`},{id:`T1-L-06`,zone:`tent1`,cat:`C01`,x:483.35,z:1140,rotation:180,full:[`p1349`],now:[`s1349`],stack:`cartons`},{id:`T1-L-07`,zone:`tent1`,cat:`C01`,x:583.35,z:1140,rotation:180,full:[`p1328`],now:[`s1323`],stack:`cartons`,stack_now:`packs`},{id:`T1-L-08`,zone:`tent1`,cat:`C01`,x:683.35,z:1140,rotation:180,full:[`p1345`],now:[`s1323`],stack:`cartons`,stack_now:`packs`},{id:`T1-L-09`,zone:`tent1`,cat:`C01`,x:783.35,z:1140,rotation:180,full:[`p1346`],now:[`s1323`],stack:`cartons`,stack_now:`packs`},{id:`T1-L-10`,zone:`tent1`,cat:`C01`,x:883.35,z:1140,rotation:180,full:[`p1389`],now:[`s1323`],stack:`cartons`,stack_now:`packs`},{id:`T1-S-01`,zone:`tent1`,cat:`C01`,x:-16.65,z:460,full:[`p1323`],now:[`s367`],stack:`packs`,stack_now:`cartons`},{id:`T1-S-02`,zone:`tent1`,cat:`C01`,x:83.35,z:460,full:[`p1324`],now:[`s1345`],stack:`packs`,stack_now:`cartons`},{id:`T1-S-03`,zone:`tent1`,cat:`C01`,x:183.35,z:460,full:[`p1334`],now:[`s1334`],stack:`cartons`},{id:`T1-S-04`,zone:`tent1`,cat:`C01`,x:283.35,z:460,full:[`p1335`],now:[`s1335`],stack:`cartons`},{id:`T1-S-05`,zone:`tent1`,cat:`C01`,x:383.35,z:460,full:[`p1336`],now:[`s41`],stack:`cartons`},{id:`T1-S-06`,zone:`tent1`,cat:`C01`,x:483.35,z:460,full:[`p1337`],now:[`s1337`],stack:`cartons`},{id:`T1-S-07`,zone:`tent1`,cat:`C01`,x:583.35,z:460,full:[`p1338`],now:[`s1336`],stack:`cartons`},{id:`T1-S-08`,zone:`tent1`,cat:`C01`,x:683.35,z:460,full:[`p1339`],now:[`s1338`],stack:`cartons`},{id:`T1-S-09`,zone:`tent1`,cat:`C01`,x:783.35,z:460,full:[`p1340`],now:[`s1341`],stack:`cartons`},{id:`T1-S-10`,zone:`tent1`,cat:`C01`,x:883.35,z:460,full:[`p1341`],now:[`s1346`],stack:`cartons`},{id:`T2-N-01`,zone:`tent2`,cat:`A06`,x:-566.65,z:750,rotation:270,full:[`p221`],now:[`s234`],stack:`cartons`,low:!0},{id:`T2-N-02`,zone:`tent2`,cat:`A06`,x:-446.65,z:750,rotation:90,full:[`p215`],now:[`s216`],stack:`cartons`,low:!0},{id:`T2-N-03`,zone:`tent2`,cat:`A06`,x:-326.65,z:750,rotation:90,full:[`p220`],now:[`s222`],stack:`cartons`,low:!0},{id:`T1-MA-01`,zone:`tent1`,cat:`A06`,x:-6.65,z:750,rotation:270,full:[`p177`],now:[`s177`],stack:`cartons`,low:!0},{id:`T1-MA-02`,zone:`tent1`,cat:`A06`,x:113.35,z:750,rotation:90,full:[`p172`],now:[`s172`],stack:`cartons`,low:!0},{id:`T1-MA-03`,zone:`tent1`,cat:`A07`,x:233.35,z:750,rotation:90,full:[`p280`],now:[`s281`],stack:`cartons`,low:!0},{id:`T1-MB-01`,zone:`tent1`,cat:`A05`,x:-6.65,z:850,rotation:270,full:[`p131`],now:[`s132`],stack:`cartons`,low:!0},{id:`T1-MB-02`,zone:`tent1`,cat:`A05`,x:113.35,z:850,rotation:90,full:[`p132`],now:[`s134`],stack:`cartons`,low:!0},{id:`T1-MB-03`,zone:`tent1`,cat:`A05`,x:233.35,z:850,rotation:90,full:[`p134`],now:[`s448`],stack:`cartons`,low:!0},{id:`T1-MC-01`,zone:`tent1`,cat:`A04`,x:553.35,z:750,rotation:270,full:[`p92`],now:[`s101`],stack:`cartons`,low:!0},{id:`T1-MC-02`,zone:`tent1`,cat:`A02`,x:673.35,z:750,rotation:90,full:[`p44`],now:[`s59`],stack:`cartons`,low:!0,cat_now:`A03`},{id:`T1-MD-01`,zone:`tent1`,cat:`A05`,x:553.35,z:850,rotation:270,full:[`p136`],now:[`s435`],stack:`cartons`,low:!0},{id:`T1-MD-02`,zone:`tent1`,cat:`A08`,x:673.35,z:850,rotation:90,full:[`p341`],now:[`s133`],stack:`cartons`,low:!0,cat_now:`A05`},{id:`BRG-01`,zone:`bargains`,cat:`BARGAINS`,x:1143.35,z:700,rotation:90,full:[],now:[],stack:`cartons`,low:!0,title:`אזור מציאות`},{id:`BRG-02`,zone:`bargains`,cat:`BARGAINS`,x:1143.35,z:800,rotation:90,full:[],now:[],stack:`cartons`,low:!0,title:`אזור מציאות`},{id:`BRG-03`,zone:`bargains`,cat:`BARGAINS`,x:1143.35,z:900,rotation:90,full:[],now:[],stack:`cartons`,low:!0,title:`אזור מציאות`}],pallets_prev:{"T2-L-01":[[-1216.65,1140,180]],"T2-L-02":[[-1116.65,1140,180]],"T2-L-03":[[-1016.65,1140,180]],"T2-L-04":[[-916.65,1140,180]],"T2-L-05":[[-816.65,1140,180]],"T2-L-06":[[-716.65,1140,180]],"T2-L-07":[[-616.65,1140,180]],"T2-L-08":[[-516.65,1140,180]],"T2-L-09":[[-416.65,1140,180]],"T2-L-10":[[-316.65,1140,180]],"T2-L-11":[[-216.65,1140,180]],"T2-L-12":[[-116.65,1140,180]],"T2-E-01":[[-1206.65,600,90]],"T2-E-02":[[-1206.65,700,90]],"T2-E-03":[[-1206.65,800,90]],"T2-E-04":[[-1206.65,900,90]],"T2-E-05":[[-1206.65,1e3,90]],"T2-SL-01":[[-1216.65,460,0]],"T2-SL-02":[[-1116.65,460,0]],"T2-SL-03":[[-1016.65,460,0]],"T2-SR-01":[[-516.65,460,0]],"T2-SR-02":[[-416.65,460,0]],"T2-SR-03":[[-316.65,460,0]],"T2-SR-04":[[-216.65,460,0]],"T2-SR-05":[[-116.65,460,0]],"T2-M-01":[[-516.65,800,0],[-516.65,860,0],[-566.65,850,270]],"T2-M-02":[[-416.65,800,0],[-416.65,860,0],[-446.65,850,90]],"T2-M-03":[[-316.65,800,0],[-316.65,860,0],[-326.65,850,90]],"T1-L-01":[[-16.65,1140,180]],"T1-L-02":[[83.35,1140,180]],"T1-L-03":[[183.35,1140,180]],"T1-L-04":[[283.35,1140,180]],"T1-L-05":[[383.35,1140,180]],"T1-L-06":[[483.35,1140,180]],"T1-L-07":[[583.35,1140,180]],"T1-L-08":[[683.35,1140,180]],"T1-L-09":[[783.35,1140,180]],"T1-L-10":[[883.35,1140,180]],"T1-S-01":[[-16.65,460,0]],"T1-S-02":[[83.35,460,0]],"T1-S-03":[[183.35,460,0]],"T1-S-04":[[283.35,460,0]],"T1-S-05":[[383.35,460,0]],"T1-S-06":[[483.35,460,0]],"T1-S-07":[[583.35,460,0]],"T1-S-08":[[683.35,460,0]],"T1-S-09":[[783.35,460,0]],"T1-S-10":[[883.35,460,0]],"T1-M-01":[[-16.65,800,0]],"T1-M-02":[[83.35,800,0]],"T1-M-03":[[183.35,800,0]],"BRG-01":[[483.35,800,0],[1233.35,800,0],[1143.35,700,90]],"BRG-02":[[583.35,800,0],[1333.35,800,0],[1143.35,800,90]],"BRG-03":[[683.35,800,0],[1433.35,800,0],[1143.35,900,90]],"T1-N-01":[[483.35,800,0]],"T1-N-02":[[583.35,800,0]],"T1-N-03":[[683.35,800,0]],"T2-N-01":[[-516.65,740,180],[-566.65,750,270]],"T2-N-02":[[-416.65,740,180],[-446.65,750,90]],"T2-N-03":[[-316.65,740,180],[-326.65,750,90]],"T1-MA-01":[[-16.65,740,180],[-6.65,750,270]],"T1-MA-02":[[83.35,740,180],[113.35,750,90]],"T1-MA-03":[[183.35,740,180],[233.35,750,90]],"T1-MB-01":[[-16.65,860,0],[-6.65,850,270]],"T1-MB-02":[[83.35,860,0],[113.35,850,90]],"T1-MB-03":[[183.35,860,0],[233.35,850,90]],"T1-MC-01":[[483.35,740,180],[553.35,750,270]],"T1-MC-02":[[583.35,740,180],[673.35,750,90]],"T1-MC-03":[[683.35,740,180]],"T1-MD-01":[[483.35,860,0],[553.35,850,270]],"T1-MD-02":[[583.35,860,0],[673.35,850,90]],"T1-MD-03":[[683.35,860,0]]},pallets_put_back:!1},fu=ou,pu=e=>({W:e.columns*(e.cell_width+e.board_thickness_placeholder)+e.board_thickness_placeholder,H:e.base_height_placeholder+e.rows*(e.cell_height+e.board_thickness_placeholder)+e.board_thickness_placeholder}),mu=e=>e.columns*(e.rows-(e.unusable_rows??[]).filter(t=>t>=0&&t<e.rows).length),hu=su.common,gu=new Map(su.types.map(e=>[e.id,e])),_u=cu,vu=lu,yu=du,bu=uu.categories??[],xu=uu.groups??[],Su=uu.products??[],Cu=new Map(Su.map(e=>[e.id,e])),wu=uu.totals??null,Tu=0xdc2626,Eu=document.getElementById(`c`),Du=new Sl({canvas:Eu,antialias:!0,preserveDrawingBuffer:!0});Du.setPixelRatio(Math.min(window.devicePixelRatio,2));var Ou=new Pn;Ou.background=new q(0xdfe3e6),Ou.add(new Ea(0xffffff,0x9aa0a6,2.2));var ku=new Va(0xffffff,1.6);ku.position.set(-6,12,8),Ou.add(ku);var Au=fu.walls.chains.flatMap(e=>e.points),ju=_u.units.flatMap(e=>Xl(e,gu)),Mu=fu.outside,Nu=Mu?(()=>{let e=Mu.tents.reduce((e,t)=>e+t.length,0),t=Math.max(...Mu.tents.map(e=>e.depth)),n=Mu.entrance_meets_tent,r=Mu.tents.slice(0,Mu.tents.findIndex(e=>e.id===n.tent_id)).reduce((e,t)=>e+t.length,0),i=Mu.entrance.door_center_x_placeholder-r-n.from_left_end_placeholder,a=Mu.distance_from_front_placeholder;return{x0:i,x1:i+e,z0:a,z1:a+t}})():null,Pu=Zl([...Au,...ju,...Nu?[[Nu.x0,Nu.z0],[Nu.x1,Nu.z1]]:[],...(yu.pallets??[]).map(e=>[e.x,e.z])]),Fu=fu.ceiling_height??fu.ceiling_height_placeholder;function Q(e,t,n,r,i,a,o){let s=new vi(new Ui(Z(e),Z(t),Z(n)),r);return s.position.set(Z(i),Z(a),Z(o)),s}var Iu=new Map;function Lu(e,t){let n=`${e}|${t.bg}|${t.fg}|${+!!t.round}`,r=Iu.get(n);if(r){let e=new $r(new zr({map:r.tex,depthTest:!1,transparent:!0}));return e.scale.set(Z(t.heightCm)*r.ratio,Z(t.heightCm),1),e.renderOrder=10,e}let i=`bold 56px "Segoe UI", Arial, sans-serif`,a=document.createElement(`canvas`),o=a.getContext(`2d`);o.font=i;let s=Math.ceil(o.measureText(e).width);a.height=88,a.width=t.round?88:s+36,o.font=i,o.fillStyle=t.bg;let c=t.round?44:16;o.beginPath(),o.roundRect(0,0,a.width,a.height,c),o.fill(),o.fillStyle=t.fg,o.textAlign=`center`,o.textBaseline=`middle`,o.fillText(e,a.width/2,a.height/2+3);let l=new zi(a);l.colorSpace=Re,Iu.set(n,{tex:l,ratio:a.width/a.height});let u=new $r(new zr({map:l,depthTest:!1,transparent:!0}));return u.scale.set(Z(t.heightCm)*(a.width/a.height),Z(t.heightCm),1),u.renderOrder=10,u}var Ru=new En;Ou.add(Ru);{let e=fu.floor_tiles.tile_size_x,t=fu.floor_tiles.tile_size_z,r=Math.floor((Pu.minX-300)/e)*e,i=Math.ceil((Pu.maxX+300)/e)*e,a=Math.floor((Pu.minZ-300)/t)*t,o=Math.ceil((Pu.maxZ+300)/t)*t,s=document.createElement(`canvas`);s.width=s.height=128;let c=s.getContext(`2d`);c.fillStyle=fu.floor_tiles.color,c.fillRect(0,0,128,128),c.strokeStyle=fu.floor_tiles.grout_color,c.lineWidth=4,c.strokeRect(0,0,128,128);let l=new zi(s);l.colorSpace=Re,l.wrapS=l.wrapT=n,l.repeat.set((i-r)/e,(o-a)/t),l.anisotropy=Du.capabilities.getMaxAnisotropy();let u=new vi(new Wi(Z(i-r),Z(o-a)),new na({map:l,roughness:.9}));u.rotation.x=-Math.PI/2,u.position.set(Z((r+i)/2),0,Z((a+o)/2)),Ou.add(u)}if(Mu&&Nu){let e=Pu.minX-300,t=Pu.maxX+300,n=Math.max(Mu.ground_depth_placeholder,Nu.z1+300),r=new vi(new Wi(Z(t-e),Z(n)),new na({color:Mu.ground_color,roughness:1}));r.rotation.x=-Math.PI/2,r.position.set(Z((e+t)/2),Z(.4),Z(n/2)),Ou.add(r);let i=Mu.eave_height_placeholder,a=Mu.ridge_height_placeholder,o=new na({color:Mu.post_color,roughness:.6}),s=new oi({color:4674921}),c=new na({color:Mu.tent_color,side:2,transparent:!0,opacity:.35,depthWrite:!1}),l=Mu.entrance;if(l){let n=l.door_center_x_placeholder,r=l.door_width_placeholder,i=l.door_height_placeholder,a=new na({color:l.glass_color,transparent:!0,opacity:.4,side:2,depthWrite:!1}),o=new na({color:l.frame_color,roughness:.4,metalness:.5}),s=r/l.door_panels;for(let e=0;e<l.door_panels;e++){let t=n-r/2+s*(e+.5),o=Q(s-4,i-6,2,a,t,i/2,0);o.raycast=()=>{},Ou.add(o)}for(let e=0;e<=l.door_panels;e++)Ou.add(Q(4,i,5,o,n-r/2+s*e,i/2,0));if(Ou.add(Q(r+4,8,6,o,n,i+4,0)),Ou.add(Q(r,1,10,o,n,1.2,0)),Fu>i+8){let e=Q(r+4,Fu-i-8,4,new na({color:fu.wall_color}),n,(Fu+i+8)/2,0);e.raycast=()=>{},Ou.add(e)}let c=Math.min(l.ramp_length_placeholder,Nu.z0),u=(n,r,i)=>{let a=new vi(new Wi(Z(t-e),Z(r-n)),new na({color:i,roughness:1}));a.rotation.x=-Math.PI/2,a.position.set(Z((e+t)/2),Z(.8),Z((n+r)/2)),a.raycast=()=>{},Ou.add(a)};if(u(0,c,Mu.bed_color),Nu.z0>c){u(c,Nu.z0,Mu.sidewalk_color);let n=Q(t-e,3,12,new na({color:Mu.curb_color,roughness:1}),(e+t)/2,1.5,Nu.z0-9);n.raycast=()=>{},Ou.add(n)}let d=l.path_width_far_placeholder,f=Z(1.2),p=new Or;p.setAttribute(`position`,new gr([Z(n-r/2),f,0,Z(n+r/2),f,0,Z(n+d/2),f,Z(c),Z(n-d/2),f,Z(c)],3)),p.setIndex([0,2,1,0,3,2]),p.computeVertexNormals(),Ou.add(new vi(p,new na({color:l.path_color,roughness:1,side:2})));let m=new na({color:l.rail_color,roughness:.3,metalness:.8}),h=l.rail_height_placeholder;for(let e of[-1,1]){let t=[n+e*r/2,20],i=[n+e*d/2,c-20],a=Q(Kl(t,i),4,4,m,(t[0]+i[0])/2,h,(t[1]+i[1])/2);a.rotation.y=Math.atan2(-(i[1]-t[1]),i[0]-t[0]),Ou.add(a);for(let e of[0,1/3,2/3,1])Ou.add(Q(4,h,4,m,t[0]+(i[0]-t[0])*e,h/2,t[1]+(i[1]-t[1])*e))}}let u=Nu.x0;for(let e of Mu.tents){let t=u+e.length/2,n=Nu.z0+e.depth/2;for(let[r,i,a,o]of[[e.length,6,t,Nu.z0],[e.length,6,t,Nu.z0+e.depth],[6,e.depth,u,n],[6,e.depth,u+e.length,n]])Ou.add(Q(r,1,i,s,a,1,o));for(let t of[u,u+e.length])for(let n of[Nu.z0,Nu.z0+e.depth])Ou.add(Q(8,i,8,o,t,i/2,n));let r=a-i,l=Math.hypot(e.depth/2,r),d=Math.atan2(r,e.depth/2);for(let r of[1,-1]){let o=new vi(new Wi(Z(e.length),Z(l)),c);o.rotation.x=r*(Math.PI/2-d),o.position.set(Z(t),Z((i+a)/2),Z(n-r*e.depth/4)),o.raycast=()=>{},Ou.add(o)}let f=Lu(e.label,{bg:`#475569`,fg:`#ffffff`,heightCm:60});f.position.set(Z(t),Z(a+40),Z(Nu.z0-60)),Ru.add(f),u+=e.length}}{let e=new na({color:fu.wall_color,side:2,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:8}),t=new oi({color:2043190});for(let n of fu.walls.chains)n.segments.forEach((r,i)=>{let a=n.points[i],o=n.points[i+1],s=Kl(a,o),c=r.source===`placeholder`,l=[(a[0]+o[0])/2,(a[1]+o[1])/2],u=Math.atan2(-(o[1]-a[1]),o[0]-a[0]),d=e=>[a[0]+(o[0]-a[0])*e/s,a[1]+(o[1]-a[1])*e/s],f=(fu.fixtures??[]).find(e=>e.wall.chain===n.id&&e.wall.segment===i),p=f?pu(f):null,m=f&&p?s/2+f.offset_along_wall_placeholder-p.W/2:0,h=p?m+p.W:0,g=f?[[0,m,0,Fu],[h,s,0,Fu],[m,h,p.H,Fu]]:[[0,s,0,Fu]];for(let[t,n,r,i]of g){if(n-t<.01||i-r<.01)continue;let a=new vi(new Wi(Z(n-t),Z(i-r)),e),o=d((t+n)/2);a.position.set(Z(o[0]),Z((r+i)/2),Z(o[1])),a.rotation.y=u,Ou.add(a)}for(let[e,n]of f?[[0,m],[h,s]]:[[0,s]]){if(n-e<.01)continue;let r=d((e+n)/2),i=Q(n-e,1,6,t,r[0],.5,r[1]);i.rotation.y=u,Ou.add(i)}if(c)return;let _=Lu(String(r.length),{bg:`#ffffff`,fg:`#1f2d36`,heightCm:30});_.position.set(Z(l[0]),Z(Fu+25),Z(l[1])),Ru.add(_)});for(let e of fu.labels.filter(e=>e.kind!==`missing`)){let t=Lu(e.text,{bg:`#0f766e`,fg:`#ffffff`,heightCm:34});t.position.set(Z(e.x),Z(40),Z(e.z)),Ru.add(t)}}var zu=new En;Ou.add(zu);var Bu=new Map,Vu=new oi({color:0xffffff}),Hu=new na({color:0xb9bcbf,roughness:.9}),Uu=new oi({color:7041664});for(let e of fu.fixtures??[]){let t=fu.walls.chains.find(t=>t.id===e.wall.chain),n=t?.points[e.wall.segment],r=t?.points[e.wall.segment+1];if(!n||!r)continue;let i=Kl(n,r),a=(r[0]-n[0])/i,o=(r[1]-n[1])/i,s=o*e.wall.front_normal_sign,c=-a*e.wall.front_normal_sign,l=i/2+e.offset_along_wall_placeholder,{W:u,H:d}=pu(e),f=e.depth_placeholder,p=e.base_height_placeholder,m=e.board_thickness_placeholder,h=new En;h.position.set(Z(n[0]+a*l),0,Z(n[1]+o*l)),h.rotation.y=Math.atan2(s,c),h.userData.fixtureId=e.id;let g=new na({color:e.color,roughness:.85}),_=-f/2;h.add(Q(u,p,f,g,0,p/2,_)),h.add(Q(u,m,f,g,0,d-m/2,_)),h.add(Q(u,d-p,m,g,0,p+(d-p)/2,-f+m/2));for(let t=0;t<=e.columns;t++)h.add(Q(m,d-p,f,g,-u/2+m/2+(u-m)*t/e.columns,p+(d-p)/2,_));for(let t=0;t<e.rows;t++)h.add(Q(u,m,f,g,0,p+(d-p-m)*t/e.rows+m/2,_));let v=(d-p-m)/e.rows,y=[];for(let t=0;t<e.rows;t++)for(let n=0;n<e.columns;n++){let r=(u-m)/e.columns-m,i=v-m,a=-u/2+m/2+(u-m)*(n+.5)/e.columns,o=p+v*t+m+i/2,s=Q(r,i,1,Vu,a,o,-f+m+.6);s.visible=!1,s.raycast=()=>{},h.add(s);let c=(e.unusable_rows??[]).includes(t);if(c){let e=Q(r,i,1,Hu,a,o,-1.5);e.raycast=()=>{},h.add(e);for(let e of[1,-1]){let t=Q(Math.hypot(r,i)-6,2.5,.6,Uu,a,o,-.8);t.rotation.z=e*Math.atan2(i,r),t.raycast=()=>{},h.add(t)}}y.push({mesh:s,x:a,y:o,w:r,h:i,d:f-m,unusable:c})}Bu.set(e.id,{group:h,cells:y}),zu.add(h);let b=Lu(`${e.label} · ${mu(e)} תאים`,{bg:`#0f766e`,fg:`#ffffff`,heightCm:34});b.position.set(Z(n[0]+a*l-s*(f+60)),Z(d+30),Z(n[1]+o*l-c*(f+60))),Ru.add(b)}var Wu=new na({color:hu.color,roughness:.65,metalness:.25}),Gu=new na({color:hu.price_strip_color,roughness:.35,metalness:.6}),Ku=hu.pallet_drawing,qu={wood:new na({color:Ku.wood_color,roughness:.9}),carton:new na({color:Ku.carton_color,roughness:.95}),open:new na({color:Ku.open_top_color,roughness:.95}),packs:new na({color:Ku.packs_color,roughness:.8}),band:new na({color:Ku.packs_band_color,roughness:.8}),sign:new na({color:0xffffff,roughness:.6})},Ju=hu.register_drawing,Yu={body:new na({color:Ju.body_color,roughness:.7}),top:new na({color:Ju.top_color,roughness:.4,metalness:.3}),screen:new na({color:Ju.screen_color,roughness:.3})},Xu=new na({color:fu.shelf_holes_seed?.column_color??fu.wall_color,roughness:.9}),Zu=new Map;function Qu(e){let t=Zu.get(e);return t||(t=new na({color:e,roughness:.6}),Zu.set(e,t)),t}function $u(e,t){return t?t.low?Ku.low_height:td(t)===`packs`?Ku.packs_height:e.height:e.height}function ed(e){return Ad===`now`&&e.cat_now||e.cat}function td(e){return Ad===`now`&&e.stack_now||e.stack||`cartons`}function nd(e,t,n={}){let r=new En;if(e.kind===`register`)return r.add(Q(e.width,e.height-4,e.depth,Yu.body,0,(e.height-4)/2,0)),r.add(Q(e.width+2,4,e.depth+2,Yu.top,0,e.height-2,0)),r.add(Q(e.width*.4,e.width*.3,3,Yu.screen,0,e.height+e.width*.15,-e.depth/4)),r;if(e.kind===`pallet`){let t=Ku.base_height,i=n.pallet;for(let n of[-e.depth/2+6,0,e.depth/2-6])r.add(Q(e.width,t-3,10,qu.wood,0,(t-3)/2,n));r.add(Q(e.width,3,e.depth,qu.wood,0,t-1.5,0));let a=$u(e,i),o=t;if(!n.palletEmpty){if(i&&td(i)===`packs`){r.add(Q(e.width-4,a-t,e.depth-4,qu.packs,0,t+(a-t)/2,0));let n=Math.max(2,Math.round((a-t)/34));for(let i=0;i<n;i++)r.add(Q(e.width-3.4,9,e.depth-3.4,qu.band,0,t+(a-t)*(i+.5)/n,0));o=a}else{let i=Ku.layer_height,s=Math.max(1,Math.floor((a-t-6)/i));for(let n=0;n<s;n++){let a=n%2?7:3;r.add(Q(e.width-a,i-1,e.depth-a,qu.carton,0,t+i*n+(i-1)/2,0))}o=t+i*s,r.add(Q(e.width-10,5,e.depth-10,qu.open,0,o+2.5,0));let c=n.palletColor?Qu(n.palletColor):qu.open;for(let[e,t]of[[-24,-30],[6,-22],[-14,12],[22,24]])r.add(Q(14,16,12,c,e,o+5+8,t));o+=5}}if(n.palletColor){let t=o+16;r.add(Q(34,26,1.6,qu.sign,0,t,e.depth/2-4)),r.add(Q(34,8,1.8,Qu(n.palletColor),0,t+9,e.depth/2-4))}return r}let i=hu.drawing_placeholders,a=hu.upright_thickness??i.upright_thickness,o=hu.shelf_thickness??i.shelf_thickness,s=hu.back_panel_thickness??i.back_panel_thickness,c=hu.base_height,{width:l,depth:u,height:d}=e,f=n.blocked??[],p=e.kind===`single`?-u/2+s/2:0,m=e.kind===`single`?-u/2+a/2:0;r.add(Q(l,d-c,s,t,0,c+(d-c)/2,p)),r.add(Q(a,d,a,t,-l/2+a/2,d/2,m)),r.add(Q(a,d,a,t,l/2-a/2,d/2,m)),e.kind===`single`&&r.add(Q(l,c,u,t,0,c/2,0));let h=e.kind===`single`?[1]:[1,-1];for(let i of h){let a=e.kind===`single`?-u/2+s:i*s/2,p=i*u/2,m=Math.abs(p-a),h=(a+p)/2;if(e.kind===`double`&&f.includes(i)){r.add(Q(fu.shelf_holes_seed?.column_width_placeholder??l/2,Fu,m,Xu,0,Fu/2,h));continue}e.kind===`double`&&r.add(Q(l,c,u/2,t,0,c/2,i*u/4));let g=n.strips?.[i]??[{a:0,b:l,mat:Gu,cap:!1}],_=e=>i===1?-l/2+e:l/2-e,v=(e,t)=>{for(let n of g)r.add(Q(n.b-n.a,t,.8,n.mat,(_(n.a)+_(n.b))/2,e,p-i*.4))};v(c-1.5,1);for(let n=1;n<=e.shelves_above_base;n++){let i=c+n*(d-c)/e.shelves_above_base;r.add(Q(l,o,m,t,0,i-o/2,h)),v(i-o/2,o)}let y=e.kind===`single`?u:u/2,b=e.kind===`single`?0:i*u/4;for(let e of g)e.cap&&r.add(Q(Math.max(1,e.b-e.a-1),2,y-2,e.mat,(_(e.a)+_(e.b))/2,d+1.2,b))}return r}var rd=`storelayout.layout.v1`,id=e=>JSON.parse(JSON.stringify(e));function ad(e){try{if(!Array.isArray(e))return!1;for(let t of e)Jl(t,gu);return!0}catch{return!1}}var od=2;function sd(e,t){if(!(t>=2))for(let t of e)t.x<-910&&(t.z=Math.round((t.z-169.7056275)*100)/100)}function cd(e){return ad(e.units)?(sd(e.units,e.walls_version??1),{units:e.units,categories:Array.isArray(e.categories)?e.categories:[],fixtureCats:e.fixtureCats&&typeof e.fixtureCats==`object`?e.fixtureCats:{},seeded:Array.isArray(e.seeded)?e.seeded:[]}):null}function ld(){try{let e=localStorage.getItem(rd);if(!e)return null;let t=JSON.parse(e),n=(t.walls_version??1)<od,r=cd(t);if(!r)return null;if(n)try{localStorage.setItem(rd+`.before-walls-v2`,e)}catch{}for(let e of r.units){let t=e.id===`13`?_u.units.find(t=>t.id===e.id):void 0;t&&(e.position===`placeholder`||e.position===`fit`)&&e.label===void 0&&(e.x=t.x,e.z=t.z,e.rotation=t.rotation,e.position=t.position,e.note=t.note)}return r}catch{return null}}var ud=ld()??cd(id(vu))??{units:id(_u.units),categories:[],fixtureCats:{},seeded:[]},$=ud.units,dd=ud.categories,fd=ud.fixtureCats,pd=ud.seeded,md=[],hd=[],gd=()=>JSON.stringify({name:_u.name,walls_version:od,seeded:pd,categories:dd,fixtureCats:fd,units:$,products:[]},null,2),_d=()=>{let e=gd();try{localStorage.setItem(rd,e)}catch{}},vd=()=>JSON.stringify({units:$,fixtureCats:fd,userCategories:dd});function yd(e){let t=JSON.parse(e);$=t.units,fd=t.fixtureCats,dd=t.userCategories}var bd=[`#2563eb`,`#dc2626`,`#059669`,`#d97706`,`#7c3aed`,`#db2777`,`#0891b2`,`#65a30d`,`#b45309`,`#4f46e5`,`#be123c`,`#0f766e`,`#a21caf`,`#475569`],xd=()=>[...bu,...dd.filter(e=>!bu.some(t=>t.id===e.id))],Sd=e=>e?xd().find(t=>t.id===e):void 0,Cd=e=>e.modules.map((t,n)=>e.cats?.[n]??null);function wd(e){let t=e.trim();if(!t)return null;let n=xd().find(e=>e.name===t);if(n)return n;let r={id:`c`+Date.now().toString(36)+dd.length,name:t,color:bd[xd().length%bd.length]};return dd.push(r),r}var Td=yu.faces??{},Ed=Object.keys(Td).length>0,Dd=new Map((yu.pallets??[]).map(e=>[e.id,e])),Od=yu.cells??{},kd=`storelayout.plan`,Ad=`full`;try{localStorage.getItem(kd)===`now`&&(Ad=`now`)}catch{}var jd=(e,t,n)=>Td[`${e}:${t}:${n}`],Md=e=>Ad===`now`?e.segs_now:e.segs,Nd=e=>Ad===`now`?e.cat_now:e.cat,Pd=e=>Ad===`now`?e.cat_now:e.cat,Fd=e=>Cu.get(e)?.name??e,Id=(e,t)=>e.length>t?e.slice(0,t-1).trimEnd()+`…`:e;function Ld(e){let t=e[Ad];return t.length?Id(Fd(t[0]),20)+(t.length>1?` +${t.length-1}`:``):e.title??``}var Rd=new Map,zd=new En;Ou.add(zd);var Bd=new En;Ru.add(Bd);var Vd=new En;Ru.add(Vd);var Hd=new oi({color:Tu,transparent:!0,opacity:.5,depthWrite:!1}),Ud=new oi({color:2450411}),Wd=new vi(new Ui(1,1,1),Ud);Wd.visible=!1,Ou.add(Wd);var Gd=null,Kd=null,qd=1,Jd=new vi(new Ui(1,1,1),new oi({color:0xf59e0b,transparent:!0,opacity:.55,depthWrite:!1}));Jd.raycast=()=>{},Jd.renderOrder=5;var Yd=e=>e.label??(Number.isFinite(Number(e.id))?String(Number(e.id)):``),Xd=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);function Zd(e){let t=e.u;if(e.group.position.set(Z(t.x),0,Z(t.z)),e.group.rotation.y=Ot.degToRad(t.rotation),e.tag.position.set(Z(t.x+e.tagAt.dx),Z(e.tagAt.dy),Z(t.z+e.tagAt.dz)),Gd===t.id){let n=Jl(t,gu);Wd.scale.set(Z(n.length+30),Z(.4),Z(n.depth+30)),Wd.position.set(Z(t.x),Z(.3),Z(t.z)),Wd.rotation.y=e.group.rotation.y}}function Qd(){zd.clear(),Bd.clear(),Vd.clear(),Rd.clear();for(let e of $){let t=Jl(e,gu),n=Wu,r=new En;r.userData.unitId=e.id;let i=new Map,a=Dd.get(e.id),o=a?Sd(ed(a)):void 0,s=(t,n,r)=>{let i={};for(let a of n.kind===`double`?[1,-1]:[1]){let o=jd(e.id,t,a);if(o){let e=0;(i.strips??={})[a]=Md(o).map(([t,n])=>{let r=Sd(t),i={a:e,b:e+n,mat:r?Qu(r.color):Gu,cap:!!r};return e+=n,i})}else r&&((i.strips??={})[a]=[{a:0,b:n.width,mat:Qu(r.color),cap:!0}])}return i},c=(t,n,r)=>{let i=jd(e.id,t,n);return Sd(i?Nd(i):r)};if(t.modules.forEach((t,c)=>{let l=s(c,t.type,Sd(e.cats?.[c]));l.blocked=(e.blocked??[]).filter(e=>e.part===c).map(e=>e.side),a&&(l.pallet=a,l.palletColor=o?.color,l.palletEmpty=!a[Ad].length&&!a.title);let u=nd(t.type,n,l);u.position.x=Z(t.x),u.userData.part=c,i.set(c,{group:u,type:t.type}),r.add(u)}),t.head){let a=nd(t.head.type,n,s(`head`,t.head.type,Sd(e.headCat)));a.position.x=Z(t.head.x),a.rotation.y=t.head.end===`start`?-Math.PI/2:Math.PI/2,a.userData.part=`head`,i.set(`head`,{group:a,type:t.head.type}),r.add(a);let o=c(`head`,1,e.headCat);if(o){let e=Lu(o.name,{bg:o.color,fg:`#ffffff`,heightCm:26}),n=t.head.type.depth/2+30;e.position.set(Z(t.head.x+(t.head.end===`start`?-n:n)),Z(t.height+10),0),e.raycast=()=>{},r.add(e)}}let l=t.modules.some(e=>e.type.kind===`double`);for(let n of l?[1,-1]:[1]){let i=t=>(e.blocked??[]).some(e=>e.part===t&&e.side===n);for(let a=0;a<t.modules.length;){let o=i(a)?void 0:c(a,n,e.cats?.[a]),s=a;for(;s+1<t.modules.length&&!i(s+1)&&c(s+1,n,e.cats?.[s+1])?.id===o?.id&&o;)s++;if(o){let e=t.modules[a].x-t.modules[a].type.width/2,i=t.modules[s].x+t.modules[s].type.width/2,c=Lu(o.name,{bg:o.color,fg:`#ffffff`,heightCm:26});c.position.set(Z((e+i)/2),Z(t.height+10),Z(n*(t.depth/2+24))),c.raycast=()=>{},r.add(c)}a=s+1}}let u=Q(t.length+2,t.height+2,t.depth+2,Hd,0,t.height/2,0);u.visible=!1,u.raycast=()=>{},r.add(u),zd.add(r);let d,f=t.height,p={dx:0,dy:t.height+35,dz:0};if(a){d=Lu(Ld(a)||`—`,{bg:o?.color??`#475569`,fg:`#ffffff`,heightCm:21}),f=a[Ad].length?$u(t.modules[0].type,a):Ku.base_height;let n=Number(e.id.split(`-`).pop())%2==1,[r,i]=ql(0,n?36:-36,e.rotation);p={dx:r,dy:f+(n?48:72),dz:i},Vd.add(d)}else{let t=Yd(e);d=Lu(t||`—`,{bg:`#17384a`,fg:`#ffffff`,heightCm:42,round:t.length<=2}),Bd.add(d)}let m={u:e,group:r,tag:d,bad:u,height:f,parts:i,tagAt:p};Rd.set(e.id,m),Zd(m)}Gd&&!Rd.has(Gd)&&mp(null),rf()}var $d=null,ef=null,tf=new vi(new Ui(1,1,1),new oi({color:0xf59e0b,transparent:!0,opacity:.6,depthWrite:!1}));tf.raycast=()=>{},tf.renderOrder=5;function nf(){tf.removeFromParent();for(let[e,t]of Bu){let n=fd[e]??[];t.cells.forEach((t,r)=>{let i=Od[e]?.[String(r)],a=t.unusable?void 0:Sd(i?Pd(i):n[r]);t.mesh.visible=!!a,a&&(t.mesh.material=Qu(a.color))});let r=$d&&$d.id===e?t.cells[$d.index]:void 0;r&&(tf.scale.set(Z(r.w),Z(r.h),Z(r.d)),tf.position.set(Z(r.x),Z(r.y),Z(-r.d/2)),t.group.add(tf))}rf()}function rf(){let e=document.getElementById(`legend`),t=document.getElementById(`legend-body`);if(!e||!t)return;let n=xd();if(e.classList.toggle(`has`,n.length>0),Ed&&n.some(e=>e.actual!=null)){let e=e=>e==null?``:e.toFixed(1)+`%`,r=Ad===`now`,i=e=>(r?e.actual_now:e.actual)??0,a=e=>`${e.reduce((e,t)=>e+(t.store_n??0),0)} מוצרים בחנות`,o=(t,n)=>r?a(t):`יעד ${e(n)}`,s=document.getElementById(`legend-groups`);if(s){let t=xu.filter(e=>n.some(t=>t.group===e.id&&t.actual!=null));s.innerHTML=`<div class="cap">חלוקת שטח המדף · ${r?`סידור זמני`:`סידור מלא`}</div>`+t.map(t=>{let r=n.filter(e=>e.group===t.id);return`<div class="row"><span>${Xd(t.name)}</span><small>${o(r,t.target)} · <b>${e(r.reduce((e,t)=>e+i(t),0))}</b></small></div>`}).join(``)}t.innerHTML=n.filter(e=>e.actual!=null).map(t=>`<div class="row"><i style="background:${t.color}"></i><span>${Xd((t.code?t.code+` `:``)+t.name)}</span><small>${o([t],t.share)} · <b>${e(i(t))}</b> · ${(r?t.meters_now:t.meters)??0} מ׳${t.pallets?` (${t.pallets} משטחים)`:``}</small></div>`).join(``)+(wu?`<div class="row total"><span>נספר</span><small>${wu.inside_m} מ׳ מדף · ${wu.cells} תאים · ${wu.store_pallets+wu.biz_pallets} משטחים</small></div>`:``);return}let r=new Map,i=0;for(let e of $)for(let[t,n]of Yl(e,gu))r.set(t,(r.get(t)??0)+n),i+=n;let a=new Map;for(let e of Object.values(fd))for(let t of e)t&&a.set(t,(a.get(t)??0)+1);let o=e=>(Math.round(e)/100).toFixed(1),s=document.getElementById(`legend-groups`);if(s){let e=new Map;for(let t of n)t.group&&e.set(t.group,(e.get(t.group)??0)+(r.get(t.id)??0));s.innerHTML=xu.length?`<div class="cap">חלוקת שטח המדף</div>`+xu.map(t=>{let n=e.get(t.id)??0;return`<div class="row"><span>${Xd(t.name)}</span><small><b>${i?Math.round(n/i*100):0}%</b> · יעד ${t.target}% · ${o(n)} מ׳</small></div>`}).join(``):``}t.innerHTML=n.map(e=>{let t=r.get(e.id)??0,n=a.get(e.id)??0;return`<div class="row"><i style="background:${e.color}"></i><span>${Xd(e.name)}</span><small>${o(t)} מ׳ · ${i?Math.round(t/i*100):0}%`+(e.share==null?``:` (יעד ${e.share}%)`)+(n?` · ${n} תאים`:``)+`</small></div>`}).join(``)+`<div class="row total"><span>כל המדפים</span><small>${o(i)} מ׳ · בלי קטגוריה ${o(r.get(``)??0)} מ׳</small></div>`}var af=e=>tu(e,$,fu.walls.chains,gu),of=e=>[...$.filter(t=>t.id!==e.id).map(e=>Ql(e,gu)),...au(fu.walls.chains)],sf=new W(Z((Pu.minX+Pu.maxX)/2),0,Z((Pu.minZ+Pu.maxZ)/2)),cf=new za(-1,1,1,-1,.1,500);cf.up.set(0,0,-1);var lf={x:sf.x,z:sf.z,half:1},uf=new Ra(50,1,.1,500);uf.position.set(sf.x+4,14,sf.z+16);var df=new Ml(uf,Eu);df.target.copy(sf),df.maxPolarAngle=Math.PI/2-.02,df.enabled=!1;var ff=`top`;function pf(){let e=window.innerWidth,t=e/window.innerHeight,n=document.getElementById(`side`)?.getBoundingClientRect(),r=n&&n.width>0&&n.left>e*.55?e-n.left+10:0,i=Z(Pu.maxX-Pu.minX)+4,a=Z(Pu.maxZ-Pu.minZ)+4;lf.half=Math.max(a/2,i/2/(t*(1-r/e))),lf.x=sf.x+r/e*lf.half*t,lf.z=sf.z}function mf(){let e=window.innerWidth/window.innerHeight;cf.left=-lf.half*e,cf.right=lf.half*e,cf.top=lf.half,cf.bottom=-lf.half,cf.position.set(lf.x,100,lf.z),cf.lookAt(lf.x,0,lf.z),cf.updateProjectionMatrix()}function hf(){Du.setSize(window.innerWidth,window.innerHeight,!1),uf.aspect=window.innerWidth/window.innerHeight,uf.updateProjectionMatrix(),mf()}window.addEventListener(`resize`,hf),pf(),hf();var gf=()=>ff===`top`?cf:uf,_f=e=>document.getElementById(e),vf=_f(`btn-top`),yf=_f(`btn-3d`),bf=_f(`btn-measure`),xf=_f(`btn-labels`),Sf=_f(`panel`);function Cf(e){ff=e,df.enabled=e===`3d`,vf.classList.toggle(`on`,e===`top`),yf.classList.toggle(`on`,e===`3d`)}vf.onclick=()=>Cf(`top`),yf.onclick=()=>Cf(`3d`),xf.onclick=()=>{Ru.visible=!Ru.visible,xf.classList.toggle(`on`,Ru.visible)};var wf=_f(`btn-plan-full`),Tf=_f(`btn-plan-now`);function Ef(){wf.classList.toggle(`on`,Ad===`full`),Tf.classList.toggle(`on`,Ad===`now`)}function Df(e){Ad=e;try{localStorage.setItem(kd,e)}catch{}Ef(),Qd(),nf(),ef?fp(ef):mp(Gd),Rf()}wf.onclick=()=>Df(`full`),Tf.onclick=()=>Df(`now`);for(let e of[wf,Tf,_f(`search`)])e.style.display=Ed?``:`none`;Ef();var Of=new Map;function kf(){let e=Of.get(Ad);if(e)return e;e=new Map;let t=(t,n)=>{e.set(t,[...e.get(t)??[],n])};for(let e of Dd.values())for(let n of e[Ad])t(n,{unit:e.id,part:0});for(let[e,n]of Object.entries(Td)){let[r,i,a]=e.split(`:`);n[Ad].forEach((e,n)=>{for(let[o]of e)t(o,{unit:r,part:i===`head`?`head`:Number(i),side:Number(a)===-1?-1:1,level:n})})}for(let[e,n]of Object.entries(Od))for(let[r,i]of Object.entries(n))for(let n of i[Ad])t(n,{cell:{id:e,index:Number(r)}});return Of.set(Ad,e),e}var Af={tent1:`האוהל הראשון`,tent2:`האוהל השני`,bargains:``},jf=null;function Mf(){if(jf)return jf;jf=new Set;for(let e of Dd.values())for(let t of e.full)jf.add(t);for(let e of Object.values(Td))for(let t of e.full)for(let[e]of t)jf.add(e);for(let e of Object.values(Od))for(let t of Object.values(e))for(let e of t.full)jf.add(e);return jf}function Nf(e,t=e.level===void 0?[]:[e.level]){if(e.cell)return(fu.fixtures??[]).find(t=>t.id===e.cell.id)?.label??``;let n=e.unit?Dd.get(e.unit):void 0;if(n)return`משטח · `+Af[n.zone];let r=$.find(t=>t.id===e.unit),i=[...t].sort((e,t)=>e-t).map(e=>e+1);return r?`מדף ${Yd(r)}${e.part===`head`?` · ראש הגונדולה`:``}${i.length?` · ${i.length>1?`מדפים`:`מדף`} ${i.join(`, `)} מלמטה`:``}`:``}function Pf(e){let t,n;if(e.cell){let r=(fu.fixtures??[]).find(t=>t.id===e.cell.id),i=Bu.get(e.cell.id);if(!r||!i)return;mp(null),$d=e.cell,nf(),fp(r),t=Gl(i.group.position.x),n=Gl(i.group.position.z)}else{let r=$.find(t=>t.id===e.unit);if(!r)return;zf=null,mp(r.id,e.part??null,e.side),t=r.x,n=r.z}ff===`top`?(lf.x=Z(t),lf.z=Z(n),lf.half=Math.min(lf.half,5),mf()):(df.target.set(Z(t),1,Z(n)),uf.position.set(Z(t)+2.5,4.5,Z(n)+5.5),df.update())}var Ff=_f(`search`),If=_f(`search-results`),Lf=[];function Rf(){let e=Ff.value.trim().toLowerCase();if(Lf=[],e.length<2){If.style.display=`none`,If.innerHTML=``;return}let t=kf(),n=``,r=0,i=Su.filter(t=>t.name.toLowerCase().includes(e)||(t.barcode??``).includes(e)).sort((e,n)=>Number(!t.get(e.id)?.length)-Number(!t.get(n.id)?.length));for(let e of i){let i=t.get(e.id)??[];if(!i.length&&(e.store||Ad===`now`&&e.have))continue;if(++r>25)break;if(!i.length){n+=`<div class="hit off">${Xd(e.name)}<small>${e.have?`אין לו מקום בסידור הזה`:Mf().has(e.id)?`עוד לא הגיע · בסידור המלא יש לו מקום`:`עוד לא הגיע · עוד אין לו משטח`}</small></div>`;continue}let a=new Map;for(let e of i){let t=e.cell?`c${e.cell.id}`:Dd.has(e.unit??``)?`p${e.unit}`:`${e.unit}|${e.part===`head`?`head`:``}`,n=a.get(t);n?e.level!==void 0&&!n.levels.includes(e.level)&&n.levels.push(e.level):a.set(t,{w:e,levels:e.level===void 0?[]:[e.level]})}for(let{w:t,levels:r}of a.values())n+=`<button data-hit="${Lf.length}">${Xd(e.name)}<small>${Xd(Nf(t,r))}${e.barcode?` · ברקוד ${e.barcode}`:``}${e.have?``:` · עוד לא הגיע`}</small></button>`,Lf.push(t)}If.innerHTML=n||`<div class="hit off">לא נמצא מוצר בשם הזה.</div>`,If.style.display=`block`}Ff.addEventListener(`input`,Rf),Ff.addEventListener(`focus`,Rf),If.addEventListener(`click`,e=>{let t=e.target.closest(`button`),n=t?.dataset.hit===void 0?void 0:Lf[Number(t.dataset.hit)];n&&(If.style.display=`none`,Pf(n))}),Eu.addEventListener(`pointerdown`,()=>{If.style.display=`none`});var zf=null;function Bf(e){let t=!e||zf!==null&&zf===Gd;Sf.innerHTML=t?``:`<button class="x" data-act="close" title="סגור">×</button>`+e,Sf.style.display=t?`none`:`block`}var Vf=_f(`palette`),Hf=`storelayout.palette.min`;function Uf(e){Vf.classList.toggle(`min`,e),_f(`palette-arrow`).textContent=e?`▴`:`▾`;try{localStorage.setItem(Hf,e?`1`:`0`)}catch{}}var Wf=!1;try{Wf=localStorage.getItem(Hf)===`1`}catch{}Uf(Wf),_f(`palette-head`).onclick=()=>Uf(!Vf.classList.contains(`min`));var Gf=_f(`legend`),Kf=`storelayout.legend.min`;function qf(e){Gf.classList.toggle(`min`,e),_f(`legend-arrow`).textContent=e?`▴`:`▾`;try{localStorage.setItem(Kf,e?`1`:`0`)}catch{}}var Jf=!0;try{Jf=localStorage.getItem(Kf)!==`0`}catch{}qf(Jf),_f(`legend-head`).onclick=()=>qf(!Gf.classList.contains(`min`)),_f(`btn-print`).onclick=()=>{Cf(`top`);let e=Zl(Au),t=window.innerWidth/window.innerHeight;lf.half=Math.max((Z(e.maxZ-e.minZ)+2)/2,(Z(e.maxX-e.minX)+2)/2/t),lf.x=Z((e.minX+e.maxX)/2),lf.z=Z((e.minZ+e.maxZ)/2),mf(),Ru.visible=!0,xf.classList.add(`on`),mp(null),Du.render(Ou,cf),window.print()};var Yf=e=>String(Math.round(e*10)/10),Xf=e=>e===null?`—`:Yf(e),Zf=new Set([...gu.values()].map(e=>e.head_type).filter(e=>!!e));function Qf(e){let t=gu.get(e.modules[e.modules.length-1]).kind;return[...gu.values()].filter(e=>e.kind===t&&!Zf.has(e.id))}function $f(e,t){let[n,r]=ql(t,0,e.rotation);e.x=Math.round((e.x+n)*100)/100,e.z=Math.round((e.z+r)*100)/100}function ep(e,t){let[n,r]=ql(gu.get(t).width/2,0,e.rotation),i=e.x,a=e.z,o=Cd(e),s=e.blocked;e.modules.push(t),e.cats=[...o,null],e.x=i+n,e.z=a+r,af(e)||e.head||(e.modules.pop(),e.modules.unshift(t),e.cats=[null,...o],s&&(e.blocked=s.map(e=>({...e,part:e.part+1}))),e.x=i-n,e.z=a-r,af(e)||(e.modules.shift(),e.modules.push(t),e.cats=[...o,null],s&&(e.blocked=s),e.x=i+n,e.z=a+r))}function tp(e){if(e.head)return null;let t=Jl(e,gu),n=t.modules[0].type.kind,[r,i]=ql(1,0,e.rotation);for(let a of $){if(a.id===e.id||a.head||((a.rotation-e.rotation)%360+360)%360!=0)continue;let o=Jl(a,gu);if(o.modules[0].type.kind!==n||o.depth!==t.depth)continue;let s=(a.x-e.x)*r+(a.z-e.z)*i,c=-(a.x-e.x)*i+(a.z-e.z)*r;if(Math.abs(c)<=15&&Math.abs(Math.abs(s)-(t.length+o.length)/2)<=15)return{other:a,after:s>0}}return null}function np(){let e=$.find(e=>e.id===Gd),t=e?tp(e):null;if(!e||!t)return;let n=vd(),r=Jl(t.other,gu).length,[i,a]=ql((t.after?1:-1)*(r/2),0,e.rotation),o=Cd(e),s=Cd(t.other);e.cats=t.after?[...o,...s]:[...s,...o];let c=e.modules.length,l=t.other.modules.length,u=t.after?[...e.blocked??[],...(t.other.blocked??[]).map(e=>({...e,part:e.part+c}))]:[...t.other.blocked??[],...(e.blocked??[]).map(e=>({...e,part:e.part+l}))];u.length&&(e.blocked=u),e.modules=t.after?[...e.modules,...t.other.modules]:[...t.other.modules,...e.modules],e.x=Math.round((e.x+i)*100)/100,e.z=Math.round((e.z+a)*100)/100,e.position=`manual`,$=$.filter(e=>e.id!==t.other.id),af(e)?hp(n):yd(n),Qd(),_d(),mp(e.id)}function rp(e){return e.length?e.map(([e,t])=>{let n=Cu.get(e),r=!!n&&!n.have;return`<span class="it${r?` soon`:``}">${Xd(n?.name??e)}<small>${t?` ${Math.round(t)} ס״מ`:``}${n?.barcode?` · ברקוד ${n.barcode}`:``}${r?` · עוד לא הגיע`:``}</small></span>`}).join(``):`<span class="it none">—</span>`}var ip=()=>Ad===`full`?`סידור מלא`:`סידור זמני`;function ap(e){let t=Dd.get(e.id);if(t){let e=Sd(ed(t)),n=t[Ad];return`<div class="plan"><div class="plan-cat"><i style="background:${e?.color??`#475569`}"></i><b>${Xd(t.title??e?.name??``)}</b><small>משטח${n.length?` · ${ip()}`:``}</small></div>`+(n.length?`<div class="lv">${rp(n.map(e=>[e,0]))}</div>`:``)+`</div>`}if(Kd===null)return``;let n=Kd===`head`?null:gu.get(e.modules[Kd]),r=n?.kind===`double`?qd:1,i=jd(e.id,Kd,r);if(!i)return``;let a=i[Ad],o=`<div class="plan"><div class="plan-cat">`+Md(i).map(([e,,t])=>{let n=Sd(e);return`<span><i style="background:${n?.color??`#475569`}"></i><b>${Xd(n?.name??e)}</b>${t&&t!==n?.name?` · ${Xd(t)}`:``}</span>`}).filter((e,t,n)=>n.indexOf(e)===t).join(``)+`<small>${ip()} · משמאל לימין, כשעומדים מול המדף</small></div>`;for(let e=a.length-1;e>=0;e--)o+=`<div class="lv"><em>מדף ${e+1}${e===a.length-1?` · למעלה`:e===0?` · למטה`:``}</em>${rp(a[e])}</div>`;return o+=`<small>על הלוח העליון של המדף לא שמים מוצרים.</small>`,n?.kind===`double`&&jd(e.id,Kd,-r)&&(o+=`<div class="acts"><button data-act="flip">לצד השני של הגונדולה</button></div>`),o+`</div>`}function op(e,t=``){let n=Jl(e,gu),r=iu(Ql(e,gu),of(e)),i=n.modules[n.modules.length-1].type,a=!!i.head_type&&gu.has(i.head_type),o=ap(e);return(Dd.has(e.id)?`<b>משטח</b><br>`:`<b>מדף</b> <input id="unit-label" value="${Xd(Yd(e))}" placeholder="מספר / שם" maxlength="20" autocomplete="off"> · ${i.label??i.id}<br>`)+o+(Ed?`<details class="edit"><summary>שינוי המדף עצמו</summary>`:``)+`<div class="acts parts"><span>החלקים של המדף. לוחצים על חלק (כאן או על המדף עצמו) כדי לבחור אותו:</span>`+(n.head&&n.head.end===`start`?pp(`head`,`ראש ${n.head.type.width}`):``)+n.modules.map((e,t)=>pp(t,String(e.type.width))).join(``)+(n.head&&n.head.end===`end`?pp(`head`,`ראש ${n.head.type.width}`):``)+(Kd!==null&&(Kd===`head`||e.modules.length>1)?`<button data-act="rmpart" class="del">מחק את החלק המסומן</button>`:``)+`</div>אורך ${Yf(n.length)} · עומק ${Yf(n.depth)} · גובה ${Yf(n.height)}<br>`+((e.blocked??[]).length?`בחלק אחד של המדף אין מדפים בצד אחד: עומד שם עמוד.<br>`:``)+`מרווח: שמאל ${Xf(r.left)} · ימין ${Xf(r.right)} · למעלה ${Xf(r.up)} · למטה ${Xf(r.down)}`+t+(Ed?``:cp(Kd===null?`קטגוריה לכל המדף:`:`קטגוריה לחלק המסומן:`,sp(e)))+`<div class="acts"><span>הוסף חלק למדף הזה:</span>`+Qf(e).map(e=>`<button data-part="${e.id}">+${e.width} <small>גובה ${e.height}</small></button>`).join(``)+`</div><div class="acts">`+(tp(e)?`<button data-act="merge">חבר למדף הצמוד</button>`:``)+(a&&!e.head?`<button data-act="head">הוסף ראש</button>`:``)+`<button data-act="rotate">סובב 90°</button><button data-act="copy">שכפל</button><button data-act="delete" class="del">מחק את כל המדף</button></div>`+(Ed?`</details>`:``)}function sp(e){let t=Cd(e);return Kd===`head`?e.headCat??null:typeof Kd==`number`?t[Kd]??null:t.every(e=>e===t[0])&&(!e.head||(e.headCat??null)===t[0])?t[0]:null}function cp(e,t){return`<div class="acts cats"><span>${e}</span>`+xd().map(e=>`<button data-cat="${Xd(e.id)}" class="cat${t===e.id?` on`:``}" style="--c:${e.color}">${Xd(e.name)}</button>`).join(``)+(t?`<button data-cat="">בלי קטגוריה</button>`:``)+`<input id="new-cat" placeholder="קטגוריה חדשה + Enter" maxlength="24" autocomplete="off"></div>`}function lp(e,t=vd()){if(ef&&$d){let n=ef,r=[...fd[n.id]??[]];for(;r.length<n.columns*n.rows;)r.push(null);r[$d.index]=e,hp(t),fd={...fd,[n.id]:r},_d(),nf(),fp(n);return}let n=$.find(e=>e.id===Gd);n&&(hp(t),Kd===`head`?n.headCat=e:typeof Kd==`number`?(n.cats=Cd(n),n.cats[Kd]=e):(n.cats=n.modules.map(()=>e),n.head&&(n.headCat=e)),Qd(),_d(),mp(Gd))}function up(e){let t=vd(),n=wd(e);n&&lp(n.id,t)}function dp(e){let t=fd[e.id]??[],n=Od[e.id],r=`<div class="cells" dir="ltr" style="grid-template-columns:repeat(${e.columns},1fr)">`;for(let i=e.rows-1;i>=0;i--)for(let a=0;a<e.columns;a++){let o=i*e.columns+a;if((e.unusable_rows??[]).includes(i)){r+=`<button class="cell" disabled style="background:#d1d5db;color:#6b7280">✕</button>`;continue}let s=n?.[String(o)],c=Sd(s?Pd(s):t[o]),l=$d?.id===e.id&&$d.index===o,u=s?s[Ad].length?Fd(s[Ad][0])+(s[Ad].length>1?` +${s[Ad].length-1}`:``):``:c?.name??``;r+=`<button data-cell="${o}" class="cell${l?` on`:``}"${c?` style="background:${c.color};color:#fff"`:``} title="${Xd(u)}">${u?Xd(u):`&nbsp;`}</button>`}r+=`</div>`;let i=$d?.id===e.id?t[$d.index]??null:null,a=$d?.id===e.id?n?.[String($d.index)]:void 0,o=a?Sd(Pd(a)):void 0;return`<b>${e.label}</b> · ${mu(e)} תאים · כל תא רוחב ${e.cell_width} · גובה ${e.cell_height}<br><small>קבועה בקיר: לא זזה ולא נמחקת. לוחצים על תא כדי לראות מה שמים בו. התאים מסודרים כאן כמו שרואים אותם כשעומדים מולה.`+((e.unusable_rows??[]).length?` ✕ = גבוה מדי, לא שמים שם מוצרים.`:``)+`</small>`+r+(a?`<div class="plan"><div class="plan-cat"><i style="background:${o?.color??`#475569`}"></i><b>${Xd(o?.name??``)}</b><small>${ip()}</small></div><div class="lv">${rp(a[Ad].map(e=>[e,0]))}</div></div>`:``)+(!n&&$d?.id===e.id?cp(`קטגוריה לתא המסומן:`,i):``)}function fp(e){ef=e,Bf(dp(e))}var pp=(e,t)=>`<button data-pick="${e}"${Kd===e?` class="on"`:``}>${t}</button>`;function mp(e,t,n){n!==void 0&&(qd=n),ef=null,$d&&($d=null,nf()),e!==zf&&(zf=null),Kd=t===void 0?e===Gd?Kd:null:t,Gd=e;let r=e?Rd.get(e):void 0;Wd.visible=!!r,Jd.removeFromParent();let i=r&&Kd!==null?r.parts.get(Kd):void 0;if(!i)Kd=null;else{let e=Ed&&i.type.kind===`double`&&typeof Kd==`number`;Jd.scale.set(Z(i.type.width+3),Z(i.type.height+9),Z((e?i.type.depth/2:i.type.depth)+3)),Jd.position.set(0,Z((i.type.height+9)/2),e?Z(qd*i.type.depth/4):0),i.group.add(Jd)}r?(Zd(r),Bf(op(r.u,`<br><small>גרירה מזיזה · R מסובב · חצים מזיזים 1 ס״מ (Shift: 10)</small>`))):Bf(``)}function hp(e){md.push(e),md.length>200&&md.shift(),hd.length=0}function gp(e){yd(e),Qd(),nf(),_d(),ef?fp(ef):mp(Gd)}function _p(){let e=md.pop();e&&(hd.push(vd()),gp(e))}function vp(){let e=hd.pop();e&&(md.push(vd()),gp(e))}function yp(e){let t=Gd?Rd.get(Gd):void 0;if(!t)return;let n=vd(),r={x:t.u.x,z:t.u.z,rotation:t.u.rotation};e(t.u),af(t.u)?(t.u.position=`manual`,hp(n),_d(),mp(t.u.id)):(Object.assign(t.u,r),Zd(t),Bf(op(t.u,`<br><span class="warn">אין שם מקום (יחידה אחרת או קיר).</span>`)))}var bp=()=>yp(e=>{e.rotation=(e.rotation+90)%360});_f(`btn-rotate`).onclick=bp;var xp=()=>String(Math.max(0,...$.map(e=>Number(e.id)||0))+1).padStart(2,`0`);function Sp(e,t,n){let r=nu(t,Gp),i=nu(n,Gp);for(let t=0;t<=2e3;t+=20)for(let n=-t;n<=t;n+=20)for(let a=-t;a<=t;a+=20)if(Math.max(Math.abs(n),Math.abs(a))===t&&(e.x=r+n,e.z=i+a,af(e)))return!0;return!1}function Cp(){let e=fu.registers_seed;if(e&&!pd.includes(`registers`)&&(pd=[...pd,`registers`],!$.some(e=>e.modules.some(e=>gu.get(e)?.kind===`register`))))for(let t of e.units){let n={id:xp(),label:e.label,modules:[e.type],x:t.x,z:t.z,rotation:t.rotation,position:`manual`};(af(n)||Sp(n,t.x,t.z))&&$.push(n)}}function wp(){let e=fu.shelf_holes_seed;if(e&&!pd.includes(`shelf-holes`)){pd=[...pd,`shelf-holes`];for(let t of e.holes){let e=$.find(e=>e.id===t.unit);if(!e)continue;let n=Jl(e,gu);if(Math.abs(ql(1,0,e.rotation)[1])<.5)continue;let r=n.modules.map((t,n)=>({i:n,z:e.z+ql(t.x,0,e.rotation)[1]})).sort((e,t)=>t.z-e.z)[t.part_from_bottom_in_top_view-1]?.i;if(r===void 0||n.modules[r].type.kind!==`double`)continue;let i=ql(0,1,e.rotation)[0]<0?1:-1,a=t.side_in_top_view===`left`?i:-i;e.blocked=[...(e.blocked??[]).filter(e=>e.part!==r||e.side!==a),{part:r,side:a}]}}}function Tp(){let e=yu.pallets??[],t=`pallets-`+yu.version,n=[...gu.values()].find(e=>e.kind===`pallet`);if(!e.length||!n||pd.includes(t))return;pd=[...pd,t];let r=yu.pallets_prev??{},i=new Set(e.map(e=>e.id));for(let e=$.length-1;e>=0;e--)r[$[e].id]&&!i.has($[e].id)&&$.splice(e,1);for(let t of e){let e=$.find(e=>e.id===t.id),i=r[t.id];e?(yu.pallets_put_back||i?.some(t=>Math.abs(e.x-t[0])<.5&&Math.abs(e.z-t[1])<.5&&(e.rotation??0)===t[2]))&&(e.x=t.x,e.z=t.z,e.rotation=t.rotation??0):$.push({id:t.id,modules:[n.id],x:t.x,z:t.z,rotation:t.rotation??0,position:`manual`})}}function Ep(){let e=`placement-`+yu.version;if(pd.includes(e)||!Object.keys(yu.units).length)return;pd=[...pd,e];let t=yu.history??[],n=(e,t)=>!!t&&e.length===t.length&&e.every((e,n)=>(e??null)===(t[n]??null));for(let e of $){let r=yu.units[e.id];if(!r||r.cats.length!==e.modules.length)continue;let i=Cd(e),a=!i.some(e=>e)&&!e.headCat,o=t.some(t=>n(i,t.units[e.id]?.cats)&&(e.headCat??null)===(t.units[e.id]?.head??null));(a||o)&&(e.cats=[...r.cats],e.headCat=e.head?r.head??null:null)}for(let[e,r]of Object.entries(yu.fixtures)){let i=(fd[e]??[]).map(e=>e??null);(!i.some(e=>e)||t.some(t=>n(i,t.fixtures[e])))&&(fd={...fd,[e]:[...r]})}}var Dp=`marking-reset-2026-12-06`;function Op(){if(!pd.includes(Dp)){pd=[...pd,Dp];for(let e of $)delete e.cats,delete e.headCat;fd={},dd=[]}}function kp(e,t,n){Sp(e,t,n)?(hp(vd()),$.push(e),Qd(),_d(),mp(e.id)):Bf(`<span class="warn">אין מקום פנוי למדף הזה.</span>`)}function Ap(e){let t=ff===`top`?[Gl(lf.x),Gl(lf.z)]:[Gl(df.target.x),Gl(df.target.z)],n=$.find(e=>e.id===Gd),r=n?Yd(n):``;kp({id:xp(),label:r,modules:[e],x:0,z:0,rotation:0,position:`manual`},t[0],t[1]),r||document.getElementById(`unit-label`)?.focus()}function jp(e){let t=$.find(e=>e.id===Gd),n=e.trim();t&&n!==Yd(t)&&(hp(vd()),t.label=n,Qd(),_d(),mp(Gd))}function Mp(){let e=$.find(e=>e.id===Gd);if(!e)return;let t=id(e);t.id=xp(),t.position=`manual`,delete t.note,delete t.blocked,kp(t,e.x,e.z)}function Np(){Gd&&Rd.has(Gd)&&(hp(vd()),$=$.filter(e=>e.id!==Gd),Qd(),_d(),mp(null))}function Pp(e){let t=Gd,n=$.find(e=>e.id===t);if(!t||!n)return;let r=vd();e(n);let i=af(n)||Sp(n,n.x,n.z);i?(n.position=`manual`,hp(r),_d()):yd(r),Qd(),mp(t),i||Bf(op($.find(e=>e.id===t),`<br><span class="warn">אין מקום להאריך כאן. הזז את המדף ונסה שוב.</span>`))}var Fp=_f(`palette-list`);Fp.innerHTML=[...gu.values()].map(e=>`<button data-type="${e.id}"><span>${e.label??e.id}</span>${e.kind===`pallet`?`<small dir="ltr">${e.width} × ${e.depth}</small>`:`<small>רוחב ${e.width} · גובה ${e.height}</small>`}</button>`).join(``),Fp.addEventListener(`click`,e=>{let t=e.target.closest(`button`);t?.dataset.type&&Ap(t.dataset.type)}),Sf.addEventListener(`change`,e=>{let t=e.target;t.id===`unit-label`?jp(t.value):t.id===`new-cat`&&up(t.value)}),Sf.addEventListener(`keydown`,e=>{let t=e.target.id;e.key===`Enter`&&(t===`unit-label`||t===`new-cat`)&&e.target.blur()}),Sf.addEventListener(`click`,e=>{let t=e.target.closest(`button`),n=t?.dataset.act,r=t?.dataset.part;if(r)Pp(e=>ep(e,r));else if(t?.dataset.cat!==void 0)lp(t.dataset.cat||null);else if(t?.dataset.cell!==void 0&&ef){let e=Number(t.dataset.cell);$d=$d?.id===ef.id&&$d.index===e?null:{id:ef.id,index:e},nf(),fp(ef)}else if(n===`flip`)mp(Gd,Kd,qd===1?-1:1);else if(n===`merge`)np();else if(n===`close`)zf=Gd,Sf.innerHTML=``,Sf.style.display=`none`,ef&&(ef=null,$d=null,nf());else if(n===`rotate`)bp();else if(n===`copy`)Mp();else if(n===`delete`)Np();else if(t?.dataset.pick!==void 0){let e=t.dataset.pick===`head`?`head`:Number(t.dataset.pick);mp(Gd,Kd===e?null:e)}else n===`rmpart`?Ip():n===`head`&&Pp(e=>{let t=gu.get(e.modules[e.modules.length-1])?.head_type;t&&!e.head&&(e.head={type:t,end:`start`},$f(e,-gu.get(t).depth/2))})});function Ip(){let e=Kd;e!==null&&(Kd=null,Pp(t=>{if(e===`head`){if(!t.head)return;let e=gu.get(t.head.type).depth;$f(t,t.head.end===`start`?e/2:-e/2),t.head=null,t.headCat=null;return}if(t.modules.length<2||!t.modules[e])return;t.cats=Cd(t),t.cats.splice(e,1),t.blocked&&=t.blocked.filter(t=>t.part!==e).map(t=>t.part>e?{...t,part:t.part-1}:t);let n=gu.get(t.modules.splice(e,1)[0]).width;$f(t,e===0&&t.head?.end!==`start`?n/2:-n/2)}))}_f(`btn-undo`).onclick=_p,_f(`btn-redo`).onclick=vp,_f(`btn-reset`).onclick=()=>{hp(vd()),$=id(_u.units),Qd(),_d(),mp(null)},_f(`btn-export`).onclick=()=>{let e=document.createElement(`a`);e.href=URL.createObjectURL(new Blob([gd()],{type:`application/json`})),e.download=`layout.json`,e.click(),URL.revokeObjectURL(e.href)};var Lp=_f(`file-import`);_f(`btn-import`).onclick=()=>Lp.click(),Lp.onchange=async()=>{let e=Lp.files?.[0];if(Lp.value=``,e)try{let t=cd(JSON.parse(await e.text()));if(!t)throw Error(`bad file`);hp(vd()),$=t.units,dd=[...dd,...t.categories.filter(e=>!dd.some(t=>t.id===e.id))],fd=t.fixtureCats,pd=t.seeded,Cp(),wp(),Tp(),Op(),Ep(),Qd(),nf(),_d(),mp(null)}catch{Bf(`<span class="warn">הקובץ הזה אינו קובץ פריסה תקין.</span>`)}},window.addEventListener(`keydown`,e=>{if(e.target?.tagName===`INPUT`)return;if(e.ctrlKey&&e.key.toLowerCase()===`z`)return e.preventDefault(),e.shiftKey?vp():_p();if(e.ctrlKey&&e.key.toLowerCase()===`y`)return e.preventDefault(),vp();if(e.ctrlKey&&e.key.toLowerCase()===`d`)return e.preventDefault(),Mp();if(e.key===`Delete`){let e=$.find(e=>e.id===Gd);return e&&Kd!==null&&(Kd===`head`||e.modules.length>1)?Ip():Np()}if(e.key.toLowerCase()===`r`||e.key===`ר`)return bp();let t=e.shiftKey?10:1,n={ArrowLeft:[-t,0],ArrowRight:[t,0],ArrowUp:[0,-t],ArrowDown:[0,t]}[e.key];n&&Gd&&(e.preventDefault(),yp(e=>{e.x+=n[0],e.z+=n[1]}))});var Rp=!1,zp=null,Bp=new En;Ou.add(Bp),bf.onclick=()=>{Rp=!Rp,zp=null,Bp.clear(),bf.classList.toggle(`on`,Rp),mp(null),Bf(Rp?`מדידה: לחץ על שתי נקודות על הרצפה. הנקודה נצמדת לפינת קיר או פינת יחידה קרובה.`:``)};var Vp=new ao,Hp=new Ir(new W(0,1,0),0),Up=15,Wp=8,Gp=fu.settings.snap_step;function Kp(e){return new U(e.clientX/window.innerWidth*2-1,-(e.clientY/window.innerHeight)*2+1)}function qp(e){Vp.setFromCamera(Kp(e),gf());let t=new W;return Vp.ray.intersectPlane(Hp,t)?[Gl(t.x),Gl(t.z)]:null}function Jp(e){let t=qp(e);if(!t)return null;let n=Up;for(let e of[...Au,...$.flatMap(e=>Xl(e,gu))]){let r=Kl(t,e);r<n&&(n=r,t=e)}return t}function Yp(e){Vp.setFromCamera(Kp(e),gf());let t=Vp.intersectObjects(zd.children,!0);for(let e of t){let t=e.object,n=null,r=1;for(;t&&!t.userData.unitId;)t.userData.part!==void 0&&(n=t.userData.part,r=t.worldToLocal(e.point.clone()).z>=0?1:-1),t=t.parent;let i=t?Rd.get(t.userData.unitId):void 0;if(i){let e=typeof n==`number`?i.parts.get(n)?.type:void 0;return{...i,part:n,side:e?.kind===`double`?r:1}}}return null}function Xp(e,t){Bp.clear();let n=new oi({color:2450411,depthTest:!1});for(let r of t?[e,t]:[e]){let e=new vi(new Gi(Z(6),16,12),n);e.position.set(Z(r[0]),Z(3),Z(r[1])),e.renderOrder=11,Bp.add(e)}if(!t)return;let r=new Ii(new Or().setFromPoints([new W(Z(e[0]),Z(3),Z(e[1])),new W(Z(t[0]),Z(3),Z(t[1]))]),new Oi({color:2450411,depthTest:!1}));r.renderOrder=11,Bp.add(r);let i=Lu(`${Yf(Kl(e,t))} ס״מ`,{bg:`#2563eb`,fg:`#ffffff`,heightCm:36});i.position.set(Z((e[0]+t[0])/2),Z(Fu+60),Z((e[1]+t[1])/2)),Bp.add(i)}function Zp(e){if(Rp){let t=Jp(e);if(!t)return;zp?(Xp(zp,t),Bf(`<b>מרחק: ${Yf(Kl(zp,t))} ס״מ</b><br>לחץ שוב למדידה חדשה.`),zp=null):(zp=t,Xp(t,null));return}zf=null;let t=Yp(e),n=t?null:Qp(e);mp(t?.u.id??null,t?.part??null,t?.side),n&&fp(n)}function Qp(e){Vp.setFromCamera(Kp(e),gf());for(let e of Vp.intersectObjects(zu.children,!0)){let t=e.object;for(;t&&!t.userData.fixtureId;)t=t.parent;let n=t?(fu.fixtures??[]).find(e=>e.id===t.userData.fixtureId):void 0;if(n)return n}return null}var $p=new Map,em=null,tm=!1,nm=0,rm=null;function im(e){if(!rm)return;let t=qp(e);if(!t)return;let n=rm.e.u;n.x=rm.startX+nu(t[0]-rm.from[0],Gp),n.z=rm.startZ+nu(t[1]-rm.from[1],Gp);let r=of(n),i=Ql(n,gu),a=r.filter(e=>e.minZ<i.maxZ+60&&e.maxZ>i.minZ-60),o=r.filter(e=>e.minX<i.maxX+60&&e.maxX>i.minX-60);n.x+=ru(i.minX,i.maxX,a.flatMap(e=>[e.minX,e.maxX]),Wp),n.z+=ru(i.minZ,i.maxZ,o.flatMap(e=>[e.minZ,e.maxZ]),Wp),n.x=Math.round(n.x*100)/100,n.z=Math.round(n.z*100)/100,rm.ok=af(n),rm.e.bad.visible=!rm.ok,Zd(rm.e),Bf(op(n,rm.ok?``:`<br><span class="warn">אי אפשר להניח כאן.</span>`))}Eu.addEventListener(`pointerdown`,e=>{let t=document.getElementById(`unit-label`);t&&document.activeElement===t&&jp(t.value);let n=document.getElementById(`new-cat`);if(n&&document.activeElement===n&&n.value.trim()&&up(n.value),$p.set(e.pointerId,{x:e.clientX,y:e.clientY}),$p.size===1){em={x:e.clientX,y:e.clientY},tm=!1;let t=Rp?null:Yp(e),n=t?qp(e):null;t&&n&&(df.enabled=!1,mp(t.u.id,t.part,t.side),rm={e:t,startX:t.u.x,startZ:t.u.z,from:n,before:vd(),ok:!0},Eu.setPointerCapture(e.pointerId))}if($p.size===2){let[e,t]=[...$p.values()];nm=Math.hypot(e.x-t.x,e.y-t.y),tm=!0}},{capture:!0}),Eu.addEventListener(`pointermove`,e=>{let t=$p.get(e.pointerId);if(t){if(em&&Math.hypot(e.clientX-em.x,e.clientY-em.y)>5&&(tm=!0),rm)$p.size===1&&tm&&im(e);else if(ff===`top`){let n=2*lf.half/window.innerHeight;if($p.size===1&&tm)lf.x-=(e.clientX-t.x)*n,lf.z-=(e.clientY-t.y)*n,mf();else if($p.size===2){$p.set(e.pointerId,{x:e.clientX,y:e.clientY});let[t,n]=[...$p.values()],r=Math.hypot(t.x-n.x,t.y-n.y);nm>0&&r>0&&(lf.half=Ot.clamp(lf.half*(nm/r),.5,60),mf()),nm=r}}$p.set(e.pointerId,{x:e.clientX,y:e.clientY})}});var am=e=>{let t=$p.delete(e.pointerId);if(rm){let t=rm;rm=null,df.enabled=ff===`3d`,t.e.bad.visible=!1,(t.e.u.x!==t.startX||t.e.u.z!==t.startZ)&&t.ok&&e.type===`pointerup`?(t.e.u.position=`manual`,hp(t.before),_d()):(t.e.u.x=t.startX,t.e.u.z=t.startZ),mp(t.e.u.id)}else t&&$p.size===0&&!tm&&e.type===`pointerup`&&Zp(e);$p.size===0&&(em=null)};if(Eu.addEventListener(`pointerup`,am),Eu.addEventListener(`pointercancel`,am),Eu.addEventListener(`wheel`,e=>{ff===`top`&&(e.preventDefault(),lf.half=Ot.clamp(lf.half*(e.deltaY>0?1.12:1/1.12),.5,60),mf())},{passive:!1}),Cp(),!pd.includes(Dp))try{let e=localStorage.getItem(rd);e&&localStorage.setItem(rd+`.before-`+Dp,e)}catch{}Op(),wp(),Tp(),Ep(),Qd(),nf(),_d(),Du.setAnimationLoop(()=>{ff===`3d`&&df.update(),Vd.visible=ff===`3d`||lf.half<9,Du.render(Ou,gf())}),window.__storelayout={setView:Cf,top:lf,applyTop:mf,perspCam:uf,orbit:df,getUnits:()=>$};