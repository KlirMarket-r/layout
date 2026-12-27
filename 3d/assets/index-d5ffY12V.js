(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},t={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},n=1e3,r=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,T=1022,E=1023,D=1026,O=1027,k=1028,A=1029,j=1030,ee=1031,te=1033,M=33776,ne=33777,N=33778,re=33779,P=35840,ie=35841,ae=35842,oe=35843,se=36196,ce=37492,F=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,De=36492,Oe=36494,ke=36495,Ae=36283,je=36284,Me=36285,Ne=36286,I=2300,Pe=2301,Fe=2302,Ie=2303,L=2400,Le=2401,R=2402,z=3200,Re=`srgb`,ze=`srgb-linear`,Be=`linear`,Ve=`srgb`,He=7680,Ue=35044,We=2e3;function Ge(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ke(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function qe(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Je(){let e=qe(`canvas`);return e.style.display=`block`,e}var Ye={};function Xe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ze(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=Ze(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=Ze(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Qe(...e){let t=e.join(` `);t in Ye||(Ye[t]=!0,B(...e))}function $e(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var et={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},tt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rt=1234567,it=Math.PI/180,at=180/Math.PI;function ot(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(nt[e&255]+nt[e>>8&255]+nt[e>>16&255]+nt[e>>24&255]+`-`+nt[t&255]+nt[t>>8&255]+`-`+nt[t>>16&15|64]+nt[t>>24&255]+`-`+nt[n&63|128]+nt[n>>8&255]+`-`+nt[n>>16&255]+nt[n>>24&255]+nt[r&255]+nt[r>>8&255]+nt[r>>16&255]+nt[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function st(e,t){return(e%t+t)%t}function ct(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function lt(e,t,n){return e===t?0:(n-e)/(t-e)}function ut(e,t,n){return(1-n)*e+n*t}function dt(e,t,n,r){return ut(e,t,1-Math.exp(-n*r))}function ft(e,t=1){return t-Math.abs(st(e,t*2)-t)}function pt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function mt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function ht(e,t){return e+Math.floor(Math.random()*(t-e+1))}function gt(e,t){return e+Math.random()*(t-e)}function _t(e){return e*(.5-Math.random())}function vt(e){e!==void 0&&(rt=e);let t=rt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yt(e){return e*it}function bt(e){return e*at}function xt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function St(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Ct(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function wt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Tt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Et(e,t){if(t.constructor===Float32Array)return e;let n=Tt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Dt(e,t){if(t.constructor===Float32Array)return e;let n=Tt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Ot={DEG2RAD:it,RAD2DEG:at,generateUUID:ot,clamp:H,euclideanModulo:st,mapLinear:ct,inverseLerp:lt,lerp:ut,damp:dt,pingpong:ft,smoothstep:pt,smootherstep:mt,randInt:ht,randFloat:gt,randFloatSpread:_t,seededRandom:vt,degToRad:yt,radToDeg:bt,isPowerOfTwo:xt,ceilPowerOfTwo:St,floorPowerOfTwo:Ct,setQuaternionFromProperEuler:wt,normalize:Dt,denormalize:Et},U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return At.copy(this).projectOnVector(e),this.sub(At)}reflect(e){return this.sub(At.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},At=new W,jt=new kt,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Qe(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Mt.makeScale(e,t)),this}rotate(e){return Qe(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Mt.makeRotation(-e)),this}translate(e,t){return Qe(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Mt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mt=new G,Nt=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pt=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ft(){let e={enabled:!0,workingColorSpace:ze,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=It(e.r),e.g=It(e.g),e.b=It(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Lt(e.r),e.g=Lt(e.g),e.b=Lt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Be:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ze]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:Nt,fromXYZ:Pt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:Nt,fromXYZ:Pt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),e}var K=Ft();function It(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Lt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Rt,zt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rt===void 0&&(Rt=qe(`canvas`)),Rt.width=e.width,Rt.height=e.height;let t=Rt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Rt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=qe(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=It(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(It(t[e]/255)*255):t[e]=It(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Bt=0,Vt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bt++}),this.uuid=ot(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ht(r[t].image)):e.push(Ht(r[t]))}else e=Ht(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ht(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?zt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var Ut=0,Wt=new W,Gt=class e extends tt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=r,a=r,o=c,s=u,l=E,f=d,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ut++}),this.uuid=ot(),this.name=``,this.source=new Vt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=l,this.internalFormat=null,this.type=f,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wt).x}get height(){return this.source.getSize(Wt).y}get depth(){return this.source.getSize(Wt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case n:e.x-=Math.floor(e.x);break;case r:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case n:e.y-=Math.floor(e.y);break;case r:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null,Gt.DEFAULT_MAPPING=300,Gt.DEFAULT_ANISOTROPY=1;var Kt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qt=class extends tt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Gt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Vt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Jt=class extends qt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yt=class extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Xt=class extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Zt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Qt.setFromMatrixColumn(e,0).length(),i=1/Qt.setFromMatrixColumn(e,1).length(),a=1/Qt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(en,e,tn)}lookAt(e,t,n){let r=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),nn.crossVectors(n,an),nn.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),nn.crossVectors(n,an)),nn.normalize(),rn.crossVectors(an,nn),r[0]=nn.x,r[4]=rn.x,r[8]=an.x,r[1]=nn.y,r[5]=rn.y,r[9]=an.y,r[2]=nn.z,r[6]=rn.z,r[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Qt.set(r[0],r[1],r[2]).length(),o=Qt.set(r[4],r[5],r[6]).length(),s=Qt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),$t.copy(this);let c=1/a,l=1/o,u=1/s;return $t.elements[0]*=c,$t.elements[1]*=c,$t.elements[2]*=c,$t.elements[4]*=l,$t.elements[5]*=l,$t.elements[6]*=l,$t.elements[8]*=u,$t.elements[9]*=u,$t.elements[10]*=u,t.setFromRotationMatrix($t),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Qt=new W,$t=new Zt,en=new W(0,0,0),tn=new W(1,1,1),nn=new W,rn=new W,an=new W,on=new Zt,sn=new kt,cn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return on.makeRotationFromQuaternion(e),this.setFromRotationMatrix(on,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sn.setFromEuler(this),this.setFromQuaternion(sn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER=`XYZ`;var ln=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},un=0,dn=new W,fn=new kt,pn=new Zt,mn=new W,hn=new W,gn=new W,_n=new kt,vn=new W(1,0,0),yn=new W(0,1,0),bn=new W(0,0,1),xn={type:`added`},Sn={type:`removed`},Cn={type:`childadded`,child:null},wn={type:`childremoved`,child:null},Tn=class e extends tt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:un++}),this.uuid=ot(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new cn,r=new kt,i=new W(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Zt},normalMatrix:{value:new G}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ln,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fn.setFromAxisAngle(e,t),this.quaternion.multiply(fn),this}rotateOnWorldAxis(e,t){return fn.setFromAxisAngle(e,t),this.quaternion.premultiply(fn),this}rotateX(e){return this.rotateOnAxis(vn,e)}rotateY(e){return this.rotateOnAxis(yn,e)}rotateZ(e){return this.rotateOnAxis(bn,e)}translateOnAxis(e,t){return dn.copy(e).applyQuaternion(this.quaternion),this.position.add(dn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vn,e)}translateY(e){return this.translateOnAxis(yn,e)}translateZ(e){return this.translateOnAxis(bn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mn.copy(e):mn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),hn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(hn,mn,this.up):pn.lookAt(mn,hn,this.up),this.quaternion.setFromRotationMatrix(pn),r&&(pn.extractRotation(r.matrixWorld),fn.setFromRotationMatrix(pn),this.quaternion.premultiply(fn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(V(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xn),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sn),wn.child=e,this.dispatchEvent(wn),wn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xn),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hn,e,gn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hn,_n,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Tn.DEFAULT_UP=new W(0,1,0),Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=class extends Tn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Dn={type:`move`},On=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new En;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},kn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},An={h:0,s:0,l:0},jn={h:0,s:0,l:0};function Mn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Re){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,K.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=K.workingColorSpace){return this.r=e,this.g=t,this.b=n,K.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=K.workingColorSpace){if(e=st(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Mn(i,r,e+1/3),this.g=Mn(i,r,e),this.b=Mn(i,r,e-1/3)}return K.colorSpaceToWorking(this,r),this}setStyle(e,t=Re){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Re){let n=kn[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=It(e.r),this.g=It(e.g),this.b=It(e.b),this}copyLinearToSRGB(e){return this.r=Lt(e.r),this.g=Lt(e.g),this.b=Lt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Re){return K.workingToColorSpace(Nn.copy(this),e),Math.round(H(Nn.r*255,0,255))*65536+Math.round(H(Nn.g*255,0,255))*256+Math.round(H(Nn.b*255,0,255))}getHexString(e=Re){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=K.workingColorSpace){K.workingToColorSpace(Nn.copy(this),t);let n=Nn.r,r=Nn.g,i=Nn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=K.workingColorSpace){return K.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=Re){K.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,n=Nn.g,r=Nn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(An),this.setHSL(An.h+e,An.s+t,An.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(An),e.getHSL(jn);let n=ut(An.h,jn.h,t),r=ut(An.s,jn.s,t),i=ut(An.l,jn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new q;q.NAMES=kn;var Pn=class extends Tn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fn=new W,In=new W,Ln=new W,Rn=new W,zn=new W,Bn=new W,Vn=new W,Hn=new W,Un=new W,Wn=new W,Gn=new Kt,Kn=new Kt,qn=new Kt,Jn=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Fn.subVectors(e,t),r.cross(Fn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Fn.subVectors(r,t),In.subVectors(n,t),Ln.subVectors(e,t);let a=Fn.dot(Fn),o=Fn.dot(In),s=Fn.dot(Ln),c=In.dot(In),l=In.dot(Ln),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Rn)!==null&&Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Rn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Rn.x),s.addScaledVector(a,Rn.y),s.addScaledVector(o,Rn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Gn.setScalar(0),Kn.setScalar(0),qn.setScalar(0),Gn.fromBufferAttribute(e,t),Kn.fromBufferAttribute(e,n),qn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Gn,i.x),a.addScaledVector(Kn,i.y),a.addScaledVector(qn,i.z),a}static isFrontFacing(e,t,n,r){return Fn.subVectors(n,t),In.subVectors(e,t),Fn.cross(In).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),Fn.cross(In).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;zn.subVectors(r,n),Bn.subVectors(i,n),Hn.subVectors(e,n);let s=zn.dot(Hn),c=Bn.dot(Hn);if(s<=0&&c<=0)return t.copy(n);Un.subVectors(e,r);let l=zn.dot(Un),u=Bn.dot(Un);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(zn,a);Wn.subVectors(e,i);let f=zn.dot(Wn),p=Bn.dot(Wn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Bn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Vn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Vn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(zn,a).addScaledVector(Bn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yn=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Zn):Zn.fromBufferAttribute(r,t),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Qn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Qn.copy(e.boundingBox)),Qn.applyMatrix4(e.matrixWorld),this.union(Qn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ar),or.subVectors(this.max,ar),$n.subVectors(e.a,ar),er.subVectors(e.b,ar),tr.subVectors(e.c,ar),nr.subVectors(er,$n),rr.subVectors(tr,er),ir.subVectors($n,tr);let t=[0,-nr.z,nr.y,0,-rr.z,rr.y,0,-ir.z,ir.y,nr.z,0,-nr.x,rr.z,0,-rr.x,ir.z,0,-ir.x,-nr.y,nr.x,0,-rr.y,rr.x,0,-ir.y,ir.x,0];return!lr(t,$n,er,tr,or)||(t=[1,0,0,0,1,0,0,0,1],!lr(t,$n,er,tr,or))?!1:(sr.crossVectors(nr,rr),t=[sr.x,sr.y,sr.z],lr(t,$n,er,tr,or))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xn=[new W,new W,new W,new W,new W,new W,new W,new W],Zn=new W,Qn=new Yn,$n=new W,er=new W,tr=new W,nr=new W,rr=new W,ir=new W,ar=new W,or=new W,sr=new W,cr=new W;function lr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){cr.fromArray(e,a);let o=i.x*Math.abs(cr.x)+i.y*Math.abs(cr.y)+i.z*Math.abs(cr.z),s=t.dot(cr),c=n.dot(cr),l=r.dot(cr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ur=new W,dr=new U,fr=0,pr=class extends tt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ue,this.updateRanges=[],this.gpuType=_,this.version=0,this._normalizationScale=e===void 0?void 0:Tt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix3(e),this.setXY(t,dr.x,dr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ur.fromBufferAttribute(this,t),ur.applyMatrix3(e),this.setXYZ(t,ur.x,ur.y,ur.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ur.fromBufferAttribute(this,t),ur.applyMatrix4(e),this.setXYZ(t,ur.x,ur.y,ur.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ur.fromBufferAttribute(this,t),ur.applyNormalMatrix(e),this.setXYZ(t,ur.x,ur.y,ur.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ur.fromBufferAttribute(this,t),ur.transformDirection(e),this.setXYZ(t,ur.x,ur.y,ur.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Et(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Dt(e,this.array):Math.round(e*t)}},mr=class extends pr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},hr=class extends pr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},gr=class extends pr{constructor(e,t,n){super(new Float32Array(e),t,n)}},_r=new Yn,vr=new W,yr=new W,br=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?_r.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vr.subVectors(e,this.center);let t=vr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(vr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vr.copy(e.center).add(yr)),this.expandByPoint(vr.copy(e.center).sub(yr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xr=0,Sr=new Zt,Cr=new Tn,wr=new W,Tr=new Yn,Er=new Yn,Dr=new W,Or=class e extends tt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=ot(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ge(e)?hr:mr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Sr.makeRotationFromQuaternion(e),this.applyMatrix4(Sr),this}rotateX(e){return Sr.makeRotationX(e),this.applyMatrix4(Sr),this}rotateY(e){return Sr.makeRotationY(e),this.applyMatrix4(Sr),this}rotateZ(e){return Sr.makeRotationZ(e),this.applyMatrix4(Sr),this}translate(e,t,n){return Sr.makeTranslation(e,t,n),this.applyMatrix4(Sr),this}scale(e,t,n){return Sr.makeScale(e,t,n),this.applyMatrix4(Sr),this}lookAt(e){return Cr.lookAt(e),Cr.updateMatrix(),this.applyMatrix4(Cr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new gr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Tr.setFromBufferAttribute(n),this.morphTargetsRelative?(Dr.addVectors(this.boundingBox.min,Tr.min),this.boundingBox.expandByPoint(Dr),Dr.addVectors(this.boundingBox.max,Tr.max),this.boundingBox.expandByPoint(Dr)):(this.boundingBox.expandByPoint(Tr.min),this.boundingBox.expandByPoint(Tr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new br);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(Tr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Er.setFromBufferAttribute(n),this.morphTargetsRelative?(Dr.addVectors(Tr.min,Er.min),Tr.expandByPoint(Dr),Dr.addVectors(Tr.max,Er.max),Tr.expandByPoint(Dr)):(Tr.expandByPoint(Er.min),Tr.expandByPoint(Er.max))}Tr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Dr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Dr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Dr.fromBufferAttribute(a,t),o&&(wr.fromBufferAttribute(e,t),Dr.add(wr)),r=Math.max(r,n.distanceToSquared(Dr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new pr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new pr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dr.fromBufferAttribute(e,t),Dr.normalize(),e.setXYZ(t,Dr.x,Dr.y,Dr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new pr(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},kr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ue,this.updateRanges=[],this.version=0,this.uuid=ot()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ar(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ar(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ar(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ot()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var jr=new W,Mr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Tt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.applyMatrix4(e),this.setXYZ(t,jr.x,jr.y,jr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.applyNormalMatrix(e),this.setXYZ(t,jr.x,jr.y,jr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.transformDirection(e),this.setXYZ(t,jr.x,jr.y,jr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Xe(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new pr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xe(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Et(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Dt(e,this.data.array):Math.round(e*t)}},Nr=new W,Pr=new W,Fr=new G,Ir=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Nr.subVectors(n,t).cross(Pr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Nr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fr.getNormalMatrix(e),r=this.coplanarPoint(Nr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Lr=0,Rr=class extends tt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lr++}),this.uuid=ot(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=He,this.stencilZFail=He,this.stencilZPass=He,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Ir().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},zr=class extends Rr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Br,Vr=new W,Hr=new W,Ur=new W,Wr=new U,Gr=new U,Kr=new Zt,qr=new W,Jr=new W,Yr=new W,Xr=new U,Zr=new U,Qr=new U,$r=class extends Tn{constructor(e=new zr){if(super(),this.isSprite=!0,this.type=`Sprite`,Br===void 0){Br=new Or;let e=new kr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Br.setIndex([0,1,2,0,2,3]),Br.setAttribute(`position`,new Mr(e,3,0,!1)),Br.setAttribute(`uv`,new Mr(e,2,3,!1))}this.geometry=Br,this.material=e,this.center=new U(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&V(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Hr.setFromMatrixScale(this.matrixWorld),Kr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ur.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hr.multiplyScalar(-Ur.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ei(qr.set(-.5,-.5,0),Ur,a,Hr,r,i),ei(Jr.set(.5,-.5,0),Ur,a,Hr,r,i),ei(Yr.set(.5,.5,0),Ur,a,Hr,r,i),Xr.set(0,0),Zr.set(1,0),Qr.set(1,1);let o=e.ray.intersectTriangle(qr,Jr,Yr,!1,Vr);if(o===null&&(ei(Jr.set(-.5,.5,0),Ur,a,Hr,r,i),Zr.set(0,1),o=e.ray.intersectTriangle(qr,Yr,Jr,!1,Vr),o===null))return;let s=e.ray.origin.distanceTo(Vr);s<e.near||s>e.far||t.push({distance:s,point:Vr.clone(),uv:Jn.getInterpolation(Vr,qr,Jr,Yr,Xr,Zr,Qr,new U),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ei(e,t,n,r,i,a){Wr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Gr.copy(Wr):(Gr.x=a*Wr.x-i*Wr.y,Gr.y=i*Wr.x+a*Wr.y),e.copy(t),e.x+=Gr.x,e.y+=Gr.y,e.applyMatrix4(Kr)}var ti=new W,ni=new W,ri=new W,ii=new W,ai=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ni.copy(e).add(t).multiplyScalar(.5),ri.copy(t).sub(e).normalize(),ii.copy(this.origin).sub(ni);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ri),o=ii.dot(this.direction),s=-ii.dot(ri),c=ii.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ni).addScaledVector(ri,d),f}intersectSphere(e,t){if(e.radius<0)return null;ti.subVectors(e.center,this.origin);let n=ti.dot(this.direction),r=ti.dot(ti)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,P=E-ne*D,ie=O-M*A,ae=k-ne*A,oe=j-M*te,se=ee-ne*te,ce=oe*ae-se*ie,F=re*se-P*oe,le=ie*P-ae*re;if(r){if(ce<0||F<0||le<0)return null}else if((ce<0||F<0||le<0)&&(ce>0||F>0||le>0))return null;let ue=ce+F+le;if(ue===0)return null;let de=N*(ce*D+F*A+le*te);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends Rr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},si=new Zt,ci=new ai,li=new br,ui=new W,di=new W,fi=new W,pi=new W,mi=new W,hi=new W,gi=new W,_i=new W,vi=class extends Tn{constructor(e=new Or,t=new oi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){hi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(mi.fromBufferAttribute(s,e),a?hi.addScaledVector(mi,r):hi.addScaledVector(mi.sub(t),r))}t.add(hi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),li.copy(n.boundingSphere),li.applyMatrix4(i),ci.copy(e.ray).recast(e.near),li.containsPoint(ci.origin)===!1&&(ci.intersectSphere(li,ui)===null||ci.origin.distanceToSquared(ui)>(e.far-e.near)**2)||(si.copy(i).invert(),ci.copy(e.ray).applyMatrix4(si),(n.boundingBox===null||ci.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ci)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=bi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=bi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=bi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=bi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function yi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;_i.copy(s),_i.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(_i);return l<n.near||l>n.far?null:{distance:l,point:_i.clone(),object:e}}function bi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,di),e.getVertexPosition(c,fi),e.getVertexPosition(l,pi);let u=yi(e,t,n,r,di,fi,pi,gi);if(u){let e=new W;Jn.getBarycoord(gi,di,fi,pi,e),i&&(u.uv=Jn.getInterpolatedAttribute(i,s,c,l,e,new U)),a&&(u.uv1=Jn.getInterpolatedAttribute(a,s,c,l,e,new U)),o&&(u.normal=Jn.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};Jn.getNormal(di,fi,pi,t.normal),u.face=t,u.barycoord=e}return u}var xi=class extends Gt{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Si=class extends pr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ci=new Zt,wi=new Zt,Ti=[],Ei=new Yn,Di=new Zt,Oi=new vi,ki=new br,Ai=class extends vi{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Di)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ci),Ei.copy(e.boundingBox).applyMatrix4(Ci),this.boundingBox.union(Ei)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new br),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ci),ki.copy(e.boundingSphere).applyMatrix4(Ci),this.boundingSphere.union(ki)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Oi.geometry=this.geometry,Oi.material=this.material,Oi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ki.copy(this.boundingSphere),ki.applyMatrix4(n),e.ray.intersectsSphere(ki)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ci),wi.multiplyMatrices(n,Ci),Oi.matrixWorld=wi,Oi.raycast(e,Ti);for(let e=0,n=Ti.length;e<n;e++){let n=Ti[e];n.instanceId=i,n.object=this,t.push(n)}Ti.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new xi(new Float32Array(r*this.count),r,this.count,k,_));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ji=new br,Mi=new U(.5,.5),Ni=new W,Pi=class{constructor(e=new Ir,t=new Ir,n=new Ir,r=new Ir,i=new Ir,a=new Ir){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=We,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){return ji.center.set(0,0,0),ji.radius=.7071067811865476+Mi.distanceTo(e.center),ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ni.x=r.normal.x>0?e.max.x:e.min.x,Ni.y=r.normal.y>0?e.max.y:e.min.y,Ni.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ni)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fi=new Zt,Ii=class e{constructor(){this.coordinateSystem=We,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Fi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Pi),n[e].setFromProjectionMatrix(Fi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Pi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Li=class extends Rr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ri=new W,zi=new W,Bi=new Zt,Vi=new ai,Hi=new br,Ui=new W,Wi=new W,Gi=class extends Tn{constructor(e=new Or,t=new Li){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Ri.fromBufferAttribute(t,e-1),zi.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Ri.distanceTo(zi);e.setAttribute(`lineDistance`,new gr(n,1))}else B(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hi.copy(n.boundingSphere),Hi.applyMatrix4(r),Hi.radius+=i,e.ray.intersectsSphere(Hi)===!1)return;Bi.copy(r).invert(),Vi.copy(e.ray).applyMatrix4(Bi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Ki(this,e,Vi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Ki(this,e,Vi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Ki(this,e,Vi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Ki(this,e,Vi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ki(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Ri.fromBufferAttribute(s,i),zi.fromBufferAttribute(s,a),n.distanceSqToSegment(Ri,zi,Ui,Wi)>r)return;Ui.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ui);if(!(c<t.near||c>t.far))return{distance:c,point:Wi.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var qi=class extends Gt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ji=class extends Gt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yi=class extends Gt{constructor(e,t,n=g,r,i,o,s=a,c=a,l,u=D,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xi=class extends Yi{constructor(e,t=g,n=301,r,i,o=a,s=a,c,l=D){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Zi=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Qi=class e extends Or{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new gr(c,3)),this.setAttribute(`normal`,new gr(l,3)),this.setAttribute(`uv`,new gr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},$i=class e extends Or{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new gr(p,3)),this.setAttribute(`normal`,new gr(m,3)),this.setAttribute(`uv`,new gr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ea=class e extends Or{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new gr(p,3)),this.setAttribute(`normal`,new gr(m,3)),this.setAttribute(`uv`,new gr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ta(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ra(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ra(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function na(e){let t={};for(let n=0;n<e.length;n++){let r=ta(e[n]);for(let e in r)t[e]=r[e]}return t}function ra(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ia(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function aa(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:K.workingColorSpace}var oa={clone:ta,merge:na},sa=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ca=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,la=class extends Rr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sa,this.fragmentShader=ca,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ta(e.uniforms),this.uniformsGroups=ia(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Kt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Zt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ua=class extends la{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},da=class extends Rr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fa=class extends Rr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=z,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pa=class extends Rr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ma(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ha(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ga=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},_a=class extends ga{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:L,endingEnd:L}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Le:i=e,o=2*t-n;break;case R:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Le:a=e,s=2*n-t;break;case R:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},va=class extends ga{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ya=class extends ga{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ba=class extends ga{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ca(n,t,g,y,r);i[p]=xa(x,o,_,b,m)}return i}};function xa(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Sa(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ca(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=xa(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Sa(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var wa=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ma(t,this.TimeBufferType),this.values=ma(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ma(e.times,Array),values:ma(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ha(e.settings)&&(n.settings={inTangents:ma(e.settings.inTangents,Array),outTangents:ma(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ba(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case I:t=this.InterpolantFactoryMethodDiscrete;break;case Pe:t=this.InterpolantFactoryMethodLinear;break;case Fe:t=this.InterpolantFactoryMethodSmooth;break;case Ie:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return I;case this.InterpolantFactoryMethodLinear:return Pe;case this.InterpolantFactoryMethodSmooth:return Fe;case this.InterpolantFactoryMethodBezier:return Ie}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ha(this.settings)&&(Ta(this.settings.inTangents,e),Ta(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ha(this.settings)&&(Ea(this.settings.inTangents,e),Ea(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ke(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Fe,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ha(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ta(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ea(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}wa.prototype.ValueTypeName=``,wa.prototype.TimeBufferType=Float32Array,wa.prototype.ValueBufferType=Float32Array,wa.prototype.DefaultInterpolation=Pe;var Da=class extends wa{constructor(e,t,n){super(e,t,n)}};Da.prototype.ValueTypeName=`bool`,Da.prototype.ValueBufferType=Array,Da.prototype.DefaultInterpolation=I,Da.prototype.InterpolantFactoryMethodLinear=void 0,Da.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends wa{constructor(e,t,n,r){super(e,t,n,r)}};Oa.prototype.ValueTypeName=`color`;var ka=class extends wa{constructor(e,t,n,r){super(e,t,n,r)}};ka.prototype.ValueTypeName=`number`;var Aa=class extends ga{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)kt.slerpFlat(i,0,a,c-o,a,c,s);return i}},ja=class extends wa{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Aa(this.times,this.values,this.getValueSize(),e)}};ja.prototype.ValueTypeName=`quaternion`,ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends wa{constructor(e,t,n){super(e,t,n)}};Ma.prototype.ValueTypeName=`string`,Ma.prototype.ValueBufferType=Array,Ma.prototype.DefaultInterpolation=I,Ma.prototype.InterpolantFactoryMethodLinear=void 0,Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends wa{constructor(e,t,n,r){super(e,t,n,r)}};Na.prototype.ValueTypeName=`vector`;var Pa={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Fa(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Fa(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Fa(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Ia=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},La=class{constructor(e){this.manager=e===void 0?Ia:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};La.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Ra=new WeakMap,za=class extends La{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Pa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Ra.get(a);e===void 0&&(e=[],Ra.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=qe(`img`);function s(){l(),t&&t(this);let n=Ra.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Ra.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Pa.remove(`image:${e}`);let n=Ra.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Ra.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Pa.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Ba=class extends La{constructor(e){super(e)}load(e,t,n,r){let i=new Gt,a=new za(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Va=class extends Tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ha=class extends Va{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ua=new Zt,Wa=new W,Ga=new W,Ka=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=d,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pi,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Wa.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wa),Ga.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ga),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ua.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ua,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ua)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qa=new W,Ja=new kt,Ya=new W,Xa=class extends Tn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=We,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qa,Ja,Ya),Ya.x===1&&Ya.y===1&&Ya.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Ja,Ya.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(qa,Ja,Ya),Ya.x===1&&Ya.y===1&&Ya.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Ja,Ya.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Za=new W,Qa=new U,$a=new U,eo=class extends Xa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=at*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(it*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return at*2*Math.atan(Math.tan(it*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Za.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Za.x,Za.y).multiplyScalar(-e/Za.z),Za.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Za.x,Za.y).multiplyScalar(-e/Za.z)}getViewSize(e,t){return this.getViewBounds(e,Qa,$a),t.subVectors($a,Qa)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(it*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},to=class extends Xa{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},no=class extends Ka{constructor(){super(new to(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ro=class extends Va{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new no}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},io=-90,ao=1,oo=class extends Tn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new eo(io,ao,e,t);r.layers=this.layers,this.add(r);let i=new eo(io,ao,e,t);i.layers=this.layers,this.add(i);let a=new eo(io,ao,e,t);a.layers=this.layers,this.add(a);let o=new eo(io,ao,e,t);o.layers=this.layers,this.add(o);let s=new eo(io,ao,e,t);s.layers=this.layers,this.add(s);let c=new eo(io,ao,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},so=class extends eo{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},co=`\\[\\]\\.:\\/`,lo=RegExp(`[\\[\\]\\.:\\/]`,`g`),uo=`[^\\[\\]\\.:\\/]`,fo=`[^`+co.replace(`\\.`,``)+`]`,po=`((?:WC+[\\/:])*)`.replace(`WC`,uo),mo=`(WCOD+)?`.replace(`WCOD`,fo),ho=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,uo),go=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,uo),_o=RegExp(`^`+po+mo+ho+go+`$`),vo=[`material`,`materials`,`bones`,`map`],yo=class{constructor(e,t,n){let r=n||bo.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bo=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(lo,``)}static parseTrackName(e){let t=_o.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);vo.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bo.Composite=yo,bo.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},bo.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},bo.prototype.GetterByBindingType=[bo.prototype._getValue_direct,bo.prototype._getValue_array,bo.prototype._getValue_arrayElement,bo.prototype._getValue_toArray],bo.prototype.SetterByBindingTypeAndVersioning=[[bo.prototype._setValue_direct,bo.prototype._setValue_direct_setNeedsUpdate,bo.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bo.prototype._setValue_array,bo.prototype._setValue_array_setNeedsUpdate,bo.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bo.prototype._setValue_arrayElement,bo.prototype._setValue_arrayElement_setNeedsUpdate,bo.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bo.prototype._setValue_fromArray,bo.prototype._setValue_fromArray_setNeedsUpdate,bo.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xo=new Zt,So=class{constructor(e,t,n=0,r=1/0){this.ray=new ai(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ln,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):V(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return xo.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xo),this}intersectObject(e,t=!0,n=[]){return wo(e,this,n,t),n.sort(Co),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)wo(e[r],this,n,t);return n.sort(Co),n}};function Co(e,t){return e.distance-t.distance}function wo(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)wo(r[e],t,n,!0)}}var To=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=H(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(H(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Eo=class extends tt{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Do(e,t,n,r){let i=Oo(r);switch(n){case w:return e*t;case k:case A:return e*t/i.components*i.byteLength;case j:case ee:return e*t*2/i.components*i.byteLength;case T:return e*t*3/i.components*i.byteLength;case E:case te:return e*t*4/i.components*i.byteLength;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ie:case oe:return Math.max(e,16)*Math.max(t,8)/4;case P:case ae:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case F:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case De:case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ae:case je:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Me:case Ne:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Oo(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function ko(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ao(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Y={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},jo={basic:{uniforms:na([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:na([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:na([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:na([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:na([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new q(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:na([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:na([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:na([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:na([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:na([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:na([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:na([Y.common,Y.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:na([Y.lights,Y.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};jo.physical={uniforms:na([jo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var Mo={r:0,b:0,g:0},No=new Zt,Po=new G;Po.set(-1,0,0,0,1,0,0,0,1);function Fo(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new vi(new Qi(1,1,1),new la({name:`BackgroundCubeMaterial`,uniforms:ta(jo.backgroundCube.uniforms),vertexShader:jo.backgroundCube.vertexShader,fragmentShader:jo.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(No.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Po),l.material.toneMapped=K.getTransfer(i.colorSpace)!==Ve,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new vi(new $i(2,2),new la({name:`BackgroundMaterial`,uniforms:ta(jo.background.uniforms),vertexShader:jo.background.vertexShader,fragmentShader:jo.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=K.getTransfer(i.colorSpace)!==Ve,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Mo,aa(e)),n.buffers.color.setClear(Mo.r,Mo.g,Mo.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Io(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Lo(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Ro(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(B(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function zo(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ir,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Bo=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new qi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Qi(5,5,5),i=new la({name:`CubemapFromEquirect`,uniforms:ta(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new vi(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new oo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Vo=256,Ho=3,Uo=20,Wo=256,Go=16,Ko=3,qo=new W,Jo=new q,Yo=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new oo(1,10,null),this._boxMesh=new vi(new Qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=qo}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Jo));let h=new oo(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ns(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ts(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vo,Ct(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Vo:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Xo(e,!1,!1),n=Math.log2(e)-Ho;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xo(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ns()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ts()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Qo(),this._integrationMaterial=$o());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Go);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Ko)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Wo*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=es());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Xo(e,t,n){return new Bo(e,{minFilter:u,generateMipmaps:t,type:v,colorSpace:ze,depthBuffer:n})}function Zo(e,t,n){return new la({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Qo(){return Zo(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wo}u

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
	`)}function $o(){return Zo(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Go}},`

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
	`)}function es(){return Zo(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Uo}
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
	`)}function ts(){return Zo(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ns(){return Zo(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function rs(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Bo(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Yo(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Yo(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function is(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Qe(`WebGLRenderer: `+e+` extension not supported.`),t}}}function as(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?hr:mr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function os(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ss(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function cs(e,t,n){let r=new WeakMap,i=new Kt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Yt(h,p,m,u);g.type=_,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new U(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function ls(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var us={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ds(e,t,n,r,i,a){let o=new Jt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Or;u.setAttribute(`position`,new gr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new gr([0,2,0,0,2,0],2));let d=new ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new vi(u,d),p=new to(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,y=null,b=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,S=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new Jt(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new Jt(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Yi(t,n),a===!0&&(l.format=O,l.type=x)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},K.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=us[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var fs=new Gt,ps=new Yi(1,1),ms=new Xi(1),hs=new Yt,gs=new Xt,_s=new qi,vs=[],ys=[],bs=new Float32Array(16),xs=new Float32Array(9),Ss=new Float32Array(4);function Cs(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=vs[i];if(a===void 0&&(a=new Float32Array(i),vs[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ws(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ts(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Es(e,t){let n=ys[t];n===void 0&&(n=new Int32Array(t),ys[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Ds(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Os(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ws(n,t))return;e.uniform2fv(this.addr,t),Ts(n,t)}}function ks(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ws(n,t))return;e.uniform3fv(this.addr,t),Ts(n,t)}}function As(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ws(n,t))return;e.uniform4fv(this.addr,t),Ts(n,t)}}function js(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ws(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ts(n,t)}else{if(ws(n,r))return;Ss.set(r),e.uniformMatrix2fv(this.addr,!1,Ss),Ts(n,r)}}function Ms(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ws(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ts(n,t)}else{if(ws(n,r))return;xs.set(r),e.uniformMatrix3fv(this.addr,!1,xs),Ts(n,r)}}function Ns(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ws(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ts(n,t)}else{if(ws(n,r))return;bs.set(r),e.uniformMatrix4fv(this.addr,!1,bs),Ts(n,r)}}function Ps(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Fs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ws(n,t))return;e.uniform2iv(this.addr,t),Ts(n,t)}}function Is(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ws(n,t))return;e.uniform3iv(this.addr,t),Ts(n,t)}}function Ls(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ws(n,t))return;e.uniform4iv(this.addr,t),Ts(n,t)}}function Rs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function zs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ws(n,t))return;e.uniform2uiv(this.addr,t),Ts(n,t)}}function Bs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ws(n,t))return;e.uniform3uiv(this.addr,t),Ts(n,t)}}function Vs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ws(n,t))return;e.uniform4uiv(this.addr,t),Ts(n,t)}}function Hs(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Us(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Hs(ps):fs,n.setTexture2D(t||a,i)}function Ws(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||gs,i)}function Gs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Hs(ms):_s,n.setTextureCube(t||a,i)}function Ks(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||hs,i)}function qs(e){switch(e){case 5126:return Ds;case 35664:return Os;case 35665:return ks;case 35666:return As;case 35674:return js;case 35675:return Ms;case 35676:return Ns;case 5124:case 35670:return Ps;case 35667:case 35671:return Fs;case 35668:case 35672:return Is;case 35669:case 35673:return Ls;case 5125:return Rs;case 36294:return zs;case 36295:return Bs;case 36296:return Vs;case 35678:case 36198:case 36298:case 36306:case 35682:return Us;case 35679:case 36299:case 36307:return Ws;case 35680:case 36300:case 36308:case 36293:return Gs;case 36289:case 36303:case 36311:case 36292:return Ks}}function Js(e,t){e.uniform1fv(this.addr,t)}function Ys(e,t){let n=Cs(t,this.size,2);e.uniform2fv(this.addr,n)}function Xs(e,t){let n=Cs(t,this.size,3);e.uniform3fv(this.addr,n)}function Zs(e,t){let n=Cs(t,this.size,4);e.uniform4fv(this.addr,n)}function Qs(e,t){let n=Cs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function $s(e,t){let n=Cs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ec(e,t){let n=Cs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function tc(e,t){e.uniform1iv(this.addr,t)}function nc(e,t){e.uniform2iv(this.addr,t)}function rc(e,t){e.uniform3iv(this.addr,t)}function ic(e,t){e.uniform4iv(this.addr,t)}function ac(e,t){e.uniform1uiv(this.addr,t)}function oc(e,t){e.uniform2uiv(this.addr,t)}function sc(e,t){e.uniform3uiv(this.addr,t)}function cc(e,t){e.uniform4uiv(this.addr,t)}function lc(e,t,n){let r=this.cache,i=t.length,a=Es(n,i);ws(r,a)||(e.uniform1iv(this.addr,a),Ts(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Hs(ps):fs;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function uc(e,t,n){let r=this.cache,i=t.length,a=Es(n,i);ws(r,a)||(e.uniform1iv(this.addr,a),Ts(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||gs,a[e])}function dc(e,t,n){let r=this.cache,i=t.length,a=Es(n,i);ws(r,a)||(e.uniform1iv(this.addr,a),Ts(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Hs(ms):_s;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function fc(e,t,n){let r=this.cache,i=t.length,a=Es(n,i);ws(r,a)||(e.uniform1iv(this.addr,a),Ts(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||hs,a[e])}function pc(e){switch(e){case 5126:return Js;case 35664:return Ys;case 35665:return Xs;case 35666:return Zs;case 35674:return Qs;case 35675:return $s;case 35676:return ec;case 5124:case 35670:return tc;case 35667:case 35671:return nc;case 35668:case 35672:return rc;case 35669:case 35673:return ic;case 5125:return ac;case 36294:return oc;case 36295:return sc;case 36296:return cc;case 35678:case 36198:case 36298:case 36306:case 35682:return lc;case 35679:case 36299:case 36307:return uc;case 35680:case 36300:case 36308:case 36293:return dc;case 36289:case 36303:case 36311:case 36292:return fc}}var mc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qs(t.type)}},hc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pc(t.type)}},gc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},_c=/(\w+)(\])?(\[|\.)?/g;function vc(e,t){e.seq.push(t),e.map[t.id]=t}function yc(e,t,n){let r=e.name,i=r.length;for(_c.lastIndex=0;;){let a=_c.exec(r),o=_c.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){vc(n,l===void 0?new mc(s,e,t):new hc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new gc(s),vc(n,e)),n=e}}}var bc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);yc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function xc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Sc=37297,Cc=0;function wc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Tc=new G;function Ec(e){K._getMatrix(Tc,K.workingColorSpace,e);let t=`mat3( ${Tc.elements.map(e=>e.toFixed(4))} )`;switch(K.getTransfer(e)){case Be:return[t,`LinearTransferOETF`];case Ve:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Dc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+wc(e.getShaderSource(t),r)}return i}function Oc(e,t){let n=Ec(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var kc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Ac(e,t){let n=kc[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var jc=new W;function Mc(){return K.getLuminanceCoefficients(jc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${jc.x.toFixed(4)}, ${jc.y.toFixed(4)}, ${jc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Nc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ic).join(`
`)}function Pc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Fc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ic(e){return e!==``}function Lc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zc=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bc(e){return e.replace(zc,Vc)}function Vc(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Bc(n)}var Hc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uc(e){return e.replace(Hc,Wc)}function Wc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Gc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Kc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function qc(e){return Kc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Jc={302:`ENVMAP_MODE_REFRACTION`};function Yc(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Jc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Xc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Zc(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Xc[e.combine]||`ENVMAP_BLENDING_NONE`}function Qc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=qc(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Yc(n),d=Zc(n),f=Nc(n),p=Pc(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ic).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ic).join(`
`),g.length>0&&(g+=`
`)):(h=[Gc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ic).join(`
`),g=[Gc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:Ac(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,Oc(`linearToOutputTexel`,n.outputColorSpace),Mc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ic).join(`
`)),o=Bc(o),o=Lc(o,n),o=Rc(o,n),s=Bc(s),s=Lc(s,n),s=Rc(s,n),o=Uc(o),s=Uc(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=xc(i,i.VERTEX_SHADER,v),x=xc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Dc(i,b,`vertex`),n=Dc(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new bc(i,m),w=Fc(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Sc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Cc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var $c=0,el=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tl(e),t.set(e,n)),n}},tl=class{constructor(e){this.id=$c++,this.code=e,this.usedTimes=0}};function nl(e){return e===1030||e===37490||e===36285}function rl(e,t,n,r,i,a){let o=new ln,s=new el,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=jo[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,ne=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,P=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,F=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,De=!!i.specularMap,Oe=!!i.specularColorMap,ke=!!i.specularIntensityMap,Ae=_e&&!!i.transmissionMap,je=_e&&!!i.thicknessMap,Me=!!i.gradientMap,Ne=!!i.alphaMap,I=i.alphaTest>0,Pe=!!i.alphaHash,Fe=!!i.extensions,Ie=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let L=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Le={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:K.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?L.length-1:null,envMapSize:re?L[0].width:null,aoMap:P,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&nl(i.normalMap.format),metalnessMap:F,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:Oe,specularIntensityMap:ke,transmission:_e,transmissionMap:Ae,thicknessMap:je,gradientMap:Me,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ne,alphaTest:I,alphaHash:Pe,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:P&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:F&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:De&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:ke&&p(i.specularIntensityMap.channel),transmissionMapUv:Ae&&p(i.transmissionMap.channel),thicknessMapUv:je&&p(i.thicknessMap.channel),alphaMapUv:Ne&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(oe||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Ne),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&K.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&K.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Fe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Fe&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=jo[t];n=oa.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Qc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function il(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function al(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ol(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||al),r.length>1&&r.sort(t||ol),i.length>1&&i.sort(t||ol)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function cl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new sl,e.set(t,[i])):n>=r.length?(i=new sl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function ll(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new q};break;case`SpotLight`:n={position:new W,direction:new W,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function ul(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var dl=0;function fl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function pl(e){let t=new ll,n=ul(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new Zt,o=new Zt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(fl);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=dl++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function ml(e){let t=new pl(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function hl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ml(e),t.set(n,[a])):r>=i.length?(a=new ml(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var gl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_l=`uniform sampler2D shadow_pass;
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
}`,vl=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],yl=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],bl=new Zt,xl=new W,Sl=new W;function Cl(e,t,n){let r=new Pi,i=new U,o=new U,s=new Kt,l=new fa,u=new pa,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new la({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:gl,fragmentShader:_l}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new Or;y.setAttribute(`position`,new pr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new vi(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){B(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let y=p.getFrameExtents();i.multiply(y),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/y.x),i.x=o.x*y.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/y.y),i.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Jt(i.x,i.y,{format:j,type:v,minFilter:c,magFilter:c,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Yi(i.x,i.y,_),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=D,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else d.isPointLight?(p.map=new Bo(i.x),p.map.depthTexture=new Xi(i.x,g)):(p.map=new Jt(i.x,i.y),p.map.depthTexture=new Yi(i.x,i.y,g)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=D,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),xl.setFromMatrixPosition(d.matrixWorld),e.position.copy(xl),Sl.copy(e.position),Sl.add(vl[t]),e.up.copy(yl[t]),e.lookAt(Sl),e.updateMatrixWorld(),n.makeTranslation(-xl.x,-xl.y,-xl.z),bl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(bl,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new Jt(i.x,i.y,{format:j,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function wl(e,t){function n(){let t=!1,n=new Kt,r=null,i=new Kt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=et[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,M=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),te=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(ne)[1]),te=M>=1);let N=null,re={},P=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new Kt().fromArray(P),oe=new Kt().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),F(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),F(e.CULL_FACE),he(0);function F(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function le(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function de(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};pe[103]=e.MIN,pe[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(le(e.BLEND),g=!1);else if(g===!1&&(F(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(pe[n],pe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?le(e.CULL_FACE):F(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ve(t){t===0?le(e.CULL_FACE):(F(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ye(t){t!==k&&(te&&e.lineWidth(t),k=t)}function be(t,n,r){t?(F(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):le(e.POLYGON_OFFSET_FILL)}function xe(t){t?F(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+ee-1),N!==t&&(e.activeTexture(t),N=t)}function Ce(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+ee-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function we(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function De(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function je(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Me(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ne(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function I(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Pe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Fe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ie(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function L(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function R(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function z(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:F,disable:le,bindFramebuffer:ue,drawBuffers:de,useProgram:fe,setBlending:he,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:Se,bindTexture:Ce,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:Ne,texImage3D:I,pixelStorei:Fe,getParameter:Pe,updateUBOMapping:Le,uniformBlockBinding:R,texStorage2D:je,texStorage3D:Me,texSubImage2D:De,texSubImage3D:Oe,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ae,scissor:Ie,viewport:L,reset:z}}function Tl(e,t,d,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new U,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):qe(`canvas`)}function D(e,t,n){let r=1,i=Ae(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(t){e.generateMipmap(t)}function j(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ee(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Be:K.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function te(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ie(e.target)}function P(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,re),N(e),oe(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ae(e){e.removeEventListener(`dispose`,P),N(e),ce(e)}function oe(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&se(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function se(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function ce(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ie(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let F=0;function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(t,n){let r=f.get(t);if(t.isVideoTexture&&Oe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function de(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?be(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let fe={[n]:e.REPEAT,[r]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},pe={[a]:e.NEAREST,[o]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[l]:e.LINEAR_MIPMAP_NEAREST,[u]:e.LINEAR_MIPMAP_LINEAR},me={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function he(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&B(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,fe[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,fe[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,fe[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,pe[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,pe[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,me[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function ge(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),ne(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=le(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&se(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=_e(r.start,n.width,4),c=_e(t.start,n.width,4);r.start<=i+1&&s===c&&_e(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function ye(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=ge(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=K.getPrimaries(K.workingColorSpace),r=n.colorSpace===``?null:K.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=D(n.image,!1,p.maxTextureSize);t=ke(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=ee(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);he(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=M(n,t);if(n.isDepthTexture)u=te(n.format===O,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&ve(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=Do(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=Do(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Ae(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=Ae(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function be(t,n,r){if(n.image.length!==6)return;let i=ge(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=K.getPrimaries(K.workingColorSpace),s=n.colorSpace===``?null:K.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=D(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=ke(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=ee(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=M(n,h);he(e.TEXTURE_CUBE_MAP,n);let C;if(n.isDepthTexture){if(v=te(n.format===O,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=Ae(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function xe(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=ee(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),De(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,Ee(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function Se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=te(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;De(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=ee(a.internalFormat,o,s,a.normalized,a.colorSpace);De(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ce(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?de(n.depthTexture,0):ue(n.depthTexture,0);let s=a.__webglTexture,c=Ee(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)De(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)De(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function we(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)Ce(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ce(n.__webglFramebuffer[0],t,0):Ce(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),Se(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),Se(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let Te=[];function Ee(e){return Math.min(p.maxSamples,e.samples)}function De(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Oe(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function ke(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(K.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ae(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=F;return e>=p.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),F+=1,e},this.resetTextureUnits=function(){F=0},this.getTextureUnits=function(){return F},this.setTextureUnits=function(e){F=e},this.setTexture2D=ue,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?ye(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?ye(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=de,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&xe(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&we(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,P),ne(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&De(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=ee(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=Ee(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),Se(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),he(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)xe(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else xe(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),he(s,i),xe(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),he(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)xe(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else xe(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&we(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(De(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(Te.length=0,Te.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Te.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Te))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=De,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}C.clear(),b.clear()}}function El(e,t){function n(n,r=``){let i,a=K.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Dl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ol=`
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

}`,kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Zi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new la({vertexShader:Dl,fragmentShader:Ol,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vi(new $i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Al=class extends tt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new kl,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],T=new U,k=null,A=null,j=new eo;j.viewport=new Kt;let ee=new eo;ee.viewport=new Kt;let te=[j,ee],M=new so,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new On,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new On,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new On,C[e]=t),t.getHandSpace()};function re(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function P(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,P),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,P),r.addEventListener(`inputsourceschange`,ie),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?O:D,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Jt(f.textureWidth,f.textureHeight,{format:E,type:d,depthTexture:new Yi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Jt(p.framebufferWidth,p.framebufferHeight,{format:E,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=ee.near=j.near=t,M.far=ee.far=j.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,j.layers.mask=M.layers.mask&-5,ee.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;ae(M,i);for(let e=0;e<a.length;e++)ae(a[e],i);M.projectionMatrix.copy(j.projectionMatrix),M.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,M,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=at*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let se=null;function ce(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new eo,o.layers.enable(n),o.viewport=new Kt,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Zi,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let F=new ko;F.setAnimationLoop(ce),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},jl=new Zt,Ml=new G;Ml.set(-1,0,0,0,1,0,0,0,1);function Nl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,aa(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(jl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ml),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Pl(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Fl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Il=null;function Ll(){return Il===null&&(Il=new xi(Fl,16,16,j,v),Il.name=`DFG_LUT`,Il.minFilter=c,Il.magFilter=c,Il.wrapS=r,Il.wrapT=r,Il.generateMipmaps=!1,Il.needsUpdate=!0),Il}var Rl=class{constructor(e={}){let{canvas:t=Je(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:h=d}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=a;let S=h,C=new Set([te,ee,A]),w=new Set([d,g,m,x,y,b]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,k=null,j=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,P=null,ie=null,ae=null,oe=null;this._outputColorSpace=Re;let se=0,ce=0,F=null,le=-1,ue=null,de=new Kt,fe=new Kt,pe=null,me=new q(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new Kt(0,0,ge,_e),Se=new Kt(0,0,ge,_e),Ce=!1,we=new Pi,Te=new Ii,Ee=!1,De=!1,Oe=new Zt,ke=new W,Ae=new Kt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ne(){return F===null?ve:1}let I=n;function Pe(e,n){return t.getContext(e,n)}let Fe,Ie,L,Le,R,z,ze,Be,Ve,He,Ue,Ge,Ke,qe,Ye,Ze,Qe,et,tt,nt,rt,it,at;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,st,!1),t.addEventListener(`webglcontextrestored`,ct,!1),t.addEventListener(`webglcontextcreationerror`,lt,!1),I===null){let t=`webgl2`;if(I=Pe(t,e),I===null)throw Pe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ot()}catch(e){throw t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),V(`WebGLRenderer: `+e.message),e}function ot(){Fe=new is(I),Fe.init(),rt=new El(I,Fe),Ie=new Ro(I,Fe,e,rt),L=new wl(I,Fe),Ie.reversedDepthBuffer&&p&&L.buffers.depth.setReversed(!0),ie=I.createFramebuffer(),ae=I.createFramebuffer(),oe=I.createFramebuffer(),Le=new ss(I),R=new il,z=new Tl(I,Fe,L,R,Ie,rt,Le),ze=new rs(N),Be=new Ao(I),it=new Io(I,Be),Ve=new as(I,Be,Le,it),He=new ls(I,Ve,Be,it,Le),et=new cs(I,Ie,z),Ye=new zo(R),Ue=new rl(N,ze,Fe,Ie,it,Ye),Ge=new Nl(N,R),Ke=new cl,qe=new hl(Fe),Qe=new Fo(N,ze,L,He,_,s),Ze=new Cl(N,He,Ie),at=new Pl(I,Le,Ie,L),tt=new Lo(I,Fe,Le),nt=new os(I,Fe,Le),Le.programs=Ue.programs,N.capabilities=Ie,N.extensions=Fe,N.properties=R,N.renderLists=Ke,N.shadowMap=Ze,N.state=L,N.info=Le}S!==1009&&(ne=new ds(S,t.width,t.height,o,r,i));let H=new Al(N,I);this.xr=H,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){H.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),L.viewport(de.copy(xe).multiplyScalar(Ne()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),L.scissor(fe.copy(Se).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){L.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=C.has(t)}if(e){let e=F.texture.type,t=w.has(e),n=Qe.getClearColor(),r=Qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,I.clearBufferuiv(I.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferiv(I.COLOR,0,E))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),Qe.dispose(),Ke.dispose(),qe.dispose(),z.dispose(),R.dispose(),ze.dispose(),He.dispose(),Ve.dispose(),it.dispose(),at.dispose(),Ue.dispose(),H.dispose(),H.removeEventListener(`sessionstart`,gt),H.removeEventListener(`sessionend`,_t),vt.stop()};function st(e){e.preventDefault(),Xe(`WebGLRenderer: Context Lost.`),re=!0}function ct(){Xe(`WebGLRenderer: Context Restored.`),re=!1;let e=Le.autoReset,t=Ze.enabled,n=Ze.autoUpdate,r=Ze.needsUpdate,i=Ze.type;ot(),Le.autoReset=e,Ze.enabled=t,Ze.autoUpdate=n,Ze.needsUpdate=r,Ze.type=i}function lt(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ut(e){let t=e.target;t.removeEventListener(`dispose`,ut),dt(t)}function dt(e){ft(e),R.remove(e)}function ft(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){Ue.releaseProgram(e)}),e.isShaderMaterial&&Ue.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=je);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=U(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ve.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;it.setup(i,r,s,n,c);let h,g=tt;if(c!==null&&(h=Be.get(c),g=nt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Ne()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Ne()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(Fe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Be.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pt(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),Ee===!0&&Ye.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tt(e,t,r),e.side=0,e.needsUpdate=!0,Tt(e,t,r),e.side=2):Tt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),k=qe.get(n),k.init(t),M.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),P!==null&&P.updateLights(k.state.lightsArray),De=this.localClippingEnabled,Ee=Ye.init(this.clippingPlanes,De),Ee===!0&&Ye.setGlobalState(this.clippingPlanes,t),P!==null&&Ze.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pt(o,n,t,e),r.add(o)}else pt(i,n,t,e),r.add(i)}}),k=M.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Fe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mt=null;function ht(e){mt&&mt(e)}function gt(){vt.stop()}function _t(){vt.start()}let vt=new ko;vt.setAnimationLoop(ht),typeof self<`u`&&vt.setContext(self),this.setAnimationLoop=function(e){mt=e,H.setAnimationLoop(e),e===null?vt.stop():vt.start()},H.addEventListener(`sessionstart`,gt),H.addEventListener(`sessionend`,_t),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;P!==null&&P.renderStart(e,t);let n=H.enabled===!0&&H.isPresenting===!0,r=ne!==null&&(F===null||n)&&ne.begin(N,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(H.cameraAutoUpdate===!0&&H.updateCamera(t),t=H.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,F),k=qe.get(e,M.length),k.init(t),k.state.textureUnits=z.getTextureUnits(),M.push(k),Oe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(Oe,We,t.reversedDepth),De=this.localClippingEnabled,Ee=Ye.init(this.clippingPlanes,De),O=Ke.get(e,j.length),O.init(),j.push(O),this.info.render.frame++,H.enabled===!0&&H.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&yt(e,t,-1/0,N.sortObjects)}yt(e,t,0,N.sortObjects),O.finish(),P!==null&&P.updateLights(k.state.lightsArray),N.sortObjects===!0&&O.sort(ye,be),Me=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,Me&&Qe.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&Ye.beginShadows();let i=k.state.shadowsArray;if(Ze.render(i,e,t),Ee===!0&&Ye.endShadows(),(r&&ne.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)xt(n,r,e,i[t]);Me&&Qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bt(O,e,n,n.viewport)}}else r.length>0&&xt(n,r,e,t),Me&&Qe.render(e),bt(O,e,t)}F!==null&&ce===0&&(z.updateMultisampleRenderTarget(F),z.updateRenderTargetMipmap(F)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),it.resetDefaultState(),le=-1,ue=null,M.pop(),M.length>0?(k=M[M.length-1],z.setTextureUnits(k.state.textureUnits),Ee===!0&&Ye.setGlobalState(N.clippingPlanes,k.state.camera)):k=null,j.pop(),O=j.length>0?j[j.length-1]:null,P!==null&&P.renderEnd()};function yt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ae.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Oe);let i=He.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Ae.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=He.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ae.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ae.copy(e.boundingSphere.center)),Ae.applyMatrix4(e.matrixWorld).applyMatrix4(Oe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Ae.z,s,t)}}else a.visible&&O.push(e,i,a,n,Ae.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yt(i[e],t,n,r)}function bt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Ee===!0&&Ye.setGlobalState(N.clippingPlanes,n),r&&L.viewport(de.copy(r)),i.length>0&&St(i,t,n),a.length>0&&St(a,t,n),o.length>0&&St(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function xt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Fe.has(`EXT_color_buffer_half_float`)||Fe.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new Jt(1,1,{generateMipmaps:!0,type:e?v:d,minFilter:u,samples:Math.max(4,Ie.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:K.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(me),he=N.getClearAlpha(),he<1&&N.setClearColor(0xffffff,.5),N.clear(),Me&&Qe.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Ee===!0&&Ye.setGlobalState(N.clippingPlanes,r),St(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),Fe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ct(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(me,he),p!==void 0&&(r.viewport=p),N.toneMapping=f}function St(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ct(o,t,n,s,l,c)}}function Ct(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function wt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tt(e,t,n){t.isScene!==!0&&(t=je);let r=R.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Ue.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Ue.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ze.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ut),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ot(e,s),d}else s.uniforms=Ue.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,N),d=Ue.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ye.uniform),Ot(e,s),r.needsLights=At(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wt(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Et(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=bc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ot(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function U(e,t,n,r,i){t.isScene!==!0&&(t=je),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?N.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:K.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ze.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),y=k.state.lights;if(Ee===!0&&(De===!0||e!==ue)){let t=e===ue&&r.id===le;Ye.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ye.numPlanes||v.numIntersection!==Ye.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wt(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Et(r,t,i,s,h):Tt(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(L.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==le&&(le=r.id,w=!0),C||ue!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(I,`projectionMatrix`,e.projectionMatrix),E.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(I,ke.setFromMatrixPosition(e.matrixWorld)),Ie.logarithmicDepthBuffer&&E.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(I,`sunShadowMap`,y.state.sunShadowMap,z),y.state.directionalShadowMap.length>0&&E.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,z),y.state.spotShadowMap.length>0&&E.setValue(I,`spotShadowMap`,y.state.spotShadowMap,z),y.state.pointShadowMap.length>0&&E.setValue(I,`pointShadowMap`,y.state.pointShadowMap,z)),i.isSkinnedMesh){E.setOptional(I,i,`bindMatrix`),E.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(I,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(E.setOptional(I,i,`batchingTexture`),E.setValue(I,`batchingTexture`,i._matricesTexture,z),E.setOptional(I,i,`batchingIdTexture`),E.setValue(I,`batchingIdTexture`,i._indirectTexture,z),E.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(I,`batchingColorTexture`,i._colorsTexture,z));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&et.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Ll()),w){if(E.setValue(I,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&kt(O,T),a&&r.fog===!0&&Ge.refreshFogUniforms(O,a),Ge.refreshMaterialUniforms(O,r,ve,_e,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}bc.upload(I,Dt(v),O,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(bc.upload(I,Dt(v),O,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(I,`center`,i.center),E.setValue(I,`modelViewMatrix`,i.modelViewMatrix),E.setValue(I,`normalMatrix`,i.normalMatrix),E.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];at.update(n,S),at.bind(n,S)}}return S}function kt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function At(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,L.viewport(de),L.scissor(fe),L.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).floor(),fe.copy(Se).multiplyScalar(ve).floor(),pe=Ce;if(n!==0&&(r=ie),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(de),L.scissor(fe),L.setScissorTest(pe),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}le=-1};function jt(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ie.textureFormatReadable(e.format),t.__typeReadable=Ie.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=jt(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,rt.convert(c),rt.convert(l),a)}finally{let e=F===null?null:R.get(F).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=jt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,rt.convert(l),rt.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=F===null?null:R.get(F).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await $e(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=rt.convert(t.format),_=rt.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,ae),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){se=0,ce=0,F=null,L.reset(),it.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return We}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=K._getDrawingBufferColorSpace(e),t.unpackColorSpace=K._getUnpackColorSpace()}},zl={type:`change`},Bl={type:`start`},Vl={type:`end`},Hl=new ai,Ul=new Ir,Wl=Math.cos(70*Ot.DEG2RAD),Gl=new W,Kl=2*Math.PI,X={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ql=1e-6,Jl=class extends Eo{constructor(n,r=null){super(n,r),this.state=X.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:e.ROTATE,MIDDLE:e.DOLLY,RIGHT:e.PAN},this.touches={ONE:t.ROTATE,TWO:t.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new kt,this._lastTargetPosition=new W,this._quat=new kt().setFromUnitVectors(n.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new To,this._sphericalDelta=new To,this._scale=1,this._panOffset=new W,this._rotateStart=new U,this._rotateEnd=new U,this._rotateDelta=new U,this._panStart=new U,this._panEnd=new U,this._panDelta=new U,this._dollyStart=new U,this._dollyEnd=new U,this._dollyDelta=new U,this._dollyDirection=new W,this._mouse=new U,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Xl.bind(this),this._onPointerDown=Yl.bind(this),this._onPointerUp=Zl.bind(this),this._onContextMenu=iu.bind(this),this._onMouseWheel=eu.bind(this),this._onKeyDown=tu.bind(this),this._onTouchStart=nu.bind(this),this._onTouchMove=ru.bind(this),this._onMouseDown=Ql.bind(this),this._onMouseMove=$l.bind(this),this._interceptControlDown=au.bind(this),this._interceptControlUp=ou.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=X.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(zl),this.update(),this.state=X.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Gl.copy(t).sub(this.target),Gl.applyQuaternion(this._quat),this._spherical.setFromVector3(Gl),this.autoRotate&&this.state===X.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Kl:n>Math.PI&&(n-=Kl),r<-Math.PI?r+=Kl:r>Math.PI&&(r-=Kl),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(Gl.setFromSpherical(this._spherical),Gl.applyQuaternion(this._quatInverse),t.copy(this.target).add(Gl),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=Gl.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new W(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new W(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=Gl.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(Hl.origin.copy(this.object.position),Hl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Hl.direction))<Wl?this.object.lookAt(this.target):(Ul.setFromNormalAndCoplanarPoint(this.object.up,this.target),Hl.intersectPlane(Ul,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>ql||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ql||this._lastTargetPosition.distanceToSquared(this.target)>ql?(this.dispatchEvent(zl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?Kl/60/60*this.autoRotateSpeed:Kl/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Gl.setFromMatrixColumn(t,0),Gl.multiplyScalar(-e),this._panOffset.add(Gl)}_panUp(e,t){this.screenSpacePanning===!0?Gl.setFromMatrixColumn(t,1):(Gl.setFromMatrixColumn(t,0),Gl.crossVectors(this.object.up,Gl)),Gl.multiplyScalar(e),this._panOffset.add(Gl)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Gl.copy(r).sub(this.target);let i=Gl.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Kl*this._rotateDelta.x/t.clientHeight),this._rotateUp(Kl*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Kl*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Kl*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Kl*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Kl*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Kl*this._rotateDelta.x/t.clientHeight),this._rotateUp(Kl*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new U,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Yl(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function Xl(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function Zl(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(Vl),this.state=X.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function Ql(t){let n;switch(t.button){case 0:n=this.mouseButtons.LEFT;break;case 1:n=this.mouseButtons.MIDDLE;break;case 2:n=this.mouseButtons.RIGHT;break;default:n=-1}switch(n){case e.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=X.DOLLY;break;case e.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=X.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=X.ROTATE}break;case e.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=X.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=X.PAN}break;default:this.state=X.NONE}this.state!==X.NONE&&this.dispatchEvent(Bl)}function $l(e){switch(this.state){case X.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case X.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case X.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function eu(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===X.NONE&&(e.preventDefault(),this.dispatchEvent(Bl),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Vl))}function tu(e){this.enabled!==!1&&this._handleKeyDown(e)}function nu(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case t.ROTATE:if(this.enableRotate===!1){this.state=X.NONE;break}this._handleTouchStartRotate(e),this.state=X.TOUCH_ROTATE;break;case t.PAN:if(this.enablePan===!1){this.state=X.NONE;break}this._handleTouchStartPan(e),this.state=X.TOUCH_PAN;break;default:this.state=X.NONE}break;case 2:switch(this.touches.TWO){case t.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=X.TOUCH_DOLLY_PAN;break;case t.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=X.TOUCH_DOLLY_ROTATE;break;default:this.state=X.NONE}break;default:this.state=X.NONE}this.state!==X.NONE&&this.dispatchEvent(Bl)}function ru(e){switch(this._trackPointer(e),this.state){case X.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case X.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case X.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case X.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=X.NONE}}function iu(e){this.enabled!==!1&&e.preventDefault()}function au(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function ou(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var Z=e=>e/100,su=e=>e*100,cu=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function lu(e,t,n){let r=n*Math.PI/180,i=Math.cos(r),a=Math.sin(r);return[e*i+t*a,-e*a+t*i]}function uu(e,t){let n=n=>{let r=t.get(n);if(!r)throw Error(`Unknown shelf type "${n}" in unit ${e.id}`);return r},r=e.modules.map(n),i=e.head?n(e.head.type):null,a=r.reduce((e,t)=>e+t.width,0),o=i?i.depth:0,s=a+o,c=Math.max(...r.map(e=>e.depth),i?i.width:0),l=Math.max(...r.map(e=>e.height),i?i.height:0),u=-s/2+(e.head&&e.head.end===`start`?o:0);return{length:s,depth:c,height:l,bodyLength:a,modules:r.map(e=>{let t=u+e.width/2;return u+=e.width,{type:e,x:t}}),head:i&&e.head?{type:i,end:e.head.end,x:e.head.end===`start`?-s/2+o/2:s/2-o/2}:null}}function du(e,t){let n=new Map,r=(e,t)=>{let r=e??``;n.set(r,(n.get(r)??0)+t)};e.modules.forEach((n,i)=>{let a=t.get(n);if(!a||a.kind!==`single`&&a.kind!==`double`)return;let o=a.kind===`double`?2-new Set((e.blocked??[]).filter(e=>e.part===i).map(e=>e.side)).size:1;r(e.cats?.[i],a.width*o)});let i=e.head?t.get(e.head.type):void 0;return i&&(i.kind===`single`||i.kind===`double`)&&r(e.headCat,i.width),n}function fu(e,t){let{length:n,depth:r}=uu(e,t),i=n/2,a=r/2;return[[-i,-a],[i,-a],[i,a],[-i,a]].map(([t,n])=>{let[r,i]=lu(t,n,e.rotation);return[e.x+r,e.z+i]})}function pu(e){let t=e.map(e=>e[0]),n=e.map(e=>e[1]);return{minX:Math.min(...t),maxX:Math.max(...t),minZ:Math.min(...n),maxZ:Math.max(...n)}}function mu(e,t){return pu(fu(e,t))}function hu(e,t,n=.01){return e.minX<t.maxX-n&&t.minX<e.maxX-n&&e.minZ<t.maxZ-n&&t.minZ<e.maxZ-n}function gu(e,t,n,r=.01){let i=n.minX+r,a=n.maxX-r,o=n.minZ+r,s=n.maxZ-r;if(i>=a||o>=s)return!1;let c=0,l=1,u=t[0]-e[0],d=t[1]-e[1],f=(e,t)=>{if(e===0)return t>=0;let n=t/e;if(e<0){if(n>l)return!1;n>c&&(c=n)}else{if(n<c)return!1;n<l&&(l=n)}return!0};return f(-u,e[0]-i)&&f(u,a-e[0])&&f(-d,e[1]-o)&&f(d,s-e[1])&&c<l}function _u(e,t,n,r){let i=mu(e,r);for(let n of t)if(n.id!==e.id&&hu(i,mu(n,r)))return!1;for(let e of n)for(let t=0;t+1<e.points.length;t++)if(gu(e.points[t],e.points[t+1],i))return!1;return!0}var vu=(e,t)=>t>0?Math.round(e/t)*t:e;function yu(e,t,n,r){let i=0,a=r;for(let r of n)for(let n of[e,t]){let e=r-n;Math.abs(e)<a&&(a=Math.abs(e),i=e)}return i}function bu(e,t,n=.01){let r={left:null,right:null,up:null,down:null},i=(e,t)=>{t>=-n&&(r[e]===null||t<r[e])&&(r[e]=Math.max(0,t))};for(let r of t){let t=r.minZ<e.maxZ-n&&r.maxZ>e.minZ+n,a=r.minX<e.maxX-n&&r.maxX>e.minX+n;t&&(i(`left`,e.minX-r.maxX),i(`right`,r.minX-e.maxX)),a&&(i(`up`,e.minZ-r.maxZ),i(`down`,r.minZ-e.maxZ))}return r}var xu=e=>e.flatMap(e=>e.points.slice(0,-1).map((t,n)=>[t,e.points[n+1]]).filter(([e,t])=>e[0]===t[0]||e[1]===t[1]).map(([e,t])=>pu([e,t]))),Su={_note:`All measurements in centimeters. null = not measured yet; never replace a null with a guess. Source of every wall length: reference/old_sketch.pdf (the shelf supplier's plan, a draft, not to scale). The PDF shows the store as two halves (right side, left side) and does not say how they connect, so the walls are stored as open chains of points, not one closed room. A segment with source 'pdf' has its length from the PDF; 'placeholder' means the length is NOT known and is drawn red. All corners are assumed to be right angles (the PDF draws them so; not measured).`,name:`Klir Market`,origin:{status:`proposed by Claude, not confirmed by the owner yet`,description:`Inside corner where the front wall with the sliding door (the 440 wall) meets the 540 wall, on the right side of the store`,x_axis_runs_along:`the front wall; x grows to the right as in the PDF (the sliding door is at x = -440)`,z_axis_runs_along:`the 540 wall; z grows toward the front of the store (down on the PDF page), so the inside of the store is at negative z`},ceiling_height:null,ceiling_height_placeholder:250,wall_thickness:null,walls:{chains:[{id:`right`,label:`צד ימין`,points:[[-440,0],[0,0],[0,-540],[140,-540],[140,-745],[-520,-745],[-520,-925],[-760,-925]],segments:[{length:440,source:`pdf`},{length:540,source:`pdf`},{length:140,source:`pdf`},{length:205,source:`pdf`},{length:660,source:`pdf`},{length:180,source:`pdf`},{length:240,source:`pdf`}]},{id:`left-top`,label:`צד שמאל`,points:[[-1940,-999.7056275],[-1590,-999.7056275],[-1590,-1399.7056275],[-1420,-1399.7056275],[-1420,-1299.7056275],[-1060,-1299.7056275],[-1060,-1009.7056275]],segments:[{length:350,source:`pdf`,note:`Which wall the 350 belongs to is not clear in the PDF`},{length:400,source:`pdf`},{length:170,source:`pdf`},{length:100,source:`placeholder`,note:`The PDF draws a slanted piece here with no size. 170 + 360 = 530 leaves no width for it.`},{length:360,source:`pdf`},{length:290,source:`pdf`}]},{id:`left-bottom`,label:`צד שמאל`,_points_note:`2026-12-02: the whole left side was moved 169.7056275 toward the back so that the 600 wall (unit 18) stands on the same line (z = 0) as the 440 wall (unit 2): the owner said the glass door is between those two walls.`,points:[[-1940,-999.7056275],[-1940,-819.7056275],[-1863,-819.7056275],[-1863,-169.7056275],[-1693.2943725,0],[-1093.2943725,0]],segments:[{length:180,source:`pdf`},{length:77,source:`pdf`},{length:650,source:`owner`,note:`Owner, 2026-12-02: the wall unit 17 stands on is 650 NOT including the connector.`},{length:240,source:`owner`,note:`Owner, 2026-12-02: the corner between units 17 and 18 is not a corner; a 240 cm connector wall joins the two walls ('like a hexagon corner'). It has built-in shelves going into its depth, to be used for product placement later (photo and the list of cells to come). The 240 is his measurement. NOT given: its angle; drawn at 45 degrees (240 / sqrt(2) = 169.7056275 in each direction).`},{length:600,source:`owner`,note:`Owner, 2026-12-02: the wall unit 18 stands on is 600 NOT including the connector.`}]},{id:`front-left-of-door`,label:`חזית`,points:[[-1093.2943725,0],[-946.64718625,0]],segments:[{length:146.64718625,source:`placeholder`,note:`Front wall from the end of the 600 wall to the glass door. Not measured: it only fills the drawn gap up to the drawn door (see outside.entrance).`}]},{id:`front-right-of-door`,label:`חזית`,points:[[-586.64718625,0],[-440,0]],segments:[{length:146.64718625,source:`placeholder`,note:`Front wall from the glass door to the start of the 440 wall. Not measured (see outside.entrance).`}]},{id:`left-125`,label:`צד שמאל`,points:[[-1590,-999.7056275],[-1590,-874.7056275]],segments:[{length:125,source:`owner`,note:`Owner, 2026-12-02: this wall is the continuation of the 400 wall past the end of the 350 wall, 125 long (the PDF's covered label '1..' is this 125). Between the end of the 400 wall and this wall there is a door, 'a few cm' along the 350 wall's direction; the door's width and exact spot are not given, so only a label marks it. Unit 13 (125 wide) stands on this wall.`}]}]},placement_placeholders:{_note:`The left side is drawn 300 cm to the left of the right side with the two front lines on one line. Both are placeholders: the PDF does not say how the two sides connect.`,gap_between_sides:300},floor_tiles:{tile_size_x:30,tile_size_z:30,_tile_size_source:`owner, 2026-12-01 (he first said 28, then corrected it to 30)`,grout_width:null,first_full_tile_start_x:null,first_full_tile_start_z:null,_start_note:`Not measured: the grid is drawn starting at the origin.`,pattern:`grid`,color:`#d8d1c2`,grout_color:`#a8a194`,_color_source:`photos (beige tiles with some grey and terracotta ones)`},wall_color:`#eeeeea`,labels:[{text:`כניסה`,x:-766,z:-70,kind:`note`},{text:`דלת`,x:-1640,z:-970,kind:`note`},{text:`מחיצת זכוכית עם דלת (מיקום לא נמדד)`,x:330,z:-560,kind:`missing`},{text:`עמוד (לא נמדד)`,x:-1460,z:-730,kind:`missing`},{text:`עמוד (לא נמדד)`,x:-1610,z:-700,kind:`missing`},{text:`החיבור בין שני הצדדים לא נמדד`,x:-910,z:-420,kind:`missing`}],shelf_holes_seed:{_note:`Owner, 2026-12-06: gondolas 20 and 21 'are not complete shelves in reality', each has an unusable 'hole' because 'there is something there' (photos: reference/photos/store/20-hole-side.jpeg, 21-hole-side.jpeg: a white column of the building stands in the place of the shelves of one bay on one side; the back panels behind it are blank). In his words, looking from the top view: for 20 'the left shelves side, 3rd one from the bottom, is not there'; for 21 'the right shelves side, 3rd from the bottom, is not there'. The app marks that side of that part once in a layout (unit.blocked); it then moves with the shelf. NOT given: the size of the column and where in the bay it stands: drawn in the middle of the bay, as deep as one side of the gondola, up to the ceiling.`,holes:[{unit:`20`,part_from_bottom_in_top_view:3,side_in_top_view:`left`},{unit:`21`,part_from_bottom_in_top_view:3,side_in_top_view:`right`}],column_width_placeholder:45,column_color:`#f1f0ea`},registers_seed:{_note:`Owner, 2026-12-02: '5 registers, seperated, between shelf 1 and shelf 3. facing shelf 6'. In his layout (data/layouts/owner-2026-12-02.json) shelf 1 ends at x = -610 and shelf 3 starts at x = -55, both around z = -285; shelf 6 is on the back wall (z = -725), so the registers face -z (rotation 180). They are put into a layout once, evenly spaced on that line, as movable units he can drag or delete. NOT given: the size of a register, the spacing and the exact line; these are drawing values.`,type:`REG`,label:`קופה`,units:[{x:-537.5,z:-285,rotation:180},{x:-435,z:-285,rotation:180},{x:-332.5,z:-285,rotation:180},{x:-230,z:-285,rotation:180},{x:-127.5,z:-285,rotation:180}]},outside:{_note:`Owner, 2026-12-02. The outside is a big parking lot on the front side of the store (beyond the walls of units 18 and 2, where the glass door is; photo reference/photos/store/outside-to-inside.jpeg). Only this matters there: two tents of 8 x 12 m joined into one 8 x 24 m, 'a few meters' after the glass door, the 24 m side parallel to the walls of units 18 and 2. Inside: products in cartons on pallets of 100 x 120 cm, the top boxes opened. Tent photo: reference/photos/store/tent.jpeg.`,ground_color:`#8d9094`,ground_depth_placeholder:2200,_ground_note:`How far the lot is drawn from the front line; only a drawing size.`,tents:[{id:`tent-2`,label:`אוהל 8×12`,length:1200,depth:800},{id:`tent-1`,label:`אוהל 8×10`,length:1e3,depth:800}],_tents_note:`Owner, 2026-12-06: the first tent is 8 x 10 m, the second one (the one closest to the inside entrance) is 8 x 12 m. In the top view the 8 x 12 is the left one (the side of the wall of unit 18) and the 8 x 10 the right one (the side of the wall of unit 2). They stand side by side along the front line, joined: 1200 + 1000 = 2200 long, 800 deep. The list is in drawing order, from the left (low x) to the right.`,entrance_meets_tent:{tent_id:`tent-2`,from_left_end_placeholder:500},_meets_note:`Owner, 2026-12-06: only the 8 x 12 tent connects to the inside entrance, at its 'middle-ish point ... more towards the end of the middle of it'. NOT given: the exact spot. Drawn 500 from the tent's left end (100 past its middle, toward the end away from the 8 x 10); which end he meant is Claude's reading.`,distance_from_front_placeholder:400,_distance_note:`NOT given: the owner said 'a few meters after' the glass door. Drawn 400.`,eave_height_placeholder:230,ridge_height_placeholder:380,_height_note:`NOT given: tent heights. Drawing values only.`,entrance:{_note:`The way in, from reference/photos/store/outside-to-inside.jpeg: a glass sliding door (4 glass panels, the middle two slide) set in the front wall between the walls of units 18 and 2, and in front of it a concrete path with a handrail on each side, leading out toward the tents. NO size of it is given; every number here is a drawing value. The door is drawn in the middle of the gap between the two walls.`,door_center_x_placeholder:-766.64718625,door_width_placeholder:360,door_height_placeholder:220,door_panels:4,path_width_far_placeholder:520,ramp_length_placeholder:200,_ramp_note:`Owner, 2026-12-06: the ramp and its handrails do NOT reach the tents: they 'are finished half way from the tent' and end about together. Between their end and the tents there is a sidewalk with a curb ('there is space to walk there'); the tents stand on what was the parking lot. Drawn: ramp 200 = half of the drawn 400; the sidewalk fills the other half, the curb at its lot side, the tents right after it. None of it is measured.`,rail_height_placeholder:90,glass_color:`#9fd3e6`,frame_color:`#d9dde2`,path_color:`#c9c7c1`,rail_color:`#b8bcc2`},sidewalk_color:`#b3aa98`,curb_color:`#dedbd2`,bed_color:`#8a8f6a`,_strips_note:`Colours only, from outside-to-inside.jpeg: paving stones for the sidewalk, plants along the wall on both sides of the ramp.`,tent_color:`#f4f4f1`,post_color:`#c9ccd1`},doors:[{id:`entrance`,_note:`Sliding door at the end of the 440 wall (x = -440, z = 0). Width, height and exact position not measured.`,width:null,height:null,type:`sliding`}],windows:[],columns:[],fixtures:[{id:`hive`,kind:`built_in_shelves`,label:`כוורת מדפים`,_note:`Owner, 2026-12-02: the 240 connector wall 'is a wall with built in shleves inside (to the deep) so we can actually use it for the products layout and placement later'; 'its really shelves too, so we can use that, just don't make it part of the movaeble stuff'. Photo: reference/photos/store/hive-shelves.jpeg: a white built-in unit of 3 columns x 6 rows = 18 cells on a low base, between unit 17 (on its left) and unit 18 (on its right). FIXED: part of the building, never movable. The columns and rows are counted in the photo. Owner, 2026-12-06: each cell is 75 wide and 35 high, and the top row (the 6th from the bottom) CANNOT be used: it is too high. NOT given: the depth, the base and the board thickness, which are drawing values; it is drawn in the middle of the wall. The whole width and height follow from the cells and the boards.`,wall:{chain:`left-bottom`,segment:3,front_normal_sign:1},_wall_note:`segment 3 of that chain is the 240 wall. front_normal_sign 1: for the segment's direction (dx, dz) the front faces (dz, -dx), which is the inside of the store; the depth goes the other way, into the wall.`,columns:3,rows:6,cell_width:75,cell_height:35,unusable_rows:[5],_unusable_note:`Rows are counted from 0 at the bottom: 5 is the top row.`,depth_placeholder:45,base_height_placeholder:10,board_thickness_placeholder:3,offset_along_wall_placeholder:0,color:`#eeeee8`}],markers:[],settings:{min_aisle_width:null,snap_step:5}},Cu={_note:`All measurements in centimeters. null = not measured; never guess. Source: reference/old_sketch.pdf (the supplier's table). A type is one MODULE (one bay). A supplier unit (01 to 21) is a run of modules standing side by side and is listed in data/layouts/. For double-sided modules 'depth' is both sides together.`,common:{base_height:13,_base_height_source:`Worked out from the PDF, not measured: back parts 2 x 15 + 4 x 40 = 190, and 203 - 190 = 13. Same for the low units: 2 x 15 + 3 x 40 = 150, and 163 - 150 = 13.`,level_heights:null,_level_heights_note:`Shelf heights are not in the PDF (the shelves are adjustable). They are drawn evenly spaced, with the top shelf at the top of the unit.`,upright_thickness:null,shelf_thickness:null,back_panel_thickness:null,drawing_placeholders:{_note:`Only for drawing, not measured. They sit inside the module size and do not change any footprint.`,upright_thickness:3,shelf_thickness:3,back_panel_thickness:2},joined_overlap:0,_joined_overlap_note:`The PDF gives module widths that add up along the walls exactly (e.g. 400 + 40 = 440), so a run is drawn as the sum of its modules.`,pallet_drawing:{_note:`Only for drawing a pallet, not measured.`,base_height:15,wood_color:`#a9824f`,carton_color:`#c8a374`,open_top_color:`#e9dcc3`,packs_color:`#f3f1f6`,packs_band_color:`#6d4bb3`,packs_height:185,low_height:85,layer_height:30,_packs_note:`From reference/photos/tents-area: packs without cartons (toilet paper) stand as one tall wrapped stack, white with a purple print. The heights (a tall stack 185, a low stack of the middle row 85, a carton layer 30) are drawing values, not measured.`},register_drawing:{_note:`Only for drawing a register, not measured.`,body_color:`#3d4a5c`,top_color:`#d5d9de`,screen_color:`#0f172a`},color:`#1c1c1f`,price_strip_color:`#c5c8cd`,_color_source:`photos (black units, silver price strip on each shelf front)`},types:[{id:`W100-203`,label:`מדף קיר גבוה`,description:`Single-sided, 100 wide, tall`,kind:`single`,width:100,depth:40,height:203,shelves_above_base:5},{id:`W125-203`,label:`מדף קיר גבוה`,description:`Single-sided, 125 wide, tall`,kind:`single`,width:125,depth:40,height:203,shelves_above_base:5},{id:`W66.5-203`,label:`מדף קיר גבוה`,description:`Single-sided, 66.5 wide, tall`,kind:`single`,width:66.5,depth:40,height:203,shelves_above_base:5},{id:`W100-163`,label:`מדף קיר נמוך`,description:`Single-sided, 100 wide, low`,kind:`single`,width:100,depth:40,height:163,shelves_above_base:4},{id:`G100-163`,label:`גונדולה דו־צדדית`,head_type:`H91-163`,description:`Gondola (double-sided), 100 wide, low`,kind:`double`,width:100,depth:80,_depth_note:`40 per side per the PDF; the thickness of the middle is not given`,height:163,shelves_above_base:4},{id:`P100x120`,label:`משטח (קרטונים)`,description:`Pallet with cartons, for the tents outside. 100 x 120 from the owner (2026-12-02). The height is NOT given: 120 is only a drawing value.`,kind:`pallet`,width:100,depth:120,height:120,shelves_above_base:0},{id:`REG`,label:`קופה`,description:`A register (checkout) stand. Owner, 2026-12-02: '5 registers, seperated, between shelf 1 and shelf 3. facing shelf 6'. NO size is given: 60 x 60 x 100 are drawing values.`,kind:`register`,width:60,depth:60,height:100,shelves_above_base:0},{id:`H91-163`,label:`ראש גונדולה`,description:`Gondola head, 91 wide, low`,kind:`single`,width:91,depth:40,height:163,shelves_above_base:4}]},wu={_note:`The supplier's plan (reference/old_sketch.pdf), units 01 to 21. x/z = center of the unit's footprint in cm from the origin. rotation = degrees (0 = front faces +Z). 'modules' are listed along the run. 'position': 'measured' = measured on site; 'fit' = NOT measured, worked out from the PDF because the unit sizes add up exactly to the wall lengths; 'placeholder' = NOT known, put roughly where the PDF sketch shows it. 'unverified' lists what the PDF itself marks as not readable.`,name:`Current`,units:[{id:`01`,modules:[`W100-163`,`W100-163`],x:-460,z:-160,rotation:90,position:`placeholder`,note:`ליד דלת ההזזה`},{id:`02`,modules:[`W100-203`,`W100-203`,`W100-203`,`W100-203`],x:-240,z:-20,rotation:180,position:`fit`,note:`400 + 40 = 440`},{id:`03`,modules:[`W100-203`,`W100-203`,`W100-203`,`W100-203`,`W100-203`],x:-20,z:-290,rotation:270,position:`fit`,note:`500 + 40 = 540`},{id:`04`,modules:[`W100-203`],x:50,z:-560,rotation:180,position:`fit`,note:`100 + 40 = 140`},{id:`05`,modules:[`W125-203`],x:120,z:-642.5,rotation:270,position:`fit`,note:`40 + 125 + 40 = 205`},{id:`06`,modules:[`W100-203`,`W100-203`,`W100-203`,`W100-203`,`W100-203`,`W100-203`],x:-200,z:-725,rotation:0,position:`fit`,note:`600 + 40 = 640 על קיר 660; לא ידוע איפה 20 הס״מ שנשארים`},{id:`07`,modules:[`W100-203`,`W100-203`,`W100-203`,`W66.5-203`],x:-540,z:-741.75,rotation:270,position:`fit`,unverified:[`height`],note:`גובה לא קריא ב-PDF`},{id:`08`,modules:[`W100-203`,`W100-203`],x:-660,z:-905,rotation:0,position:`fit`,note:`200 + 40 = 240`},{id:`09`,modules:[`G100-163`,`G100-163`,`G100-163`],head:{type:`H91-163`,end:`start`},x:-700,z:-630,rotation:270,position:`placeholder`,note:`גונדולה דו־צדדית + ראש 91`},{id:`10`,modules:[`W125-203`,`W125-203`],x:-1080,z:-1134.7056275,rotation:270,position:`fit`,note:`40 + 250 = 290`},{id:`11`,modules:[`W66.5-203`,`W100-203`,`W100-203`,`W100-203`,`W100-203`],x:-1316.75,z:-1279.7056275,rotation:0,position:`fit`,note:`סימון מושחר בקצה לא ברור`},{id:`12`,modules:[`W100-203`,`W100-203`,`W100-203`],x:-1570,z:-1149.7056275,rotation:90,position:`fit`},{id:`13`,modules:[`W125-203`],x:-1570,z:-937.2056275,rotation:90,position:`fit`,note:`על קיר ה-125 (המשך קיר ה-400)`},{id:`14`,modules:[`W100-203`,`W100-203`,`W100-203`],x:-1790,z:-1019.7056275,rotation:180,position:`placeholder`},{id:`15`,modules:[`W100-203`],x:-1920,z:-929.7056275,rotation:90,position:`placeholder`},{id:`16`,modules:[`W66.5-203`],x:-1906.75,z:-839.7056275,rotation:180,position:`placeholder`},{id:`17`,modules:[`W100-203`,`W100-203`,`W100-203`,`W100-203`,`W100-203`,`W100-203`],x:-1883,z:-494.7056275,rotation:270,position:`placeholder`},{id:`18`,modules:[`W100-203`,`W100-203`,`W100-203`,`W100-203`,`W100-203`],x:-1443,z:-20,rotation:180,position:`placeholder`},{id:`19`,modules:[`W100-163`,`W100-163`],x:-1173,z:-299.7056275,rotation:270,position:`placeholder`,note:`ליד הכניסה, גב כפול`},{id:`20`,modules:[`G100-163`,`G100-163`,`G100-163`,`G100-163`],head:{type:`H91-163`,end:`start`},x:-1460,z:-529.7056275,rotation:270,position:`placeholder`,note:`גונדולה דו־צדדית + ראש 91`},{id:`21`,modules:[`G100-163`,`G100-163`,`G100-163`],head:{type:`H91-163`,end:`start`},x:-1610,z:-499.7056275,rotation:270,position:`placeholder`,unverified:[`height`],note:`גובה חתוך ב-PDF`}],products:[]},Tu={name:`Current`,walls_version:2,units:[{id:`02`,modules:[`W100-203`,`W100-203`,`W100-203`,`W100-203`],x:-240,z:-20,rotation:180,position:`manual`,note:`400 + 40 = 440`},{id:`03`,modules:[`W100-203`,`W100-203`,`W100-203`],x:-35,z:-265,rotation:270,position:`manual`,note:`500 + 40 = 540`},{id:`04`,modules:[`W100-203`],x:120,z:-640,rotation:270,position:`manual`,note:`100 + 40 = 140`,label:`5`},{id:`05`,modules:[`W125-203`],x:62.5,z:-560,rotation:180,position:`manual`,note:`40 + 125 + 40 = 205`,label:`4`},{id:`06`,modules:[`W100-203`,`W100-203`,`W100-203`,`W100-203`,`W100-203`,`W100-203`],x:-200,z:-725,rotation:0,position:`fit`,note:`600 + 40 = 640 על קיר 660; לא ידוע איפה 20 הס״מ שנשארים`},{id:`07`,modules:[`W100-203`,`W100-203`,`W100-203`],x:-540,z:-775,rotation:270,position:`manual`,unverified:[`height`],note:`גובה לא קריא ב-PDF`},{id:`09`,modules:[`G100-163`,`G100-163`,`G100-163`],head:null,x:-820,z:-765,rotation:270,position:`manual`,note:`גונדולה דו־צדדית + ראש 91`},{id:`10`,modules:[`W125-203`,`W125-203`,`W100-203`,`W100-203`,`W100-203`],x:-1080,z:-984.71,rotation:270,position:`manual`,note:`40 + 250 = 290`},{id:`11`,modules:[`W66.5-203`,`W100-203`,`W100-203`,`W100-203`],x:-1331.75,z:-1279.71,rotation:0,position:`manual`,note:`סימון מושחר בקצה לא ברור`},{id:`12`,modules:[`W100-203`,`W100-203`,`W100-203`],x:-1570,z:-1149.71,rotation:90,position:`fit`},{id:`13`,modules:[`W125-203`],x:-1610,z:-897.21,rotation:270,position:`manual`},{id:`14`,modules:[`W100-203`,`W100-203`],x:-1730,z:-979.71,rotation:0,position:`manual`},{id:`16`,modules:[`W66.5-203`,`W100-203`],x:-1920,z:-916.46,rotation:90,position:`manual`,label:`15/16`},{id:`17`,modules:[`W100-203`,`W100-203`,`W100-203`,`W100-203`,`W100-203`,`W100-203`],x:-1843,z:-499.71,rotation:90,position:`manual`},{id:`18`,modules:[`W100-203`,`W100-203`,`W100-203`,`W100-203`,`W100-203`],x:-1373,z:-20,rotation:180,position:`manual`},{id:`19`,modules:[`W100-163`,`W100-163`],x:-710,z:-420,rotation:0,position:`manual`,note:`ליד הכניסה, גב כפול`},{id:`20`,modules:[`G100-163`,`G100-163`,`G100-163`,`G100-163`],head:{type:`H91-163`,end:`start`},x:-1225,z:-439.71,rotation:270,position:`manual`,note:`גונדולה דו־צדדית + ראש 91`},{id:`21`,modules:[`G100-163`,`G100-163`,`G100-163`],head:{type:`H91-163`,end:`start`},x:-1480,z:-384.71,rotation:270,position:`manual`,unverified:[`height`],note:`גובה חתוך ב-PDF`},{id:`22`,label:`1`,modules:[`W100-163`,`W100-163`],x:-630,z:-300,rotation:270,position:`manual`},{id:`24`,label:`8`,modules:[`W100-203`,`W66.5-203`],x:-665,z:-905,rotation:0,position:`manual`}],products:[]},Eu={_note:`Built by research/model-2026-12-27/make_model.py from the lists the staff work by (the inside list of the phone page and the tents list). One product per name; have is true on every product (the lists write every product the same way). share = the number of the business owner's shelf-space page; actual / meters = what this layout gives the category (percent of everything counted / metres of shelf counted level by level, a pallet = 1 m, a built-in cell = 0.75 m); actual_now / meters_now are the same numbers. Do not edit by hand: rebuild the lists and run the script.`,source:{inside:`research/layout-2026-12-20/inside-rows.json (made 2026-12-27)`,tents:`research/layout-2026-12-15/tents-rows.json (made 2026-12-16)`},categories:[{id:`A01`,name:`ניקוי הבית`,code:`A01`,color:`#2563eb`,share:5.8,group:`A`,actual:9.9,meters:40.2,actual_now:9.9,meters_now:40.2,pallets:0,store_n:23},{id:`A02`,name:`אקונומיקה, אסלה ואמבטיה`,code:`A02`,color:`#0e7490`,share:5.4,group:`A`,actual:5.9,meters:24,actual_now:5.9,meters_now:24,pallets:8,store_n:13},{id:`A03`,name:`שטיפת כלים`,code:`A03`,color:`#0d9488`,share:3.5,group:`A`,actual:3.4,meters:13.6,actual_now:3.4,meters_now:13.6,pallets:0,store_n:12},{id:`A04`,name:`כביסה`,code:`A04`,color:`#1d4ed8`,share:10.3,group:`A`,actual:7.1,meters:28.8,actual_now:7.1,meters_now:28.8,pallets:1,store_n:39},{id:`A05`,name:`נייר`,code:`A05`,color:`#7c3aed`,share:16.8,group:`A`,actual:7.2,meters:29.3,actual_now:7.2,meters_now:29.3,pallets:9,store_n:22},{id:`A06`,name:`חד-פעמי ואירוח`,code:`A06`,color:`#dc2626`,share:12.1,group:`A`,actual:18.1,meters:73.4,actual_now:18.1,meters_now:73.4,pallets:1,store_n:146},{id:`A07`,name:`אלומיניום, אריזה ואפייה`,code:`A07`,color:`#ea580c`,share:4.1,group:`A`,actual:5.6,meters:22.8,actual_now:5.6,meters_now:22.8,pallets:0,store_n:45},{id:`A08`,name:`שקיות אשפה`,code:`A08`,color:`#57534e`,share:2.7,group:`A`,actual:2.8,meters:11.5,actual_now:2.8,meters_now:11.5,pallets:7,store_n:9},{id:`A09`,name:`כלי ניקוי ואביזרים`,code:`A09`,color:`#15803d`,share:5.6,group:`A`,actual:6.8,meters:27.7,actual_now:6.8,meters_now:27.7,pallets:2,store_n:46},{id:`A10`,name:`מטהרי אויר`,code:`A10`,color:`#65a30d`,share:.5,group:`A`,actual:1.3,meters:5.3,actual_now:1.3,meters_now:5.3,pallets:0,store_n:9},{id:`A11`,name:`הדברה`,code:`A11`,color:`#a16207`,share:.5,group:`A`,actual:.7,meters:2.8,actual_now:.7,meters_now:2.8,pallets:0,store_n:5},{id:`A12`,name:`נרות, סוללות ומנגל`,code:`A12`,color:`#b45309`,share:1.8,group:`A`,actual:2.1,meters:8.4,actual_now:2.1,meters_now:8.4,pallets:2,store_n:20},{id:`B01`,name:`טיפוח שיער`,code:`B01`,color:`#db2777`,share:3.5,group:`B`,actual:2.5,meters:10,actual_now:2.5,meters_now:10,pallets:0,store_n:43},{id:`B02`,name:`רחצה וסבונים`,code:`B02`,color:`#c026d3`,share:2.7,group:`B`,actual:2.8,meters:11.5,actual_now:2.8,meters_now:11.5,pallets:0,store_n:24},{id:`B03`,name:`דאודורנטים`,code:`B03`,color:`#9333ea`,share:2.1,group:`B`,actual:3.1,meters:12.5,actual_now:3.1,meters_now:12.5,pallets:0,store_n:56},{id:`B04`,name:`היגיינת הפה`,code:`B04`,color:`#0891b2`,share:4,group:`B`,actual:2.6,meters:10.5,actual_now:2.6,meters_now:10.5,pallets:0,store_n:39},{id:`B05`,name:`גילוח והסרת שיער`,code:`B05`,color:`#4f46e5`,share:1.3,group:`B`,actual:1.6,meters:6.5,actual_now:1.6,meters_now:6.5,pallets:0,store_n:38},{id:`B06`,name:`טיפוח עור ופנים`,code:`B06`,color:`#e11d48`,share:1.7,group:`B`,actual:2.8,meters:11.2,actual_now:2.8,meters_now:11.2,pallets:0,store_n:41},{id:`B07`,name:`הגנה מהשמש`,code:`B07`,color:`#f59e0b`,share:.5,group:`B`,actual:0,meters:0,actual_now:0,meters_now:0,pallets:0,store_n:0},{id:`B08`,name:`היגיינה נשית ומבוגרים`,code:`B08`,color:`#be185d`,share:3,group:`B`,actual:2.8,meters:11.5,actual_now:2.8,meters_now:11.5,pallets:0,store_n:25},{id:`B09`,name:`תינוקות`,code:`B09`,color:`#f472b6`,share:6.3,group:`B`,actual:3.4,meters:13.7,actual_now:3.4,meters_now:13.7,pallets:0,store_n:15},{id:`B10`,name:`צמר גפן ומקלונים`,code:`B10`,color:`#a78bfa`,share:.5,group:`B`,actual:.2,meters:.8,actual_now:.2,meters_now:.8,pallets:0,store_n:4},{id:`B11`,name:`פארם כללי`,code:`B11`,color:`#64748b`,share:.5,group:`B`,actual:.2,meters:.7,actual_now:.2,meters_now:.7,pallets:0,store_n:2},{id:`C01`,name:`מוצרים לעסקים`,code:`C01`,color:`#334155`,share:5,group:`C`,actual:7.2,meters:29,actual_now:7.2,meters_now:29,pallets:29,store_n:29},{id:`BARGAINS`,name:`אזור מציאות`,code:``,color:`#ca8a04`,group:`X`}],groups:[{id:`A`,name:`אזור A, ניקיון ובית`,target:69.1},{id:`B`,name:`אזור B, פארם וטיפוח`,target:25.9},{id:`C`,name:`C01, מוצרים לעסקים`,target:5}],totals:{inside_m:335.3,front_m:71.8,cells:15,cells_m:11.25,store_pallets:30,biz_pallets:29,counted_m:405.5},products:[{id:`n1`,name:`ג'ילט קצף גילוח לעור רגיש 200 מ"ל`,cat:`B05`,loc:``,have:!0,barcode:`7702018621293`},{id:`n2`,name:`ג'ילט סיריס ג'ל גילוח לחות 200 מ"ל`,cat:`B05`,loc:``,have:!0,barcode:`7702018980833`},{id:`n3`,name:`ניואה גל גילוח לרגיש`,cat:`B05`,loc:``,have:!0,barcode:`4005808817405`},{id:`n4`,name:`VENUS SMOTTE מילוי סכין גילוח 3 להבים רב פעמי 4 יח׳`,cat:`B05`,loc:``,have:!0,barcode:`4987176179173`},{id:`n5`,name:`ג'ילט ונוס סכיני גילוח 3 להבים 4 יח'`,cat:`B05`,loc:``,have:!0,barcode:`3014260262709`},{id:`n6`,name:`ג'ילט ונוס סווירל מכשיר גילוח 5 להבים + 2 סכינים + מתלה`,cat:`B05`,loc:``,have:!0,barcode:`8700216941013`},{id:`n7`,name:`ונוס סכיני סווירל 6 יח׳`,cat:`B05`,loc:``,have:!0,barcode:`7702018401383`},{id:`n8`,name:`לה בל סכיני גילוח לנשים חד פעמיים 5 יח'`,cat:`B05`,loc:``,have:!0,barcode:`7290014648098`},{id:`n9`,name:`ג'ילט מכשיר פיוז'ן 5 + סכין`,cat:`B05`,loc:``,have:!0,barcode:`4987176282927`},{id:`n10`,name:`ג'ילט פיוז'ן 5 סטארט סכיני גילוח 4 יח'`,cat:`B05`,loc:``,have:!0,barcode:`7702018578252`},{id:`n11`,name:`ג'ילט פיוז'ן מארז 12 סכינים קטן`,cat:`B05`,loc:``,have:!0,barcode:`7702018441075`},{id:`n12`,name:`גילט מאך 3 להבים 4 יח׳`,cat:`B05`,loc:``,have:!0,barcode:`4987176300485`},{id:`n13`,name:`לה בל סכיני גילוח לנשים חד פעמיים 10 יח'`,cat:`B05`,loc:``,have:!0,barcode:`7290014648081`},{id:`n14`,name:`אדג' ג'ל כתום לעור רגיש 198גרם`,cat:`B05`,loc:``,have:!0,barcode:`7290000560540`},{id:`n15`,name:`אולד ספייס אפטר שייב לושן קפטאין 100 מ״ל`,cat:`B05`,loc:``,have:!0,barcode:`8001090978752`},{id:`n16`,name:`גל סירייס לעור רגיש`,cat:`B05`,loc:``,have:!0,barcode:`7702018980819`},{id:`n17`,name:`קצף גילוח קרמה דליקט 200 מ״ל`,cat:`B05`,loc:``,have:!0,barcode:`7290011765118`},{id:`n18`,name:`גילט 2 2 להבים חד פעמי - 5 סכינים`,cat:`B05`,loc:``,have:!0,barcode:`3014260287030`},{id:`n19`,name:`גילט בלו פלוס סכין גילוח 2 להבי 10 יח׳`,cat:`B05`,loc:``,have:!0,barcode:`7702018468447`},{id:`n20`,name:`ויט רצועות שעווה לגוף לעור רגיל 12 יח'`,cat:`B05`,loc:``,have:!0,barcode:`4053700292455`},{id:`n21`,name:`ויט רצועות שעווה לפנים 16 יח'`,cat:`B05`,loc:``,have:!0,barcode:`7290112005991`},{id:`n22`,name:`ויט רצועות שעווה מוכנות לעור יבש 12 יח'`,cat:`B05`,loc:``,have:!0,barcode:`8410104511340`},{id:`n23`,name:`ויט רצועות לפנים לעור רגיש 40 יח׳`,cat:`B05`,loc:``,have:!0,barcode:`7290112006004`},{id:`n24`,name:`ויט רצועות שעווה לעור רגיש`,cat:`B05`,loc:``,have:!0,barcode:`5997321770307`},{id:`n25`,name:`סכין גילוח חד פעמי 5 להבי 2 יח׳ נשים`,cat:`B05`,loc:``,have:!0,barcode:`7291025361051`},{id:`n26`,name:`סכיני גילוח חדפ דו להבי 12 יח׳ לנשים`,cat:`B05`,loc:``,have:!0,barcode:`7291025298326`},{id:`n27`,name:`ג'ילט ונוס פרו קומפורט גלייד תות מכשיר גילוח 5 להבים + 2 סכינים + מתלה`,cat:`B05`,loc:``,have:!0,barcode:`8700216940955`},{id:`n28`,name:`ג'ילט ונוס קומפורט גלייד סנסיטיב סכיני גילוח 5 להבים 6 יח'`,cat:`B05`,loc:``,have:!0,barcode:`8700216179836`},{id:`n29`,name:`ונוס 6 סכיני גילוח פרוגלייד דובדבן`,cat:`B05`,loc:``,have:!0,barcode:`7702018296088`},{id:`n30`,name:`ונוס 6 סכיני גילוח קומפורט גלייד טרופיקל`,cat:`B05`,loc:``,have:!0,barcode:`8700216673938`},{id:`n31`,name:`ונוס סווירל דלוקס סמוט ידית מכשיר+8 סכינ`,cat:`B05`,loc:``,have:!0,barcode:`8006540959589`},{id:`n32`,name:`דילוקס מגבונים לחים לתינוק 72 יח'`,cat:`B09`,loc:``,have:!0,barcode:`7290012044410`},{id:`n33`,name:`גילט סכיני פיוזן מארז מוגדל 12 יח׳`,cat:`B05`,loc:``,have:!0,barcode:`8006540986141`},{id:`n34`,name:`ידית למכשיר גילט`,cat:`B05`,loc:``,have:!0},{id:`n35`,name:`סכיני גילוח גילט`,cat:`B05`,loc:``,have:!0},{id:`n36`,name:`סכיני סימפלי ונוס מארז 6 סכינים`,cat:`B05`,loc:``,have:!0,barcode:`7702018070794`},{id:`n37`,name:`סכיני גילוח עדינים במיוחד לשיער הפנים`,cat:`B05`,loc:``,have:!0,barcode:`7291025264291`},{id:`n38`,name:`שיק אקסטרים3 ס.גילוח לאישה 4 יח׳`,cat:`B05`,loc:``,have:!0,barcode:`4891228430092`},{id:`n39`,name:`קרם הסרת שיער לעור רגיש - אריזת חסכון`,cat:`B05`,loc:``,have:!0,barcode:`3059944021197`},{id:`n40`,name:`ניוואה קרם יום קליל SPF15 50 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`4005808572199`},{id:`n41`,name:`גרנייה מסיר איפור 2 ב-1 200 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`3600541029323`},{id:`n42`,name:`ניוואה קרם יום Q10 אנרג'י 50 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`4005900661364`},{id:`n43`,name:`ניוואה קרם יום Q10 פאוור נגד קמטים SPF15 50 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`9005800319223`},{id:`n44`,name:`דאב תרחיץ פנים לכול סוגי העור 180 מ״ל`,cat:`B06`,loc:``,have:!0,barcode:`7290112494832`},{id:`n45`,name:`דאב תרחיץ פנים מלפפון ותה ירוק 180 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`7290116530000`},{id:`n46`,name:`מקלוני אוזניים עץ בשקית 300 יח'`,cat:`B10`,loc:``,have:!0,barcode:`7290015008433`},{id:`n47`,name:`גרנייה קצף לניקוי פנים חומצה היאלורונית ואלוורה 150 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`3600542546805`},{id:`n48`,name:`ניוואה מסיר איפור עיניים עדין 125 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`4005800095979`},{id:`n49`,name:`ניוואה קרם לחות קלאסי 150 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`4005808801046`},{id:`n50`,name:`בלונס צמר גפן פרוס`,cat:`B10`,loc:``,have:!0,barcode:`7290002730941`},{id:`n51`,name:`בלונס צמרונים בקופסא זוג`,cat:`B10`,loc:``,have:!0,barcode:`7290004078263`},{id:`n52`,name:`שייני צמרוני עץ 80 יח'`,cat:`B10`,loc:``,have:!0,barcode:`7290014945036`},{id:`n53`,name:`ניוואה ג'ל ניקוי פנים מרענן 150 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`4005808669707`},{id:`n54`,name:`וזלין ג'ל פטרוליום מקורי 100 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`42182634`},{id:`n55`,name:`פדים להסרת איפור 3*120 יח׳`,cat:`B06`,loc:``,have:!0,barcode:`7291025305932`},{id:`n56`,name:`לוריאל דרמו פעולה משולשת לילה`,cat:`B06`,loc:``,have:!0,barcode:`3600521720219`},{id:`n57`,name:`גרנייה קרם יום אלוורה 50 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`3600542044523`},{id:`n58`,name:`לה בל פדים קוסמטיים 80 יח' מארז שלישייה`,cat:`B06`,loc:``,have:!0,barcode:`7290014648913`},{id:`n59`,name:`סנס מגבוני ניקוי פנים לעור רגיל 20 יח'`,cat:`B06`,loc:``,have:!0,barcode:`8720604313208`},{id:`n60`,name:`סנס מגבוני ניקוי פנים לעור רגיש 20 יח'`,cat:`B06`,loc:``,have:!0,barcode:`8720604313222`},{id:`n61`,name:`ניוואה מים מיסלריים לעור רגיל 400 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`9005800299907`},{id:`n62`,name:`גרנייה מים מיסלריים ויטמין C לכל סוגי העור 400 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`3600542456579`},{id:`n63`,name:`דאב דאו רול(א)פרש טאצ מלפפונים 50 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`59096900`},{id:`n64`,name:`דאודורנט לאשה רולאון אורגינל דאב 50 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`600987000064`},{id:`n65`,name:`ניואה רול און לאישה דרמה קונטרול 50 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`4006000175812`},{id:`n66`,name:`גרנייה מים מיסלריים פילינג עדין 400 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`3600542536851`},{id:`n67`,name:`גרנייה מים מיסלריים לכל סוגי העור 400 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`3600541382930`},{id:`n68`,name:`AXE דאו ספריי אינטנס לגבר 150 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`8901030907951`},{id:`n69`,name:`אקס דאודורנט ספריי גולד 150 מ"ל`,cat:`B03`,loc:``,have:!0,barcode:`8717163647257`},{id:`n70`,name:`אקס דאודורנט ספריי גולד טמפטיישן 150 מ"ל`,cat:`B03`,loc:``,have:!0,barcode:`8901030907876`},{id:`n71`,name:`GARNIER מים מיסלריים לכל סוגי העור עם פחם פעיל 400 מ״ל`,cat:`B06`,loc:``,have:!0,barcode:`3600542450218`},{id:`n72`,name:`אקס דאו ספריי נשים אנרכי 150 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`8717163647196`},{id:`n73`,name:`רקסונה דאו רול און (א) אסאי 50 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`59037606`},{id:`n74`,name:`רקסונה דאו רול און (א) קוקוס 50 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`59034865`},{id:`n75`,name:`גרנייה מי פנים פיור אקטיב לצמצום נקבוביות 200 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`3600010018278`},{id:`n76`,name:`גרנייה מים מיסלריים מי ורדים 400 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`3600542456586`},{id:`n77`,name:`דאב דאו ספריי טלקו (א) 150 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`8720181291869`},{id:`n78`,name:`דאב דאו ספריי(א) איבן טון 150 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`7290116533698`},{id:`n79`,name:`דאב דאו ספריי(א) אינוויזיבל קר 150 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`7290116533674`},{id:`n80`,name:`גרנייה מי פנים אלוורה וחומצה היאלורונית 200 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`3600542367936`},{id:`n81`,name:`גרנייה מים מיסלריים דו פאזיים 400 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`3600541928275`},{id:`n82`,name:`דאב דאו סטיק(א)אורגינל כחול 50 גר`,cat:`B03`,loc:``,have:!0,barcode:`4800888219534`},{id:`n83`,name:`דאב דאו סטיק(א)פרש טאצ ירוק 50 גר`,cat:`B03`,loc:``,have:!0,barcode:`4800888219510`},{id:`n84`,name:`קרליין דאו רול(א)נושם כתום סנרייז`,cat:`B03`,loc:``,have:!0,barcode:`7290006788429`},{id:`n85`,name:`ניוואה דאו רול פארל אנד ביוטי אישה 50 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`8999777010973`},{id:`n86`,name:`ניואה דאו ספריי(ג) בלאק&וויט אוריגינל`,cat:`B03`,loc:``,have:!0,barcode:`4005900036483`},{id:`n87`,name:`ניואה רול און לגבר דרמה קונטרול 50 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`4006000176970`},{id:`n88`,name:`ניוואה דאו רול אינביזבל בלאק אנד וויט גבר 50 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`8999777010881`},{id:`n89`,name:`ניוואה דאו רול דריי אימפקט גבר 50 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`8999777007270`},{id:`n90`,name:`אקס דאודורנט ספריי דארק טמפטיישן 150 מ"ל`,cat:`B03`,loc:``,have:!0,barcode:`7791293048918`},{id:`n91`,name:`אקס דאודורנט ספריי פולס 150 מ"ל`,cat:`B03`,loc:``,have:!0,barcode:`8901030907845`},{id:`n92`,name:`אקס דאודורנט ספריי וורם אמבר 150 מ"ל`,cat:`B03`,loc:``,have:!0,barcode:`8901030907883`},{id:`n93`,name:`אקס דאו ספריי מאסק 150 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`7791293048901`},{id:`n94`,name:`אקס דאודורנט ספריי אייס צ'יל 150 מ"ל`,cat:`B03`,loc:``,have:!0,barcode:`8717163647264`},{id:`n95`,name:`רקסונה דאו רול און אפליפטינג אנד פרש (א) 50 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`59095576`},{id:`n96`,name:`ליידי ספיד סטיק פאוודר פרש 45 גרם`,cat:`B03`,loc:``,have:!0,barcode:`7509546060460`},{id:`n97`,name:`אקס פרימיום דאודורנט ספריי בלו לבנדר 150 מ"ל`,cat:`B03`,loc:``,have:!0,barcode:`8720181483219`},{id:`n98`,name:`אקס פרימיום דאודורנט ספריי פרפל פצ'ולי 150 מ"ל`,cat:`B03`,loc:``,have:!0,barcode:`8720181640544`},{id:`n99`,name:`ג'ילט דאודורנט קליר גל ספורט 70 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`8006540544143`},{id:`n100`,name:`דאב דאודורנט ספריי לאישה גו פרש מלפפון 150 מ"ל`,cat:`B03`,loc:``,have:!0,barcode:`7290003806591`},{id:`n101`,name:`דאב דאו ספריי(א)טאלק סופט 150 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`8720181045639`},{id:`n102`,name:`דאב דאו ספריי(א)קוקוס ויסמין 150 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`8717163714850`},{id:`n103`,name:`דאב רול און דאודורנט אינביזיבל דריי 50 מ"ל`,cat:`B03`,loc:``,have:!0,barcode:`60022615`},{id:`n104`,name:`רקסונה דאו רול (ג) קוואנטום דריי 50 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`59095460`},{id:`n105`,name:`רקסונה דאו רול קובלט דריי (ג) 50 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`59095446`},{id:`n106`,name:`רקסונה רול און דאודורנט ספורט דיפנס 50 מ"ל`,cat:`B03`,loc:``,have:!0,barcode:`59099420`},{id:`n107`,name:`ניוואה רול און דאודורנט בלאק אנד וויט קליר 50 מ"ל`,cat:`B03`,loc:``,have:!0,barcode:`42449492`},{id:`n108`,name:`רקסונה דאו ספריי(א) ברייט בוקט 150 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`7290116534152`},{id:`n109`,name:`רקסונה ספריי דאודורנט קוטון דריי 150 מ"ל`,cat:`B03`,loc:``,have:!0,barcode:`8683130069738`},{id:`n110`,name:`רקסונה ספריי דאודורנט שאוור פרש 150 מ"ל`,cat:`B03`,loc:``,have:!0,barcode:`8717163655764`},{id:`n111`,name:`אקס ספריי גוף אפולו 150 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`8720181043093`},{id:`n112`,name:`אקס ספריי גוף בלאק 150 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`8717163647226`},{id:`n113`,name:`אקס פרימיום דאודורנט ספריי אקווה ברגמוט 150 מ"ל`,cat:`B03`,loc:``,have:!0,barcode:`8720181482748`},{id:`n114`,name:`ניואה דאו סטיק בלאק אנד וויט לגבר 50 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`9005800352244`},{id:`n115`,name:`גילט פאוור ראש דאודורנט קליר גל 70 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`8006540544105`},{id:`n116`,name:`דאודורנט קליר ג'ילט קול וייב 70 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`8006540544068`},{id:`n117`,name:`רקסונה דאודורנט ספריי סקסי בוקט לאישה 150 מ"ל`,cat:`B03`,loc:``,have:!0,barcode:`8683130069783`},{id:`n118`,name:`ניוואה דאודורנט ספריי לאישה בלאק אנד וויט אוריג'ינל 150 מ"ל`,cat:`B03`,loc:``,have:!0,barcode:`4005900036568`},{id:`n119`,name:`דאב ספריי אוריגינל לאישה 150 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`8720181046605`},{id:`n120`,name:`ניואה דאו סטיק בלאק אנד וויט לאישה 50 מ״ל`,cat:`B03`,loc:``,have:!0,barcode:`42429401`},{id:`n121`,name:`דאב דאודורנט ספריי לגבר קלין קומפורט 150 מ"ל`,cat:`B03`,loc:``,have:!0,barcode:`7290116533841`},{id:`n122`,name:`רקסונה ספריי דאודורנט אינוויזיבל אקווה 150 מ"ל`,cat:`B03`,loc:``,have:!0,barcode:`8720181309656`},{id:`n123`,name:`רקסונה רול און דאודורנט פלאוור פרש 50 מ"ל`,cat:`B03`,loc:``,have:!0,barcode:`59095637`},{id:`n124`,name:`רקסונה רול און דאודורנט קוטון דריי 50 מ"ל`,cat:`B03`,loc:``,have:!0,barcode:`59095620`},{id:`n125`,name:`רקסונה רול און דאודורנט שאוור פרש 50 מ"ל`,cat:`B03`,loc:``,have:!0,barcode:`59095668`},{id:`n126`,name:`ליסטרין מי פה קול מינט 500 מ"ל`,cat:`B04`,loc:``,have:!0,barcode:`3574661731025`},{id:`n127`,name:`תיאדנט מי פה ירוק פלואוריד`,cat:`B04`,loc:``,have:!0,barcode:`7290002768043`},{id:`n128`,name:`א.בי ויטליטי פרו מברשת חשמלית נטענת-כחול`,cat:`B04`,loc:``,have:!0,barcode:`4210201446453`},{id:`n129`,name:`א.בי ויטליטי פרו מברשת חשמלית נטענת-שחור`,cat:`B04`,loc:``,have:!0,barcode:`4210201427124`},{id:`n130`,name:`ליסטרין מי פה פרש מינט 500 מ"ל`,cat:`B04`,loc:``,have:!0,barcode:`3574661731056`},{id:`n131`,name:`סנסודיין דואל קר 75 מ״ל`,cat:`B04`,loc:``,have:!0,barcode:`7290005084355`},{id:`n132`,name:`סנסודיין שיקום והגנה מלבינה 75 מ״ל`,cat:`B04`,loc:``,have:!0,barcode:`7290014059436`},{id:`n133`,name:`אורל בי פרו מברשת שיניים חשמלית ילדים ספיידרמן`,cat:`B04`,loc:``,have:!0,barcode:`8006540772928`},{id:`n134`,name:`קולגייט מי פה פלאקס מנטה עדינה 500 מ"ל`,cat:`B04`,loc:``,have:!0,barcode:`8718951179042`},{id:`n135`,name:`מרידול משחת שיניים קלאסית לחניכיים 75 מ״ל`,cat:`B04`,loc:``,have:!0,barcode:`8718951579545`},{id:`n136`,name:`פרודונטקס משחת שיניים אוריג'ינל עם פלואוריד 75 מ"ל 2 יח'`,cat:`B04`,loc:``,have:!0,barcode:`7290113560826`},{id:`n137`,name:`קולגייט זוג מברשות שיניים גנטל אולטרה סופט`,cat:`B04`,loc:``,have:!0,barcode:`8901314598202`},{id:`n138`,name:`סנסודיין משחת שיניים קומפליט דואל קר זהב 75 מ"ל`,cat:`B04`,loc:``,have:!0,barcode:`6223013531079`},{id:`n139`,name:`קולגייט משחת שיניים מקס וייט פרפל ריוויל 75 מ"ל`,cat:`B04`,loc:``,have:!0,barcode:`8718951539976`},{id:`n140`,name:`קולגייט מש . שיניים מקס פרש קול מינט כחול 100 מ״ל`,cat:`B04`,loc:``,have:!0,barcode:`8718951291010`},{id:`n141`,name:`קולגייט משחת שיניים אופטיק וויט מלבינה מנטה פלוס 100 גרם`,cat:`B04`,loc:``,have:!0,barcode:`6920354815157`},{id:`n142`,name:`קולגייט משחת שיניים גל משפחתי 100 מ״ל`,cat:`B04`,loc:``,have:!0,barcode:`7290002730811`},{id:`n143`,name:`קולגייט משחת שיניים טריפל אקשן 100 מ"ל`,cat:`B04`,loc:``,have:!0,barcode:`6920354812521`},{id:`n144`,name:`קולגייט משחת שיניים אופטיק וייט וולקני 100 גר'`,cat:`B04`,loc:``,have:!0,barcode:`6920354824265`},{id:`n145`,name:`ליסטרין זירו קול מינט מילדר טייסט 500 מ״ל`,cat:`B04`,loc:``,have:!0,barcode:`3574660649895`},{id:`n146`,name:`ליסטרין מי פה קול מינט 500 מ"ל 2 יח'`,cat:`B04`,loc:``,have:!0,barcode:`8991111153186`},{id:`n147`,name:`אורל בי מברשת שיניים חשמלית IO2 ורודה`,cat:`B04`,loc:``,have:!0,barcode:`8700216611831`},{id:`n148`,name:`אורל בי מברשת שיניים חשמלית IO3 כחולה`,cat:`B04`,loc:``,have:!0,barcode:`8006540731024`},{id:`n149`,name:`אורל-בי מברשות שיניים קלאסיק סופט 6 יח'`,cat:`B04`,loc:``,have:!0,barcode:`4987176231543`},{id:`n150`,name:`אורל בי פרו רבעיית 4 ראשים למברשת חשמלית לניקוי יסודי`,cat:`B04`,loc:``,have:!0,barcode:`8006540846810`},{id:`n151`,name:`אורל בי ראש חשמלי פרו סנסיטיב 4 יח׳`,cat:`B04`,loc:``,have:!0,barcode:`8006540847961`},{id:`n152`,name:`אורל בי שלישיית מברשות שיניים קידס אקסטרה סופט`,cat:`B04`,loc:``,have:!0,barcode:`4987176226532`},{id:`n153`,name:`קולגייט מברשת שיניים אקסטרא קלין *4`,cat:`B04`,loc:``,have:!0,barcode:`8714789177229`},{id:`n154`,name:`קולגייט מברשת שיניים אקסטרה קלין מדיום`,cat:`B04`,loc:``,have:!0,barcode:`8901314307316`},{id:`n155`,name:`קולגייט מברשת שיניים ילדים 2-5`,cat:`B04`,loc:``,have:!0,barcode:`6281001510406`},{id:`n156`,name:`קולגייט שלישיית מברשות שיניים אקסטרא קלין`,cat:`B04`,loc:``,have:!0,barcode:`6001067024446`},{id:`n157`,name:`קולגייט מברשת שיניים 360 רכה 2 יח'`,cat:`B04`,loc:``,have:!0,barcode:`6001067390015`},{id:`n158`,name:`קולגייט משחת שיניים טוטאל פסים מרעננים 100 מ״ל`,cat:`B04`,loc:``,have:!0,barcode:`8718951689756`},{id:`n159`,name:`קולגייט משחת שיניים מקסימום קאוויטי פרוטקשן 100 מ״ל`,cat:`B04`,loc:``,have:!0,barcode:`6920354826191`},{id:`n160`,name:`קולגייט משחת שיניים סנסיטיב מולטי פרוטקשן 75 מ״ל`,cat:`B04`,loc:``,have:!0,barcode:`8718951030206`},{id:`n161`,name:`אורל-בי חוט דנטלי אסנשיאל 50 מטר`,cat:`B04`,loc:``,have:!0,barcode:`8006540491782`},{id:`n162`,name:`סנסודיין מי פה 500 קול מינט`,cat:`B04`,loc:``,have:!0,barcode:`7290014901896`},{id:`n163`,name:`אורל בי חוט דנטלי סופר פלוס לניקוי גשרים וכתרים`,cat:`B04`,loc:``,have:!0,barcode:`4103330017369`},{id:`n164`,name:`אורל בי חוט דנטלי עם שעוה מנטה 50 מטר`,cat:`B04`,loc:``,have:!0,barcode:`5010622005029`},{id:`n165`,name:`דאב תחליב גוף אינטנס קר 250 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`8711700807258`},{id:`n166`,name:`ניואה קרם רב שימושי 250 מ״ל`,cat:`B06`,loc:``,have:!0,barcode:`4005808801053`},{id:`n167`,name:`וזלין תחליב גוף אלוורה 600 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`8901030841118`},{id:`n168`,name:`ניוטרוגינה ג'ל לחות הידרו בוסט 50 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`3574661287263`},{id:`n169`,name:`לבלו כחול בליסטר 5.5 מ״ל`,cat:`B06`,loc:``,have:!0,barcode:`4005808366392`},{id:`n170`,name:`ואזלין פטרוליום אלוורה 88 גרם`,cat:`B06`,loc:``,have:!0,barcode:`7290116535333`},{id:`n171`,name:`ניוואה קרם לילה Q10 אנרג'י 50 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`9005800379722`},{id:`n172`,name:`דאב תחליב גוף רסטורינג קוקוס 250 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`8710908778322`},{id:`n173`,name:`ואזלין צהוב ת.גוף 600 מ״ל`,cat:`B06`,loc:``,have:!0,barcode:`305213079004`},{id:`n174`,name:`ניוואה קרם לילה מחדש 50 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`4005808996964`},{id:`n175`,name:`דאב תחליב גוף בודי לאב זוהר 400 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`8720181083938`},{id:`n176`,name:`ואזלין שפורפרת לשפתיים בגוון ורוד 10 גרם`,cat:`B06`,loc:``,have:!0,barcode:`7290116532783`},{id:`n177`,name:`לוריאל קרם יום אייג' ספשליסט 55+ 50 מ"ל`,cat:`B06`,loc:``,have:!0,barcode:`3600522550181`},{id:`n178`,name:`וזלין גלוטא גלואו זוהר 200 מ״ל`,cat:`B06`,loc:``,have:!0,barcode:`8720181698934`},{id:`n179`,name:`וזלין שפתון לחות אוריג'ינל 10 גרם`,cat:`B06`,loc:``,have:!0,barcode:`7290116532776`},{id:`n180`,name:`פלמוליב מן תחליב רחצה ספורט 3 ב-1 500 מ"ל`,cat:`B02`,loc:``,have:!0,barcode:`8718951036239`},{id:`n181`,name:`אלביב שמפו שמנים מופלאים להזנה עוצמתית 500 מ"ל`,cat:`B01`,loc:``,have:!0,barcode:`3600524167080`},{id:`n182`,name:`הד&שולדרס 2 ב-1 הנוסחה הקלאסית 625 מ״ל`,cat:`B01`,loc:``,have:!0,barcode:`8700216418492`},{id:`n183`,name:`הד&שולדרס מנטול שמפו 625 מ״ל`,cat:`B01`,loc:``,have:!0,barcode:`8700216418287`},{id:`n184`,name:`הד&שולדרס שמפו הנוסחה הקלאסית 625 מ״ל`,cat:`B01`,loc:``,have:!0,barcode:`8700216418300`},{id:`n185`,name:`הד&שולדרס שמפו למגע משי 625 מ״ל`,cat:`B01`,loc:``,have:!0,barcode:`8700216593694`},{id:`n186`,name:`שולדרס שמפו קלאסיק קלין 400 מ״ל`,cat:`B01`,loc:``,have:!0,barcode:`4015600745882`},{id:`n187`,name:`נ.פורמולה שמפו קרטין אינטנס למניעת קשקשים 400 מ״ל`,cat:`B01`,loc:``,have:!0,barcode:`7290108355208`},{id:`n188`,name:`פלמוליב מן תחליב רחצה קול אפ 4 ב-1 500 מ"ל`,cat:`B02`,loc:``,have:!0,barcode:`8718951741195`},{id:`n189`,name:`אלביב שמפו פול רזיסט לחיזוק סיב השערה 500 מ"ל`,cat:`B01`,loc:``,have:!0,barcode:`3600524167103`},{id:`n190`,name:`פינוק מרכך 700 מ״ל שמן קוקוס`,cat:`B01`,loc:``,have:!0,barcode:`7290112492579`},{id:`n191`,name:`פינוק מרכך לשיער יבש 700 מ״ל`,cat:`B01`,loc:``,have:!0,barcode:`7290112492548`},{id:`n192`,name:`פינוק מרכך לשיער רגיל 700 מ"ל`,cat:`B01`,loc:``,have:!0,barcode:`7290112492531`},{id:`n193`,name:`פינוק מרכך שמן מרוקאי 700 מ״ל`,cat:`B01`,loc:``,have:!0,barcode:`7290112499448`},{id:`n194`,name:`אקסלנס קרם 5 חום טבעי`,cat:`B01`,loc:``,have:!0,barcode:`5601036205589`},{id:`n195`,name:`פאלט שחור_ 1-0, סמי קיט`,cat:`B01`,loc:``,have:!0,barcode:`3838824193915`},{id:`n196`,name:`אלביב שמפו הידרה פיור מטהר לקרקפת שומנית 500 מ"ל`,cat:`B01`,loc:``,have:!0,barcode:`3600524166694`},{id:`n197`,name:`דאב שמפו ומרכך 2 ב-1 לטיפוח יום יומי 400 מ"ל`,cat:`B01`,loc:``,have:!0,barcode:`8712561384704`},{id:`n198`,name:`דאב שמפו לטיפוח יום יומי 400 מ"ל`,cat:`B01`,loc:``,have:!0,barcode:`8712561384841`},{id:`n199`,name:`דאב שמפו שיקום אינטנסיבי 400 מ"ל`,cat:`B01`,loc:``,have:!0,barcode:`8712561488280`},{id:`n200`,name:`נטורל פורמולה ק.לחות ועיצוב ירוק אלוורה`,cat:`B01`,loc:``,have:!0,barcode:`7290003401376`},{id:`n201`,name:`פינוק שמפו ומרכך 2 ב-1 לשיער יבש ופגום 700 מ"ל`,cat:`B01`,loc:``,have:!0,barcode:`7290112492470`},{id:`n202`,name:`פינוק שמפו ומרכך 2 ב-1 לשיער רגיל 700 מ"ל`,cat:`B01`,loc:``,have:!0,barcode:`7290112492463`},{id:`n203`,name:`אלביב גליקוליק גלוס מרכך 500 מ״ל`,cat:`B01`,loc:``,have:!0,barcode:`3600524230180`},{id:`n204`,name:`אלביב שמפו הידרה היאלורונית ממלא לחות 500 מ"ל`,cat:`B01`,loc:``,have:!0,barcode:`3600524163075`},{id:`n205`,name:`הד אנד שולדרס שמפו ומרכך 2 ב-1 קלאסיק 400 מ"ל`,cat:`B01`,loc:``,have:!0,barcode:`5000174900774`},{id:`n206`,name:`הד&שולדרס 2ב-1 1 ליטר`,cat:`B01`,loc:``,have:!0,barcode:`8006540968499`},{id:`n207`,name:`פאנטן קרם לחות לתלתלים 300 מ״ל`,cat:`B01`,loc:``,have:!0,barcode:`4084500065598`},{id:`n208`,name:`פנטן מסיכת קרטין לשיער יבש ופגום 300 מ"ל`,cat:`B01`,loc:``,have:!0,barcode:`8700216502672`},{id:`n209`,name:`סרקל מתיר קשרים 340 מ״ל`,cat:`B01`,loc:``,have:!0,barcode:`7290019501381`},{id:`n210`,name:`אלביב שמפו גליקוליק גלוס מעצים ברק 500 מ"ל`,cat:`B01`,loc:``,have:!0,barcode:`3600524230456`},{id:`n211`,name:`אלביב שמפו דרים לונג משקם לשיער ארוך 500 מ"ל`,cat:`B01`,loc:``,have:!0,barcode:`3600524163099`},{id:`n212`,name:`נטורל פורמולה קרטין אינטנס שמפו 400 מ״ל`,cat:`B01`,loc:``,have:!0,barcode:`7290104961878`},{id:`n213`,name:`נטורל פורמולה שמפו שמן קיק 400 מ״ל`,cat:`B01`,loc:``,have:!0,barcode:`7290104966453`},{id:`n214`,name:`פנטן שמפו לחות מוגברת 600 מ"ל`,cat:`B01`,loc:``,have:!0,barcode:`8700216421881`},{id:`n215`,name:`פנטן שמפו הנוסחה הקלאסית 600 מ"ל`,cat:`B01`,loc:``,have:!0,barcode:`8700216527941`},{id:`n216`,name:`הוואי שמפו לשיער רגיל 700 מ״ל`,cat:`B01`,loc:``,have:!0,barcode:`7290117860045`},{id:`n217`,name:`פינוק שמפו לשיער יבש ופגום 700 מ"ל`,cat:`B01`,loc:``,have:!0,barcode:`7290112492456`},{id:`n218`,name:`נובו שמפו לשיער יבש וצבוע 700 מ"ל`,cat:`B01`,loc:``,have:!0,barcode:`7290014555693`},{id:`n219`,name:`נובו שמפו לשיער רגיל 700 מ"ל`,cat:`B01`,loc:``,have:!0,barcode:`7290014555686`},{id:`n220`,name:`נובו תחליב רחצה אקזוטי 700 מ"ל`,cat:`B02`,loc:``,have:!0,barcode:`7290014555723`},{id:`n221`,name:`פינוק שמפו שמן מרוקאי 700 מ"ל`,cat:`B01`,loc:``,have:!0,barcode:`7290112492487`},{id:`n222`,name:`פינוק שמפו שמן קוקוס 700 מ"ל`,cat:`B01`,loc:``,have:!0,barcode:`7290112492500`},{id:`n223`,name:`נובו מרכך לכל סוגי השיער 700 מ"ל`,cat:`B01`,loc:``,have:!0,barcode:`7290014555716`},{id:`n224`,name:`פינוק שמפו לשיער רגיל רוזמרין 700 מ"ל`,cat:`B01`,loc:``,have:!0,barcode:`7290112492449`},{id:`n225`,name:`אריאל קפסולות פלטינום בניחוח לנור 19 יח'`,cat:`A04`,loc:``,have:!0,barcode:`8006530031172`},{id:`n226`,name:`אריאל ג'ל כביסה 1.775 ליטר`,cat:`A04`,loc:``,have:!0},{id:`n227`,name:`זוג עטים צבעוניים`,cat:`A12`,loc:``,have:!0,barcode:`7290118071587`},{id:`n228`,name:`אריאל ג'ל כביסה 2.79L`,cat:`A04`,loc:``,have:!0},{id:`n229`,name:`סט 8 מחברות סיכה`,cat:`A12`,loc:``,have:!0,barcode:`7290118664659`},{id:`n230`,name:`אריאל טבליות כביסה+כדוריות לנור 41 יח׳`,cat:`A04`,loc:``,have:!0},{id:`n231`,name:`שמרדפים פס לבן 45 מיקרון פוליו 50 יח'`,cat:`A12`,loc:``,have:!0,barcode:`7290121047272`},{id:`n232`,name:`אריאל קפסולות 23 יח׳ בניחוח לינור`,cat:`A04`,loc:``,have:!0,barcode:`8006540951903`},{id:`n233`,name:`אריאל קפסולות ג'ל לכביסה בניחוח הרים 60 יח'`,cat:`A04`,loc:``,have:!0,barcode:`8700216803960`},{id:`n234`,name:`אריאל קפסולות ג'ל לכביסה צבעונית 60 יח'`,cat:`A04`,loc:``,have:!0,barcode:`8700216804288`},{id:`n235`,name:`מפיות מודפסות 33X33 תלת שכבתי 20 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290018608685`},{id:`n236`,name:`מפיות 80 יח׳ צבעוני מעורב`,cat:`A06`,loc:``,have:!0,barcode:`7290019251439`},{id:`n237`,name:`דיימונד מפיות אירוח לבן 30X30 ס"מ 100 יח'`,cat:`A06`,loc:``,have:!0,barcode:`761742026405`},{id:`n238`,name:`מפיות צבעיוניות 3 שכבות ארוז 34- מוטבע -מזל טוב`,cat:`A06`,loc:``,have:!0},{id:`n239`,name:`מפת שולחן אלבד לבן 180X120 ס"מ`,cat:`A06`,loc:``,have:!0,barcode:`7290121247900`},{id:`n240`,name:`מפה מובלט חתוך נשם`,cat:`A06`,loc:``,have:!0},{id:`n241`,name:`מפות שישיות שקוף עבה כתום 3X1.4 מ'`,cat:`A06`,loc:``,have:!0,barcode:`7290011431860`},{id:`n242`,name:`מפות שמיניות שקופות עבות כתום גודל 2.4X1.4 מ'`,cat:`A06`,loc:``,have:!0,barcode:`7290011431853`},{id:`n243`,name:`מפה 15 מטר מוטבע 1.4 אורך`,cat:`A06`,loc:``,have:!0,barcode:`7290018213162`},{id:`n244`,name:`מפה אל-בד 16 מטר מעוטר לבן זהב`,cat:`A06`,loc:``,have:!0,barcode:`7290016102673`},{id:`n245`,name:`מפה חתוך פלנל מוטבעת 1.38X2.75 מ'`,cat:`A06`,loc:``,have:!0},{id:`n246`,name:`שייני מפה מהודרת מוטבעת 270X120 ס"מ צבעים מעורבים`,cat:`A06`,loc:``,have:!0,barcode:`7290018213414`},{id:`n247`,name:`מפיות צבעיוניות 3 שכבות ארוז 34- מוטבע`,cat:`A06`,loc:``,have:!0},{id:`n248`,name:`גליל מפה 16 מ' לבן עם ראנר כסף`,cat:`A06`,loc:``,have:!0,barcode:`7290014945579`},{id:`n249`,name:`אברידיי היפרדריי תחבושות מקסי נייט 18+18 יח'`,cat:`B08`,loc:``,have:!0,barcode:`5201263003820`},{id:`n250`,name:`מפת שולחן אלבד כחול 180X120 ס"מ`,cat:`A06`,loc:``,have:!0,barcode:`7290121247948`},{id:`n251`,name:`גליל מפת אלבד 25 מטר`,cat:`A06`,loc:``,have:!0,barcode:`7290014945029`},{id:`n252`,name:`מפת שולחן אלבד שחור 180X120 ס"מ`,cat:`A06`,loc:``,have:!0,barcode:`7290121247955`},{id:`n253`,name:`מפת ניילון בגליל 40מטר`,cat:`A06`,loc:``,have:!0,barcode:`835811000143`},{id:`n254`,name:`מפת שולחן אלבד תכלת 180X120 ס"מ`,cat:`A06`,loc:``,have:!0,barcode:`7290121247917`},{id:`n255`,name:`מפת שולחן אלבד כסף 180X120 ס"מ`,cat:`A06`,loc:``,have:!0,barcode:`7290121247979`},{id:`n256`,name:`מפת שולחן אלבד זהב 180X120 ס"מ`,cat:`A06`,loc:``,have:!0,barcode:`7290121247962`},{id:`n257`,name:`אולווייז תחבושות אולטרה לונג פלוס 18 יח'`,cat:`B08`,loc:``,have:!0,barcode:`8700216171380`},{id:`n258`,name:`אולווייז תחבושות אולטרה נורמל מידה 1 20 יח'`,cat:`B08`,loc:``,have:!0,barcode:`8006540995839`},{id:`n259`,name:`אולוויז תחבושות דואו לילה בטוח 18 יח׳`,cat:`B08`,loc:``,have:!0,barcode:`8700216800723`},{id:`n260`,name:`אולווייז תחבושות אולטרה סופר אקסטרה מידה 3 16 יח'`,cat:`B08`,loc:``,have:!0,barcode:`8700216916011`},{id:`n261`,name:`אולווייז תחבושות אולטרה לילה בטוח 12 יח'`,cat:`B08`,loc:``,have:!0,barcode:`4015400612469`},{id:`n262`,name:`אולווייז תחבושות אולטרה פלטינום לילה מידה 3 16 יח'`,cat:`B08`,loc:``,have:!0,barcode:`8001090899255`},{id:`n263`,name:`אולווייז מגן תחתון אקסטרה לונג 58 יח'`,cat:`B08`,loc:``,have:!0,barcode:`8006540806494`},{id:`n264`,name:`אולווייז מגן תחתון לונג 68 יח'`,cat:`B08`,loc:``,have:!0,barcode:`4015400564454`},{id:`n265`,name:`אולווייז מגן תחתון נורמל ביגפק 60 יח׳`,cat:`B08`,loc:``,have:!0,barcode:`4015400563747`},{id:`n266`,name:`אולווייז מגן תחתון נורמל 58 יח'`,cat:`B08`,loc:``,have:!0,barcode:`8006540806708`},{id:`n267`,name:`אולווייז תחבושות אולטרה לילה בטוח אקסטרה מידה 5 10 יח'`,cat:`B08`,loc:``,have:!0,barcode:`8006540093849`},{id:`n268`,name:`קוטקס טמפון עם מוליך נורמל 16 יח׳`,cat:`B08`,loc:``,have:!0,barcode:`5029053535227`},{id:`n269`,name:`אולווייז תחבושות דואו לילה בטוח אקסטרה 16 יח'`,cat:`B08`,loc:``,have:!0,barcode:`8700216800778`},{id:`n270`,name:`אולווייז תחבושות אולטרה אולטימט לילה דואו מידה 6 עם כנפיים 14 יח'`,cat:`B08`,loc:``,have:!0,barcode:`8700216213868`},{id:`n271`,name:`אברידיי היפרדריי תחבושות סופר 18+18 יח'`,cat:`B08`,loc:``,have:!0,barcode:`5201263003813`},{id:`n272`,name:`אולווייז תחבושות אולטרה פלטינום נורמל 24 יח'`,cat:`B08`,loc:``,have:!0,barcode:`8001090899194`},{id:`n273`,name:`דיפנד גזרה גבוה _תחתון לארג' נשים 16יח`,cat:`B08`,loc:``,have:!0,barcode:`7290016437423`},{id:`n274`,name:`אולווייז מגן תחתון לונג ביגפק 52 יח'`,cat:`B08`,loc:``,have:!0,barcode:`4015400564324`},{id:`n275`,name:`אולווייז מגן תחתון לונג ללא בישום ביגפק 48 יח׳`,cat:`B08`,loc:``,have:!0,barcode:`8006540688892`},{id:`n276`,name:`אולווייז מגן תחתון נורמל מגה-פק נורמל 80`,cat:`B08`,loc:``,have:!0,barcode:`4015400746812`},{id:`n277`,name:`קרפרי מגן תחתון טנגה 56 יח׳ (' פלקסי אוורירי)`,cat:`B08`,loc:``,have:!0,barcode:`3574661552576`},{id:`n278`,name:`קרפרי מגן תחתון פלוס לארג 48 יח׳`,cat:`B08`,loc:``,have:!0,barcode:`3574661487625`},{id:`n279`,name:`קוטקס תחבושות אולטרה לונג עם כנפיים 18 יח'`,cat:`B08`,loc:``,have:!0,barcode:`8691900174049`},{id:`n280`,name:`קוטקס תחבושות אולטרה לילה עם כנפיים 16 יח'`,cat:`B08`,loc:``,have:!0,barcode:`8691900174056`},{id:`n281`,name:`לה בל ספוגי רחצה עדינים 3 יח'`,cat:`B02`,loc:``,have:!0,barcode:`7290014649033`},{id:`n282`,name:`דאב תחליב רחצה להזנה עמוקה 500 מ"ל`,cat:`B02`,loc:``,have:!0,barcode:`8712561594240`},{id:`n283`,name:`פינוק תחליב רחצה בניחוח ורדים לבנים 700 מ"ל`,cat:`B02`,loc:``,have:!0,barcode:`7290116533117`},{id:`n284`,name:`פלמוליב תחליב רחצה פיל דה גלואו 500 מ"ל`,cat:`B02`,loc:``,have:!0,barcode:`8718951725829`},{id:`n285`,name:`דאב תחליב רחצה מלפפון ותה ירוק 750 מ"ל`,cat:`B02`,loc:``,have:!0,barcode:`8720181885648`},{id:`n286`,name:`פינוק תחליב רחצה ניחוח פינוק 700 מ"ל`,cat:`B02`,loc:``,have:!0,barcode:`7290112492593`},{id:`n287`,name:`פלמוליב תחליב רחצה סו ריליקסד 500 מ"ל`,cat:`B02`,loc:``,have:!0,barcode:`8714789515656`},{id:`n288`,name:`פלמוליב לומינוס ג'ל רחצה שמן מקדמיה ותאנה 500 מ"ל`,cat:`B02`,loc:``,have:!0,barcode:`8718951660823`},{id:`n289`,name:`כיף תחליב רחצה 1.4 ליטר`,cat:`B02`,loc:``,have:!0,barcode:`7290108356243 / 7290108356250`},{id:`n290`,name:`כיף תחליב רחצה 700 מ״ל`,cat:`B02`,loc:``,have:!0,barcode:`7290108356168 / 7290108356489 / 7290108356151`},{id:`n291`,name:`פלמוליב לומינוס ג'ל רחצה שמן מקדמיה ואדמונית 500 מ"ל`,cat:`B02`,loc:``,have:!0,barcode:`8718951660885`},{id:`n292`,name:`קלין מרכך כביסה כחול קטיפתי 4 ליטר`,cat:`A04`,loc:``,have:!0,barcode:`7290011097004`},{id:`n293`,name:`לנור כדוריות ריח אריאל 150 גרם`,cat:`A04`,loc:``,have:!0,barcode:`8700216732345`},{id:`n294`,name:`לנור כדוריות ריח פרחים סגול 270 גרם`,cat:`A04`,loc:``,have:!0,barcode:`8700216708807`},{id:`n295`,name:`קלין מרכך כביסה ורוד מלטף 4 ליטר`,cat:`A04`,loc:``,have:!0,barcode:`7290011097011`},{id:`n296`,name:`Downy 13 tabs Bag`,cat:`A04`,loc:``,have:!0},{id:`n297`,name:`קלין מרכך כביסה מרוכז ורוד 1 ליטר`,cat:`A04`,loc:``,have:!0,barcode:`7290011920890`},{id:`n298`,name:`לנור מרכך כביסה 525ס2 מיל`,cat:`A04`,loc:``,have:!0},{id:`n299`,name:`בדין בייבי 2 ליטר`,cat:`A04`,loc:``,have:!0,barcode:`7290000341071`},{id:`n300`,name:`לנור כדוריות ריח זהב 270 גרם`,cat:`A04`,loc:``,have:!0,barcode:`8700216708500`},{id:`n301`,name:`לנור כדוריות ריח ספרינג 270 גרם`,cat:`A04`,loc:``,have:!0,barcode:`8700216708388`},{id:`n302`,name:`לנור כדוריות ריח פרש 150 גרם`,cat:`A04`,loc:``,have:!0,barcode:`8700216732673`},{id:`n303`,name:`לנור כדוריות ריח פרש 270 גרם`,cat:`A04`,loc:``,have:!0,barcode:`8700216708623`},{id:`n304`,name:`Downy Laundry 2.2 L PHC`,cat:`A04`,loc:``,have:!0},{id:`n305`,name:`בדין מרכך כביסה אקסטרא 960 מ״ל`,cat:`A04`,loc:``,have:!0,barcode:`7290116536279 / 7290116536316 / 7290116536927`},{id:`n306`,name:`Downy Zero 2.2 L`,cat:`A04`,loc:``,have:!0},{id:`n307`,name:`Downy gel 1.9 L`,cat:`A04`,loc:``,have:!0},{id:`n308`,name:`קלין מבשם כביסה לעור עדין בתרסיס 750 מ"ל`,cat:`A04`,loc:``,have:!0,barcode:`7290011920777`},{id:`n309`,name:`אריאל קפסולות All in 1 צבעוני 33 יח'`,cat:`A04`,loc:``,have:!0,barcode:`8700216803557`},{id:`n310`,name:`נוזל מרוכז לכביסה 4 ליטר`,cat:`A04`,loc:``,have:!0,barcode:`7290018899816`},{id:`n311`,name:`קלין מסיר כתמים 750 מ"ל`,cat:`A04`,loc:``,have:!0,barcode:`7290011920722`},{id:`n312`,name:`סנו אוקסיג'ן 3 ליטר`,cat:`A04`,loc:``,have:!0,barcode:`7290013268891`},{id:`n313`,name:`סנו אוקסיג'ן מסיר כתמים מרסס 750`,cat:`A04`,loc:``,have:!0,barcode:`7290005430602`},{id:`n314`,name:`שייני אטבי כביסה ג'וי צבעוניים 50 יח'`,cat:`A04`,loc:``,have:!0,barcode:`7290016387841`},{id:`n315`,name:`דזיטול נוזל מחטא בגדים בכביסה 1.5 ליטר`,cat:`A04`,loc:``,have:!0,barcode:`3045206360807`},{id:`n316`,name:`קלין אבקת כביסה ברבורים 1.25 ק"ג`,cat:`A04`,loc:``,have:!0,barcode:`7290012117091`},{id:`n317`,name:`פרסיל גל קולור 2.5 ליטר`,cat:`A04`,loc:``,have:!0,barcode:`7290016509809`},{id:`n318`,name:`קלין מרכך כביסה מרוכז כחול 1 ליטר`,cat:`A04`,loc:``,have:!0,barcode:`7290011920906`},{id:`n319`,name:`פרסיל גל ירוק 2.5 ליטר`,cat:`A04`,loc:``,have:!0,barcode:`7290016509786`},{id:`n320`,name:`בדין דפים למייבש- כחול 40 יח׳`,cat:`A04`,loc:``,have:!0,barcode:`7290116531779`},{id:`n321`,name:`קלין משחת כלים 3.5 ק"ג`,cat:`A03`,loc:``,have:!0,barcode:`7290006936059`},{id:`n322`,name:`קלין כריות יפניות 6 יח'`,cat:`A09`,loc:``,have:!0,barcode:`7290011920098`},{id:`n323`,name:`שייני ספוג הפלא 6 יח'`,cat:`A09`,loc:``,have:!0,barcode:`7290000599946`},{id:`n324`,name:`קלין EXTRA 12 נוזל להדחת כלים ידנית 4 ק"ג`,cat:`A03`,loc:``,have:!0,barcode:`7290013809209`},{id:`n325`,name:`קלין נוזל כלים בניחוח תפוח 750 מ"ל`,cat:`A03`,loc:``,have:!0,barcode:`7290012545788`},{id:`n326`,name:`קלין נוזל כלים בניחוח לימון 750 מ"ל`,cat:`A03`,loc:``,have:!0,barcode:`7290012545771`},{id:`n327`,name:`קלין כריות קרצוף 3 יח'`,cat:`A09`,loc:``,have:!0,barcode:`7290011920128`},{id:`n328`,name:`ספוג הפלא קוביות`,cat:`A09`,loc:``,have:!0,barcode:`7290017969152`},{id:`n329`,name:`סקוטש ברייט צר אדום`,cat:`A09`,loc:``,have:!0},{id:`n330`,name:`דילוקס מגבת הפלא המתכלה 800 גרם`,cat:`A09`,loc:``,have:!0,barcode:`7290017044095`},{id:`n331`,name:`שייני ממרקות ברזל 50 גרם 12 יח'`,cat:`A09`,loc:``,have:!0,barcode:`7290012931437`},{id:`n332`,name:`שייני ממרקות ברזל 30 גרם 2 יח'`,cat:`A09`,loc:``,have:!0,barcode:`7290010711666`},{id:`n333`,name:`נופר מטליות רב שימושיות בגליל 40 יח'`,cat:`A09`,loc:``,have:!0,barcode:`7290017521329`},{id:`n334`,name:`סומו כרית יפנית 3 יח'`,cat:`A09`,loc:``,have:!0,barcode:`7290015753531`},{id:`n335`,name:`3 כריות ברזל לקרצוף חזק`,cat:`A09`,loc:``,have:!0,barcode:`7290012931611`},{id:`n336`,name:`קלין מטליות רב שימושיות 9 יח'`,cat:`A09`,loc:``,have:!0,barcode:`7290011920036`},{id:`n337`,name:`שייני כפפות אלוורה מידה S`,cat:`A09`,loc:``,have:!0,barcode:`6935673035612`},{id:`n338`,name:`צמר פלדה 3 ק"ג`,cat:`A09`,loc:``,have:!0},{id:`n339`,name:`שייני - גליל מטליות מיקרופייבר Daily Clean)30 יח׳)`,cat:`A09`,loc:``,have:!0,barcode:`7290020173027`},{id:`n340`,name:`מטליות 9 יח׳ פרימיום`,cat:`A09`,loc:``,have:!0,barcode:`7290016387353`},{id:`n341`,name:`קלין מטלית מיקרופייבר 30X30 ס"מ`,cat:`A09`,loc:``,have:!0,barcode:`7290011920067`},{id:`n342`,name:`נופר מטליות מיקרופייבר בגליל 30 יח'`,cat:`A09`,loc:``,have:!0,barcode:`7290020099280`},{id:`n343`,name:`קלין EXTRA 18 נוזל להדחת כלים ידנית 4 ק"ג`,cat:`A03`,loc:``,have:!0,barcode:`7290013809308`},{id:`n344`,name:`פיניש פאוורבול טבליות למדיח קלאסי 72 יח'`,cat:`A03`,loc:``,have:!0,barcode:`7290112005953`},{id:`n345`,name:`פיניש הברקה 800 מ״ל`,cat:`A03`,loc:``,have:!0,barcode:`7290101865261`},{id:`n346`,name:`קלין נוזל לניקוי כלים בניחוח תפוח עם משאבה 850 מ"ל`,cat:`A03`,loc:``,have:!0,barcode:`7290011097141`},{id:`n347`,name:`קלין נוזל לניקוי כלים בניחוח לימון עם משאבה 850 מ"ל`,cat:`A03`,loc:``,have:!0,barcode:`7290011097134`},{id:`n348`,name:`פיניש מלח למדיח 2 ק"ג`,cat:`A03`,loc:``,have:!0,barcode:`8410104045111`},{id:`n349`,name:`פיניש קוואנטום 80 קפסולות`,cat:`A03`,loc:``,have:!0,barcode:`7290112006530`},{id:`n350`,name:`פיניש קוואנטום טבליות למדיח 15 יח'`,cat:`A03`,loc:``,have:!0,barcode:`8682539003749`},{id:`n351`,name:`דבדוב מגבונים לחים לתינוק 72 יח'`,cat:`B09`,loc:``,have:!0,barcode:`7290010829477`},{id:`n352`,name:`מגבוני האגיס דיילי קר לא מבושם 4*56`,cat:`B09`,loc:``,have:!0,barcode:`7290000195537`},{id:`n353`,name:`מגבונים ללא בישום 64 יחדידות ארוז 4`,cat:`B09`,loc:``,have:!0,barcode:`7290014855458`},{id:`n354`,name:`האגיס אקסטרה קר מידה 2 42 יח`,cat:`B09`,loc:``,have:!0,barcode:`7290000191225`},{id:`n355`,name:`האגיס פרידום דריי חיתולים שלב +5 28 יח`,cat:`B09`,loc:``,have:!0,barcode:`7290111346538`},{id:`n356`,name:`האגיס משטחי החתלה`,cat:`B09`,loc:``,have:!0,barcode:`7290000194288`},{id:`n357`,name:`מגבונים עם בישום 64 יח׳ ארוז 4`,cat:`B09`,loc:``,have:!0,barcode:`7290111344206`},{id:`n358`,name:`האגיס פרידום דריי שלב 4+ 36יח`,cat:`B09`,loc:``,have:!0,barcode:`7290000197463`},{id:`n359`,name:`האגיס פרידום פלוס שלב 6 27 יח`,cat:`B09`,loc:``,have:!0,barcode:`7290000197678`},{id:`n360`,name:`דילוקס מטליות לחות לרצפה בריח בית מלון 10 יח'`,cat:`A09`,loc:``,have:!0,barcode:`693493259774`},{id:`n361`,name:`האגיס פרידום דריי שלב 5 32יח`,cat:`B09`,loc:``,have:!0,barcode:`7290000197548`},{id:`n362`,name:`פמפרס פרימיום מידה5 24יח`,cat:`B09`,loc:``,have:!0,barcode:`8700216891103`},{id:`n363`,name:`משטחי החתלה מיקי מיני 10 יח`,cat:`B09`,loc:``,have:!0,barcode:`7291025370763`},{id:`n364`,name:`שמן תינוקות`,cat:`B09`,loc:``,have:!0,barcode:`3574669909204`},{id:`n365`,name:`דילוקס רביעיית מגבונים לחים לתינוק 72 יח'`,cat:`B09`,loc:``,have:!0,barcode:`7290017044668`},{id:`n366`,name:`מגבת בריכה Welspun Rainbow 68X130 ס"מ`,cat:`A09`,loc:``,have:!0},{id:`n367`,name:`שייני פח שובך לבן 50 ליטר`,cat:`A09`,loc:``,have:!0,barcode:`7290016387452`},{id:`n368`,name:`מגבת פנים Welspun Soft 50X70 ס"מ`,cat:`A09`,loc:``,have:!0},{id:`n369`,name:`פח שחור עם מכסה 60 ליטר`,cat:`A09`,loc:``,have:!0},{id:`n370`,name:`מגבת רחצה Welspun Elite 98X140 ס"מ`,cat:`A09`,loc:``,have:!0},{id:`n371`,name:`מגב קלינג CLING עם תפסן (40 ס"מ)`,cat:`A09`,loc:``,have:!0,barcode:`7290017682617`},{id:`n372`,name:`מגבת רחצה Welspun Soft 68X140 ס"מ`,cat:`A09`,loc:``,have:!0},{id:`n373`,name:`יעה יפני עם מקל וגומי בקצה`,cat:`A09`,loc:``,have:!0},{id:`n374`,name:`מגבת ידיים Welspun Soft 30X30 ס"מ`,cat:`A09`,loc:``,have:!0},{id:`n375`,name:`מטאטא כביש`,cat:`A09`,loc:``,have:!0},{id:`n376`,name:`דלי שחור 10 ליטר`,cat:`A09`,loc:``,have:!0},{id:`n377`,name:`מגב אלומיניום ללא הברגה - 40 ס"מ`,cat:`A09`,loc:``,have:!0},{id:`n378`,name:`ר. שמאי מגב להב רחב מסיליקון + תופסן נעילה 55 ס"מ`,cat:`A09`,loc:``,have:!0,barcode:`7290018935705`},{id:`n379`,name:`מגב פלסטיק עם הברגה - 40 ס"מ`,cat:`A09`,loc:``,have:!0},{id:`n380`,name:`מגב קלינג CLING עם תפסן (50 ס"מ)`,cat:`A09`,loc:``,have:!0,barcode:`7290017682624`},{id:`n381`,name:`מגב קליפס מילניום 60 ס"מ`,cat:`A09`,loc:``,have:!0,barcode:`7290018204436`},{id:`n382`,name:`מגב אלומיניום ללא הברגה - 60 ס"מ`,cat:`A09`,loc:``,have:!0},{id:`n383`,name:`מקל עץ 1.5 מטר עם הברגה`,cat:`A09`,loc:``,have:!0},{id:`n384`,name:`3 מטליות רב שימושיות Classic`,cat:`A09`,loc:``,have:!0,barcode:`7290000599304`},{id:`n385`,name:`מטאטא סינטטי`,cat:`A09`,loc:``,have:!0},{id:`n386`,name:`דילוקס מטליות לחות לרצפה בדלי 50 יח'`,cat:`A09`,loc:``,have:!0,barcode:`7290017044262`},{id:`n387`,name:`ניקול מטליות רצפה 3 יח׳`,cat:`A09`,loc:``,have:!0,barcode:`7290000193076`},{id:`n388`,name:`שייני סחבות כותנה לבנות לרצפה 2 יח'`,cat:`A09`,loc:``,have:!0,barcode:`7290000599144`},{id:`n389`,name:`קלין מטלית מיקרופייבר לרצפה 80X50 ס"מ`,cat:`A09`,loc:``,have:!0,barcode:`7290011920074`},{id:`n390`,name:`קלין מנקה רצפות דוחה חרקים 2 ליטר`,cat:`A01`,loc:``,have:!0,barcode:`7290011920371`},{id:`n391`,name:`מילוי לדלי מגבונים`,cat:`A05`,loc:``,have:!0},{id:`n392`,name:`קלין לובן מגבוני חיטוי 50 יח'`,cat:`A05`,loc:``,have:!0,barcode:`7290013809902`},{id:`n393`,name:`קלין מנקה הכל מגבונים לניקוי כללי 99.9% 50 יח'`,cat:`A05`,loc:``,have:!0,barcode:`7290011920920`},{id:`n394`,name:`קלין מחטא הכל מגבונים לניקוי וחיטוי 99.9% בדלי 400 יח'`,cat:`A05`,loc:``,have:!0,barcode:`7290018063330`},{id:`n395`,name:`מגבוני נייר טואלט -נופר`,cat:`A05`,loc:``,have:!0,barcode:`7290111341984`},{id:`n396`,name:`נופר מגבוני נייר טואלט לח 3 יח'`,cat:`A05`,loc:``,have:!0,barcode:`7290018693834`},{id:`n397`,name:`נוזל רצפות לשואב רובוטי`,cat:`A01`,loc:``,have:!0,barcode:`7290019712428`},{id:`n398`,name:`קלין מנקה רצפות מרכך ורוד 2 ליטר`,cat:`A01`,loc:``,have:!0,barcode:`7290018899625`},{id:`n399`,name:`קלין מבריק ומבשם רצפות סגול 2 ליטר`,cat:`A01`,loc:``,have:!0,barcode:`7290011097103`},{id:`n400`,name:`קלין מנקה רצפות מרכך כחול 2 ליטר`,cat:`A01`,loc:``,have:!0,barcode:`7290018899632`},{id:`n401`,name:`קלין סופר ווקס 4 ליטר`,cat:`A01`,loc:``,have:!0,barcode:`7290011097400`},{id:`n402`,name:`קלין EXTRA 602 נוזל לניקוי רצפות 4 ק"ג`,cat:`A01`,loc:``,have:!0,barcode:`7290013809193`},{id:`n403`,name:`קלין EXTRA 601 נוזל לניקוי רצפות 4 ק"ג`,cat:`A01`,loc:``,have:!0,barcode:`7290013809629`},{id:`n404`,name:`קלין מנקה רצפות בניחוח גן עדן 4 ליטר`,cat:`A01`,loc:``,have:!0,barcode:`7290011920647`},{id:`n405`,name:`קלין מנקה רצפות בניחוח פרחי שדה 4 ליטר`,cat:`A01`,loc:``,have:!0,barcode:`7290011097073`},{id:`n406`,name:`קלין מנקה רצפות פריחת האביב 4 ליטר`,cat:`A01`,loc:``,have:!0,barcode:`7290011097080`},{id:`n407`,name:`קלין EXTRA 660 נוזל לניקוי חלונות ומראות 4 ק"ג`,cat:`A01`,loc:``,have:!0,barcode:`7290003954070`},{id:`n408`,name:`קלין EXTRA 660 נוזל לניקוי חלונות ומראות בתרסיס 750 מ"ל 1+1`,cat:`A01`,loc:``,have:!0,barcode:`7290003955473`},{id:`n409`,name:`קלין צמד מנקה חלונות 750 מ"ל`,cat:`A01`,loc:``,have:!0,barcode:`7290011097455`},{id:`n410`,name:`דורסל סימפלי שמניות AA`,cat:`A12`,loc:``,have:!0,barcode:`5000394002272`},{id:`n411`,name:`ורטא סוללת אלקליין 10 יח׳`,cat:`A12`,loc:``,have:!0,barcode:`4008496884896`},{id:`n412`,name:`קלין נרית בשקית 50 יח'`,cat:`A12`,loc:``,have:!0,barcode:`7290013809117`},{id:`n413`,name:`סוללות אלקליין AA 1.5V 4 יח'`,cat:`A12`,loc:``,have:!0,barcode:`7290018608692`},{id:`n414`,name:`סוללות אלקליין AAA 1.5V 4 יח'`,cat:`A12`,loc:``,have:!0,barcode:`7290018608708`},{id:`n415`,name:`נרות חימום כ-8 שעות בפלסטיק 30 יח׳-חזק`,cat:`A12`,loc:``,have:!0,barcode:`7290019375555`},{id:`n416`,name:`סוללה מארז מיקס AA ארוז 8 יח׳ + AAA ארוז 4 יח׳ 1.5V אלקליין`,cat:`A12`,loc:``,have:!0,barcode:`7290019375234`},{id:`n417`,name:`נרות חימום בפלסטיק 40 יח׳ 4 שעות -חזק`,cat:`A12`,loc:``,have:!0,barcode:`7290019375548`},{id:`n418`,name:`נרות חימום כ-8 שעות בפח 30 יח׳- חזק`,cat:`A12`,loc:``,have:!0,barcode:`7290019375562`},{id:`n419`,name:`מנורה נר נשמה בכוס 48 שעות`,cat:`A12`,loc:``,have:!0,barcode:`7290002128946`},{id:`n420`,name:`מנורה נר נשמה בכוס 72 שעות`,cat:`A12`,loc:``,have:!0,barcode:`7290002128762`},{id:`n421`,name:`נר זיכרון 9 ימים יחידה`,cat:`A12`,loc:``,have:!0,barcode:`44164369962`},{id:`n422`,name:`מנורה נר נשמה בפחית 24 שעות`,cat:`A12`,loc:``,have:!0,barcode:`7290019627692 / 7290015008020`},{id:`n423`,name:`קלין מנקה הכל תרסיס 750 מ"ל`,cat:`A01`,loc:``,have:!0,barcode:`7290011097431`},{id:`n424`,name:`מג'יק תרסיס מבריק נירוסטה 500 מ"ל`,cat:`A01`,loc:``,have:!0,barcode:`7290016601886`},{id:`n425`,name:`ז-אפס 3 תרסיס קוטל תיקנים 630 מ"ל`,cat:`A11`,loc:``,have:!0,barcode:`7290020188694`},{id:`n426`,name:`קלין C-7 נוזל ניקוי כללי רב תכליתי 1 ליטר`,cat:`A01`,loc:``,have:!0,barcode:`7290013809643`},{id:`n427`,name:`קלין מנקה הכל 4 ליטר`,cat:`A01`,loc:``,have:!0,barcode:`7290011097202`},{id:`n428`,name:`נובו תחליב דוחה יתושים רול און 70 מ"ל`,cat:`A11`,loc:``,have:!0,barcode:`7290017637303`},{id:`n429`,name:`קלין נוזל לבישום וטיהור בניחוח אקזוטי 1 ליטר`,cat:`A01`,loc:``,have:!0,barcode:`7290013809766`},{id:`n430`,name:`קלין מסיר שומנים קשים תרסיס 750 מ"ל`,cat:`A01`,loc:``,have:!0,barcode:`7290011097158`},{id:`n431`,name:`ז-אפס 4 תרסיס קוטל יתושים, זבובים וחרקים מעופפים 630 מ"ל`,cat:`A11`,loc:``,have:!0,barcode:`7290020188700`},{id:`n432`,name:`קלין נוזל לבישום וטיהור בניחוח בזוקה 1 ליטר`,cat:`A01`,loc:``,have:!0,barcode:`7290003954933`},{id:`n433`,name:`קלין נוזל לבישום וטיהור בניחוח ים 1 ליטר`,cat:`A01`,loc:``,have:!0,barcode:`7290006404138`},{id:`n434`,name:`סנומט 30 טבליות`,cat:`A11`,loc:``,have:!0,barcode:`7290000288291`},{id:`n435`,name:`קיי 300 תרסיס משמיד זוחלים`,cat:`A11`,loc:``,have:!0,barcode:`7290000288352`},{id:`n436`,name:`יוניק סכין מהודר שקוף 50 יח'`,cat:`A06`,loc:``,have:!0},{id:`n437`,name:`סכין שקוף ארוז 50 יח׳ סדרה 4`,cat:`A06`,loc:``,have:!0,barcode:`7290015008679`},{id:`n438`,name:`דיימונד סט צלחות פנינים שקוף עם פס זהב 8+8`,cat:`A06`,loc:``,have:!0,barcode:`761742484151`},{id:`n439`,name:`דיימונד סט צלחות פנינים שקוף עם פס כסף 8+8`,cat:`A06`,loc:``,have:!0,barcode:`761742484168`},{id:`n440`,name:`קערה סוהו קרם 3 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290110289195`},{id:`n441`,name:`אירוחית מארז מזלגות 100 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290017592671`},{id:`n442`,name:`כפות צבעוני 192 יח׳`,cat:`A06`,loc:``,have:!0,barcode:`7291025295653`},{id:`n443`,name:`מזלג דיימונד איכותי`,cat:`A06`,loc:``,have:!0},{id:`n444`,name:`דיימונד מארז כפות שקופות 50 יח'`,cat:`A06`,loc:``,have:!0,barcode:`761742484069`},{id:`n445`,name:`דיימונד סט צלחות פנינים לבן עם פס כסף 8+8`,cat:`A06`,loc:``,have:!0,barcode:`726529122688`},{id:`n446`,name:`ליפתניה שמנת`,cat:`A06`,loc:``,have:!0},{id:`n447`,name:`הפי מזלגות קשיחים שקופים 50 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290014274303`},{id:`n448`,name:`הפי כפות קשוחות שקופות 50 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290001716472`},{id:`n449`,name:`סכין דיימונד איכותי`,cat:`A06`,loc:``,have:!0},{id:`n450`,name:`דיימונד סט צלחות פנינים לבן עם פס זהב 8+8`,cat:`A06`,loc:``,have:!0,barcode:`726529122749`},{id:`n451`,name:`צלחות גדולות שמנת`,cat:`A06`,loc:``,have:!0},{id:`n452`,name:`קיסמי שיניים במלחיה עגולה (300 יח׳)`,cat:`A06`,loc:``,have:!0,barcode:`7290014945418 / 7290015008525`},{id:`n453`,name:`דיימונד מארז כפיות שקופות 50 יח'`,cat:`A06`,loc:``,have:!0,barcode:`761742484052`},{id:`n454`,name:`דיימונד סט צלחות פנינים נצנץ עם פס זהב 8+8`,cat:`A06`,loc:``,have:!0,barcode:`761742484137`},{id:`n455`,name:`אירוחית מארז כפיות 100 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290017592725`},{id:`n456`,name:`דיימונד סט צלחות פנינים נצנץ עם פס כסף 8+8`,cat:`A06`,loc:``,have:!0,barcode:`761742484175`},{id:`n457`,name:`מזלגות איכותיות קרם 120 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7291025295646`},{id:`n458`,name:`קערה סוהו לבן 3 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290115955576`},{id:`n459`,name:`מגש וינטג' אובלי גדול נצנץ זהב 3 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290003586509`},{id:`n460`,name:`כפות הגשה וינטג' לבן 2 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290110288075`},{id:`n461`,name:`צלחות קטנות שמנת`,cat:`A06`,loc:``,have:!0},{id:`n462`,name:`מגש וינטג' אובלי גדול שקוף 3 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290110281090`},{id:`n463`,name:`חוויה סט צלחות וינטג' זהב`,cat:`A06`,loc:``,have:!0,barcode:`684646619392`},{id:`n464`,name:`חוויה סט צלחות וינטג' כסף`,cat:`A06`,loc:``,have:!0,barcode:`684646619385`},{id:`n465`,name:`דיימונד סט צלחות וינטג' קרם`,cat:`A06`,loc:``,have:!0,barcode:`761742484427`},{id:`n466`,name:`חוויה סט צלחות וינטג' לבן`,cat:`A06`,loc:``,have:!0,barcode:`761742026207`},{id:`n467`,name:`חוויה סט צלחות וינטג' קרם`,cat:`A06`,loc:``,have:!0,barcode:`684646619378`},{id:`n468`,name:`מגש וינטג' אובלי עמוק נצנץ זהב 3 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290003586516`},{id:`n469`,name:`מגש וינטג' אובלי עמוק קרם 3 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290016212617`},{id:`n470`,name:`צלחות 9' 1 קילו PP גדולות 66 יח׳ לבן`,cat:`A06`,loc:``,have:!0,barcode:`7290017969787`},{id:`n471`,name:`כפות הגשה וינטג' נצנץ זהב 2 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290110286118`},{id:`n472`,name:`כפות הגשה וינטג' נצנץ כסף 2 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290110286101`},{id:`n473`,name:`כפות הגשה וינטג' קרם 2 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290110288068`},{id:`n474`,name:`מגש וינטג' אובלי עמוק שקוף 3 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290110281106`},{id:`n475`,name:`צלחות קטנות 581 לבן 50 יח'`,cat:`A06`,loc:``,have:!0},{id:`n476`,name:`סט מזלגות מהודר וינטג' נצנץ זהב 10 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290110286033`},{id:`n477`,name:`סט כפות מהודר וינטג' נצנץ זהב 10 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290110286071`},{id:`n478`,name:`כפות הגשה וינטג' שקוף 2 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290110280833`},{id:`n479`,name:`מגש וינטג' אובלי גדול קרם 3 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290016212600`},{id:`n480`,name:`צלחות קטנות 276 לבן 50 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290019265818`},{id:`n481`,name:`סט צלחות וינטג זהב`,cat:`A06`,loc:``,have:!0},{id:`n482`,name:`סט צלחות וינטג כסף`,cat:`A06`,loc:``,have:!0},{id:`n483`,name:`ריינבו בייסיקס צלחות גדולות כסף 75 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290019265139`},{id:`n484`,name:`צלחות גדולות PS לבן 1 ק"ג 66 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290016102819`},{id:`n485`,name:`קטלוג צלחות גדולות איכותיות לבן 100 יח'`,cat:`A06`,loc:``,have:!0,barcode:`693493235020`},{id:`n486`,name:`לפתניות שקופות קריסטל 25 יח׳`,cat:`A06`,loc:``,have:!0,barcode:`7290016102727 / 7290017969091`},{id:`n487`,name:`דיימונד סט צלחות ספירלה שקוף עם מסגרת זהב 8+8`,cat:`A06`,loc:``,have:!0,barcode:`726529122930`},{id:`n488`,name:`דיימונד סט צלחות ספירלה`,cat:`A06`,loc:``,have:!0,barcode:`761742026580`},{id:`n489`,name:`מגש אובלי עמוק שקופות קריסטל 12 יח׳`,cat:`A06`,loc:``,have:!0,barcode:`7290020253996`},{id:`n490`,name:`קטלוג צלחות קטנות לבן 100 יח'`,cat:`A06`,loc:``,have:!0,barcode:`693493235037`},{id:`n491`,name:`מגש אובלי שקופות קריסטל 12 יח׳`,cat:`A06`,loc:``,have:!0,barcode:`7290018935972`},{id:`n492`,name:`מרקיות שקופות קריסטל 25 יח׳`,cat:`A06`,loc:``,have:!0,barcode:`7290016102710`},{id:`n493`,name:`צלחות גדולות לבן 50 יח'`,cat:`A06`,loc:``,have:!0,barcode:`5202287008020`},{id:`n494`,name:`קטלוג צלחות גדולות איכותיות לבן 50 יח'`,cat:`A06`,loc:``,have:!0,barcode:`693493235792`},{id:`n495`,name:`צלחות קטן שקופות קריסטל 25 יח׳`,cat:`A06`,loc:``,have:!0,barcode:`7290016102703`},{id:`n496`,name:`צלחות גדול שקופות קריסטל 25 יח׳`,cat:`A06`,loc:``,have:!0,barcode:`7290016102697`},{id:`n497`,name:`פטל קסרול שקוף ופס זהב 6 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290121244077`},{id:`n498`,name:`פטל קסרול לבן ופס זהב 6 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290121244053`},{id:`n499`,name:`פטל קסרול קרם ופס זהב 6 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290121244060`},{id:`n500`,name:`פטל מרקיה שקוף נצנץ זהב ופס זהב 10 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290121244121`},{id:`n501`,name:`צלחות ענק שקופות קריסטל 25 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290016102680`},{id:`n502`,name:`מגש אובלי עמוק צבעוני לבן 12 יח׳`,cat:`A06`,loc:``,have:!0,barcode:`7290016102758`},{id:`n503`,name:`קעריות אובלי שקופות קריסטל 25 יח׳`,cat:`A06`,loc:``,have:!0,barcode:`7290016102734 / 7290017969107`},{id:`n504`,name:`צלחות עמוקות למרק קרם 100 יח'`,cat:`A06`,loc:``,have:!0,barcode:`693493235648`},{id:`n505`,name:`קטלוג מרקיות לבן 100 יח'`,cat:`A06`,loc:``,have:!0,barcode:`693493235686`},{id:`n506`,name:`קטלוג קערות אובליות לבן 100 יח'`,cat:`A06`,loc:``,have:!0,barcode:`724133286604`},{id:`n507`,name:`מרקיות 25 יח׳ PP אקו`,cat:`A06`,loc:``,have:!0,barcode:`7290017969084`},{id:`n508`,name:`קטלוג מרקיות לבן 25 יח'`,cat:`A06`,loc:``,have:!0,barcode:`6934932069832`},{id:`n509`,name:`קינוחית פרח שקופה 20 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290016102413`},{id:`n510`,name:`פטל מרקיה שקוף ופס זהב 10 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290121244114`},{id:`n511`,name:`מגש אובלי צבעוני 25 יח׳ לבן`,cat:`A06`,loc:``,have:!0,barcode:`7290011431426`},{id:`n512`,name:`קלין מטהר אוויר אוקיינוס 300 מ"ל`,cat:`A10`,loc:``,have:!0,barcode:`7290013809018`},{id:`n513`,name:`קלין מטהר אוויר לימון ליים 300 מ"ל`,cat:`A10`,loc:``,have:!0,barcode:`7290013809001`},{id:`n514`,name:`איירוויק מקלות ריחניים בניחוח כביסה 30 מ״ל`,cat:`A10`,loc:``,have:!0,barcode:`5011417547885`},{id:`n515`,name:`סלטיות גדולות צבעוני לבן 10 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290016898279`},{id:`n516`,name:`יעקובי מטהר אוויר משב הכותנה`,cat:`A10`,loc:``,have:!0,barcode:`8697659225186`},{id:`n517`,name:`קטלוג קערות אובליות קרם 100 יח'`,cat:`A06`,loc:``,have:!0,barcode:`693493235563`},{id:`n518`,name:`שייני מבשם אוויר ובדים לבנדר 250 מ"ל`,cat:`A10`,loc:``,have:!0,barcode:`7290017682983`},{id:`n519`,name:`סנו מיסט מפיץ ריח חשמלי מטהר אוויר מכשיר לבן`,cat:`A10`,loc:``,have:!0,barcode:`7290108358674`},{id:`n520`,name:`סנו מיסט מפיץ ריח חשמלי מטהר אוויר מכשיר שחור`,cat:`A10`,loc:``,have:!0,barcode:`7290108356434`},{id:`n521`,name:`מיכל מלבני 2 ק' ארוז שלשות`,cat:`A06`,loc:``,have:!0,barcode:`7290011431587`},{id:`n522`,name:`כוסיות ליקר מרובעות 20 יח׳`,cat:`A06`,loc:``,have:!0,barcode:`7290015008365`},{id:`n523`,name:`מיכל מלבני 1 ק' ארוז שלשות`,cat:`A06`,loc:``,have:!0,barcode:`7290011431532`},{id:`n524`,name:`כוס איכותית 180 מ"ל בשרוול 100 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290015008273`},{id:`n525`,name:`קופסת פלסטיק עם מכסה 1 ק"ג`,cat:`A06`,loc:``,have:!0},{id:`n526`,name:`קופסת פלסטיק עם מכסה 2 ק"ג`,cat:`A06`,loc:``,have:!0},{id:`n527`,name:`כוס בירה 400 מ"ל בשרוול 50 יח'`,cat:`A06`,loc:``,have:!0,barcode:`5202287005098`},{id:`n528`,name:`מיכל מרובע 3 ק' ארוז זוגות`,cat:`A06`,loc:``,have:!0,barcode:`7290011431570`},{id:`n529`,name:`כוס נטורל 330 מ"ל בשרוול 40 יח'`,cat:`A06`,loc:``,have:!0,barcode:`835811001652`},{id:`n530`,name:`כוסות פלסטיק 220cc יהלומים 75 יח׳`,cat:`A06`,loc:``,have:!0,barcode:`7290020130501`},{id:`n531`,name:`כוסות לונג 300 מ"ל בשרוול 10 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290017969817`},{id:`n532`,name:`גביע 1/2 אמריקאי ארוז 6`,cat:`A06`,loc:``,have:!0,barcode:`7290106098282`},{id:`n533`,name:`גביע 1/4 אמריקאי ארוז 8`,cat:`A06`,loc:``,have:!0,barcode:`7290016102796`},{id:`n534`,name:`שרוול מיכסים לגביע 50 יח'`,cat:`A06`,loc:``,have:!0},{id:`n535`,name:`גביע 270cc מארז ג'מבו 30 יח׳ + מכסה PP`,cat:`A06`,loc:``,have:!0,barcode:`7290020253798`},{id:`n536`,name:`גביע 500cc מארז ג'מבו 30 יח׳ + מכסה PP`,cat:`A06`,loc:``,have:!0,barcode:`7290020253804`},{id:`n537`,name:`שרוול קוקוטים 100 סמ"ק 100 יח'`,cat:`A06`,loc:``,have:!0},{id:`n538`,name:`כוס נטורל 500 סמ"ק בשרוול 50 יח'`,cat:`A06`,loc:``,have:!0},{id:`n539`,name:`גביע 1000cc מארז ג'מבו 20 יח׳ + מכסה PP`,cat:`A06`,loc:``,have:!0,barcode:`7290020253828`},{id:`n540`,name:`גביע 180cc מארז ג'מבו 30 יח׳ + מכסה PP`,cat:`A06`,loc:``,have:!0,barcode:`7290020253781`},{id:`n541`,name:`שרוול גביעים 1000 סמ"ק 25 יח'`,cat:`A06`,loc:``,have:!0},{id:`n542`,name:`גביע קילו אמריקאי ארוז 4`,cat:`A06`,loc:``,have:!0,barcode:`7290016102802`},{id:`n543`,name:`סט מרקיות אייס שקוף ונצנץ זהב 10 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290118636717`},{id:`n544`,name:`גביע PP 500 סמ"ק בשרוול 50 יח'`,cat:`A06`,loc:``,have:!0},{id:`n545`,name:`סט כפות מהודר אייס נצנץ זהב 10 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290121240451`},{id:`n546`,name:`גביע שקוף 240 סמ"ק בשרוול 50 יח'`,cat:`A06`,loc:``,have:!0},{id:`n547`,name:`סט מזלגות מהודר אייס נצנץ זהב 10 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290121240413`},{id:`n548`,name:`סט סכינים מהודר אייס נצנץ זהב 10 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290121240376`},{id:`n549`,name:`סט סכינים מהודר אייס נצנץ כסף 10 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290121240383`},{id:`n550`,name:`סט כפות מהודר אייס נצנץ כסף 10 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290121240468`},{id:`n551`,name:`קסרול אייס שקוף נצנץ זהב פס זהב 6 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290118636670`},{id:`n552`,name:`קסרול אייס שקוף נצנץ כסף ופס 6 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290118636687`},{id:`n553`,name:`סט מזלגות מהודר אייס נצנץ כסף 10 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290121240420`},{id:`n554`,name:`סט סכינים מהודר קלאסיק נצנץ כסף 10 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290018935392`},{id:`n555`,name:`סט כפות מהודר קלאסיק נצנץ כסף 10 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290018935408`},{id:`n556`,name:`סט מזלגות מהודר קלאסיק נצנץ כסף 10 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290018935385`},{id:`n557`,name:`קלין TOP סבון נוזלי ורוד 4 ק"ג`,cat:`B02`,loc:``,have:!0,barcode:`7290013809537`},{id:`n558`,name:`כיף סבון נוזלי 1 ליטר`,cat:`B02`,loc:``,have:!0,barcode:`7290005424403 / 7290004731083 / 7290108357899`},{id:`n559`,name:`קלין TOP שמפו ריחני לשיער 4 ק"ג`,cat:`B01`,loc:``,have:!0,barcode:`7290006936042`},{id:`n560`,name:`דאב סבון מוצק 4X90 לבן`,cat:`B02`,loc:``,have:!0,barcode:`8720181201332`},{id:`n561`,name:`פלמוליב סבון ידיים אקווריום 300 מ"ל`,cat:`B02`,loc:``,have:!0,barcode:`8003520013040`},{id:`n562`,name:`פלמוליב סבון מוצק קלאסי זיתים 90 גרם 4 יח'`,cat:`B02`,loc:``,have:!0,barcode:`8714789703015`},{id:`n563`,name:`כיף שלישייה סבון נוזלי 3X צבעוני`,cat:`B02`,loc:``,have:!0,barcode:`7290004731472`},{id:`n564`,name:`קרמה מן שמפו וג'ל רחצה מנטה 700 מ״ל`,cat:`B02`,loc:``,have:!0,barcode:`7290012117428`},{id:`n565`,name:`קלין מסיר עובש תרסיס 750 מ"ל`,cat:`A02`,loc:``,have:!0,barcode:`7290015484305`},{id:`n566`,name:`דאב סבון מוצק 4X90 קלאסי`,cat:`B02`,loc:``,have:!0,barcode:`8720182256850`},{id:`n567`,name:`אקס ג'ל רחצה אפולו 400 מ"ל`,cat:`B02`,loc:``,have:!0,barcode:`8711700796712`},{id:`n568`,name:`אקס ג'ל רחצה בלאק 400 מ"ל`,cat:`B02`,loc:``,have:!0,barcode:`8710447284117`},{id:`n569`,name:`קלין מנקה ומחטא אסלות לימון 750 מ"ל`,cat:`A02`,loc:``,have:!0,barcode:`7290011097059`},{id:`n570`,name:`אלכוג'ל 500 מ״ל`,cat:`B11`,loc:``,have:!0,barcode:`7290016094695`},{id:`n571`,name:`גל הגייני אלוורה וקמומיל 100 מ״ל`,cat:`B11`,loc:``,have:!0,barcode:`7291025196578`},{id:`n572`,name:`קלין מנקה ומחטא אסלות 1 ליטר`,cat:`A02`,loc:``,have:!0,barcode:`7290011920579`},{id:`n573`,name:`כוס מרוקאית מעוטרת בשרוול`,cat:`A06`,loc:``,have:!0,barcode:`724133284693`},{id:`n574`,name:`כוס נייר לשתייה חמה 240 מ"ל בשרוול 50 יח'`,cat:`A06`,loc:``,have:!0,barcode:`7290012545474`},{id:`n575`,name:`כוס נייר 120 מ"ל לשתייה חמה בשרוול 50 יח'`,cat:`A06`,loc:``,have:!0},{id:`n576`,name:`כוס נייר לשתייה חמה 350 מ"ל בשרוול 50 יח'`,cat:`A06`,loc:``,have:!0},{id:`n577`,name:`כוסות יהלום PET שקוף 40 יח׳`,cat:`A06`,loc:``,have:!0,barcode:`7290018204276`},{id:`n578`,name:`כוס פלסטיק לשתייה קרה שקופה 180 מ"ל בשרוול 100 יח'`,cat:`A06`,loc:``,have:!0,barcode:`9720586100055`},{id:`n579`,name:`כוסות יהלום קרם 40 יח׳ PP`,cat:`A06`,loc:``,have:!0,barcode:`7290018204283`},{id:`n580`,name:`כוסות יהלום שקוף 40 יח׳ PP`,cat:`A06`,loc:``,have:!0,barcode:`7290020130471`},{id:`n581`,name:`קטלוג כוס יהלום 260 מ"ל לשתייה קרה בשרוול 40 יח'`,cat:`A06`,loc:``,have:!0,barcode:`693493235051`},{id:`n582`,name:`קלין סבון אסלה מוצק כחול 3 יח'`,cat:`A02`,loc:``,have:!0,barcode:`7290013809063`},{id:`n583`,name:`קלין מסיר אבנית תרסיס 750 מ"ל`,cat:`A02`,loc:``,have:!0,barcode:`7290011920715`},{id:`n584`,name:`קלין חומצת מלח 1 ליטר`,cat:`A02`,loc:``,have:!0,barcode:`7290000339597`},{id:`n585`,name:`גל אסלה קלין`,cat:`A02`,loc:``,have:!0,barcode:`5010182997918`},{id:`n586`,name:`יעקבי המקציפה אבקת פלא לניקוי יסודי לאסלה 400 גרם`,cat:`A02`,loc:``,have:!0,barcode:`7290109923697`},{id:`n587`,name:`דורגול מסיר אבנית למקלחון 600 מ"ל`,cat:`A02`,loc:``,have:!0,barcode:`7290109923512`},{id:`n588`,name:`אקטיזיים מונע ריחות וסתימות 700 גרם`,cat:`A01`,loc:``,have:!0},{id:`n589`,name:`קליר רדיד אלומיניום רוחב 45 ס"מ 1.3 ק"ג`,cat:`A07`,loc:``,have:!0},{id:`n590`,name:`דיאמונד רדיד אלומיניום 30*61 מטר`,cat:`A07`,loc:``,have:!0,barcode:`7290002259664`},{id:`n591`,name:`דיאמונד רדיד אלומיניום עבה 45*7.6 מטר`,cat:`A07`,loc:``,have:!0,barcode:`7290012938405`},{id:`n592`,name:`נייר כסף קצר 2 יח'`,cat:`A07`,loc:``,have:!0,barcode:`7290015008075`},{id:`n593`,name:`רדיד אלומיניום 200 מטר`,cat:`A07`,loc:``,have:!0,barcode:`7290011431198`},{id:`n594`,name:`שקיות אשפה HD שקופות בגליל 50X50`,cat:`A08`,loc:``,have:!0},{id:`n595`,name:`חרצית שקיות אשפה LD כתומות בגליל 77X90`,cat:`A08`,loc:``,have:!0},{id:`n596`,name:`שקיות אשפה XXL שחור ניקול`,cat:`A08`,loc:``,have:!0,barcode:`7290111344527`},{id:`n597`,name:`שקית אשפה יוצאת מהאמצע`,cat:`A08`,loc:``,have:!0,barcode:`7290000295404`},{id:`n598`,name:`שקיות אשפה עם ידיות נשלפות בקלות`,cat:`A08`,loc:``,have:!0,barcode:`7290003224760`},{id:`n599`,name:`שקיות צליה 25X38 ס"מ 12 יח'`,cat:`A07`,loc:``,have:!0,barcode:`7290015008631`},{id:`n600`,name:`ניילון נצמד 100 מטר 45 ס"מ + סכין חיתוך`,cat:`A07`,loc:``,have:!0,barcode:`7290019375340`},{id:`n601`,name:`ניילון נצמד 150 מ' רוחב 30 ס"מ`,cat:`A07`,loc:``,have:!0,barcode:`7290014945739 / 7290015008136`},{id:`n602`,name:`שייני שקית ואקום L 50X70 ס"מ`,cat:`A07`,loc:``,have:!0,barcode:`7290018929414`},{id:`n603`,name:`נייר לעטיפת כריכים בקופסא 30/40 100 יח׳`,cat:`A07`,loc:``,have:!0,barcode:`7290018204672`},{id:`n604`,name:`שקיות נייר לכריכים ארוכים 12X32 50 יח'`,cat:`A07`,loc:``,have:!0,barcode:`7290020443182`},{id:`n605`,name:`ניילון כיסוי למזון עם גומי L ארוז 30 יח׳`,cat:`A07`,loc:``,have:!0,barcode:`7290019251644`},{id:`n606`,name:`ניילון כיסוי למזון עם גומי M ארוז 30 יח׳`,cat:`A07`,loc:``,have:!0,barcode:`7290019251637`},{id:`n607`,name:`סטרץ ידני 23 מיקרון 3 ק"ג טבור 300 גרם`,cat:`A07`,loc:``,have:!0},{id:`n608`,name:`סטרץ' גלגלית כחול 10 ס"מ`,cat:`A07`,loc:``,have:!0},{id:`n609`,name:`שייני - זוג ניילון נצמד 30מ' רוחב 30ס"מ`,cat:`A07`,loc:``,have:!0,barcode:`7290019627678 / 7290016102512`},{id:`n610`,name:`נייר אפייה סיליקון 33X52 (S)`,cat:`A07`,loc:``,have:!0},{id:`n611`,name:`שייני נייר אפייה 37X42 ס"מ 50 יח'`,cat:`A07`,loc:``,have:!0,barcode:`7290018213186`},{id:`n612`,name:`שייני שקית ואקום XL 80X100 ס"מ`,cat:`A07`,loc:``,have:!0,barcode:`7290018929421`},{id:`n613`,name:`ניקול שקיות זיפר מארז משולב M+L`,cat:`A07`,loc:``,have:!0,barcode:`7290111344565`},{id:`n614`,name:`שייני שקיות הקפאה רב שימושיות 25X35 ס"מ 200 יח'`,cat:`A07`,loc:``,have:!0,barcode:`7290018929803`},{id:`n615`,name:`קלין שקיות אוכל 18X25 בקופסא 300 יח'`,cat:`A07`,loc:``,have:!0,barcode:`7290011920142`},{id:`n616`,name:`תבנית אלומיניום גדולה - 270`,cat:`A07`,loc:``,have:!0},{id:`n617`,name:`ניקול שקיות מזון+ידיות קשירה א.לארג 200 יח'`,cat:`A07`,loc:``,have:!0,barcode:`7290000194837`},{id:`n618`,name:`שייני שקיות סליידר M+L 16 יח'`,cat:`A07`,loc:``,have:!0,barcode:`7290019627838`},{id:`n619`,name:`מכסה תבנית אלומיניום גדולה - 270`,cat:`A07`,loc:``,have:!0},{id:`n620`,name:`תבנית אלומיניום בינונית D90 21X32 ס"מ 5 יח'`,cat:`A07`,loc:``,have:!0,barcode:`7290113051386`},{id:`n621`,name:`סושי שקיות אוכל נקשרות א.לארג 250 יח׳`,cat:`A07`,loc:``,have:!0,barcode:`7290108353006`},{id:`n622`,name:`שקיות ריצ'רץ קטנות 18X25 ס"מ 25 יח'`,cat:`A07`,loc:``,have:!0,barcode:`7290017969466`},{id:`n623`,name:`שרוול קוקוט מאפינס`,cat:`A07`,loc:``,have:!0,barcode:`7290015562744`},{id:`n624`,name:`תבנית אלומיניום אמריקאי עמוק D1 3 יח'`,cat:`A07`,loc:``,have:!0,barcode:`7290113052017`},{id:`n625`,name:`שקיות דאבל זיפר בגדלים M ו-L (16 יח׳)`,cat:`A07`,loc:``,have:!0,barcode:`7290019627821`},{id:`n626`,name:`תבנית אלומיניום בינונית - 398`,cat:`A07`,loc:``,have:!0},{id:`n627`,name:`תבניות אינגליש R88 מוצמדות נייר אפיה 4 יח׳`,cat:`A07`,loc:``,have:!0,barcode:`7290018204405`},{id:`n628`,name:`תבניות אלומיניום "לקוח" ארוז 3 יח׳ דגם DP200 פרימיום`,cat:`A07`,loc:``,have:!0,barcode:`7290011431600`},{id:`n629`,name:`תבניות אלומיניום "לקוח" ארוז 5 יח׳ דגם DP100 פרימיום`,cat:`A07`,loc:``,have:!0},{id:`n630`,name:`תבנית אלומיניום גדולה D105 26X33 ס"מ 6 יח'`,cat:`A07`,loc:``,have:!0,barcode:`7290113051423`},{id:`n631`,name:`תבנית אלומיניום עמוקה 8A 19X26 ס"מ 6 יח'`,cat:`A07`,loc:``,have:!0,barcode:`7290113051393`},{id:`n632`,name:`תבנית אלומיניום עגולה 28 ס"מ 4 יח'`,cat:`A07`,loc:``,have:!0,barcode:`7290113051409`},{id:`n633`,name:`תבנית אלומיניום רוסטר אמריקאי D2 3 יח'`,cat:`A07`,loc:``,have:!0,barcode:`7290113052024`},{id:`n634`,name:`תבנית אלומיניום אינגליש ארוך 10 יח'`,cat:`A07`,loc:``,have:!0,barcode:`7290113051430`},{id:`n635`,name:`תבנית אלומיניום - אינגליש קייק`,cat:`A07`,loc:``,have:!0},{id:`n636`,name:`תבנית אלומיניום ענק D210 33X40 ס"מ 3 יח'`,cat:`A07`,loc:``,have:!0,barcode:`7290113051447`},{id:`n637`,name:`תבנית אלומיניום גסטרונום ביתי D3 3 יח'`,cat:`A07`,loc:``,have:!0,barcode:`7290113052031`},{id:`n638`,name:`תבנית אלומיניום B8 17X23 ס"מ 10 יח'`,cat:`A07`,loc:``,have:!0,barcode:`7290113051416`},{id:`n639`,name:`צץ רץ רותם`,cat:`A05`,loc:``,have:!0},{id:`n640`,name:`קלינקס בלסם ממחטות טישו 3 שכבות 64 יח'`,cat:`A05`,loc:``,have:!0,barcode:`5029053579504`},{id:`n641`,name:`ארז נייר טואלט לשבת`,cat:`A05`,loc:``,have:!0},{id:`n642`,name:`קלינקס טישו סופט וייט 70 יח'`,cat:`A05`,loc:``,have:!0,barcode:`5029053039688`},{id:`n643`,name:`קלינקס לושן - 3 שכבות,120 דף`,cat:`A05`,loc:``,have:!0,barcode:`36000516890`},{id:`n644`,name:`נייר טישו כיס תלת שכבתי 10X10 דף`,cat:`A05`,loc:``,have:!0,barcode:`7290020443762`},{id:`n645`,name:`ממחטות טישו מורן דו-שכבתי בשקית 100 יח'`,cat:`A05`,loc:``,have:!0},{id:`n646`,name:`סנטס מטהר אוויר בייסיק בריח וניל 270 מ"ל`,cat:`A10`,loc:``,have:!0},{id:`n647`,name:`סנטס מטהר אוויר בייסיק בריח לבנדר 270 מ"ל`,cat:`A10`,loc:``,have:!0},{id:`n648`,name:`קלין נייר טואלט ברבורים סגול`,cat:`C01`,loc:``,have:!0,barcode:`7290011097653`},{id:`n649`,name:`נייר טואלט ברבורים כתום`,cat:`A05`,loc:``,have:!0},{id:`n650`,name:`קלין נייר טואלט דובונים קומפקטישו דו-שכבתי`,cat:`A05`,loc:``,have:!0,barcode:`7290019712329`},{id:`n651`,name:`רויאל מגבות נייר כפול 6 גלילים`,cat:`C01`,loc:``,have:!0,barcode:`7290019712206`},{id:`n652`,name:`קלין מגבות נייר כפול 6 גלילים`,cat:`C01`,loc:``,have:!0,barcode:`7290011097349`},{id:`n653`,name:`קלין מגבות נייר דובונים 6 גלילים`,cat:`A05`,loc:``,have:!0,barcode:`7290019712237`},{id:`n654`,name:`מגבת נייר זמיר דו שכבתי בגליל`,cat:`A05`,loc:``,have:!0,barcode:`7290006936752`},{id:`n655`,name:`מגבת נייר - Combi`,cat:`A05`,loc:``,have:!0,barcode:`7290015483919`},{id:`n656`,name:`מגבת נייר - עקב`,cat:`A05`,loc:``,have:!0,barcode:`7290018899250`},{id:`n657`,name:`מגבת נייר - תנשמת`,cat:`A05`,loc:``,have:!0,barcode:`7290018899243`},{id:`n658`,name:`מגבת נייר - קרפ`,cat:`A05`,loc:``,have:!0,barcode:`7290015484329`},{id:`n659`,name:`מגבת נייר - שחף`,cat:`A05`,loc:``,have:!0,barcode:`7290006936707`},{id:`n660`,name:`גליל אלבד צבעוני - שמיר`,cat:`A06`,loc:``,have:!0},{id:`n661`,name:`גליל אלבד - שמיר`,cat:`A06`,loc:``,have:!0},{id:`n662`,name:`קלין לובן אקונומיקה תרסיס לימון 750 מ"ל`,cat:`A02`,loc:``,have:!0,barcode:`7290011920210`},{id:`n663`,name:`קלין לובן אקונומיקה ללא בישום 1 ליטר`,cat:`A02`,loc:``,have:!0,barcode:`7290000339511`},{id:`n664`,name:`קלין לובן אקונומיקה ללא בישום 4 ליטר`,cat:`C01`,loc:``,have:!0,barcode:`7290000339528`},{id:`n665`,name:`קלין לובן ג'ל לימון 4 ליטר`,cat:`A02`,loc:``,have:!0,barcode:`7290013932174`},{id:`n666`,name:`ניילון נצמד רוחב 45 ס"מ 1 ק"ג`,cat:`C01`,loc:``,have:!0},{id:`n667`,name:`קלין PERFECT מסיר שומנים 4 ליטר`,cat:`C01`,loc:``,have:!0,barcode:`7290013809223`},{id:`n668`,name:`וויש ביו אבקת כביסה 7 ק"ג`,cat:`A04`,loc:``,have:!0,barcode:`7290017034072`},{id:`n669`,name:`אבקת כביסה אריאל 4.5 ק"ג`,cat:`A04`,loc:``,have:!0,barcode:`8700216965668 / 8700216965705`},{id:`n670`,name:`אבקת כביסה 5 ק"ג`,cat:`A04`,loc:``,have:!0},{id:`n671`,name:`קלין לובן אקונומיקה לימון 4 ליטר`,cat:`A02`,loc:``,have:!0,barcode:`7290000341224`},{id:`n672`,name:`שקיות גופיה לבנות בכרית`,cat:`C01`,loc:``,have:!0},{id:`n673`,name:`קלין שקיות אשפה LD ירוקות בגליל 52/70`,cat:`A08`,loc:``,have:!0,barcode:`7290013809070`},{id:`n674`,name:`קלין שקיות אשפה LD ירוקות בגליל 75/85`,cat:`A08`,loc:``,have:!0,barcode:`7290013932563`},{id:`n675`,name:`קלין שקיות אשפה LD ירוקות בגליל 77/90`,cat:`A08`,loc:``,have:!0,barcode:`7290013809087`},{id:`n676`,name:`קלין שקיות אשפה LD שחורות עם שרוך 52/65`,cat:`A08`,loc:``,have:!0,barcode:`7290011920173`},{id:`n677`,name:`כלנית שקיות אשפה LD שחורות בגליל 75/90`,cat:`C01`,loc:``,have:!0},{id:`n678`,name:`שקיות לפח ענק`,cat:`C01`,loc:``,have:!0},{id:`n679`,name:`שקיות נייר`,cat:`C01`,loc:``,have:!0},{id:`n680`,name:`נייר פרגמנט`,cat:`C01`,loc:``,have:!0},{id:`n681`,name:`מפיות פרח`,cat:`C01`,loc:``,have:!0},{id:`n682`,name:`מפיות קוקטייל`,cat:`C01`,loc:``,have:!0},{id:`n683`,name:`כוס לאייס 418/500 RRPET שקוף`,cat:`C01`,loc:``,have:!0},{id:`n684`,name:`מכסה לכוס לאייס 418/500 RRPET שקוף`,cat:`C01`,loc:``,have:!0},{id:`n685`,name:`כוס 8 קרפט חום מתכלה WBBC`,cat:`C01`,loc:``,have:!0},{id:`n686`,name:`תבניות אלומיניום באריזה בודדת`,cat:`C01`,loc:``,have:!0},{id:`n687`,name:`תבנית בבקה 1035 זהב/שחור + מכסה שקוף`,cat:`C01`,loc:``,have:!0},{id:`n688`,name:`תבנית 1500 מחולקת ל-5 STA`,cat:`C01`,loc:``,have:!0},{id:`n689`,name:`מכסה STA 1500`,cat:`C01`,loc:``,have:!0},{id:`n690`,name:`חמגשיות מחולקות`,cat:`C01`,loc:``,have:!0},{id:`n691`,name:`קרטון`,cat:`C01`,loc:``,have:!0},{id:`n692`,name:`קרטוניה להמבורגר חום מחורר (פייפר)`,cat:`C01`,loc:``,have:!0},{id:`n693`,name:`קרטוניה לצ'יפס קרפט (מטוגנים פריכים)`,cat:`C01`,loc:``,have:!0},{id:`n694`,name:`אוורנס נייר צילום A4 80 גרם 500 דף`,cat:`C01`,loc:``,have:!0,barcode:`4603976000676`},{id:`n695`,name:`נייר קונטרול (סופרא) 72 מטר 6 יח'`,cat:`C01`,loc:``,have:!0},{id:`n696`,name:`בקבוק מים`,cat:`C01`,loc:``,have:!0},{id:`n697`,name:`שישיית סודה`,cat:`C01`,loc:``,have:!0,barcode:`8680530571113`},{id:`n698`,name:`מנגל פח + רשת 40X25 ס"מ`,cat:`A12`,loc:``,have:!0,barcode:`7290018935378`},{id:`n699`,name:`שקיות גופיה צבעוניות בכרית`,cat:`C01`,loc:``,have:!0},{id:`n700`,name:`כפפות ניטריל שחור ללא אבקה L / כפפות ניטריל שחור ללא אבקה M / כפפות ניטריל שחור ללא אבקה XL`,cat:`A09`,loc:``,have:!0,barcode:`7290019712244 / 7290019712251 / 7290017592886`},{id:`n701`,name:`כפפות ניטריל כחול ללא אבקה L`,cat:`A09`,loc:``,have:!0,barcode:`7290015483971`},{id:`n702`,name:`כפפות ניטריל כחול ללא אבקה M`,cat:`A09`,loc:``,have:!0,barcode:`7290015483964`},{id:`n703`,name:`פחם הדרים`,cat:`A12`,loc:``,have:!0,barcode:`7290014594043`},{id:`n704`,name:`ר. שמאי מדליק פחם מוצק אצבעות 20 יח'`,cat:`A12`,loc:``,have:!0,barcode:`7290017470320`},{id:`n705`,name:`שיפודים במבוק יקיטורי 15 ס"מ 3/9 מ"מ 100 יח׳ (2X25)`,cat:`A12`,loc:``,have:!0,barcode:`7290018204566`}]},Du={_note:`Built by research/model-2026-12-27/make_model.py. ONE layout (single: true): what the staff's lists say; full and now are the same. faces: "<unit id>:<part or head>:<side>" (side 1 = the part's local +z face, -1 = the other face of a gondola). Everything on a face is written from LEFT TO RIGHT as seen by someone standing in front of it. cat = the category the face mostly carries, segs = its stretches [category code, cm, shelf categories], full / now = the shelf levels from the base up, every level a list of [product id, cm of shelf]. cells = the built-in shelves. pallets = put once into a layout as movable pallets; pallets_prev = every place [x, z, rotation] a pallet had in the plans before this one.`,version:12,made:`2026-12-27`,single:!0,units:{},fixtures:{},faces:JSON.parse(`{"22:0:1":{"cat":"B05","segs":[["B05",100.0,"גילוח גברים, סכינים חד-פעמיים, גילוח נשים"]],"full":[[["n1",13.1],["n2",13.1],["n3",13.1],["n4",13.1],["n5",13.1],["n6",20.9],["n7",13.5]],[["n8",16.7],["n9",33.4],["n10",16.7],["n11",23.4],["n12",9.8]],[["n13",15.7],["n14",15.7],["n15",15.7],["n16",15.7],["n17",15.7],["n18",15.7],["n19",5.6]],[["n20",15.7],["n21",15.7],["n22",15.7],["n23",15.7],["n24",15.7],["n25",15.7],["n26",5.7]]],"cat_now":"B05","segs_now":[["B05",100.0,"גילוח גברים, סכינים חד-פעמיים, גילוח נשים"]],"now":[[["n1",13.1],["n2",13.1],["n3",13.1],["n4",13.1],["n5",13.1],["n6",20.9],["n7",13.5]],[["n8",16.7],["n9",33.4],["n10",16.7],["n11",23.4],["n12",9.8]],[["n13",15.7],["n14",15.7],["n15",15.7],["n16",15.7],["n17",15.7],["n18",15.7],["n19",5.6]],[["n20",15.7],["n21",15.7],["n22",15.7],["n23",15.7],["n24",15.7],["n25",15.7],["n26",5.7]]]},"22:1:1":{"cat":"B05","segs":[["B05",63.6,"הסרת שיער, גילוח נשים"],["B09",36.4,"מגבונים"]],"full":[[["n27",14.6],["n28",12.6],["n29",12.2],["n30",12.2],["n31",12.2],["n32",36.3]],[["n12",6.9],["n33",23.4],["n34",16.7],["n35",16.7],["n32",36.4]],[["n19",20.0],["n36",43.6],["n32",36.4]],[["n26",10.1],["n37",15.7],["n38",15.7],["n39",22.0],["n32",36.5]]],"cat_now":"B05","segs_now":[["B05",63.6,"הסרת שיער, גילוח נשים"],["B09",36.4,"מגבונים"]],"now":[[["n27",14.6],["n28",12.6],["n29",12.2],["n30",12.2],["n31",12.2],["n32",36.3]],[["n12",6.9],["n33",23.4],["n34",16.7],["n35",16.7],["n32",36.4]],[["n19",20.0],["n36",43.6],["n32",36.4]],[["n26",10.1],["n37",15.7],["n38",15.7],["n39",22.0],["n32",36.5]]]},"02:0:1":{"cat":"B06","segs":[["B10",16.7,"צמר גפן ומקלונים"],["B06",83.3,"ניקוי פנים, קרם פנים"]],"full":[[["n40",16.8],["n41",23.5],["n42",16.8],["n43",14.6],["n44",19.1],["n45",9.3]],[["n40",18.2],["n46",18.2],["n47",20.6],["n48",43.0]],[["n49",19.2],["n50",19.2],["n51",26.9],["n52",19.2],["n53",15.4]],[["n54",20.8],["n55",58.4],["n56",20.8]],[["n57",22.1],["n58",30.9],["n59",22.1],["n60",25.0]]],"cat_now":"B06","segs_now":[["B10",16.7,"צמר גפן ומקלונים"],["B06",83.3,"ניקוי פנים, קרם פנים"]],"now":[[["n40",16.8],["n41",23.5],["n42",16.8],["n43",14.6],["n44",19.1],["n45",9.3]],[["n40",18.2],["n46",18.2],["n47",20.6],["n48",43.0]],[["n49",19.2],["n50",19.2],["n51",26.9],["n52",19.2],["n53",15.4]],[["n54",20.8],["n55",58.4],["n56",20.8]],[["n57",22.1],["n58",30.9],["n59",22.1],["n60",25.0]]]},"02:1:1":{"cat":"B06","segs":[["B06",50.1,"ניקוי פנים"],["B03",49.9,"דאודורנטים לנשים, דאודורנטים לגברים"]],"full":[[["n45",9.8],["n61",16.8],["n62",23.5],["n63",20.8],["n64",20.8],["n65",8.3]],[["n66",23.7],["n67",26.4],["n68",17.5],["n69",17.6],["n70",14.8]],[["n53",6.4],["n71",16.7],["n66",27.0],["n72",20.8],["n73",20.8],["n74",8.3]],[["n75",20.8],["n76",29.2],["n77",22.7],["n78",22.7],["n79",4.5]],[["n80",19.1],["n81",30.9],["n82",22.7],["n83",22.7],["n84",4.5]]],"cat_now":"B06","segs_now":[["B06",50.1,"ניקוי פנים"],["B03",49.9,"דאודורנטים לנשים, דאודורנטים לגברים"]],"now":[[["n45",9.8],["n61",16.8],["n62",23.5],["n63",20.8],["n64",20.8],["n65",8.3]],[["n66",23.7],["n67",26.4],["n68",17.5],["n69",17.6],["n70",14.8]],[["n53",6.4],["n71",16.7],["n66",27.0],["n72",20.8],["n73",20.8],["n74",8.3]],[["n75",20.8],["n76",29.2],["n77",22.7],["n78",22.7],["n79",4.5]],[["n80",19.1],["n81",30.9],["n82",22.7],["n83",22.7],["n84",4.5]]]},"02:2:1":{"cat":"B03","segs":[["B03",100.0,"דאודורנטים לגברים, דאודורנטים לנשים"]],"full":[[["n65",12.5],["n85",20.8],["n86",20.8],["n87",20.8],["n88",20.8],["n89",4.2]],[["n70",4.7],["n90",17.6],["n91",17.6],["n92",19.5],["n93",17.6],["n94",23.1]],[["n74",12.5],["n95",20.8],["n96",20.8],["n97",20.8],["n98",20.8],["n99",4.1]],[["n79",18.2],["n100",45.4],["n101",22.7],["n102",13.6]],[["n84",18.2],["n103",22.7],["n104",22.7],["n105",22.7],["n106",13.6]]],"cat_now":"B03","segs_now":[["B03",100.0,"דאודורנטים לגברים, דאודורנטים לנשים"]],"now":[[["n65",12.5],["n85",20.8],["n86",20.8],["n87",20.8],["n88",20.8],["n89",4.2]],[["n70",4.7],["n90",17.6],["n91",17.6],["n92",19.5],["n93",17.6],["n94",23.1]],[["n74",12.5],["n95",20.8],["n96",20.8],["n97",20.8],["n98",20.8],["n99",4.1]],[["n79",18.2],["n100",45.4],["n101",22.7],["n102",13.6]],[["n84",18.2],["n103",22.7],["n104",22.7],["n105",22.7],["n106",13.6]]]},"02:3:1":{"cat":"B03","segs":[["B03",100.0,"דאודורנטים לנשים, דאודורנטים לגברים"]],"full":[[["n89",16.7],["n107",20.8],["n108",20.8],["n109",20.8],["n110",20.8]],[["n94",12.1],["n111",17.7],["n112",17.6],["n113",17.6],["n114",17.6],["n110",17.6]],[["n99",16.7],["n115",20.8],["n116",20.8],["n117",20.8],["n118",20.8]],[["n102",9.1],["n119",22.7],["n120",22.7],["n121",22.7],["n122",22.7]],[["n106",9.1],["n123",22.7],["n124",22.7],["n125",22.7],["n122",22.7]]],"cat_now":"B03","segs_now":[["B03",100.0,"דאודורנטים לנשים, דאודורנטים לגברים"]],"now":[[["n89",16.7],["n107",20.8],["n108",20.8],["n109",20.8],["n110",20.8]],[["n94",12.1],["n111",17.7],["n112",17.6],["n113",17.6],["n114",17.6],["n110",17.6]],[["n99",16.7],["n115",20.8],["n116",20.8],["n117",20.8],["n118",20.8]],[["n102",9.1],["n119",22.7],["n120",22.7],["n121",22.7],["n122",22.7]],[["n106",9.1],["n123",22.7],["n124",22.7],["n125",22.7],["n122",22.7]]]},"03:0:1":{"cat":"B04","segs":[["B04",100.0,"משחות שיניים, מי פה וחוט דנטלי, מברשות שיניים"]],"full":[[["n126",31.2],["n127",22.3],["n128",31.2],["n129",15.4]],[["n130",30.5],["n131",21.8],["n132",21.8],["n133",25.9]],[["n134",27.6],["n135",19.7],["n136",27.6],["n137",25.0]],[["n138",23.2],["n139",23.2],["n140",23.2],["n141",23.2],["n142",7.0]],[["n143",24.9],["n144",24.9],["n145",34.9],["n146",15.3]]],"cat_now":"B04","segs_now":[["B04",100.0,"משחות שיניים, מי פה וחוט דנטלי, מברשות שיניים"]],"now":[[["n126",31.2],["n127",22.3],["n128",31.2],["n129",15.4]],[["n130",30.5],["n131",21.8],["n132",21.8],["n133",25.9]],[["n134",27.6],["n135",19.7],["n136",27.6],["n137",25.0]],[["n138",23.2],["n139",23.2],["n140",23.2],["n141",23.2],["n142",7.0]],[["n143",24.9],["n144",24.9],["n145",34.9],["n146",15.3]]]},"03:1:1":{"cat":"B04","segs":[["B04",100.0,"מברשות שיניים, מי פה וחוט דנטלי, משחות שיניים"]],"full":[[["n129",15.7],["n147",31.2],["n148",31.2],["n149",21.9]],[["n133",4.6],["n150",30.5],["n151",21.8],["n152",21.8],["n149",21.3]],[["n153",22.4],["n154",19.7],["n155",19.7],["n156",19.7],["n157",18.4]],[["n142",16.2],["n158",23.2],["n159",23.2],["n160",23.2],["n161",14.0]],[["n146",9.6],["n162",24.9],["n163",24.9],["n164",24.9],["n161",15.7]]],"cat_now":"B04","segs_now":[["B04",100.0,"מברשות שיניים, מי פה וחוט דנטלי, משחות שיניים"]],"now":[[["n129",15.7],["n147",31.2],["n148",31.2],["n149",21.9]],[["n133",4.6],["n150",30.5],["n151",21.8],["n152",21.8],["n149",21.3]],[["n153",22.4],["n154",19.7],["n155",19.7],["n156",19.7],["n157",18.4]],[["n142",16.2],["n158",23.2],["n159",23.2],["n160",23.2],["n161",14.0]],[["n146",9.6],["n162",24.9],["n163",24.9],["n164",24.9],["n161",15.7]]]},"03:2:1":{"cat":"B06","segs":[["B04",9.2,"מברשות שיניים"],["B06",90.8,"גוף, ידיים ושפתיים, קרם פנים"]],"full":[[["n149",9.2],["n165",19.7],["n166",19.7],["n167",27.6],["n168",23.7]],[["n149",9.2],["n165",22.4],["n169",22.4],["n170",22.4],["n171",23.7]],[["n157",9.2],["n172",28.0],["n173",39.1],["n174",23.7]],[["n161",9.2],["n175",39.1],["n176",28.0],["n177",23.7]],[["n161",9.2],["n165",22.4],["n178",22.4],["n179",22.4],["n177",23.7]]],"cat_now":"B06","segs_now":[["B04",9.2,"מברשות שיניים"],["B06",90.8,"גוף, ידיים ושפתיים, קרם פנים"]],"now":[[["n149",9.2],["n165",19.7],["n166",19.7],["n167",27.6],["n168",23.7]],[["n149",9.2],["n165",22.4],["n169",22.4],["n170",22.4],["n171",23.7]],[["n157",9.2],["n172",28.0],["n173",39.1],["n174",23.7]],[["n161",9.2],["n175",39.1],["n176",28.0],["n177",23.7]],[["n161",9.2],["n165",22.4],["n178",22.4],["n179",22.4],["n177",23.7]]]},"05:0:1":{"cat":"B01","segs":[["B02",15.5,"סבון לגבר"],["B01",109.5,"שמפו, נגד קשקשים"]],"full":[[["n180",15.6],["n181",15.6],["n182",15.6],["n183",15.6],["n184",15.6],["n185",15.6],["n186",15.6],["n187",15.6]],[["n188",15.6],["n189",15.6],["n190",15.6],["n191",15.6],["n192",15.6],["n193",15.6],["n194",15.6],["n195",15.6]],[["n180",15.6],["n196",15.6],["n197",15.6],["n198",15.6],["n199",15.6],["n200",15.6],["n201",15.6],["n202",15.6]],[["n180",15.0],["n203",15.0],["n204",15.0],["n205",15.0],["n206",20.0],["n207",15.0],["n208",15.0],["n209",15.0]],[["n180",15.6],["n210",15.6],["n211",15.6],["n212",15.6],["n213",15.6],["n214",15.6],["n215",15.6],["n216",15.6]]],"cat_now":"B01","segs_now":[["B02",15.5,"סבון לגבר"],["B01",109.5,"שמפו, נגד קשקשים"]],"now":[[["n180",15.6],["n181",15.6],["n182",15.6],["n183",15.6],["n184",15.6],["n185",15.6],["n186",15.6],["n187",15.6]],[["n188",15.6],["n189",15.6],["n190",15.6],["n191",15.6],["n192",15.6],["n193",15.6],["n194",15.6],["n195",15.6]],[["n180",15.6],["n196",15.6],["n197",15.6],["n198",15.6],["n199",15.6],["n200",15.6],["n201",15.6],["n202",15.6]],[["n180",15.0],["n203",15.0],["n204",15.0],["n205",15.0],["n206",20.0],["n207",15.0],["n208",15.0],["n209",15.0]],[["n180",15.6],["n210",15.6],["n211",15.6],["n212",15.6],["n213",15.6],["n214",15.6],["n215",15.6],["n216",15.6]]]},"04:0:1":{"cat":"B01","segs":[["B01",53.3,"שמפו, מרכך"],["B02",46.7,"תחליב רחצה"]],"full":[[["n217",33.3],["n218",16.7],["n219",16.7],["n220",33.3]],[["n221",33.3],["n218",16.7],["n219",16.7],["n220",33.3]],[["n222",33.3],["n223",33.3],["n220",33.3]],[["n224",66.7],["n220",33.3]],[["n220",100.0]]],"cat_now":"B01","segs_now":[["B01",53.3,"שמפו, מרכך"],["B02",46.7,"תחליב רחצה"]],"now":[[["n217",33.3],["n218",16.7],["n219",16.7],["n220",33.3]],[["n221",33.3],["n218",16.7],["n219",16.7],["n220",33.3]],[["n222",33.3],["n223",33.3],["n220",33.3]],[["n224",66.7],["n220",33.3]],[["n220",100.0]]]},"06:0:1":{"cat":"A04","segs":[["A04",89.1,"ג'ל ואבקת כביסה"],["A12",10.9,"ציוד משרדי"]],"full":[[["n225",36.7],["n226",52.4],["n227",10.9]],[["n225",32.8],["n228",56.3],["n229",10.9]],[["n225",44.5],["n230",44.5],["n231",10.9]],[["n225",44.5],["n232",44.5],["n231",10.9]],[["n225",29.7],["n233",29.7],["n234",29.7],["n231",10.9]]],"cat_now":"A04","segs_now":[["A04",89.1,"ג'ל ואבקת כביסה"],["A12",10.9,"ציוד משרדי"]],"now":[[["n225",36.7],["n226",52.4],["n227",10.9]],[["n225",32.8],["n228",56.3],["n229",10.9]],[["n225",44.5],["n230",44.5],["n231",10.9]],[["n225",44.5],["n232",44.5],["n231",10.9]],[["n225",29.7],["n233",29.7],["n234",29.7],["n231",10.9]]]},"06:1:1":{"cat":"A06","segs":[["A12",17.2,"ציוד משרדי"],["A06",82.8,"מפות, מפיות"]],"full":[[["n227",17.2],["n235",33.8],["n236",32.5],["n237",16.6]],[["n229",17.2],["n235",33.5],["n238",32.2],["n239",17.1]],[["n231",17.2],["n235",33.8],["n240",32.5],["n241",16.6]],[["n231",17.2],["n242",33.8],["n243",32.5],["n244",16.6]],[["n231",17.2],["n242",33.7],["n245",33.8],["n246",15.3]]],"cat_now":"A06","segs_now":[["A12",17.2,"ציוד משרדי"],["A06",82.8,"מפות, מפיות"]],"now":[[["n227",17.2],["n235",33.8],["n236",32.5],["n237",16.6]],[["n229",17.2],["n235",33.5],["n238",32.2],["n239",17.1]],[["n231",17.2],["n235",33.8],["n240",32.5],["n241",16.6]],[["n231",17.2],["n242",33.8],["n243",32.5],["n244",16.6]],[["n231",17.2],["n242",33.7],["n245",33.8],["n246",15.3]]]},"06:2:1":{"cat":"A06","segs":[["A06",85.9,"מפות, מפיות"],["B08",14.1,"תחבושות"]],"full":[[["n237",17.2],["n247",35.0],["n248",33.7],["n249",14.1]],[["n239",17.7],["n250",34.7],["n251",33.5],["n249",14.1]],[["n241",18.4],["n252",33.7],["n253",33.7],["n249",14.1]],[["n244",18.4],["n254",67.5],["n249",14.1]],[["n246",18.4],["n255",33.7],["n256",33.7],["n249",14.1]]],"cat_now":"A06","segs_now":[["A06",85.9,"מפות, מפיות"],["B08",14.1,"תחבושות"]],"now":[[["n237",17.2],["n247",35.0],["n248",33.7],["n249",14.1]],[["n239",17.7],["n250",34.7],["n251",33.5],["n249",14.1]],[["n241",18.4],["n252",33.7],["n253",33.7],["n249",14.1]],[["n244",18.4],["n254",67.5],["n249",14.1]],[["n246",18.4],["n255",33.7],["n256",33.7],["n249",14.1]]]},"06:3:1":{"cat":"B08","segs":[["B08",100.0,"תחבושות, מגיני תחתון"]],"full":[[["n249",18.8],["n257",32.8],["n258",32.8],["n259",15.6]],[["n249",18.8],["n260",32.8],["n261",32.8],["n262",15.6]],[["n249",18.8],["n257",32.8],["n263",32.8],["n264",15.6]],[["n249",14.7],["n257",28.7],["n265",28.7],["n266",27.9]],[["n249",18.7],["n257",32.8],["n267",32.8],["n268",15.6]]],"cat_now":"B08","segs_now":[["B08",100.0,"תחבושות, מגיני תחתון"]],"now":[[["n249",18.8],["n257",32.8],["n258",32.8],["n259",15.6]],[["n249",18.8],["n260",32.8],["n261",32.8],["n262",15.6]],[["n249",18.8],["n257",32.8],["n263",32.8],["n264",15.6]],[["n249",14.7],["n257",28.7],["n265",28.7],["n266",27.9]],[["n249",18.7],["n257",32.8],["n267",32.8],["n268",15.6]]]},"06:4:1":{"cat":"B08","segs":[["B08",100.0,"תחבושות, מגיני תחתון"]],"full":[[["n259",17.2],["n269",32.8],["n270",32.8],["n271",17.2]],[["n262",17.2],["n272",32.8],["n273",32.8],["n271",17.2]],[["n264",17.2],["n274",32.8],["n275",32.8],["n271",17.2]],[["n276",29.5],["n277",28.7],["n278",28.7],["n271",13.1]],[["n268",16.5],["n279",33.5],["n280",32.8],["n271",17.2]]],"cat_now":"B08","segs_now":[["B08",100.0,"תחבושות, מגיני תחתון"]],"now":[[["n259",17.2],["n269",32.8],["n270",32.8],["n271",17.2]],[["n262",17.2],["n272",32.8],["n273",32.8],["n271",17.2]],[["n264",17.2],["n274",32.8],["n275",32.8],["n271",17.2]],[["n276",29.5],["n277",28.7],["n278",28.7],["n271",13.1]],[["n268",16.5],["n279",33.5],["n280",32.8],["n271",17.2]]]},"06:5:1":{"cat":"B02","segs":[["B08",15.6,"תחבושות"],["B02",84.4,"תחליב רחצה"]],"full":[[["n271",15.6],["n281",28.1],["n282",28.1],["n283",28.1]],[["n271",15.6],["n284",28.1],["n285",28.1],["n286",28.1]],[["n271",15.6],["n287",25.3],["n288",25.3],["n289",33.7]],[["n271",15.6],["n281",42.2],["n290",42.2]],[["n271",15.6],["n287",28.1],["n284",28.1],["n291",28.1]]],"cat_now":"B02","segs_now":[["B08",15.6,"תחבושות"],["B02",84.4,"תחליב רחצה"]],"now":[[["n271",15.6],["n281",28.1],["n282",28.1],["n283",28.1]],[["n271",15.6],["n284",28.1],["n285",28.1],["n286",28.1]],[["n271",15.6],["n287",25.3],["n288",25.3],["n289",33.7]],[["n271",15.6],["n281",42.2],["n290",42.2]],[["n271",15.6],["n287",28.1],["n284",28.1],["n291",28.1]]]},"07:0:1":{"cat":"A04","segs":[["A04",100.0,"מרכך כביסה, נלווים לכביסה"]],"full":[[["n292",90.0],["n293",10.0]],[["n292",90.0],["n294",10.0]],[["n295",94.7],["n296",5.3]],[["n297",52.5],["n298",47.5]],[["n292",92.3],["n299",7.7]]],"cat_now":"A04","segs_now":[["A04",100.0,"מרכך כביסה, נלווים לכביסה"]],"now":[[["n292",90.0],["n293",10.0]],[["n292",90.0],["n294",10.0]],[["n295",94.7],["n296",5.3]],[["n297",52.5],["n298",47.5]],[["n292",92.3],["n299",7.7]]]},"07:1:1":{"cat":"A04","segs":[["A04",100.0,"מרכך כביסה, נלווים לכביסה"]],"full":[[["n293",42.5],["n300",52.5],["n301",5.0]],[["n294",42.5],["n302",52.5],["n303",5.0]],[["n296",50.0],["n304",50.0]],[["n298",5.0],["n305",52.5],["n306",42.5]],[["n299",69.2],["n307",30.8]]],"cat_now":"A04","segs_now":[["A04",100.0,"מרכך כביסה, נלווים לכביסה"]],"now":[[["n293",42.5],["n300",52.5],["n301",5.0]],[["n294",42.5],["n302",52.5],["n303",5.0]],[["n296",50.0],["n304",50.0]],[["n298",5.0],["n305",52.5],["n306",42.5]],[["n299",69.2],["n307",30.8]]]},"07:2:1":{"cat":"A04","segs":[["A04",100.0,"נלווים לכביסה, מרכך כביסה, ג'ל ואבקת כביסה"]],"full":[[["n301",47.5],["n308",52.5]],[["n303",47.5],["n308",52.5]],[["n304",44.7],["n308",55.3]],[["n306",47.5],["n309",52.5]],[["n307",46.2],["n308",53.8]]],"cat_now":"A04","segs_now":[["A04",100.0,"נלווים לכביסה, מרכך כביסה, ג'ל ואבקת כביסה"]],"now":[[["n301",47.5],["n308",52.5]],[["n303",47.5],["n308",52.5]],[["n304",44.7],["n308",55.3]],[["n306",47.5],["n309",52.5]],[["n307",46.2],["n308",53.8]]]},"24:0:1":{"cat":"A04","segs":[["A04",100.0,"ג'ל ואבקת כביסה, מסירי כתמים, נלווים לכביסה"]],"full":[[["n310",40.0],["n311",23.3],["n312",36.7]],[["n310",44.4],["n311",25.9],["n313",29.7]],[["n310",50.0],["n311",29.1],["n314",20.9]],[["n310",55.5],["n311",32.4],["n315",12.1]],[["n310",55.5],["n311",32.4],["n316",12.1]]],"cat_now":"A04","segs_now":[["A04",100.0,"ג'ל ואבקת כביסה, מסירי כתמים, נלווים לכביסה"]],"now":[[["n310",40.0],["n311",23.3],["n312",36.7]],[["n310",44.4],["n311",25.9],["n313",29.7]],[["n310",50.0],["n311",29.1],["n314",20.9]],[["n310",55.5],["n311",32.4],["n315",12.1]],[["n310",55.5],["n311",32.4],["n316",12.1]]]},"24:1:1":{"cat":"A04","segs":[["A04",66.5,"מרכך כביסה, ג'ל ואבקת כביסה, נלווים לכביסה"]],"full":[[["n317",43.2],["n318",23.3]],[["n319",40.6],["n318",25.9]],[["n314",8.2],["n320",29.1],["n318",29.1]],[["n315",34.1],["n318",32.4]],[["n316",34.1],["n318",32.4]]],"cat_now":"A04","segs_now":[["A04",66.5,"מרכך כביסה, ג'ל ואבקת כביסה, נלווים לכביסה"]],"now":[[["n317",43.2],["n318",23.3]],[["n319",40.6],["n318",25.9]],[["n314",8.2],["n320",29.1],["n318",29.1]],[["n315",34.1],["n318",32.4]],[["n316",34.1],["n318",32.4]]]},"09:0:1":{"cat":"A03","segs":[["A03",52.9,"נוזל כלים"],["A09",47.1,"ספוגים וקירצוף, כפפות"]],"full":[[["n321",52.9],["n322",35.3],["n323",11.8]],[["n324",52.9],["n322",47.1]],[["n325",52.9],["n322",47.1]],[["n326",52.9],["n327",47.1]]],"cat_now":"A03","segs_now":[["A03",52.9,"נוזל כלים"],["A09",47.1,"ספוגים וקירצוף, כפפות"]],"now":[[["n321",52.9],["n322",35.3],["n323",11.8]],[["n324",52.9],["n322",47.1]],[["n325",52.9],["n322",47.1]],[["n326",52.9],["n327",47.1]]]},"09:1:1":{"cat":"A09","segs":[["A09",100.0,"ספוגים וקירצוף, מטליות"]],"full":[[["n323",23.5],["n328",35.3],["n329",35.3],["n330",5.9]],[["n331",47.1],["n332",47.1],["n333",5.9]],[["n334",47.1],["n335",47.1],["n336",5.9]],[["n337",47.1],["n338",47.1],["n339",5.9]]],"cat_now":"A09","segs_now":[["A09",100.0,"ספוגים וקירצוף, מטליות"]],"now":[[["n323",23.5],["n328",35.3],["n329",35.3],["n330",5.9]],[["n331",47.1],["n332",47.1],["n333",5.9]],[["n334",47.1],["n335",47.1],["n336",5.9]],[["n337",47.1],["n338",47.1],["n339",5.9]]]},"09:2:1":{"cat":"A09","segs":[["A09",100.0,"מטליות"]],"full":[[["n330",29.4],["n340",35.3],["n341",35.3]],[["n333",47.1],["n341",52.9]],[["n336",47.1],["n341",52.9]],[["n339",29.4],["n342",35.3],["n341",35.3]]],"cat_now":"A09","segs_now":[["A09",100.0,"מטליות"]],"now":[[["n330",29.4],["n340",35.3],["n341",35.3]],[["n333",47.1],["n341",52.9]],[["n336",47.1],["n341",52.9]],[["n339",29.4],["n342",35.3],["n341",35.3]]]},"09:2:-1":{"cat":"A03","segs":[["A03",87.5,"נוזל כלים, למדיח"],["A09",12.5,"כלי ניקוי ואביזרים"]],"full":[[["n321",100]],[["n324",94.8],["n343",5.2]],[["n325",62.5],["n322",25.0],["n344",12.5]],[["n326",62.5],["n327",25.0],["n345",12.5]]],"cat_now":"A03","segs_now":[["A03",87.5,"נוזל כלים, למדיח"],["A09",12.5,"כלי ניקוי ואביזרים"]],"now":[[["n321",100]],[["n324",94.8],["n343",5.2]],[["n325",62.5],["n322",25.0],["n344",12.5]],[["n326",62.5],["n327",25.0],["n345",12.5]]]},"09:1:-1":{"cat":"A03","segs":[["A03",100.0,"נוזל כלים, למדיח"]],"full":[[["n321",38.5],["n346",61.5]],[["n343",89.5],["n347",10.5]],[["n344",100]],[["n345",75.0],["n348",25.0]]],"cat_now":"A03","segs_now":[["A03",100.0,"נוזל כלים, למדיח"]],"now":[[["n321",38.5],["n346",61.5]],[["n343",89.5],["n347",10.5]],[["n344",100]],[["n345",75.0],["n348",25.0]]]},"09:0:-1":{"cat":"A03","segs":[["A03",100.0,"למדיח, נוזל כלים"]],"full":[[["n346",19.3],["n349",80.7]],[["n347",44.8],["n350",55.2]],[["n344",100.0]],[["n348",100.0]]],"cat_now":"A03","segs_now":[["A03",100.0,"למדיח, נוזל כלים"]],"now":[[["n346",19.3],["n349",80.7]],[["n347",44.8],["n350",55.2]],[["n344",100.0]],[["n348",100.0]]]},"10:0:1":{"cat":"B09","segs":[["B09",125.0,"מגבונים, חיתולים, טיפוח תינוק"]],"full":[[["n351",40.7],["n352",40.7],["n353",43.5]],[["n351",34.9],["n354",52.4],["n355",37.7]],[["n351",108.6],["n356",16.4]],[["n357",125.0]],[["n351",125]]],"cat_now":"B09","segs_now":[["B09",125.0,"מגבונים, חיתולים, טיפוח תינוק"]],"now":[[["n351",40.7],["n352",40.7],["n353",43.5]],[["n351",34.9],["n354",52.4],["n355",37.7]],[["n351",108.6],["n356",16.4]],[["n357",125.0]],[["n351",125]]]},"10:1:1":{"cat":"B09","segs":[["B09",119.4,"חיתולים, מגבונים, טיפוח תינוק"],["A09",5.6,"כלי ניקוי ואביזרים"]],"full":[[["n358",58.3],["n359",61.1],["n360",5.6]],[["n355",14.7],["n361",52.4],["n362",52.4],["n360",5.6]],[["n356",28.9],["n363",45.3],["n364",45.3],["n360",5.6]],[["n365",119.4],["n360",5.6]],[["n351",119.4],["n360",5.6]]],"cat_now":"B09","segs_now":[["B09",119.4,"חיתולים, מגבונים, טיפוח תינוק"],["A09",5.6,"כלי ניקוי ואביזרים"]],"now":[[["n358",58.3],["n359",61.1],["n360",5.6]],[["n355",14.7],["n361",52.4],["n362",52.4],["n360",5.6]],[["n356",28.9],["n363",45.3],["n364",45.3],["n360",5.6]],[["n365",119.4],["n360",5.6]],[["n351",119.4],["n360",5.6]]]},"10:2:1":{"cat":"A09","segs":[["A09",100.0,"מגבות, מטאטאים ומגבים, כלי ניקוי"]],"full":[[["n360",17.7],["n366",37.8],["n367",44.4]],[["n360",17.7],["n368",37.8],["n369",44.4]],[["n360",17.7],["n370",37.8],["n371",44.4]],[["n360",17.7],["n372",37.8],["n373",44.4]],[["n360",17.7],["n374",37.8],["n375",44.4]]],"cat_now":"A09","segs_now":[["A09",100.0,"מגבות, מטאטאים ומגבים, כלי ניקוי"]],"now":[[["n360",17.7],["n366",37.8],["n367",44.4]],[["n360",17.7],["n368",37.8],["n369",44.4]],[["n360",17.7],["n370",37.8],["n371",44.4]],[["n360",17.7],["n372",37.8],["n373",44.4]],[["n360",17.7],["n374",37.8],["n375",44.4]]]},"10:3:1":{"cat":"A09","segs":[["A09",100.0,"מטאטאים ומגבים, כלי ניקוי"]],"full":[[["n367",13.8],["n376",58.2],["n377",28.0]],[["n369",34.5],["n378",47.4],["n379",18.1]],[["n371",29.3],["n380",70.7]],[["n373",66.1],["n381",33.9]],[["n375",100]]],"cat_now":"A09","segs_now":[["A09",100.0,"מטאטאים ומגבים, כלי ניקוי"]],"now":[[["n367",13.8],["n376",58.2],["n377",28.0]],[["n369",34.5],["n378",47.4],["n379",18.1]],[["n371",29.3],["n380",70.7]],[["n373",66.1],["n381",33.9]],[["n375",100]]]},"10:4:1":{"cat":"A09","segs":[["A09",100.0,"מטאטאים ומגבים, מטליות רצפה, מטליות"]],"full":[[["n377",6.9],["n382",34.9],["n383",34.9],["n384",23.3]],[["n379",29.3],["n385",47.4],["n386",23.3]],[["n375",76.7],["n387",23.3]],[["n381",76.7],["n388",23.3]],[["n375",76.7],["n389",23.3]]],"cat_now":"A09","segs_now":[["A09",100.0,"מטאטאים ומגבים, מטליות רצפה, מטליות"]],"now":[[["n377",6.9],["n382",34.9],["n383",34.9],["n384",23.3]],[["n379",29.3],["n385",47.4],["n386",23.3]],[["n375",76.7],["n387",23.3]],[["n381",76.7],["n388",23.3]],[["n375",76.7],["n389",23.3]]]},"11:0:1":{"cat":"A01","segs":[["A01",66.5,"ניקוי רצפות"]],"full":[[["n390",66.5]],[["n390",66.5]],[["n390",66.5]],[["n390",66.5]],[["n390",66.5]]],"cat_now":"A01","segs_now":[["A01",66.5,"ניקוי רצפות"]],"now":[[["n390",66.5]],[["n390",66.5]],[["n390",66.5]],[["n390",66.5]],[["n390",66.5]]]},"11:1:1":{"cat":"A01","segs":[["A01",74.5,"ניקוי רצפות"],["A05",25.5,"מגבונים לניקוי"]],"full":[[["n390",74.5],["n391",25.5]],[["n390",74.5],["n392",25.5]],[["n390",74.5],["n392",25.5]],[["n390",74.5],["n393",25.5]],[["n390",74.5],["n393",25.5]]],"cat_now":"A01","segs_now":[["A01",74.5,"ניקוי רצפות"],["A05",25.5,"מגבונים לניקוי"]],"now":[[["n390",74.5],["n391",25.5]],[["n390",74.5],["n392",25.5]],[["n390",74.5],["n392",25.5]],[["n390",74.5],["n393",25.5]],[["n390",74.5],["n393",25.5]]]},"11:2:1":{"cat":"A05","segs":[["A05",100.0,"מגבונים לניקוי, נייר טואלט"]],"full":[[["n391",87.2],["n394",12.8]],[["n392",87.2],["n395",12.8]],[["n392",87.2],["n396",12.8]],[["n393",100.0]],[["n393",100.0]]],"cat_now":"A05","segs_now":[["A05",100.0,"מגבונים לניקוי, נייר טואלט"]],"now":[[["n391",87.2],["n394",12.8]],[["n392",87.2],["n395",12.8]],[["n392",87.2],["n396",12.8]],[["n393",100.0]],[["n393",100.0]]]},"11:3:1":{"cat":"A05","segs":[["A05",100.0,"מגבונים לניקוי, נייר טואלט"]],"full":[[["n394",100.0]],[["n395",100.0]],[["n396",100.0]],[["n393",100.0]],[["n393",100.0]]],"cat_now":"A05","segs_now":[["A05",100.0,"מגבונים לניקוי, נייר טואלט"]],"now":[[["n394",100.0]],[["n395",100.0]],[["n396",100.0]],[["n393",100.0]],[["n393",100.0]]]},"12:0:1":{"cat":"A01","segs":[["A01",100.0,"ניקוי רצפות"]],"full":[[["n397",100]],[["n397",100]],[["n398",100]],[["n398",100]],[["n398",100]]],"cat_now":"A01","segs_now":[["A01",100.0,"ניקוי רצפות"]],"now":[[["n397",100]],[["n397",100]],[["n398",100]],[["n398",100]],[["n398",100]]]},"12:1:1":{"cat":"A01","segs":[["A01",100.0,"ניקוי רצפות"]],"full":[[["n397",23.5],["n399",76.5]],[["n397",100]],[["n398",50.0],["n400",50.0]],[["n398",50.0],["n400",50.0]],[["n398",50.0],["n400",50.0]]],"cat_now":"A01","segs_now":[["A01",100.0,"ניקוי רצפות"]],"now":[[["n397",23.5],["n399",76.5]],[["n397",100]],[["n398",50.0],["n400",50.0]],[["n398",50.0],["n400",50.0]],[["n398",50.0],["n400",50.0]]]},"12:2:1":{"cat":"A01","segs":[["A01",100.0,"ניקוי רצפות"]],"full":[[["n399",100.0]],[["n397",100.0]],[["n400",100.0]],[["n400",100.0]],[["n400",100.0]]],"cat_now":"A01","segs_now":[["A01",100.0,"ניקוי רצפות"]],"now":[[["n399",100.0]],[["n397",100.0]],[["n400",100.0]],[["n400",100.0]],[["n400",100.0]]]},"13:0:1":{"cat":"A01","segs":[["A01",125.0,"ניקוי רצפות"]],"full":[[["n401",41.7],["n402",41.7],["n403",41.7]],[["n401",31.2],["n404",62.5],["n405",31.2]],[["n401",62.5],["n406",62.5]],[["n401",125.0]],[["n401",125.0]]],"cat_now":"A01","segs_now":[["A01",125.0,"ניקוי רצפות"]],"now":[[["n401",41.7],["n402",41.7],["n403",41.7]],[["n401",31.2],["n404",62.5],["n405",31.2]],[["n401",62.5],["n406",62.5]],[["n401",125.0]],[["n401",125.0]]]},"14:0:1":{"cat":"A01","segs":[["A01",100.0,"חלונות"]],"full":[[["n407",47.4],["n408",26.9],["n409",25.6]],[["n409",100.0]],[["n409",100.0]],[["n409",100.0]],[["n409",100.0]]],"cat_now":"A01","segs_now":[["A01",100.0,"חלונות"]],"now":[[["n407",47.4],["n408",26.9],["n409",25.6]],[["n409",100.0]],[["n409",100.0]],[["n409",100.0]],[["n409",100.0]]]},"14:1:1":{"cat":"A12","segs":[["A12",100.0,"נרות וגפרורים, סוללות"]],"full":[[["n410",35.1],["n411",32.4],["n412",32.4]],[["n413",35.1],["n414",32.4],["n415",32.4]],[["n416",35.1],["n417",32.4],["n418",32.4]],[["n419",51.4],["n420",48.6]],[["n421",51.4],["n422",48.6]]],"cat_now":"A12","segs_now":[["A12",100.0,"נרות וגפרורים, סוללות"]],"now":[[["n410",35.1],["n411",32.4],["n412",32.4]],[["n413",35.1],["n414",32.4],["n415",32.4]],[["n416",35.1],["n417",32.4],["n418",32.4]],[["n419",51.4],["n420",48.6]],[["n421",51.4],["n422",48.6]]]},"16:0:1":{"cat":"A01","segs":[["A01",62.1,"ניקוי כללי ומרססים"],["A11",4.4,"קוטלי חרקים"]],"full":[[["n423",55.5],["n424",11.0]],[["n423",55.5],["n425",11.0]],[["n426",41.6],["n427",24.9]],[["n426",55.5],["n428",11.0]],[["n423",55.5],["n429",11.0]]],"cat_now":"A01","segs_now":[["A01",62.1,"ניקוי כללי ומרססים"],["A11",4.4,"קוטלי חרקים"]],"now":[[["n423",55.5],["n424",11.0]],[["n423",55.5],["n425",11.0]],[["n426",41.6],["n427",24.9]],[["n426",55.5],["n428",11.0]],[["n423",55.5],["n429",11.0]]]},"16:1:1":{"cat":"A11","segs":[["A01",48.9,"ניקוי כללי ומרססים, מסיר שומנים"],["A11",51.1,"קוטלי חרקים"]],"full":[[["n424",44.5],["n430",55.5]],[["n425",44.5],["n431",55.5]],[["n427",16.8],["n432",41.6],["n433",41.6]],[["n428",44.5],["n434",55.5]],[["n429",44.5],["n435",55.5]]],"cat_now":"A11","segs_now":[["A01",48.9,"ניקוי כללי ומרססים, מסיר שומנים"],["A11",51.1,"קוטלי חרקים"]],"now":[[["n424",44.5],["n430",55.5]],[["n425",44.5],["n431",55.5]],[["n427",16.8],["n432",41.6],["n433",41.6]],[["n428",44.5],["n434",55.5]],[["n429",44.5],["n435",55.5]]]},"17:0:1":{"cat":"A06","segs":[["A06",100.0,"כלים חד-פעמיים (סכו\\"ם), כלים חד-פעמיים (צלחות), כלים חד-פעמיים (חד פעמי)"]],"full":[[["n436",27.4],["n437",27.4],["n438",18.8],["n439",18.8],["n440",7.7]],[["n441",27.4],["n442",27.4],["n443",11.1],["n444",11.1],["n445",15.3],["n446",7.7]],[["n447",27.4],["n448",27.4],["n449",15.8],["n450",21.8],["n451",7.7]],[["n452",54.7],["n453",15.8],["n454",21.8],["n446",7.7]],[["n455",54.7],["n453",15.8],["n456",21.8],["n457",7.7]]],"cat_now":"A06","segs_now":[["A06",100.0,"כלים חד-פעמיים (סכו\\"ם), כלים חד-פעמיים (צלחות), כלים חד-פעמיים (חד פעמי)"]],"now":[[["n436",27.4],["n437",27.4],["n438",18.8],["n439",18.8],["n440",7.7]],[["n441",27.4],["n442",27.4],["n443",11.1],["n444",11.1],["n445",15.3],["n446",7.7]],[["n447",27.4],["n448",27.4],["n449",15.8],["n450",21.8],["n451",7.7]],[["n452",54.7],["n453",15.8],["n454",21.8],["n446",7.7]],[["n455",54.7],["n453",15.8],["n456",21.8],["n457",7.7]]]},"17:1:1":{"cat":"A06","segs":[["A06",100.0,"כלים חד-פעמיים (צלחות), כלים חד-פעמיים (סכו\\"ם)"]],"full":[[["n440",21.2],["n458",30.6],["n446",30.6],["n459",17.7]],[["n446",81.0],["n460",19.0]],[["n451",29.9],["n461",37.6],["n462",32.5]],[["n446",17.4],["n463",25.1],["n464",25.1],["n465",32.5]],[["n457",12.4],["n466",27.6],["n467",27.6],["n465",32.5]]],"cat_now":"A06","segs_now":[["A06",100.0,"כלים חד-פעמיים (צלחות), כלים חד-פעמיים (סכו\\"ם)"]],"now":[[["n440",21.2],["n458",30.6],["n446",30.6],["n459",17.7]],[["n446",81.0],["n460",19.0]],[["n451",29.9],["n461",37.6],["n462",32.5]],[["n446",17.4],["n463",25.1],["n464",25.1],["n465",32.5]],[["n457",12.4],["n466",27.6],["n467",27.6],["n465",32.5]]]},"17:2:1":{"cat":"A06","segs":[["A06",100.0,"כלים חד-פעמיים (צלחות), כלים חד-פעמיים, כלים חד-פעמיים (סכו\\"ם)"]],"full":[[["n459",17.1],["n468",31.6],["n469",31.6],["n470",19.7]],[["n471",17.6],["n472",16.7],["n473",16.7],["n474",29.2],["n475",19.7]],[["n462",5.1],["n476",18.8],["n477",18.8],["n478",13.7],["n479",23.9],["n480",19.7]],[["n465",5.1],["n481",37.6],["n482",37.6],["n480",19.7]],[["n465",5.1],["n481",37.6],["n482",37.6],["n483",19.7]]],"cat_now":"A06","segs_now":[["A06",100.0,"כלים חד-פעמיים (צלחות), כלים חד-פעמיים, כלים חד-פעמיים (סכו\\"ם)"]],"now":[[["n459",17.1],["n468",31.6],["n469",31.6],["n470",19.7]],[["n471",17.6],["n472",16.7],["n473",16.7],["n474",29.2],["n475",19.7]],[["n462",5.1],["n476",18.8],["n477",18.8],["n478",13.7],["n479",23.9],["n480",19.7]],[["n465",5.1],["n481",37.6],["n482",37.6],["n480",19.7]],[["n465",5.1],["n481",37.6],["n482",37.6],["n483",19.7]]]},"17:3:1":{"cat":"A06","segs":[["A06",100.0,"כלים חד-פעמיים (צלחות)"]],"full":[[["n470",5.4],["n484",39.9],["n485",32.5],["n486",22.2]],[["n475",17.9],["n487",12.5],["n488",12.5],["n488",12.5],["n489",44.4]],[["n480",18.0],["n490",37.6],["n491",44.4]],[["n480",55.6],["n492",44.4]],[["n483",5.4],["n493",25.1],["n494",25.1],["n495",44.4]]],"cat_now":"A06","segs_now":[["A06",100.0,"כלים חד-פעמיים (צלחות)"]],"now":[[["n470",5.4],["n484",39.9],["n485",32.5],["n486",22.2]],[["n475",17.9],["n487",12.5],["n488",12.5],["n488",12.5],["n489",44.4]],[["n480",18.0],["n490",37.6],["n491",44.4]],[["n480",55.6],["n492",44.4]],[["n483",5.4],["n493",25.1],["n494",25.1],["n495",44.4]]]},"17:4:1":{"cat":"A06","segs":[["A06",100.0,"כלים חד-פעמיים (צלחות)"]],"full":[[["n486",10.9],["n496",26.7],["n497",16.3],["n498",11.9],["n499",11.9],["n500",22.3]],[["n489",10.1],["n501",42.9],["n502",47.0]],[["n491",10.1],["n503",42.9],["n504",21.4],["n505",21.4],["n506",4.3]],[["n492",53.0],["n507",42.8],["n508",4.2]],[["n495",53.0],["n509",47.0]]],"cat_now":"A06","segs_now":[["A06",100.0,"כלים חד-פעמיים (צלחות)"]],"now":[[["n486",10.9],["n496",26.7],["n497",16.3],["n498",11.9],["n499",11.9],["n500",22.3]],[["n489",10.1],["n501",42.9],["n502",47.0]],[["n491",10.1],["n503",42.9],["n504",21.4],["n505",21.4],["n506",4.3]],[["n492",53.0],["n507",42.8],["n508",4.2]],[["n495",53.0],["n509",47.0]]]},"17:5:1":{"cat":"A10","segs":[["A06",38.5,"כלים חד-פעמיים (צלחות)"],["A10",61.5,"מטהרי אויר"]],"full":[[["n510",17.7],["n511",20.8],["n512",20.5],["n513",20.5],["n514",20.5]],[["n515",38.5],["n512",20.5],["n513",20.5],["n516",20.5]],[["n506",17.1],["n517",21.4],["n512",20.5],["n513",20.5],["n518",20.5]],[["n508",38.5],["n512",20.5],["n513",20.5],["n519",20.5]],[["n509",38.5],["n512",20.5],["n513",20.5],["n520",20.5]]],"cat_now":"A10","segs_now":[["A06",38.5,"כלים חד-פעמיים (צלחות)"],["A10",61.5,"מטהרי אויר"]],"now":[[["n510",17.7],["n511",20.8],["n512",20.5],["n513",20.5],["n514",20.5]],[["n515",38.5],["n512",20.5],["n513",20.5],["n516",20.5]],[["n506",17.1],["n517",21.4],["n512",20.5],["n513",20.5],["n518",20.5]],[["n508",38.5],["n512",20.5],["n513",20.5],["n519",20.5]],[["n509",38.5],["n512",20.5],["n513",20.5],["n520",20.5]]]},"18:0:1":{"cat":"A06","segs":[["A06",100.0,"כלים חד-פעמיים (חד פעמי), כלים חד-פעמיים (כוסות)"]],"full":[[["n521",71.0],["n522",29.0]],[["n523",71.0],["n524",29.0]],[["n525",35.5],["n526",35.5],["n527",29.0]],[["n528",71.0],["n529",17.8],["n529",11.2]],[["n528",71.0],["n530",29.0]]],"cat_now":"A06","segs_now":[["A06",100.0,"כלים חד-פעמיים (חד פעמי), כלים חד-פעמיים (כוסות)"]],"now":[[["n521",71.0],["n522",29.0]],[["n523",71.0],["n524",29.0]],[["n525",35.5],["n526",35.5],["n527",29.0]],[["n528",71.0],["n529",17.8],["n529",11.2]],[["n528",71.0],["n530",29.0]]]},"18:1:1":{"cat":"A06","segs":[["A06",100.0,"כלים חד-פעמיים (חד פעמי), כלים חד-פעמיים (כוסות)"]],"full":[[["n522",6.6],["n531",35.5],["n532",35.5],["n533",22.4]],[["n524",42.1],["n534",35.5],["n535",22.4]],[["n527",42.1],["n536",35.5],["n537",22.4]],[["n529",6.6],["n538",35.6],["n539",53.3],["n540",4.6]],[["n530",42.1],["n541",53.3],["n542",4.6]]],"cat_now":"A06","segs_now":[["A06",100.0,"כלים חד-פעמיים (חד פעמי), כלים חד-פעמיים (כוסות)"]],"now":[[["n522",6.6],["n531",35.5],["n532",35.5],["n533",22.4]],[["n524",42.1],["n534",35.5],["n535",22.4]],[["n527",42.1],["n536",35.5],["n537",22.4]],[["n529",6.6],["n538",35.6],["n539",53.3],["n540",4.6]],[["n530",42.1],["n541",53.3],["n542",4.6]]]},"18:2:1":{"cat":"A06","segs":[["A06",100.0,"כלים חד-פעמיים (חד פעמי), כלים חד-פעמיים (סכו\\"ם), כלים חד-פעמיים (צלחות)"]],"full":[[["n533",48.6],["n543",51.4]],[["n535",13.1],["n544",35.5],["n545",51.4]],[["n537",13.1],["n546",35.5],["n545",51.4]],[["n540",48.6],["n547",51.4]],[["n542",48.6],["n547",51.4]]],"cat_now":"A06","segs_now":[["A06",100.0,"כלים חד-פעמיים (חד פעמי), כלים חד-פעמיים (סכו\\"ם), כלים חד-פעמיים (צלחות)"]],"now":[[["n533",48.6],["n543",51.4]],[["n535",13.1],["n544",35.5],["n545",51.4]],[["n537",13.1],["n546",35.5],["n545",51.4]],[["n540",48.6],["n547",51.4]],[["n542",48.6],["n547",51.4]]]},"18:3:1":{"cat":"A06","segs":[["A06",100.0,"כלים חד-פעמיים (סכו\\"ם), כלים חד-פעמיים (צלחות)"]],"full":[[["n543",8.7],["n548",43.7],["n549",47.5]],[["n550",49.5],["n551",50.5]],[["n550",49.5],["n552",50.5]],[["n547",22.4],["n553",77.6]],[["n547",22.4],["n553",77.6]]],"cat_now":"A06","segs_now":[["A06",100.0,"כלים חד-פעמיים (סכו\\"ם), כלים חד-פעמיים (צלחות)"]],"now":[[["n543",8.7],["n548",43.7],["n549",47.5]],[["n550",49.5],["n551",50.5]],[["n550",49.5],["n552",50.5]],[["n547",22.4],["n553",77.6]],[["n547",22.4],["n553",77.6]]]},"18:4:1":{"cat":"A06","segs":[["A06",100.0,"כלים חד-פעמיים (סכו\\"ם), כלים חד-פעמיים (צלחות)"]],"full":[[["n554",100.0]],[["n555",100.0]],[["n555",100.0]],[["n556",100.0]],[["n556",100.0]]],"cat_now":"A06","segs_now":[["A06",100.0,"כלים חד-פעמיים (סכו\\"ם), כלים חד-פעמיים (צלחות)"]],"now":[[["n554",100.0]],[["n555",100.0]],[["n555",100.0]],[["n556",100.0]],[["n556",100.0]]]},"19:0:1":{"cat":"B02","segs":[["B01",46.4,"שמפו"],["B02",53.6,"סבון ידיים, סבון מוצק"]],"full":[[["n557",61.9],["n558",38.1]],[["n559",61.9],["n560",38.1]],[["n559",61.9],["n561",38.1]],[["n559",61.9],["n562",38.1]]],"cat_now":"B02","segs_now":[["B01",46.4,"שמפו"],["B02",53.6,"סבון ידיים, סבון מוצק"]],"now":[[["n557",61.9],["n558",38.1]],[["n559",61.9],["n560",38.1]],[["n559",61.9],["n561",38.1]],[["n559",61.9],["n562",38.1]]]},"19:1:1":{"cat":"B02","segs":[["B02",50.0,"סבון לגבר, סבון מוצק"],["B11",16.7,"פלסטרים וחיטוי"],["A02",33.3,"אקונומיקה, אסלה ואמבטיה"]],"full":[[["n563",38.1],["n564",28.6],["n565",33.3]],[["n560",14.3],["n566",52.4],["n565",33.3]],[["n567",31.7],["n568",34.9],["n569",33.3]],[["n570",40.5],["n571",26.2],["n572",33.3]]],"cat_now":"B02","segs_now":[["B02",50.0,"סבון לגבר, סבון מוצק"],["B11",16.7,"פלסטרים וחיטוי"],["A02",33.3,"אקונומיקה, אסלה ואמבטיה"]],"now":[[["n563",38.1],["n564",28.6],["n565",33.3]],[["n560",14.3],["n566",52.4],["n565",33.3]],[["n567",31.7],["n568",34.9],["n569",33.3]],[["n570",40.5],["n571",26.2],["n572",33.3]]]},"20:0:1":{"cat":"A06","segs":[["A06",100.0,"כלים חד-פעמיים (כוסות)"]],"full":[[["n573",75.0],["n574",25.0]],[["n575",100]],[["n576",100]],[["n574",100]]],"cat_now":"A06","segs_now":[["A06",100.0,"כלים חד-פעמיים (כוסות)"]],"now":[[["n573",75.0],["n574",25.0]],[["n575",100]],[["n576",100]],[["n574",100]]]},"20:2:1":{"cat":"A06","segs":[["A06",100.0,"כלים חד-פעמיים (כוסות)"]],"full":[[["n574",50.0],["n577",50.0]],[["n573",100]],[["n576",50.0],["n578",50.0]],[["n574",50.0],["n579",50.0]]],"cat_now":"A06","segs_now":[["A06",100.0,"כלים חד-פעמיים (כוסות)"]],"now":[[["n574",50.0],["n577",50.0]],[["n573",100]],[["n576",50.0],["n578",50.0]],[["n574",50.0],["n579",50.0]]]},"20:3:1":{"cat":"A06","segs":[["A06",100.0,"כלים חד-פעמיים (כוסות)"]],"full":[[["n580",50.0],["n581",50.0]],[["n573",100.0]],[["n578",100.0]],[["n579",100.0]]],"cat_now":"A06","segs_now":[["A06",100.0,"כלים חד-פעמיים (כוסות)"]],"now":[[["n580",50.0],["n581",50.0]],[["n573",100.0]],[["n578",100.0]],[["n579",100.0]]]},"20:3:-1":{"cat":"A02","segs":[["A02",100.0,"ניקוי אסלות"]],"full":[[["n582",100]],[["n582",100]],[["n582",100]],[["n582",100]]],"cat_now":"A02","segs_now":[["A02",100.0,"ניקוי אסלות"]],"now":[[["n582",100]],[["n582",100]],[["n582",100]],[["n582",100]]]},"20:2:-1":{"cat":"A02","segs":[["A02",100.0,"אמבטיה ואבנית, ניקוי אסלות"]],"full":[[["n582",33.3],["n583",66.7]],[["n582",33.3],["n583",66.7]],[["n582",33.3],["n583",66.7]],[["n582",33.3],["n584",66.7]]],"cat_now":"A02","segs_now":[["A02",100.0,"אמבטיה ואבנית, ניקוי אסלות"]],"now":[[["n582",33.3],["n583",66.7]],[["n582",33.3],["n583",66.7]],[["n582",33.3],["n583",66.7]],[["n582",33.3],["n584",66.7]]]},"20:1:-1":{"cat":"A02","segs":[["A02",91.7,"אמבטיה ואבנית, ניקוי אסלות"],["A01",8.3,"ניקוי מיוחד"]],"full":[[["n583",66.7],["n585",33.3]],[["n583",66.7],["n586",33.3]],[["n583",66.7],["n587",33.3]],[["n584",66.7],["n588",33.3]]],"cat_now":"A02","segs_now":[["A02",91.7,"אמבטיה ואבנית, ניקוי אסלות"],["A01",8.3,"ניקוי מיוחד"]],"now":[[["n583",66.7],["n585",33.3]],[["n583",66.7],["n586",33.3]],[["n583",66.7],["n587",33.3]],[["n584",66.7],["n588",33.3]]]},"20:0:-1":{"cat":"A02","segs":[["A02",75.0,"ניקוי אסלות, אמבטיה ואבנית"],["A01",25.0,"ניקוי מיוחד"]],"full":[[["n585",100.0]],[["n586",100.0]],[["n587",100.0]],[["n588",100.0]]],"cat_now":"A02","segs_now":[["A02",75.0,"ניקוי אסלות, אמבטיה ואבנית"],["A01",25.0,"ניקוי מיוחד"]],"now":[[["n585",100.0]],[["n586",100.0]],[["n587",100.0]],[["n588",100.0]]]},"20:head:1":{"cat":"A07","segs":[["A07",91.0,"רדיד אלומיניום"]],"full":[[["n589",45.5],["n590",45.5]],[["n589",45.5],["n591",45.5]],[["n589",45.5],["n592",45.5]],[["n589",45.5],["n593",45.5]]],"cat_now":"A07","segs_now":[["A07",91.0,"רדיד אלומיניום"]],"now":[[["n589",45.5],["n590",45.5]],[["n589",45.5],["n591",45.5]],[["n589",45.5],["n592",45.5]],[["n589",45.5],["n593",45.5]]]},"21:0:1":{"cat":"A08","segs":[["A08",100.0,"שקיות אשפה"]],"full":[[["n594",50.0],["n595",50.0]],[["n596",50.0],["n595",50.0]],[["n597",50.0],["n595",50.0]],[["n598",100.0]]],"cat_now":"A08","segs_now":[["A08",100.0,"שקיות אשפה"]],"now":[[["n594",50.0],["n595",50.0]],[["n596",50.0],["n595",50.0]],[["n597",50.0],["n595",50.0]],[["n598",100.0]]]},"21:1:1":{"cat":"A07","segs":[["A08",12.5,"שקיות אשפה"],["A07",87.5,"שקיות אוכל, ניילון נצמד"]],"full":[[["n595",50.0],["n599",50.0]],[["n600",50.0],["n601",50.0]],[["n602",40.0],["n603",40.0],["n604",20.0]],[["n605",50.0],["n606",50.0]]],"cat_now":"A07","segs_now":[["A08",12.5,"שקיות אשפה"],["A07",87.5,"שקיות אוכל, ניילון נצמד"]],"now":[[["n595",50.0],["n599",50.0]],[["n600",50.0],["n601",50.0]],[["n602",40.0],["n603",40.0],["n604",20.0]],[["n605",50.0],["n606",50.0]]]},"21:2:1":{"cat":"A07","segs":[["A07",100.0,"ניילון נצמד, נייר אפייה ועטיפה, שקיות אוכל"]],"full":[[["n607",50.0],["n608",50.0]],[["n609",50.0],["n608",50.0]],[["n604",20.0],["n610",40.0],["n611",40.0]],[["n612",50.0],["n610",50.0]]],"cat_now":"A07","segs_now":[["A07",100.0,"ניילון נצמד, נייר אפייה ועטיפה, שקיות אוכל"]],"now":[[["n607",50.0],["n608",50.0]],[["n609",50.0],["n608",50.0]],[["n604",20.0],["n610",40.0],["n611",40.0]],[["n612",50.0],["n610",50.0]]]},"21:2:-1":{"cat":"A07","segs":[["A07",100.0,"שקיות אוכל, תבניות אפייה, נייר אפייה ועטיפה"]],"full":[[["n608",14.4],["n613",17.7],["n614",17.7],["n615",17.7],["n616",32.6]],[["n608",14.4],["n617",17.7],["n618",17.7],["n615",17.7],["n619",26.5],["n620",6.1]],[["n610",14.4],["n621",17.7],["n622",17.7],["n615",17.7],["n623",26.0],["n624",6.6]],[["n610",14.4],["n625",26.5],["n615",26.5],["n626",32.6]]],"cat_now":"A07","segs_now":[["A07",100.0,"שקיות אוכל, תבניות אפייה, נייר אפייה ועטיפה"]],"now":[[["n608",14.4],["n613",17.7],["n614",17.7],["n615",17.7],["n616",32.6]],[["n608",14.4],["n617",17.7],["n618",17.7],["n615",17.7],["n619",26.5],["n620",6.1]],[["n610",14.4],["n621",17.7],["n622",17.7],["n615",17.7],["n623",26.0],["n624",6.6]],[["n610",14.4],["n625",26.5],["n615",26.5],["n626",32.6]]]},"21:1:-1":{"cat":"A07","segs":[["A07",100.0,"תבניות אפייה"]],"full":[[["n627",33.7],["n628",33.1],["n629",33.1]],[["n620",20.4],["n630",26.5],["n631",26.5],["n632",26.5]],[["n624",20.4],["n633",26.5],["n634",26.7],["n635",26.5]],[["n636",33.7],["n637",33.1],["n638",33.1]]],"cat_now":"A07","segs_now":[["A07",100.0,"תבניות אפייה"]],"now":[[["n627",33.7],["n628",33.1],["n629",33.1]],[["n620",20.4],["n630",26.5],["n631",26.5],["n632",26.5]],[["n624",20.4],["n633",26.5],["n634",26.7],["n635",26.5]],[["n636",33.7],["n637",33.1],["n638",33.1]]]},"21:head:1":{"cat":"A07","segs":[["A07",91.0,"תבניות אפייה"]],"full":[[["n616",91.0]],[["n619",91.0]],[["n635",91.0]],[["n626",91.0]]],"cat_now":"A07","segs_now":[["A07",91.0,"תבניות אפייה"]],"now":[[["n616",91.0]],[["n619",91.0]],[["n635",91.0]],[["n626",91.0]]]}}`),cells:{hive:{12:{cat:`A05`,full:[`n639`],cat_now:`A05`,now:[`n639`]},13:{cat:`A05`,full:[`n639`],cat_now:`A05`,now:[`n639`]},14:{cat:`A05`,full:[`n639`],cat_now:`A05`,now:[`n639`]},9:{cat:`A05`,full:[`n640`],cat_now:`A05`,now:[`n640`]},10:{cat:`A05`,full:[`n641`],cat_now:`A05`,now:[`n641`]},11:{cat:`A05`,full:[`n641`],cat_now:`A05`,now:[`n641`]},6:{cat:`A05`,full:[`n642`],cat_now:`A05`,now:[`n642`]},7:{cat:`A05`,full:[`n643`],cat_now:`A05`,now:[`n643`]},8:{cat:`A05`,full:[`n644`],cat_now:`A05`,now:[`n644`]},3:{cat:`A05`,full:[`n645`],cat_now:`A05`,now:[`n645`]},4:{cat:`A05`,full:[`n645`],cat_now:`A05`,now:[`n645`]},5:{cat:`A05`,full:[`n645`],cat_now:`A05`,now:[`n645`]},0:{cat:`A10`,full:[`n646`],cat_now:`A10`,now:[`n646`]},1:{cat:`A10`,full:[`n646`],cat_now:`A10`,now:[`n646`]},2:{cat:`A10`,full:[`n647`],cat_now:`A10`,now:[`n647`]}}},pallets:[{id:`T1-S-10`,zone:`tent1`,cat:`C01`,x:883.35,z:460,full:[`n648`],now:[`n648`],stack:`packs`},{id:`T1-S-09`,zone:`tent1`,cat:`C01`,x:783.35,z:460,full:[`n648`],now:[`n648`],stack:`packs`},{id:`T1-S-08`,zone:`tent1`,cat:`C01`,x:683.35,z:460,full:[`n648`],now:[`n648`],stack:`packs`},{id:`T1-S-07`,zone:`tent1`,cat:`A05`,x:583.35,z:460,full:[`n649`],now:[`n649`],stack:`packs`},{id:`T1-S-06`,zone:`tent1`,cat:`A05`,x:483.35,z:460,full:[`n650`],now:[`n650`],stack:`packs`},{id:`T1-S-05`,zone:`tent1`,cat:`C01`,x:383.35,z:460,full:[`n651`],now:[`n651`],stack:`packs`},{id:`T1-S-04`,zone:`tent1`,cat:`C01`,x:283.35,z:460,full:[`n652`],now:[`n652`],stack:`packs`},{id:`T1-S-03`,zone:`tent1`,cat:`A05`,x:183.35,z:460,full:[`n653`],now:[`n653`],stack:`packs`},{id:`T1-S-02`,zone:`tent1`,cat:`A05`,x:83.35,z:460,full:[`n654`],now:[`n654`],stack:`packs`},{id:`T1-S-01`,zone:`tent1`,cat:`A05`,x:-16.65,z:460,full:[`n655`],now:[`n655`],stack:`packs`},{id:`T1-MC-02`,zone:`tent1`,cat:`A05`,x:673.35,z:750,rotation:90,full:[`n656`],now:[`n656`],stack:`packs`,low:!0},{id:`T1-MC-01`,zone:`tent1`,cat:`A05`,x:553.35,z:750,rotation:270,full:[`n657`],now:[`n657`],stack:`packs`,low:!0},{id:`T1-MA-03`,zone:`tent1`,cat:`A05`,x:233.35,z:750,rotation:90,full:[`n658`],now:[`n658`],stack:`packs`,low:!0},{id:`T1-MA-02`,zone:`tent1`,cat:`A05`,x:113.35,z:750,rotation:90,full:[`n659`],now:[`n659`],stack:`packs`,low:!0},{id:`T1-MA-01`,zone:`tent1`,cat:`A06`,x:-6.65,z:750,rotation:270,full:[`n660`,`n661`],now:[`n660`,`n661`],stack:`packs`,low:!0},{id:`T1-L-10`,zone:`tent1`,cat:`A02`,x:883.35,z:1140,rotation:180,full:[`n662`],now:[`n662`],stack:`cartons`},{id:`T1-L-09`,zone:`tent1`,cat:`A02`,x:783.35,z:1140,rotation:180,full:[`n662`],now:[`n662`],stack:`cartons`},{id:`T1-L-08`,zone:`tent1`,cat:`A02`,x:683.35,z:1140,rotation:180,full:[`n663`],now:[`n663`],stack:`cartons`},{id:`T1-L-07`,zone:`tent1`,cat:`A02`,x:583.35,z:1140,rotation:180,full:[`n663`],now:[`n663`],stack:`cartons`},{id:`T1-L-06`,zone:`tent1`,cat:`C01`,x:483.35,z:1140,rotation:180,full:[`n664`],now:[`n664`],stack:`cartons`},{id:`T1-L-05`,zone:`tent1`,cat:`C01`,x:383.35,z:1140,rotation:180,full:[`n664`],now:[`n664`],stack:`cartons`},{id:`T1-L-04`,zone:`tent1`,cat:`C01`,x:283.35,z:1140,rotation:180,full:[`n664`],now:[`n664`],stack:`cartons`},{id:`T1-L-03`,zone:`tent1`,cat:`A02`,x:183.35,z:1140,rotation:180,full:[`n665`],now:[`n665`],stack:`cartons`},{id:`T1-L-02`,zone:`tent1`,cat:`A02`,x:83.35,z:1140,rotation:180,full:[`n665`],now:[`n665`],stack:`cartons`},{id:`T1-L-01`,zone:`tent1`,cat:`A02`,x:-16.65,z:1140,rotation:180,full:[`n665`],now:[`n665`],stack:`cartons`},{id:`T1-MD-02`,zone:`tent1`,cat:`C01`,x:673.35,z:850,rotation:90,full:[`n666`],now:[`n666`],stack:`cartons`,low:!0},{id:`T1-MD-01`,zone:`tent1`,cat:`C01`,x:553.35,z:850,rotation:270,full:[`n666`],now:[`n666`],stack:`cartons`,low:!0},{id:`T1-MB-03`,zone:`tent1`,cat:`C01`,x:233.35,z:850,rotation:90,full:[`n667`],now:[`n667`],stack:`cartons`,low:!0},{id:`T1-MB-02`,zone:`tent1`,cat:`A04`,x:113.35,z:850,rotation:90,full:[`n668`,`n669`,`n670`],now:[`n668`,`n669`,`n670`],stack:`cartons`,low:!0},{id:`T1-MB-01`,zone:`tent1`,cat:`A02`,x:-6.65,z:850,rotation:270,full:[`n671`],now:[`n671`],stack:`cartons`,low:!0},{id:`T2-L-12`,zone:`tent2`,cat:`C01`,x:-116.65,z:1140,rotation:180,full:[`n672`],now:[`n672`],stack:`cartons`},{id:`T2-L-11`,zone:`tent2`,cat:`C01`,x:-216.65,z:1140,rotation:180,full:[`n672`],now:[`n672`],stack:`cartons`},{id:`T2-L-10`,zone:`tent2`,cat:`C01`,x:-316.65,z:1140,rotation:180,full:[`n672`],now:[`n672`],stack:`cartons`},{id:`T2-L-09`,zone:`tent2`,cat:`A08`,x:-416.65,z:1140,rotation:180,full:[`n673`],now:[`n673`],stack:`cartons`},{id:`T2-L-08`,zone:`tent2`,cat:`A08`,x:-516.65,z:1140,rotation:180,full:[`n673`],now:[`n673`],stack:`cartons`},{id:`T2-L-07`,zone:`tent2`,cat:`A08`,x:-616.65,z:1140,rotation:180,full:[`n673`],now:[`n673`],stack:`cartons`},{id:`T2-L-06`,zone:`tent2`,cat:`A08`,x:-716.65,z:1140,rotation:180,full:[`n674`],now:[`n674`],stack:`cartons`},{id:`T2-L-05`,zone:`tent2`,cat:`A08`,x:-816.65,z:1140,rotation:180,full:[`n675`],now:[`n675`],stack:`cartons`},{id:`T2-L-04`,zone:`tent2`,cat:`A08`,x:-916.65,z:1140,rotation:180,full:[`n675`],now:[`n675`],stack:`cartons`},{id:`T2-L-03`,zone:`tent2`,cat:`A08`,x:-1016.65,z:1140,rotation:180,full:[`n676`],now:[`n676`],stack:`cartons`},{id:`T2-L-02`,zone:`tent2`,cat:`C01`,x:-1116.65,z:1140,rotation:180,full:[`n677`,`n678`],now:[`n677`,`n678`],stack:`cartons`},{id:`T2-L-01`,zone:`tent2`,cat:`C01`,x:-1216.65,z:1140,rotation:180,full:[`n679`,`n680`],now:[`n679`,`n680`],stack:`cartons`},{id:`T2-E-01`,zone:`tent2`,cat:`C01`,x:-1206.65,z:600,rotation:90,full:[`n681`,`n682`],now:[`n681`,`n682`],stack:`cartons`},{id:`T2-E-02`,zone:`tent2`,cat:`C01`,x:-1206.65,z:700,rotation:90,full:[`n683`,`n684`,`n685`],now:[`n683`,`n684`,`n685`],stack:`cartons`},{id:`T2-E-03`,zone:`tent2`,cat:`C01`,x:-1206.65,z:800,rotation:90,full:[`n686`,`n687`],now:[`n686`,`n687`],stack:`cartons`},{id:`T2-E-04`,zone:`tent2`,cat:`C01`,x:-1206.65,z:900,rotation:90,full:[`n688`,`n689`,`n690`],now:[`n688`,`n689`,`n690`],stack:`cartons`},{id:`T2-E-05`,zone:`tent2`,cat:`C01`,x:-1206.65,z:1e3,rotation:90,full:[`n691`,`n692`,`n693`],now:[`n691`,`n692`,`n693`],stack:`cartons`},{id:`T2-SL-01`,zone:`tent2`,cat:`C01`,x:-1216.65,z:460,full:[`n694`,`n695`],now:[`n694`,`n695`],stack:`cartons`},{id:`T2-SR-05`,zone:`tent2`,cat:`C01`,x:-116.65,z:460,full:[`n696`],now:[`n696`],stack:`cartons`},{id:`T2-SR-04`,zone:`tent2`,cat:`C01`,x:-216.65,z:460,full:[`n696`],now:[`n696`],stack:`cartons`},{id:`T2-SR-03`,zone:`tent2`,cat:`C01`,x:-316.65,z:460,full:[`n697`],now:[`n697`],stack:`cartons`},{id:`T2-SR-02`,zone:`tent2`,cat:`C01`,x:-416.65,z:460,full:[`n697`],now:[`n697`],stack:`cartons`},{id:`T2-SR-01`,zone:`tent2`,cat:`A12`,x:-516.65,z:460,full:[`n698`],now:[`n698`],stack:`cartons`},{id:`T2-M-03`,zone:`tent2`,cat:`C01`,x:-326.65,z:850,rotation:90,full:[`n699`],now:[`n699`],stack:`cartons`,low:!0},{id:`T2-M-02`,zone:`tent2`,cat:`C01`,x:-446.65,z:850,rotation:90,full:[`n699`],now:[`n699`],stack:`cartons`,low:!0},{id:`T2-M-01`,zone:`tent2`,cat:`C01`,x:-566.65,z:850,rotation:270,full:[`n699`],now:[`n699`],stack:`cartons`,low:!0},{id:`T2-N-03`,zone:`tent2`,cat:`A09`,x:-326.65,z:750,rotation:90,full:[`n700`],now:[`n700`],stack:`cartons`,low:!0},{id:`T2-N-02`,zone:`tent2`,cat:`A09`,x:-446.65,z:750,rotation:90,full:[`n701`,`n702`],now:[`n701`,`n702`],stack:`cartons`,low:!0},{id:`T2-N-01`,zone:`tent2`,cat:`A12`,x:-566.65,z:750,rotation:270,full:[`n703`,`n704`,`n705`],now:[`n703`,`n704`,`n705`],stack:`cartons`,low:!0},{id:`BRG-01`,zone:`bargains`,cat:`BARGAINS`,x:1143.35,z:700,rotation:90,full:[],now:[],stack:`cartons`,low:!0,title:`אזור מציאות`},{id:`BRG-02`,zone:`bargains`,cat:`BARGAINS`,x:1143.35,z:800,rotation:90,full:[],now:[],stack:`cartons`,low:!0,title:`אזור מציאות`},{id:`BRG-03`,zone:`bargains`,cat:`BARGAINS`,x:1143.35,z:900,rotation:90,full:[],now:[],stack:`cartons`,low:!0,title:`אזור מציאות`}],pallets_prev:{"T2-L-01":[[-1216.65,1140,180]],"T2-L-02":[[-1116.65,1140,180]],"T2-L-03":[[-1016.65,1140,180]],"T2-L-04":[[-916.65,1140,180]],"T2-L-05":[[-816.65,1140,180]],"T2-L-06":[[-716.65,1140,180]],"T2-L-07":[[-616.65,1140,180]],"T2-L-08":[[-516.65,1140,180]],"T2-L-09":[[-416.65,1140,180]],"T2-L-10":[[-316.65,1140,180]],"T2-L-11":[[-216.65,1140,180]],"T2-L-12":[[-116.65,1140,180]],"T2-E-01":[[-1206.65,600,90]],"T2-E-02":[[-1206.65,700,90]],"T2-E-03":[[-1206.65,800,90]],"T2-E-04":[[-1206.65,900,90]],"T2-E-05":[[-1206.65,1e3,90]],"T2-SL-01":[[-1216.65,460,0]],"T2-SL-02":[[-1116.65,460,0]],"T2-SL-03":[[-1016.65,460,0]],"T2-SR-01":[[-516.65,460,0]],"T2-SR-02":[[-416.65,460,0]],"T2-SR-03":[[-316.65,460,0]],"T2-SR-04":[[-216.65,460,0]],"T2-SR-05":[[-116.65,460,0]],"T2-M-01":[[-516.65,800,0],[-516.65,860,0],[-566.65,850,270]],"T2-M-02":[[-416.65,800,0],[-416.65,860,0],[-446.65,850,90]],"T2-M-03":[[-316.65,800,0],[-316.65,860,0],[-326.65,850,90]],"T1-L-01":[[-16.65,1140,180]],"T1-L-02":[[83.35,1140,180]],"T1-L-03":[[183.35,1140,180]],"T1-L-04":[[283.35,1140,180]],"T1-L-05":[[383.35,1140,180]],"T1-L-06":[[483.35,1140,180]],"T1-L-07":[[583.35,1140,180]],"T1-L-08":[[683.35,1140,180]],"T1-L-09":[[783.35,1140,180]],"T1-L-10":[[883.35,1140,180]],"T1-S-01":[[-16.65,460,0]],"T1-S-02":[[83.35,460,0]],"T1-S-03":[[183.35,460,0]],"T1-S-04":[[283.35,460,0]],"T1-S-05":[[383.35,460,0]],"T1-S-06":[[483.35,460,0]],"T1-S-07":[[583.35,460,0]],"T1-S-08":[[683.35,460,0]],"T1-S-09":[[783.35,460,0]],"T1-S-10":[[883.35,460,0]],"T1-M-01":[[-16.65,800,0]],"T1-M-02":[[83.35,800,0]],"T1-M-03":[[183.35,800,0]],"BRG-01":[[483.35,800,0],[1233.35,800,0],[1143.35,700,90]],"BRG-02":[[583.35,800,0],[1333.35,800,0],[1143.35,800,90]],"BRG-03":[[683.35,800,0],[1433.35,800,0],[1143.35,900,90]],"T1-N-01":[[483.35,800,0]],"T1-N-02":[[583.35,800,0]],"T1-N-03":[[683.35,800,0]],"T2-N-01":[[-516.65,740,180],[-566.65,750,270]],"T2-N-02":[[-416.65,740,180],[-446.65,750,90]],"T2-N-03":[[-316.65,740,180],[-326.65,750,90]],"T1-MA-01":[[-16.65,740,180],[-6.65,750,270]],"T1-MA-02":[[83.35,740,180],[113.35,750,90]],"T1-MA-03":[[183.35,740,180],[233.35,750,90]],"T1-MB-01":[[-16.65,860,0],[-6.65,850,270]],"T1-MB-02":[[83.35,860,0],[113.35,850,90]],"T1-MB-03":[[183.35,860,0],[233.35,850,90]],"T1-MC-01":[[483.35,740,180],[553.35,750,270]],"T1-MC-02":[[583.35,740,180],[673.35,750,90]],"T1-MC-03":[[683.35,740,180]],"T1-MD-01":[[483.35,860,0],[553.35,850,270]],"T1-MD-02":[[583.35,860,0],[673.35,850,90]],"T1-MD-03":[[683.35,860,0]]},pallets_put_back:!1},Ou={width:2016,height:2016,pics:JSON.parse(`{"n315":[1,1,59,94,"#b6c1c1"],"n39":[97,1,51,94,"#d99ebd"],"n75":[385,1,39,94,"#4ad0dd"],"n265":[673,1,87,94,"#6768a1"],"n274":[769,1,68,94,"#6e60b0"],"n186":[865,1,32,94,"#afbddb"],"n163":[961,1,40,94,"#51a8c6"],"n54":[1057,1,73,94,"#60606d"],"n640":[1345,1,94,48,"#76914d"],"n105":[1441,1,35,94,"#28515c"],"n2":[1921,1,25,94,"#42618f"],"n279":[193,97,67,94,"#da7b8b"],"n302":[289,97,44,94,"#576e63"],"n568":[385,97,38,94,"#333434"],"n172":[481,97,27,94,"#d1cdc2"],"n165":[577,97,27,94,"#dec8ce"],"n199":[673,97,35,94,"#7c79ab"],"n153":[769,97,35,94,"#8a6c5a"],"n112":[961,97,32,94,"#3f4142"],"n180":[1057,97,36,94,"#2f605c"],"n122":[1345,97,22,94,"#babfc2"],"n178":[1441,97,41,94,"#d5afa7"],"n61":[1633,97,40,94,"#85aece"],"n699":[1729,97,50,94,"#aeac77"],"n652":[1825,97,94,61,"#93b3c7"],"n648":[1921,97,89,94,"#9891b3"],"n512":[1,193,21,94,"#2f3a5c"],"n513":[97,193,21,94,"#7e804d"],"n664":[193,193,46,94,"#aac8e3"],"n671":[289,193,46,94,"#e8dc7e"],"n292":[385,193,50,94,"#95d0e5"],"n295":[481,193,50,94,"#eab2d1"],"n569":[577,193,33,94,"#a6b897"],"n405":[673,193,62,94,"#e4b496"],"n406":[769,193,62,94,"#dc9fbe"],"n347":[865,193,92,94,"#f4cf5d"],"n346":[961,193,93,94,"#5daf78"],"n427":[1057,193,61,94,"#91c58b"],"n423":[1153,193,36,94,"#97bc85"],"n430":[1249,193,37,94,"#b3a7a7"],"n409":[1345,193,40,94,"#8cacac"],"n401":[1441,193,61,94,"#c2bac3"],"n572":[1537,193,24,94,"#418d65"],"n404":[1633,193,60,94,"#b9cfda"],"n662":[1729,193,37,94,"#dfbe9d"],"n583":[1825,193,37,94,"#9095a3"],"n311":[1921,193,34,94,"#cd5253"],"n308":[1,289,31,94,"#9d7ca5"],"n297":[97,289,36,94,"#e0c1cf"],"n318":[193,289,37,94,"#b5ccd8"],"n393":[289,289,94,54,"#a3b06f"],"n321":[385,289,68,94,"#647e88"],"n326":[481,289,35,94,"#e1bc6b"],"n325":[577,289,34,94,"#73b183"],"n582":[673,289,94,50,"#5989b7"],"n392":[769,289,94,49,"#5c6f7f"],"n665":[865,289,44,94,"#b7b6ad"],"n316":[961,289,68,94,"#8daac7"],"n398":[1057,289,46,94,"#b16c91"],"n400":[1153,289,45,94,"#5f8199"],"n565":[1249,289,37,94,"#b1bcc7"],"n399":[1345,289,35,94,"#9080b7"],"n584":[1441,289,22,94,"#3e968b"],"n674":[1537,289,94,23,"#6b7371"],"n675":[1633,289,94,23,"#789595"],"n673":[1729,289,94,31,"#475b6d"],"n336":[1825,289,94,90,"#748a80"],"n341":[1921,289,60,94,"#507089"],"n389":[1,385,68,94,"#476096"],"n322":[97,385,94,48,"#748d80"],"n327":[193,385,94,41,"#2f6687"],"n615":[289,385,94,54,"#5e7991"],"n676":[385,385,94,41,"#7d849a"],"n412":[481,385,94,80,"#bcbab3"],"n394":[577,385,63,94,"#4d7fa3"],"n32":[673,385,94,50,"#d3afb8"],"n351":[673,385,94,50,"#d3afb8"],"n402":[769,385,60,94,"#b9bda3"],"n324":[865,385,59,94,"#c1c6ab"],"n667":[961,385,60,94,"#d0a7a3"],"n429":[1057,385,25,94,"#9faa7a"],"n432":[1153,385,24,94,"#9da977"],"n433":[1249,385,24,94,"#9fab79"],"n343":[1345,385,60,94,"#c3c7a9"],"n424":[1441,385,20,94,"#6a595a"],"n407":[1537,385,60,94,"#bfc4a7"],"n408":[1633,385,28,94,"#3888a5"],"n559":[1729,385,59,94,"#ceb4be"],"n557":[1825,385,61,94,"#d1b5bf"],"n338":[1921,385,91,94,"#60615f"],"n329":[1,481,94,20,"#d6454a"],"n323":[97,481,94,25,"#ebe5ec"],"n578":[193,481,69,94,"#d6d3de"],"n645":[289,481,94,46,"#aa807b"],"n654":[385,481,94,62,"#c0bfc8"],"n659":[481,481,94,71,"#c8c4cc"],"n610":[577,481,94,46,"#9ca0b1"],"n658":[673,481,84,94,"#c2c0c9"],"n655":[769,481,94,76,"#c2c0c9"],"n641":[865,481,94,48,"#d1cfdb"],"n589":[961,481,94,29,"#abadb8"],"n443":[1057,481,94,13,"#d8d8d8"],"n449":[1153,481,94,8,"#dedede"],"n538":[1249,481,55,94,"#ece2e1"],"n574":[1345,481,67,94,"#d0c3c0"],"n451":[1441,481,94,43,"#d7d5df"],"n461":[1537,481,94,45,"#d4d2dc"],"n575":[1633,481,67,94,"#d0c3c0"],"n493":[1729,481,94,35,"#e1d4cc"],"n576":[1825,481,74,94,"#ba9f96"],"n524":[1921,481,72,94,"#e9e1e0"],"n455":[1,577,20,94,"#bbbbbb"],"n441":[97,577,15,94,"#a9b8bb"],"n594":[193,577,42,94,"#cacad4"],"n595":[289,577,44,94,"#975445"],"n385":[385,577,94,33,"#ae706d"],"n377":[481,577,94,26,"#95b2c9"],"n382":[577,577,94,18,"#86a0be"],"n379":[673,577,94,19,"#964740"],"n383":[769,577,94,2,"#b18e69"],"n373":[865,577,28,94,"#60a5dd"],"n703":[961,577,51,94,"#473025"],"n376":[1057,577,70,94,"#cf5a61"],"n367":[1153,577,58,94,"#dfd6d6"],"n369":[1249,577,81,94,"#2b2f2e"],"n403":[1345,577,60,94,"#c5caab"],"n426":[1441,577,24,94,"#97a873"],"n626":[1537,577,94,49,"#a4a4ac"],"n616":[1633,577,94,33,"#807f87"],"n619":[1729,577,94,22,"#9a9aa5"],"n623":[1825,577,94,65,"#b0afba"],"n5":[1921,577,92,94,"#6ec0d4"],"n18":[1,673,42,94,"#57669f"],"n173":[97,673,31,94,"#cac0aa"],"n145":[193,673,39,94,"#8cadb6"],"n278":[289,673,68,94,"#c8429e"],"n277":[385,673,81,94,"#9666b8"],"n364":[481,673,42,94,"#dcbabf"],"n643":[577,673,94,60,"#5b9f8e"],"n56":[673,673,94,84,"#cbc3c8"],"n204":[769,673,36,94,"#a997c1"],"n211":[865,673,36,94,"#f39565"],"n196":[961,673,36,94,"#9995be"],"n181":[1057,673,36,94,"#c16b22"],"n189":[1153,673,36,94,"#3a2929"],"n203":[1249,673,35,94,"#f3b0b8"],"n210":[1345,673,36,94,"#dca0a9"],"n41":[1441,673,38,94,"#acc4ce"],"n67":[1537,673,36,94,"#ad999f"],"n81":[1633,673,36,94,"#ac9883"],"n80":[1729,673,39,94,"#7ca09f"],"n62":[1825,673,35,94,"#d9ca7f"],"n76":[1921,673,35,94,"#b68480"],"n66":[1,769,36,94,"#efceb5"],"n195":[97,769,38,94,"#69465f"],"n169":[289,769,58,94,"#4d5b89"],"n53":[385,769,52,94,"#51a8cc"],"n166":[481,769,94,91,"#154ceb"],"n3":[577,769,24,94,"#9c969a"],"n86":[673,769,24,94,"#767c87"],"n118":[769,769,22,94,"#99a0ae"],"n42":[865,769,94,77,"#ddca9f"],"n65":[961,769,38,94,"#828daa"],"n87":[1057,769,36,94,"#4b5b7e"],"n411":[1153,769,94,67,"#6b786f"],"n264":[1249,769,85,94,"#724c8d"],"n276":[1441,769,84,94,"#8574ac"],"n20":[1537,769,77,94,"#f1a1cd"],"n207":[1633,769,67,94,"#c19677"],"n129":[1729,769,54,94,"#4e566e"],"n128":[1825,769,48,94,"#5c6696"],"n120":[1921,769,47,94,"#c5c9c9"],"n421":[1,865,34,94,"#7a726c"],"n83":[97,865,48,94,"#dae3ce"],"n82":[193,865,48,94,"#a8aed7"],"n38":[289,865,34,94,"#de91b0"],"n149":[481,865,47,94,"#7c8693"],"n9":[577,865,70,94,"#e37c34"],"n410":[673,865,94,65,"#4e3d2c"],"n585":[769,865,62,94,"#71a1ce"],"n164":[865,865,59,94,"#729ab0"],"n514":[961,865,78,94,"#b6c5c9"],"n268":[1057,865,73,94,"#c5afbb"],"n271":[1153,865,43,94,"#777072"],"n249":[1249,865,46,94,"#b98592"],"n194":[1345,865,58,94,"#b39187"],"n74":[1441,865,35,94,"#bccfd1"],"n73":[1537,865,35,94,"#c9c7d3"],"n104":[1633,865,35,94,"#4f777d"],"n95":[1729,865,35,94,"#d3c6ce"],"n124":[1825,865,35,94,"#c8cbd3"],"n123":[1921,865,34,94,"#cec4c9"],"n125":[1,961,34,94,"#c4cfd3"],"n63":[97,961,35,94,"#a7cca1"],"n106":[193,961,64,94,"#684b4c"],"n24":[289,961,49,94,"#c7b1d1"],"n156":[385,961,29,94,"#867592"],"n138":[481,961,94,19,"#93a7bb"],"n155":[577,961,17,94,"#8e868e"],"n144":[769,961,28,94,"#c32d1e"],"n337":[865,961,68,94,"#93a578"],"n354":[961,961,49,94,"#ceccb8"],"n387":[1057,961,87,94,"#a5aaa2"],"n356":[1153,961,70,94,"#d7d6ca"],"n617":[1249,961,94,64,"#8d716e"],"n352":[1345,961,83,94,"#aec8ae"],"n358":[1441,961,94,87,"#94b1bc"],"n361":[1537,961,94,89,"#97b4c2"],"n359":[1633,961,88,94,"#97b1c0"],"n434":[1729,961,46,94,"#a1b674"],"n435":[1825,961,21,94,"#a77b40"],"n597":[1921,961,94,35,"#af8080"],"n663":[1,1057,24,94,"#9db4c2"],"n299":[97,1057,39,94,"#dddfe0"],"n14":[193,1057,24,94,"#473126"],"n420":[289,1057,57,94,"#bcbcc2"],"n419":[385,1057,60,94,"#696c7a"],"n590":[481,1057,94,72,"#e18150"],"n142":[577,1057,94,23,"#b48d9f"],"n50":[673,1057,56,94,"#cab0d5"],"n127":[769,1057,89,94,"#2c8d35"],"n200":[865,1057,39,94,"#aec3c5"],"n100":[961,1057,23,94,"#d0e0c4"],"n51":[1057,1057,94,90,"#d1c8c8"],"n563":[1153,1057,94,78,"#aa8ca7"],"n131":[1249,1057,94,18,"#c7cad0"],"n558":[1345,1057,37,94,"#388abf"],"n313":[1441,1057,32,94,"#829da1"],"n84":[1537,1057,42,94,"#d6bca2"],"n332":[1633,1057,53,94,"#656962"],"n593":[1729,1057,94,17,"#925e5b"],"n523":[1825,1057,75,94,"#89787b"],"n528":[1921,1057,94,94,"#919b83"],"n521":[1,1153,74,94,"#91939d"],"n628":[97,1153,94,88,"#ae99a6"],"n242":[193,1153,94,40,"#7b7164"],"n241":[289,1153,94,42,"#9b7d6f"],"n17":[385,1153,25,94,"#4e7694"],"n390":[481,1153,48,94,"#b9bfb3"],"n564":[577,1153,38,94,"#3a4347"],"n335":[673,1153,94,51,"#7c9ea4"],"n591":[769,1153,94,70,"#e67e49"],"n312":[865,1153,52,94,"#94b7bb"],"n132":[961,1153,94,26,"#d5d3de"],"n219":[1057,1153,31,94,"#c8d3d9"],"n218":[1153,1153,31,94,"#baadaf"],"n223":[1249,1153,32,94,"#b0b0b3"],"n220":[1345,1153,34,94,"#c0c0bf"],"n13":[1441,1153,41,94,"#ba5e78"],"n8":[1537,1153,53,94,"#aa646f"],"n58":[1633,1153,84,94,"#dd929d"],"n353":[1729,1153,89,94,"#89a583"],"n162":[1825,1153,37,94,"#6f98b2"],"n251":[1921,1153,67,94,"#b9c4c2"],"n52":[1,1249,94,82,"#a99ea1"],"n452":[97,1249,94,40,"#b5ab9e"],"n248":[193,1249,94,36,"#b0a185"],"n601":[289,1249,94,26,"#817075"],"n422":[385,1249,79,94,"#615355"],"n437":[481,1249,34,94,"#9b8895"],"n570":[577,1249,35,94,"#d1bdc5"],"n501":[673,1249,94,94,"#ac9e8d"],"n496":[769,1249,88,94,"#a4947f"],"n486":[865,1249,82,94,"#b8ab9c"],"n503":[961,1249,94,66,"#b7aea7"],"n502":[1057,1249,94,72,"#a09377"],"n533":[1153,1249,86,94,"#9d8c7d"],"n542":[1249,1249,94,61,"#aaa19d"],"n469":[1345,1249,94,67,"#d3d2d2"],"n273":[1441,1249,94,75,"#935e95"],"n319":[1537,1249,55,94,"#72b287"],"n317":[1633,1249,55,94,"#6ea072"],"n428":[1729,1249,31,94,"#ccd6cb"],"n380":[1825,1249,94,52,"#5f92c2"],"n507":[1921,1249,94,93,"#c6c0b6"],"n611":[1,1345,71,94,"#bac2d1"],"n209":[97,1345,23,94,"#c7a7a3"],"n425":[193,1345,21,94,"#958787"],"n431":[289,1345,21,94,"#918b83"],"n345":[385,1345,30,94,"#676f9a"],"n212":[481,1345,37,94,"#323632"],"n213":[577,1345,36,94,"#d6c5b6"],"n532":[673,1345,94,92,"#837a61"],"n621":[769,1345,94,61,"#c59187"],"n187":[865,1345,37,94,"#343c38"],"n290":[961,1345,36,94,"#95c1d7"],"n289":[1057,1345,44,94,"#eaba60"],"n520":[1153,1345,94,59,"#484948"],"n519":[1249,1345,89,94,"#d5d2d1"],"n587":[1345,1345,32,94,"#7490c4"],"n586":[1441,1345,64,94,"#6d6d98"],"n474":[1537,1345,94,59,"#e3e3e3"],"n395":[1633,1345,94,50,"#669fc4"],"n357":[1729,1345,81,94,"#b1c5a9"],"n596":[1825,1345,94,36,"#2f374f"],"n613":[1921,1345,94,31,"#929583"],"n355":[1,1441,94,92,"#92afba"],"n344":[97,1441,70,94,"#2b88b9"],"n21":[193,1441,38,94,"#e0cbd8"],"n23":[289,1441,38,94,"#e0cac9"],"n349":[385,1441,70,94,"#567991"],"n224":[481,1441,78,94,"#6482a9"],"n217":[577,1441,78,94,"#b46c7e"],"n202":[673,1441,34,94,"#3c588f"],"n201":[769,1441,34,94,"#a03b5a"],"n221":[865,1441,34,94,"#cf853d"],"n222":[961,1441,34,94,"#4ea3a4"],"n192":[1057,1441,78,94,"#7099b9"],"n191":[1153,1441,34,94,"#c3a2b3"],"n190":[1249,1441,33,94,"#6bbfbe"],"n286":[1345,1441,78,94,"#88a4b7"],"n44":[1441,1441,42,94,"#cdd2de"],"n193":[1537,1441,34,94,"#daa25f"],"n136":[1633,1441,94,36,"#d0a382"],"n45":[1729,1441,40,94,"#cdd1cf"],"n320":[1825,1441,94,60,"#6fbee6"],"n179":[1921,1441,47,94,"#3b6ba4"],"n176":[1,1537,47,94,"#956fa0"],"n283":[97,1537,34,94,"#c6abb5"],"n79":[193,1537,22,94,"#cebcb4"],"n78":[289,1537,22,94,"#d9b7c2"],"n121":[385,1537,24,94,"#61889c"],"n108":[481,1537,22,94,"#d2bfcf"],"n170":[577,1537,80,94,"#6a8882"],"n305":[673,1537,28,94,"#c57bad"],"n216":[769,1537,39,94,"#9ecea8"],"n36":[865,1537,51,94,"#b1b9cd"],"n29":[961,1537,82,94,"#be6c84"],"n7":[1057,1537,83,94,"#7aa2ba"],"n11":[1153,1537,84,94,"#de873e"],"n19":[1249,1537,75,94,"#4b5783"],"n10":[1345,1537,91,94,"#dcb68c"],"n1":[1441,1537,23,94,"#5d8384"],"n16":[1537,1537,25,94,"#697a97"],"n272":[1633,1537,48,94,"#be5e7c"],"n262":[1729,1537,58,94,"#ae5a7c"],"n561":[1825,1537,69,94,"#7b8d97"],"n161":[1921,1537,75,94,"#879fc2"],"n116":[1,1633,52,94,"#447dca"],"n115":[97,1633,52,94,"#4d91e0"],"n99":[193,1633,51,94,"#4d80cb"],"n275":[289,1633,61,94,"#8e7ac2"],"n133":[385,1633,51,94,"#55566c"],"n263":[481,1633,60,94,"#9d86c8"],"n151":[577,1633,26,94,"#7c82a6"],"n232":[673,1633,94,51,"#78a898"],"n31":[769,1633,57,94,"#9d74c4"],"n206":[865,1633,41,94,"#c1c6d8"],"n33":[961,1633,46,94,"#e2a24d"],"n253":[1153,1633,94,22,"#8b8c97"],"n529":[1249,1633,43,94,"#877f86"],"n348":[1345,1633,67,94,"#8396c1"],"n22":[1441,1633,50,94,"#d2b9a7"],"n117":[1537,1633,23,94,"#c6acbf"],"n280":[1633,1633,69,94,"#bd93a0"],"n516":[1729,1633,42,94,"#a9b8c9"],"n28":[1825,1633,87,94,"#a5c4ae"],"n270":[1921,1633,44,94,"#617886"],"n183":[1,1729,35,94,"#9dbabf"],"n184":[97,1729,36,94,"#a8bdde"],"n182":[193,1729,35,94,"#8eabd8"],"n214":[289,1729,32,94,"#dcd8d1"],"n208":[385,1729,94,92,"#ad9163"],"n215":[481,1729,33,94,"#ced4d7"],"n185":[577,1729,36,94,"#c5bad3"],"n147":[673,1729,49,94,"#626c9c"],"n30":[769,1729,87,94,"#cfa2b5"],"n301":[865,1729,31,94,"#5281b7"],"n300":[961,1729,31,94,"#c48846"],"n303":[1057,1729,31,94,"#2c656a"],"n294":[1153,1729,31,94,"#794e90"],"n293":[1249,1729,45,94,"#4e7450"],"n259":[1345,1729,57,94,"#6b7a96"],"n269":[1441,1729,62,94,"#72829c"],"n362":[1537,1729,78,94,"#b4cfca"],"n27":[1633,1729,47,94,"#e67795"],"n6":[1729,1729,48,94,"#8761b9"],"n669":[1825,1729,59,94,"#87a28a"],"n567":[1921,1729,37,94,"#363e3e"],"n197":[1,1825,35,94,"#c5dedb"],"n198":[97,1825,35,94,"#c8d8d2"],"n282":[193,1825,37,94,"#cfd1d4"],"n287":[289,1825,35,94,"#8872b3"],"n72":[385,1825,29,94,"#ab949f"],"n69":[481,1825,29,94,"#5b5544"],"n94":[577,1825,29,94,"#396c74"],"n110":[673,1825,22,94,"#acc0c4"],"n102":[769,1825,22,94,"#d6d2cf"],"n140":[961,1825,94,22,"#7d5179"],"n135":[1057,1825,94,25,"#abd6e2"],"n158":[1153,1825,94,29,"#cea09c"],"n111":[1249,1825,31,94,"#3e4644"],"n101":[1345,1825,23,94,"#e1dad9"],"n119":[1441,1825,22,94,"#bbc0cb"],"n77":[1633,1825,22,94,"#9cbddd"],"n113":[1729,1825,29,94,"#44554d"],"n97":[1825,1825,29,94,"#434e52"],"n98":[1921,1825,32,94,"#4e434d"],"n285":[1,1921,38,94,"#d2e0d1"],"n566":[97,1921,94,73,"#b8bcc7"],"n91":[193,1921,30,94,"#666d47"],"n70":[289,1921,69,94,"#7a4643"],"n92":[385,1921,30,94,"#5a4740"],"n68":[481,1921,30,94,"#5f3d44"],"n137":[577,1921,29,94,"#caa9ae"],"n146":[673,1921,38,94,"#688369"],"n43":[865,1921,94,65,"#ada6a7"],"n114":[961,1921,47,94,"#5b5f51"]}`)},ku=Su,Au=e=>({W:e.columns*(e.cell_width+e.board_thickness_placeholder)+e.board_thickness_placeholder,H:e.base_height_placeholder+e.rows*(e.cell_height+e.board_thickness_placeholder)+e.board_thickness_placeholder}),ju=e=>e.columns*(e.rows-(e.unusable_rows??[]).filter(t=>t>=0&&t<e.rows).length),Mu=Cu.common,Nu=new Map(Cu.types.map(e=>[e.id,e])),Pu=wu,Fu=Tu,Iu=Du,Lu=Eu.categories??[],Ru=Eu.groups??[],zu=Eu.products??[],Bu=new Map(zu.map(e=>[e.id,e])),Vu=Ou,Hu=Eu.totals??null,Uu=0xdc2626,Wu=document.getElementById(`c`),Gu=new Rl({canvas:Wu,antialias:!0,preserveDrawingBuffer:!0});Gu.setPixelRatio(Math.min(window.devicePixelRatio,2));var Ku=new Pn;Ku.background=new q(0xdfe3e6),Ku.add(new Ha(0xffffff,0x9aa0a6,2.2));var qu=new ro(0xffffff,1.6);qu.position.set(-6,12,8),Ku.add(qu);var Ju=ku.walls.chains.flatMap(e=>e.points),Yu=Pu.units.flatMap(e=>fu(e,Nu)),Xu=ku.outside,Zu=Xu?(()=>{let e=Xu.tents.reduce((e,t)=>e+t.length,0),t=Math.max(...Xu.tents.map(e=>e.depth)),n=Xu.entrance_meets_tent,r=Xu.tents.slice(0,Xu.tents.findIndex(e=>e.id===n.tent_id)).reduce((e,t)=>e+t.length,0),i=Xu.entrance.door_center_x_placeholder-r-n.from_left_end_placeholder,a=Xu.distance_from_front_placeholder;return{x0:i,x1:i+e,z0:a,z1:a+t}})():null,Qu=pu([...Ju,...Yu,...Zu?[[Zu.x0,Zu.z0],[Zu.x1,Zu.z1]]:[],...(Iu.pallets??[]).map(e=>[e.x,e.z])]),$u=ku.ceiling_height??ku.ceiling_height_placeholder;function Q(e,t,n,r,i,a,o){let s=new vi(new Qi(Z(e),Z(t),Z(n)),r);return s.position.set(Z(i),Z(a),Z(o)),s}var ed=new Map;function td(e,t){let n=`${e}|${t.bg}|${t.fg}|${+!!t.round}`,r=ed.get(n);if(r){let e=new $r(new zr({map:r.tex,depthTest:!1,transparent:!0}));return e.scale.set(Z(t.heightCm)*r.ratio,Z(t.heightCm),1),e.renderOrder=10,e}let i=`bold 56px "Segoe UI", Arial, sans-serif`,a=document.createElement(`canvas`),o=a.getContext(`2d`);o.font=i;let s=Math.ceil(o.measureText(e).width);a.height=88,a.width=t.round?88:s+36,o.font=i,o.fillStyle=t.bg;let c=t.round?44:16;o.beginPath(),o.roundRect(0,0,a.width,a.height,c),o.fill(),o.fillStyle=t.fg,o.textAlign=`center`,o.textBaseline=`middle`,o.fillText(e,a.width/2,a.height/2+3);let l=new Ji(a);l.colorSpace=Re,ed.set(n,{tex:l,ratio:a.width/a.height});let u=new $r(new zr({map:l,depthTest:!1,transparent:!0}));return u.scale.set(Z(t.heightCm)*(a.width/a.height),Z(t.heightCm),1),u.renderOrder=10,u}var nd=new En;Ku.add(nd);{let e=ku.floor_tiles.tile_size_x,t=ku.floor_tiles.tile_size_z,r=Math.floor((Qu.minX-300)/e)*e,i=Math.ceil((Qu.maxX+300)/e)*e,a=Math.floor((Qu.minZ-300)/t)*t,o=Math.ceil((Qu.maxZ+300)/t)*t,s=document.createElement(`canvas`);s.width=s.height=128;let c=s.getContext(`2d`);c.fillStyle=ku.floor_tiles.color,c.fillRect(0,0,128,128),c.strokeStyle=ku.floor_tiles.grout_color,c.lineWidth=4,c.strokeRect(0,0,128,128);let l=new Ji(s);l.colorSpace=Re,l.wrapS=l.wrapT=n,l.repeat.set((i-r)/e,(o-a)/t),l.anisotropy=Gu.capabilities.getMaxAnisotropy();let u=new vi(new $i(Z(i-r),Z(o-a)),new da({map:l,roughness:.9}));u.rotation.x=-Math.PI/2,u.position.set(Z((r+i)/2),0,Z((a+o)/2)),Ku.add(u)}if(Xu&&Zu){let e=Qu.minX-300,t=Qu.maxX+300,n=Math.max(Xu.ground_depth_placeholder,Zu.z1+300),r=new vi(new $i(Z(t-e),Z(n)),new da({color:Xu.ground_color,roughness:1}));r.rotation.x=-Math.PI/2,r.position.set(Z((e+t)/2),Z(.4),Z(n/2)),Ku.add(r);let i=Xu.eave_height_placeholder,a=Xu.ridge_height_placeholder,o=new da({color:Xu.post_color,roughness:.6}),s=new oi({color:4674921}),c=new da({color:Xu.tent_color,side:2,transparent:!0,opacity:.35,depthWrite:!1}),l=Xu.entrance;if(l){let n=l.door_center_x_placeholder,r=l.door_width_placeholder,i=l.door_height_placeholder,a=new da({color:l.glass_color,transparent:!0,opacity:.4,side:2,depthWrite:!1}),o=new da({color:l.frame_color,roughness:.4,metalness:.5}),s=r/l.door_panels;for(let e=0;e<l.door_panels;e++){let t=n-r/2+s*(e+.5),o=Q(s-4,i-6,2,a,t,i/2,0);o.raycast=()=>{},Ku.add(o)}for(let e=0;e<=l.door_panels;e++)Ku.add(Q(4,i,5,o,n-r/2+s*e,i/2,0));if(Ku.add(Q(r+4,8,6,o,n,i+4,0)),Ku.add(Q(r,1,10,o,n,1.2,0)),$u>i+8){let e=Q(r+4,$u-i-8,4,new da({color:ku.wall_color}),n,($u+i+8)/2,0);e.raycast=()=>{},Ku.add(e)}let c=Math.min(l.ramp_length_placeholder,Zu.z0),u=(n,r,i)=>{let a=new vi(new $i(Z(t-e),Z(r-n)),new da({color:i,roughness:1}));a.rotation.x=-Math.PI/2,a.position.set(Z((e+t)/2),Z(.8),Z((n+r)/2)),a.raycast=()=>{},Ku.add(a)};if(u(0,c,Xu.bed_color),Zu.z0>c){u(c,Zu.z0,Xu.sidewalk_color);let n=Q(t-e,3,12,new da({color:Xu.curb_color,roughness:1}),(e+t)/2,1.5,Zu.z0-9);n.raycast=()=>{},Ku.add(n)}let d=l.path_width_far_placeholder,f=Z(1.2),p=new Or;p.setAttribute(`position`,new gr([Z(n-r/2),f,0,Z(n+r/2),f,0,Z(n+d/2),f,Z(c),Z(n-d/2),f,Z(c)],3)),p.setIndex([0,2,1,0,3,2]),p.computeVertexNormals(),Ku.add(new vi(p,new da({color:l.path_color,roughness:1,side:2})));let m=new da({color:l.rail_color,roughness:.3,metalness:.8}),h=l.rail_height_placeholder;for(let e of[-1,1]){let t=[n+e*r/2,20],i=[n+e*d/2,c-20],a=Q(cu(t,i),4,4,m,(t[0]+i[0])/2,h,(t[1]+i[1])/2);a.rotation.y=Math.atan2(-(i[1]-t[1]),i[0]-t[0]),Ku.add(a);for(let e of[0,1/3,2/3,1])Ku.add(Q(4,h,4,m,t[0]+(i[0]-t[0])*e,h/2,t[1]+(i[1]-t[1])*e))}}let u=Zu.x0;for(let e of Xu.tents){let t=u+e.length/2,n=Zu.z0+e.depth/2;for(let[r,i,a,o]of[[e.length,6,t,Zu.z0],[e.length,6,t,Zu.z0+e.depth],[6,e.depth,u,n],[6,e.depth,u+e.length,n]])Ku.add(Q(r,1,i,s,a,1,o));for(let t of[u,u+e.length])for(let n of[Zu.z0,Zu.z0+e.depth])Ku.add(Q(8,i,8,o,t,i/2,n));let r=a-i,l=Math.hypot(e.depth/2,r),d=Math.atan2(r,e.depth/2);for(let r of[1,-1]){let o=new vi(new $i(Z(e.length),Z(l)),c);o.rotation.x=r*(Math.PI/2-d),o.position.set(Z(t),Z((i+a)/2),Z(n-r*e.depth/4)),o.raycast=()=>{},Ku.add(o)}let f=td(e.label,{bg:`#475569`,fg:`#ffffff`,heightCm:60});f.position.set(Z(t),Z(a+40),Z(Zu.z0-60)),nd.add(f),u+=e.length}}{let e=new da({color:ku.wall_color,side:2,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:8}),t=new oi({color:2043190});for(let n of ku.walls.chains)n.segments.forEach((r,i)=>{let a=n.points[i],o=n.points[i+1],s=cu(a,o),c=r.source===`placeholder`,l=[(a[0]+o[0])/2,(a[1]+o[1])/2],u=Math.atan2(-(o[1]-a[1]),o[0]-a[0]),d=e=>[a[0]+(o[0]-a[0])*e/s,a[1]+(o[1]-a[1])*e/s],f=(ku.fixtures??[]).find(e=>e.wall.chain===n.id&&e.wall.segment===i),p=f?Au(f):null,m=f&&p?s/2+f.offset_along_wall_placeholder-p.W/2:0,h=p?m+p.W:0,g=f?[[0,m,0,$u],[h,s,0,$u],[m,h,p.H,$u]]:[[0,s,0,$u]];for(let[t,n,r,i]of g){if(n-t<.01||i-r<.01)continue;let a=new vi(new $i(Z(n-t),Z(i-r)),e),o=d((t+n)/2);a.position.set(Z(o[0]),Z((r+i)/2),Z(o[1])),a.rotation.y=u,Ku.add(a)}for(let[e,n]of f?[[0,m],[h,s]]:[[0,s]]){if(n-e<.01)continue;let r=d((e+n)/2),i=Q(n-e,1,6,t,r[0],.5,r[1]);i.rotation.y=u,Ku.add(i)}if(c)return;let _=td(String(r.length),{bg:`#ffffff`,fg:`#1f2d36`,heightCm:30});_.position.set(Z(l[0]),Z($u+25),Z(l[1])),nd.add(_)});for(let e of ku.labels.filter(e=>e.kind!==`missing`)){let t=td(e.text,{bg:`#0f766e`,fg:`#ffffff`,heightCm:34});t.position.set(Z(e.x),Z(40),Z(e.z)),nd.add(t)}}var rd=new En;Ku.add(rd);var id=new Map,ad=new oi({color:0xffffff}),od=new da({color:0xb9bcbf,roughness:.9}),sd=new oi({color:7041664});for(let e of ku.fixtures??[]){let t=ku.walls.chains.find(t=>t.id===e.wall.chain),n=t?.points[e.wall.segment],r=t?.points[e.wall.segment+1];if(!n||!r)continue;let i=cu(n,r),a=(r[0]-n[0])/i,o=(r[1]-n[1])/i,s=o*e.wall.front_normal_sign,c=-a*e.wall.front_normal_sign,l=i/2+e.offset_along_wall_placeholder,{W:u,H:d}=Au(e),f=e.depth_placeholder,p=e.base_height_placeholder,m=e.board_thickness_placeholder,h=new En;h.position.set(Z(n[0]+a*l),0,Z(n[1]+o*l)),h.rotation.y=Math.atan2(s,c),h.userData.fixtureId=e.id;let g=new da({color:e.color,roughness:.85}),_=-f/2;h.add(Q(u,p,f,g,0,p/2,_)),h.add(Q(u,m,f,g,0,d-m/2,_)),h.add(Q(u,d-p,m,g,0,p+(d-p)/2,-f+m/2));for(let t=0;t<=e.columns;t++)h.add(Q(m,d-p,f,g,-u/2+m/2+(u-m)*t/e.columns,p+(d-p)/2,_));for(let t=0;t<e.rows;t++)h.add(Q(u,m,f,g,0,p+(d-p-m)*t/e.rows+m/2,_));let v=(d-p-m)/e.rows,y=[];for(let t=0;t<e.rows;t++)for(let n=0;n<e.columns;n++){let r=(u-m)/e.columns-m,i=v-m,a=-u/2+m/2+(u-m)*(n+.5)/e.columns,o=p+v*t+m+i/2,s=Q(r,i,1,ad,a,o,-f+m+.6);s.visible=!1,s.raycast=()=>{},h.add(s);let c=(e.unusable_rows??[]).includes(t);if(c){let e=Q(r,i,1,od,a,o,-1.5);e.raycast=()=>{},h.add(e);for(let e of[1,-1]){let t=Q(Math.hypot(r,i)-6,2.5,.6,sd,a,o,-.8);t.rotation.z=e*Math.atan2(i,r),t.raycast=()=>{},h.add(t)}}y.push({mesh:s,x:a,y:o,w:r,h:i,d:f-m,unusable:c})}id.set(e.id,{group:h,cells:y}),rd.add(h);let b=td(`${e.label} · ${ju(e)} תאים`,{bg:`#0f766e`,fg:`#ffffff`,heightCm:34});b.position.set(Z(n[0]+a*l-s*(f+60)),Z(d+30),Z(n[1]+o*l-c*(f+60))),nd.add(b)}var cd=new da({color:Mu.color,roughness:.65,metalness:.25}),ld=new da({color:Mu.price_strip_color,roughness:.35,metalness:.6}),ud=Mu.pallet_drawing,dd={wood:new da({color:ud.wood_color,roughness:.9}),carton:new da({color:ud.carton_color,roughness:.95}),open:new da({color:ud.open_top_color,roughness:.95}),packs:new da({color:ud.packs_color,roughness:.8}),band:new da({color:ud.packs_band_color,roughness:.8}),sign:new da({color:0xffffff,roughness:.6})},fd=Mu.register_drawing,pd={body:new da({color:fd.body_color,roughness:.7}),top:new da({color:fd.top_color,roughness:.4,metalness:.3}),screen:new da({color:fd.screen_color,roughness:.3})},md=new da({color:ku.shelf_holes_seed?.column_color??ku.wall_color,roughness:.9}),hd=new Map;function gd(e){let t=hd.get(e);return t||(t=new da({color:e,roughness:.6}),hd.set(e,t)),t}function _d(e,t){return t?t.low?ud.low_height:yd(t)===`packs`?ud.packs_height:e.height:e.height}function vd(e){return cf===`now`&&e.cat_now||e.cat}function yd(e){return cf===`now`&&e.stack_now||e.stack||`cartons`}var bd=new Qi(1,1,1),xd=new da({color:0xffffff,roughness:.55}),Sd=new da({color:0xffffff,roughness:.85}),Cd=[],wd=Object.keys(Vu.pics).length>0,Td=wd?new Ba().load(new URL(new URL(`product-pics-swSnxdE0.webp`,import.meta.url).href,``+import.meta.url).href):null;Td&&(Td.colorSpace=Re);var Ed=new oi({map:Td,alphaTest:.5}),Dd=[],Od=e=>{let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0)/4294967296},kd=new Map;function Ad(e,t){let n=e+t,r=kd.get(n);if(!r){let i=Od(e),a=Od(e+`~`),o={h:0,s:0,l:0};r=new q(t),r.getHSL(o),r.setHSL((o.h+(i-.5)*.1+1)%1,Math.min(1,Math.max(.3,o.s*(.7+a*.5))),Math.min(.72,Math.max(.3,o.l+(a-.5)*.32))),kd.set(n,r)}return r}function jd(e,t,n,r,i,a,o,s,c){let l=[],u=[],d=s-c-1.5;t.forEach((e,t)=>{let r=o+t*s;for(let t of e){let e=t.b-t.a;if(e<=.5)continue;let i=wd?Vu.pics[t.id]:void 0;if(i){let a=i[2]/i[3],o=d*(.66+.24*Od(t.id+`h`)),s=o*a;s>e-.6&&(s=Math.max(1,e-.6),o=s/a);let c=Math.max(1,Math.floor(e/(s+.7))),l=e/c;for(let e=0;e<c;e++)u.push({x:n(t.a+l*(e+.5)),y0:r+.2,w:s,h:o,id:t.id,pic:i});continue}let a=Math.max(1,Math.round(e/(7+6*Od(t.id+`w`)))),o=e/a,s=d*(.5+.42*Od(t.id+`h`)),c=Ad(t.id,t.color);for(let e=0;e<a;e++)l.push({x:n(t.a+o*(e+.5)),y:r+s/2,w:Math.max(1.5,o-.9),h:s,id:t.id,color:c})}});let f=Math.abs(a-i),p=Math.max(4,f-5);if(l.length){let t=a-r*(p/2+1.2),n=new Ai(bd,xd,l.length),i=new Ai(bd,Sd,l.length),o=new Zt,s=new kt,c=new q;l.forEach((e,l)=>{o.compose(new W(Z(e.x),Z(e.y),Z(t)),s,new W(Z(e.w),Z(e.h),Z(p))),n.setMatrixAt(l,o),n.setColorAt(l,e.color),o.compose(new W(Z(e.x),Z(e.y+e.h*.04),Z(a-r*1.1)),s,new W(Z(e.w*.88),Z(e.h*.4),Z(.5))),i.setMatrixAt(l,o),i.setColorAt(l,c.copy(e.color).lerp(new q(0xffffff),.82))}),n.instanceMatrix.needsUpdate=!0,i.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),i.instanceColor&&(i.instanceColor.needsUpdate=!0),n.userData.ids=l.map(e=>e.id),i.raycast=()=>{},Cd.push(n),e.add(n,i)}if(u.length){let t=[],n=[],i=[],o=[],s=0;for(let e=2;e>=0;e--){let c=Z(a-r*(1.4+e*(p-2)/3));for(let e of u){let[a,l,u,d]=e.pic,f=e.w/2,p=e.y0+e.h,m=e.x-r*f,h=e.x+r*f;t.push(Z(m),Z(e.y0),c,Z(h),Z(e.y0),c,Z(h),Z(p),c,Z(m),Z(p),c);let g=a/Vu.width,_=(a+u)/Vu.width,v=1-(l+d)/Vu.height,y=1-l/Vu.height;n.push(g,v,_,v,_,y,g,y),i.push(s*4,s*4+1,s*4+2,s*4,s*4+2,s*4+3),o.push(e.id),s++}}let c=new Or;c.setAttribute(`position`,new gr(t,3)),c.setAttribute(`uv`,new gr(n,2)),c.setIndex(i),Dd.push(c);let l=new vi(c,Ed);l.userData.quadIds=o,e.add(l)}}function Md(e,t,n={}){let r=new En;if(e.kind===`register`)return r.add(Q(e.width,e.height-4,e.depth,pd.body,0,(e.height-4)/2,0)),r.add(Q(e.width+2,4,e.depth+2,pd.top,0,e.height-2,0)),r.add(Q(e.width*.4,e.width*.3,3,pd.screen,0,e.height+e.width*.15,-e.depth/4)),r;if(e.kind===`pallet`){let t=ud.base_height,i=n.pallet;for(let n of[-e.depth/2+6,0,e.depth/2-6])r.add(Q(e.width,t-3,10,dd.wood,0,(t-3)/2,n));r.add(Q(e.width,3,e.depth,dd.wood,0,t-1.5,0));let a=_d(e,i),o=t;if(!n.palletEmpty){if(i&&yd(i)===`packs`){r.add(Q(e.width-4,a-t,e.depth-4,dd.packs,0,t+(a-t)/2,0));let n=Math.max(2,Math.round((a-t)/34));for(let i=0;i<n;i++)r.add(Q(e.width-3.4,9,e.depth-3.4,dd.band,0,t+(a-t)*(i+.5)/n,0));o=a}else{let i=ud.layer_height,s=Math.max(1,Math.floor((a-t-6)/i));for(let n=0;n<s;n++){let a=n%2?7:3;r.add(Q(e.width-a,i-1,e.depth-a,dd.carton,0,t+i*n+(i-1)/2,0))}o=t+i*s,r.add(Q(e.width-10,5,e.depth-10,dd.open,0,o+2.5,0));let c=n.palletColor?gd(n.palletColor):dd.open;for(let[e,t]of[[-24,-30],[6,-22],[-14,12],[22,24]])r.add(Q(14,16,12,c,e,o+5+8,t));o+=5}}if(n.palletColor){let t=o+16;r.add(Q(34,26,1.6,dd.sign,0,t,e.depth/2-4)),r.add(Q(34,8,1.8,gd(n.palletColor),0,t+9,e.depth/2-4))}return r}let i=Mu.drawing_placeholders,a=Mu.upright_thickness??i.upright_thickness,o=Mu.shelf_thickness??i.shelf_thickness,s=Mu.back_panel_thickness??i.back_panel_thickness,c=Mu.base_height,{width:l,depth:u,height:d}=e,f=n.blocked??[],p=e.kind===`single`?-u/2+s/2:0,m=e.kind===`single`?-u/2+a/2:0;r.add(Q(l,d-c,s,t,0,c+(d-c)/2,p)),r.add(Q(a,d,a,t,-l/2+a/2,d/2,m)),r.add(Q(a,d,a,t,l/2-a/2,d/2,m)),e.kind===`single`&&r.add(Q(l,c,u,t,0,c/2,0));let h=e.kind===`single`?[1]:[1,-1];for(let i of h){let a=e.kind===`single`?-u/2+s:i*s/2,p=i*u/2,m=Math.abs(p-a),h=(a+p)/2;if(e.kind===`double`&&f.includes(i)){r.add(Q(ku.shelf_holes_seed?.column_width_placeholder??l/2,$u,m,md,0,$u/2,h));continue}e.kind===`double`&&r.add(Q(l,c,u/2,t,0,c/2,i*u/4));let g=n.strips?.[i]??[{a:0,b:l,mat:ld,cap:!1}],_=e=>i===1?-l/2+e:l/2-e,v=(e,t)=>{for(let n of g)r.add(Q(n.b-n.a,t,.8,n.mat,(_(n.a)+_(n.b))/2,e,p-i*.4))};v(c-1.5,1);for(let n=1;n<=e.shelves_above_base;n++){let i=c+n*(d-c)/e.shelves_above_base;r.add(Q(l,o,m,t,0,i-o/2,h)),v(i-o/2,o)}let y=e.kind===`single`?u:u/2,b=e.kind===`single`?0:i*u/4;for(let e of g)e.cap&&r.add(Q(Math.max(1,e.b-e.a-1),2,y-2,e.mat,(_(e.a)+_(e.b))/2,d+1.2,b));let x=n.goods?.[i];x&&jd(r,x,_,i,a,p,c,(d-c)/e.shelves_above_base,o)}return r}var Nd=`storelayout.layout.v1`,Pd=e=>JSON.parse(JSON.stringify(e));function Fd(e){try{if(!Array.isArray(e))return!1;for(let t of e)uu(t,Nu);return!0}catch{return!1}}var Id=2;function Ld(e,t){if(!(t>=2))for(let t of e)t.x<-910&&(t.z=Math.round((t.z-169.7056275)*100)/100)}function Rd(e){if(!Array.isArray(e))return[];let t=[];for(let n of e){let e=n;if(!e||typeof e.id!=`string`||typeof e.name!=`string`||typeof e.color!=`string`||!/^#[0-9a-fA-F]{3,8}$/.test(e.color))continue;let r={id:e.id,name:e.name,color:e.color};typeof e.share==`number`&&Number.isFinite(e.share)&&(r.share=e.share),typeof e.group==`string`&&(r.group=e.group),t.push(r)}return t}function zd(e){return Fd(e.units)?(Ld(e.units,e.walls_version??1),{units:e.units,categories:Rd(e.categories),fixtureCats:e.fixtureCats&&typeof e.fixtureCats==`object`?e.fixtureCats:{},seeded:Array.isArray(e.seeded)?e.seeded:[]}):null}function Bd(){try{let e=localStorage.getItem(Nd);if(!e)return null;let t=JSON.parse(e),n=(t.walls_version??1)<Id,r=zd(t);if(!r)return null;if(n)try{localStorage.setItem(Nd+`.before-walls-v2`,e)}catch{}for(let e of r.units){let t=e.id===`13`?Pu.units.find(t=>t.id===e.id):void 0;t&&(e.position===`placeholder`||e.position===`fit`)&&e.label===void 0&&(e.x=t.x,e.z=t.z,e.rotation=t.rotation,e.position=t.position,e.note=t.note)}return r}catch{return null}}var Vd=Bd()??zd(Pd(Fu))??{units:Pd(Pu.units),categories:[],fixtureCats:{},seeded:[]},$=Vd.units,Hd=Vd.categories,Ud=Vd.fixtureCats,Wd=Vd.seeded,Gd=[],Kd=[],qd=()=>JSON.stringify({name:Pu.name,walls_version:Id,seeded:Wd,categories:Hd,fixtureCats:Ud,units:$,products:[]},null,2),Jd=()=>{let e=qd();try{localStorage.setItem(Nd,e)}catch{}},Yd=()=>JSON.stringify({units:$,fixtureCats:Ud,userCategories:Hd});function Xd(e){let t=JSON.parse(e);$=t.units,Ud=t.fixtureCats,Hd=t.userCategories}var Zd=[`#2563eb`,`#dc2626`,`#059669`,`#d97706`,`#7c3aed`,`#db2777`,`#0891b2`,`#65a30d`,`#b45309`,`#4f46e5`,`#be123c`,`#0f766e`,`#a21caf`,`#475569`],Qd=()=>[...Lu,...Hd.filter(e=>!Lu.some(t=>t.id===e.id))],$d=e=>e?Qd().find(t=>t.id===e):void 0,ef=e=>e.modules.map((t,n)=>e.cats?.[n]??null);function tf(e){let t=e.trim();if(!t)return null;let n=Qd().find(e=>e.name===t);if(n)return n;let r={id:`c`+Date.now().toString(36)+Hd.length,name:t,color:Zd[Qd().length%Zd.length]};return Hd.push(r),r}var nf=Iu.faces??{},rf=Object.keys(nf).length>0,af=new Map((Iu.pallets??[]).map(e=>[e.id,e])),of=Iu.cells??{},sf=`storelayout.plan`,cf=`full`;try{localStorage.getItem(sf)===`now`&&(cf=`now`)}catch{}var lf=!!Iu.single;lf&&(cf=`full`);var uf=(e,t,n)=>nf[`${e}:${t}:${n}`],df=e=>cf===`now`?e.segs_now:e.segs,ff=e=>cf===`now`?e.cat_now:e.cat,pf=e=>cf===`now`?e.cat_now:e.cat,mf=e=>Bu.get(e)?.name??e,hf=(e,t)=>e.length>t?e.slice(0,t-1).trimEnd()+`…`:e;function gf(e){let t=e[cf];return t.length?hf(mf(t[0]),20)+(t.length>1?` ועוד ${t.length-1}`:``):e.title??``}var _f=new Map,vf=new En;Ku.add(vf);var yf=new En;nd.add(yf);var bf=new En;nd.add(bf);var xf=new oi({color:Uu,transparent:!0,opacity:.5,depthWrite:!1}),Sf=new oi({color:2450411}),Cf=new vi(new Qi(1,1,1),Sf);Cf.visible=!1,Ku.add(Cf);var wf=null,Tf=null,Ef=1,Df=new vi(new Qi(1,1,1),new oi({color:0xf59e0b,transparent:!0,opacity:.55,depthWrite:!1}));Df.raycast=()=>{},Df.renderOrder=5;var Of=e=>e.label??(Number.isFinite(Number(e.id))?String(Number(e.id)):``),kf=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);function Af(e){let t=e.u;if(e.group.position.set(Z(t.x),0,Z(t.z)),e.group.rotation.y=Ot.degToRad(t.rotation),e.tag.position.set(Z(t.x+e.tagAt.dx),Z(e.tagAt.dy),Z(t.z+e.tagAt.dz)),wf===t.id){let n=uu(t,Nu);Cf.scale.set(Z(n.length+30),Z(.4),Z(n.depth+30)),Cf.position.set(Z(t.x),Z(.3),Z(t.z)),Cf.rotation.y=e.group.rotation.y}}function jf(){for(let e of Cd)e.dispose();Cd.length=0;for(let e of Dd)e.dispose();Dd.length=0,vf.clear(),yf.clear(),bf.clear(),_f.clear();for(let e of $){let t=uu(e,Nu),n=cd,r=new En;r.userData.unitId=e.id;let i=new Map,a=af.get(e.id),o=a?$d(vd(a)):void 0,s=(t,n,r)=>{let i={};for(let a of n.kind===`double`?[1,-1]:[1]){let o=uf(e.id,t,a);if(o){let e=0;(i.strips??={})[a]=df(o).map(([t,n])=>{let r=$d(t),i={a:e,b:e+n,mat:r?gd(r.color):ld,cap:!!r};return e+=n,i}),(i.goods??={})[a]=o[cf].map(e=>{let t=0;return e.map(([e,n])=>{let r={a:t,b:t+n,id:e,color:$d(Bu.get(e)?.cat)?.color??`#94a3b8`};return t+=n,r})})}else r&&((i.strips??={})[a]=[{a:0,b:n.width,mat:gd(r.color),cap:!0}])}return i},c=(t,n,r)=>{let i=uf(e.id,t,n);return $d(i?ff(i):r)};if(t.modules.forEach((t,c)=>{let l=s(c,t.type,$d(e.cats?.[c]));l.blocked=(e.blocked??[]).filter(e=>e.part===c).map(e=>e.side),a&&(l.pallet=a,l.palletColor=o?.color,l.palletEmpty=!a[cf].length&&!a.title);let u=Md(t.type,n,l);u.position.x=Z(t.x),u.userData.part=c,i.set(c,{group:u,type:t.type}),r.add(u)}),t.head){let a=Md(t.head.type,n,s(`head`,t.head.type,$d(e.headCat)));a.position.x=Z(t.head.x),a.rotation.y=t.head.end===`start`?-Math.PI/2:Math.PI/2,a.userData.part=`head`,i.set(`head`,{group:a,type:t.head.type}),r.add(a);let o=c(`head`,1,e.headCat);if(o){let e=td(o.name,{bg:o.color,fg:`#ffffff`,heightCm:26}),n=t.head.type.depth/2+30;e.position.set(Z(t.head.x+(t.head.end===`start`?-n:n)),Z(t.height+10),0),e.raycast=()=>{},r.add(e)}}let l=t.modules.some(e=>e.type.kind===`double`);for(let n of l?[1,-1]:[1]){let i=t=>(e.blocked??[]).some(e=>e.part===t&&e.side===n);for(let a=0;a<t.modules.length;){let o=i(a)?void 0:c(a,n,e.cats?.[a]),s=a;for(;s+1<t.modules.length&&!i(s+1)&&c(s+1,n,e.cats?.[s+1])?.id===o?.id&&o;)s++;if(o){let e=t.modules[a].x-t.modules[a].type.width/2,i=t.modules[s].x+t.modules[s].type.width/2,c=td(o.name,{bg:o.color,fg:`#ffffff`,heightCm:26});c.position.set(Z((e+i)/2),Z(t.height+10),Z(n*(t.depth/2+24))),c.raycast=()=>{},r.add(c)}a=s+1}}let u=Q(t.length+2,t.height+2,t.depth+2,xf,0,t.height/2,0);u.visible=!1,u.raycast=()=>{},r.add(u),vf.add(r);let d,f=t.height,p={dx:0,dy:t.height+35,dz:0};if(a){d=td(gf(a)||`—`,{bg:o?.color??`#475569`,fg:`#ffffff`,heightCm:21}),f=a[cf].length?_d(t.modules[0].type,a):ud.base_height;let n=Number(e.id.split(`-`).pop())%2==1,[r,i]=lu(0,n?36:-36,e.rotation);p={dx:r,dy:f+(n?48:72),dz:i},bf.add(d)}else{let t=Of(e);d=td(t||`—`,{bg:`#17384a`,fg:`#ffffff`,heightCm:42,round:t.length<=2}),yf.add(d)}let m={u:e,group:r,tag:d,bad:u,height:f,parts:i,tagAt:p};_f.set(e.id,m),Af(m)}wf&&!_f.has(wf)&&Kp(null),If()}var Mf=null,Nf=null,Pf=new vi(new Qi(1,1,1),new oi({color:0xf59e0b,transparent:!0,opacity:.6,depthWrite:!1}));Pf.raycast=()=>{},Pf.renderOrder=5;function Ff(){Pf.removeFromParent();for(let[e,t]of id){let n=Ud[e]??[];t.cells.forEach((t,r)=>{let i=of[e]?.[String(r)],a=t.unusable?void 0:$d(i?pf(i):n[r]);t.mesh.visible=!!a,a&&(t.mesh.material=gd(a.color))});let r=Mf&&Mf.id===e?t.cells[Mf.index]:void 0;r&&(Pf.scale.set(Z(r.w),Z(r.h),Z(r.d)),Pf.position.set(Z(r.x),Z(r.y),Z(-r.d/2)),t.group.add(Pf))}If()}function If(){let e=document.getElementById(`legend`),t=document.getElementById(`legend-body`);if(!e||!t)return;let n=Qd();if(e.classList.toggle(`has`,n.length>0),rf&&n.some(e=>e.actual!=null)){let e=e=>e==null?``:e.toFixed(1)+`%`,r=cf===`now`,i=e=>(r?e.actual_now:e.actual)??0,a=e=>`${e.reduce((e,t)=>e+(t.store_n??0),0)} מוצרים בחנות`,o=(t,n)=>r?a(t):`יעד ${e(n)}`,s=document.getElementById(`legend-groups`);if(s){let t=Ru.filter(e=>n.some(t=>t.group===e.id&&t.actual!=null));s.innerHTML=`<div class="cap">חלוקת שטח המדף${lf?``:` · ${r?`סידור זמני`:`סידור מלא`}`}</div>`+t.map(t=>{let r=n.filter(e=>e.group===t.id);return`<div class="row"><span>${kf(t.name)}</span><small>${o(r,t.target)} · <b>${e(r.reduce((e,t)=>e+i(t),0))}</b></small></div>`}).join(``)}t.innerHTML=n.filter(e=>e.actual!=null).map(t=>`<div class="row"><i style="background:${t.color}"></i><span>${kf((t.code?t.code+` `:``)+t.name)}</span><small>${o([t],t.share)} · <b>${e(i(t))}</b> · ${(r?t.meters_now:t.meters)??0} מ׳${t.pallets?` (${t.pallets} משטחים)`:``}</small></div>`).join(``)+(Hu?`<div class="row total"><span>נספר</span><small>${Hu.inside_m} מ׳ מדף · ${Hu.cells} תאים · ${Hu.store_pallets+Hu.biz_pallets} משטחים</small></div>`:``);return}let r=new Map,i=0;for(let e of $)for(let[t,n]of du(e,Nu))r.set(t,(r.get(t)??0)+n),i+=n;let a=new Map;for(let e of Object.values(Ud))for(let t of e)t&&a.set(t,(a.get(t)??0)+1);let o=e=>(Math.round(e)/100).toFixed(1),s=document.getElementById(`legend-groups`);if(s){let e=new Map;for(let t of n)t.group&&e.set(t.group,(e.get(t.group)??0)+(r.get(t.id)??0));s.innerHTML=Ru.length?`<div class="cap">חלוקת שטח המדף</div>`+Ru.map(t=>{let n=e.get(t.id)??0;return`<div class="row"><span>${kf(t.name)}</span><small><b>${i?Math.round(n/i*100):0}%</b> · יעד ${t.target}% · ${o(n)} מ׳</small></div>`}).join(``):``}t.innerHTML=n.map(e=>{let t=r.get(e.id)??0,n=a.get(e.id)??0;return`<div class="row"><i style="background:${e.color}"></i><span>${kf(e.name)}</span><small>${o(t)} מ׳ · ${i?Math.round(t/i*100):0}%`+(e.share==null?``:` (יעד ${e.share}%)`)+(n?` · ${n} תאים`:``)+`</small></div>`}).join(``)+`<div class="row total"><span>כל המדפים</span><small>${o(i)} מ׳ · בלי קטגוריה ${o(r.get(``)??0)} מ׳</small></div>`}var Lf=e=>_u(e,$,ku.walls.chains,Nu),Rf=e=>[...$.filter(t=>t.id!==e.id).map(e=>mu(e,Nu)),...xu(ku.walls.chains)],zf=new W(Z((Qu.minX+Qu.maxX)/2),0,Z((Qu.minZ+Qu.maxZ)/2)),Bf=new to(-1,1,1,-1,.1,500);Bf.up.set(0,0,-1);var Vf={x:zf.x,z:zf.z,half:1},Hf=new eo(50,1,.1,500);Hf.position.set(zf.x+4,14,zf.z+16);var Uf=new Jl(Hf,Wu);Uf.target.copy(zf),Uf.maxPolarAngle=Math.PI/2-.02,Uf.enabled=!1;var Wf=`top`;function Gf(){let e=window.innerWidth,t=e/window.innerHeight,n=document.getElementById(`side`)?.getBoundingClientRect(),r=n&&n.width>0&&n.left>e*.55?e-n.left+10:0,i=Z(Qu.maxX-Qu.minX)+4,a=Z(Qu.maxZ-Qu.minZ)+4;Vf.half=Math.max(a/2,i/2/(t*(1-r/e))),Vf.x=zf.x+r/e*Vf.half*t,Vf.z=zf.z}function Kf(){let e=window.innerWidth/window.innerHeight;Bf.left=-Vf.half*e,Bf.right=Vf.half*e,Bf.top=Vf.half,Bf.bottom=-Vf.half,Bf.position.set(Vf.x,100,Vf.z),Bf.lookAt(Vf.x,0,Vf.z),Bf.updateProjectionMatrix()}function qf(){Gu.setSize(window.innerWidth,window.innerHeight,!1),Hf.aspect=window.innerWidth/window.innerHeight,Hf.updateProjectionMatrix(),Kf()}window.addEventListener(`resize`,qf),Gf(),qf();var Jf=()=>Wf===`top`?Bf:Hf,Yf=e=>document.getElementById(e),Xf=Yf(`btn-top`),Zf=Yf(`btn-3d`),Qf=Yf(`btn-measure`),$f=Yf(`btn-labels`),ep=Yf(`panel`);function tp(e){Wf=e,Uf.enabled=e===`3d`,Xf.classList.toggle(`on`,e===`top`),Zf.classList.toggle(`on`,e===`3d`)}Xf.onclick=()=>tp(`top`),Zf.onclick=()=>tp(`3d`),$f.onclick=()=>{nd.visible=!nd.visible,$f.classList.toggle(`on`,nd.visible)};var np=Yf(`btn-plan-full`),rp=Yf(`btn-plan-now`);function ip(){np.classList.toggle(`on`,cf===`full`),rp.classList.toggle(`on`,cf===`now`)}function ap(e){cf=e;try{localStorage.setItem(sf,e)}catch{}ip(),jf(),Ff(),Nf?Wp(Nf):Kp(wf),gp()}np.onclick=()=>ap(`full`),rp.onclick=()=>ap(`now`);for(let e of[np,rp,Yf(`search`)])e.style.display=rf?``:`none`;if(lf)for(let e of[np,rp])e.style.display=`none`;ip();var op=new Map;function sp(){let e=op.get(cf);if(e)return e;e=new Map;let t=(t,n)=>{e.set(t,[...e.get(t)??[],n])};for(let e of af.values())for(let n of e[cf])t(n,{unit:e.id,part:0});for(let[e,n]of Object.entries(nf)){let[r,i,a]=e.split(`:`);n[cf].forEach((e,n)=>{for(let[o]of e)t(o,{unit:r,part:i===`head`?`head`:Number(i),side:Number(a)===-1?-1:1,level:n})})}for(let[e,n]of Object.entries(of))for(let[r,i]of Object.entries(n))for(let n of i[cf])t(n,{cell:{id:e,index:Number(r)}});return op.set(cf,e),e}var cp={tent1:`האוהל הראשון`,tent2:`האוהל השני`,bargains:``},lp=null;function up(){if(lp)return lp;lp=new Set;for(let e of af.values())for(let t of e.full)lp.add(t);for(let e of Object.values(nf))for(let t of e.full)for(let[e]of t)lp.add(e);for(let e of Object.values(of))for(let t of Object.values(e))for(let e of t.full)lp.add(e);return lp}function dp(e,t=e.level===void 0?[]:[e.level]){if(e.cell)return(ku.fixtures??[]).find(t=>t.id===e.cell.id)?.label??``;let n=e.unit?af.get(e.unit):void 0;if(n)return`משטח · `+cp[n.zone];let r=$.find(t=>t.id===e.unit),i=[...t].sort((e,t)=>e-t).map(e=>e+1);return r?`מדף ${Of(r)}${e.part===`head`?` · ראש הגונדולה`:``}${i.length?` · ${i.length>1?`מדפים`:`מדף`} ${i.join(`, `)} מלמטה`:``}`:``}function fp(e){let t,n;if(e.cell){let r=(ku.fixtures??[]).find(t=>t.id===e.cell.id),i=id.get(e.cell.id);if(!r||!i)return;Kp(null),Mf=e.cell,Ff(),Wp(r),t=su(i.group.position.x),n=su(i.group.position.z)}else{let r=$.find(t=>t.id===e.unit);if(!r)return;_p=null,Kp(r.id,e.part??null,e.side),t=r.x,n=r.z}Wf===`top`?(Vf.x=Z(t),Vf.z=Z(n),Vf.half=Math.min(Vf.half,5),Kf()):(Uf.target.set(Z(t),1,Z(n)),Hf.position.set(Z(t)+2.5,4.5,Z(n)+5.5),Uf.update())}var pp=Yf(`search`),mp=Yf(`search-results`),hp=[];function gp(){let e=pp.value.trim().toLowerCase();if(hp=[],e.length<2){mp.style.display=`none`,mp.innerHTML=``;return}let t=sp(),n=``,r=0,i=zu.filter(t=>t.name.toLowerCase().includes(e)||(t.barcode??``).includes(e)).sort((e,n)=>Number(!t.get(e.id)?.length)-Number(!t.get(n.id)?.length));for(let e of i){let i=t.get(e.id)??[];if(!i.length&&(e.store||cf===`now`&&e.have))continue;if(++r>25)break;if(!i.length){n+=`<div class="hit off">${kf(e.name)}<small>${e.have?`אין לו מקום בסידור הזה`:up().has(e.id)?`עוד לא הגיע · בסידור המלא יש לו מקום`:`עוד לא הגיע · עוד אין לו משטח`}</small></div>`;continue}let a=new Map;for(let e of i){let t=e.cell?`c${e.cell.id}`:af.has(e.unit??``)?`p${e.unit}`:`${e.unit}|${e.part===`head`?`head`:``}`,n=a.get(t);n?e.level!==void 0&&!n.levels.includes(e.level)&&n.levels.push(e.level):a.set(t,{w:e,levels:e.level===void 0?[]:[e.level]})}for(let{w:t,levels:r}of a.values())n+=`<button data-hit="${hp.length}">${kf(e.name)}<small>${kf(dp(t,r))}${e.barcode?` · ברקוד ${e.barcode}`:``}${e.have?``:` · עוד לא הגיע`}</small></button>`,hp.push(t)}mp.innerHTML=n||`<div class="hit off">לא נמצא מוצר בשם הזה.</div>`,mp.style.display=`block`}pp.addEventListener(`input`,gp),pp.addEventListener(`focus`,gp),mp.addEventListener(`click`,e=>{let t=e.target.closest(`button`),n=t?.dataset.hit===void 0?void 0:hp[Number(t.dataset.hit)];n&&(mp.style.display=`none`,fp(n))}),Wu.addEventListener(`pointerdown`,()=>{mp.style.display=`none`});var _p=null;function vp(e){let t=!e||_p!==null&&_p===wf;ep.innerHTML=t?``:`<button class="x" data-act="close" title="סגור">×</button>`+e,ep.style.display=t?`none`:`block`}var yp=Yf(`palette`),bp=`storelayout.palette.min`;function xp(e){yp.classList.toggle(`min`,e),Yf(`palette-arrow`).textContent=e?`▴`:`▾`;try{localStorage.setItem(bp,e?`1`:`0`)}catch{}}var Sp=!1;try{Sp=localStorage.getItem(bp)===`1`}catch{}xp(Sp),Yf(`palette-head`).onclick=()=>xp(!yp.classList.contains(`min`));var Cp=Yf(`legend`),wp=`storelayout.legend.min`;function Tp(e){Cp.classList.toggle(`min`,e),Yf(`legend-arrow`).textContent=e?`▴`:`▾`;try{localStorage.setItem(wp,e?`1`:`0`)}catch{}}var Ep=!0;try{Ep=localStorage.getItem(wp)!==`0`}catch{}Tp(Ep),Yf(`legend-head`).onclick=()=>Tp(!Cp.classList.contains(`min`)),Yf(`btn-print`).onclick=()=>{tp(`top`);let e=pu(Ju),t=window.innerWidth/window.innerHeight;Vf.half=Math.max((Z(e.maxZ-e.minZ)+2)/2,(Z(e.maxX-e.minX)+2)/2/t),Vf.x=Z((e.minX+e.maxX)/2),Vf.z=Z((e.minZ+e.maxZ)/2),Kf(),nd.visible=!0,$f.classList.add(`on`),Kp(null),Gu.render(Ku,Bf),window.print()};var Dp=e=>String(Math.round(e*10)/10),Op=e=>e===null?`—`:Dp(e),kp=new Set([...Nu.values()].map(e=>e.head_type).filter(e=>!!e));function Ap(e){let t=Nu.get(e.modules[e.modules.length-1]).kind;return[...Nu.values()].filter(e=>e.kind===t&&!kp.has(e.id))}function jp(e,t){let[n,r]=lu(t,0,e.rotation);e.x=Math.round((e.x+n)*100)/100,e.z=Math.round((e.z+r)*100)/100}function Mp(e,t){let[n,r]=lu(Nu.get(t).width/2,0,e.rotation),i=e.x,a=e.z,o=ef(e),s=e.blocked;e.modules.push(t),e.cats=[...o,null],e.x=i+n,e.z=a+r,Lf(e)||e.head||(e.modules.pop(),e.modules.unshift(t),e.cats=[null,...o],s&&(e.blocked=s.map(e=>({...e,part:e.part+1}))),e.x=i-n,e.z=a-r,Lf(e)||(e.modules.shift(),e.modules.push(t),e.cats=[...o,null],s&&(e.blocked=s),e.x=i+n,e.z=a+r))}function Np(e){if(e.head)return null;let t=uu(e,Nu),n=t.modules[0].type.kind,[r,i]=lu(1,0,e.rotation);for(let a of $){if(a.id===e.id||a.head||((a.rotation-e.rotation)%360+360)%360!=0)continue;let o=uu(a,Nu);if(o.modules[0].type.kind!==n||o.depth!==t.depth)continue;let s=(a.x-e.x)*r+(a.z-e.z)*i,c=-(a.x-e.x)*i+(a.z-e.z)*r;if(Math.abs(c)<=15&&Math.abs(Math.abs(s)-(t.length+o.length)/2)<=15)return{other:a,after:s>0}}return null}function Pp(){let e=$.find(e=>e.id===wf),t=e?Np(e):null;if(!e||!t)return;let n=Yd(),r=uu(t.other,Nu).length,[i,a]=lu((t.after?1:-1)*(r/2),0,e.rotation),o=ef(e),s=ef(t.other);e.cats=t.after?[...o,...s]:[...s,...o];let c=e.modules.length,l=t.other.modules.length,u=t.after?[...e.blocked??[],...(t.other.blocked??[]).map(e=>({...e,part:e.part+c}))]:[...t.other.blocked??[],...(e.blocked??[]).map(e=>({...e,part:e.part+l}))];u.length&&(e.blocked=u),e.modules=t.after?[...e.modules,...t.other.modules]:[...t.other.modules,...e.modules],e.x=Math.round((e.x+i)*100)/100,e.z=Math.round((e.z+a)*100)/100,e.position=`manual`,$=$.filter(e=>e.id!==t.other.id),Lf(e)?qp(n):Xd(n),jf(),Jd(),Kp(e.id)}function Fp(e){return e.length?e.map(([e,t])=>{let n=Bu.get(e),r=!!n&&!n.have;return`<span class="it${r?` soon`:``}">${kf(n?.name??e)}<small>${t?` ${Math.round(t)} ס״מ`:``}${n?.barcode?` · ברקוד ${n.barcode}`:``}${r?` · עוד לא הגיע`:``}</small></span>`}).join(``):`<span class="it none">—</span>`}var Ip=()=>lf?``:cf===`full`?`סידור מלא`:`סידור זמני`;function Lp(e){let t=af.get(e.id);if(t){let e=$d(vd(t)),n=t[cf];return`<div class="plan"><div class="plan-cat"><i style="background:${e?.color??`#475569`}"></i><b>${kf(t.title??e?.name??``)}</b><small>משטח${n.length&&Ip()?` · ${Ip()}`:``}</small></div>`+(n.length?`<div class="lv">${Fp(n.map(e=>[e,0]))}</div>`:``)+`</div>`}if(Tf===null)return``;let n=Tf===`head`?null:Nu.get(e.modules[Tf]),r=n?.kind===`double`?Ef:1,i=uf(e.id,Tf,r);if(!i)return``;let a=i[cf],o=`<div class="plan"><div class="plan-cat">`+df(i).map(([e,,t])=>{let n=$d(e);return`<span><i style="background:${n?.color??`#475569`}"></i><b>${kf(n?.name??e)}</b>${t&&t!==n?.name?` · ${kf(t)}`:``}</span>`}).filter((e,t,n)=>n.indexOf(e)===t).join(``)+`<small>${Ip()?Ip()+` · `:``}משמאל לימין, כשעומדים מול המדף</small></div>`;for(let e=a.length-1;e>=0;e--)o+=`<div class="lv"><em>מדף ${e+1}${e===a.length-1?` · למעלה`:e===0?` · למטה`:``}</em>${Fp(a[e])}</div>`;return o+=`<small>על הלוח העליון של המדף לא שמים מוצרים.</small>`,n?.kind===`double`&&uf(e.id,Tf,-r)&&(o+=`<div class="acts"><button data-act="flip">לצד השני של הגונדולה</button></div>`),o+`</div>`}function Rp(e,t=``){let n=uu(e,Nu),r=bu(mu(e,Nu),Rf(e)),i=n.modules[n.modules.length-1].type,a=!!i.head_type&&Nu.has(i.head_type),o=Lp(e);return(af.has(e.id)?`<b>משטח</b><br>`:`<b>מדף</b> <input id="unit-label" value="${kf(Of(e))}" placeholder="מספר / שם" maxlength="20" autocomplete="off"> · ${i.label??i.id}<br>`)+o+(rf?`<details class="edit"><summary>שינוי המדף עצמו</summary>`:``)+`<div class="acts parts"><span>החלקים של המדף. לוחצים על חלק (כאן או על המדף עצמו) כדי לבחור אותו:</span>`+(n.head&&n.head.end===`start`?Gp(`head`,`ראש ${n.head.type.width}`):``)+n.modules.map((e,t)=>Gp(t,String(e.type.width))).join(``)+(n.head&&n.head.end===`end`?Gp(`head`,`ראש ${n.head.type.width}`):``)+(Tf!==null&&(Tf===`head`||e.modules.length>1)?`<button data-act="rmpart" class="del">מחק את החלק המסומן</button>`:``)+`</div>אורך ${Dp(n.length)} · עומק ${Dp(n.depth)} · גובה ${Dp(n.height)}<br>`+((e.blocked??[]).length?`בחלק אחד של המדף אין מדפים בצד אחד: עומד שם עמוד.<br>`:``)+`מרווח: שמאל ${Op(r.left)} · ימין ${Op(r.right)} · למעלה ${Op(r.up)} · למטה ${Op(r.down)}`+t+(rf?``:Bp(Tf===null?`קטגוריה לכל המדף:`:`קטגוריה לחלק המסומן:`,zp(e)))+`<div class="acts"><span>הוסף חלק למדף הזה:</span>`+Ap(e).map(e=>`<button data-part="${e.id}">+${e.width} <small>גובה ${e.height}</small></button>`).join(``)+`</div><div class="acts">`+(Np(e)?`<button data-act="merge">חבר למדף הצמוד</button>`:``)+(a&&!e.head?`<button data-act="head">הוסף ראש</button>`:``)+`<button data-act="rotate">סובב 90°</button><button data-act="copy">שכפל</button><button data-act="delete" class="del">מחק את כל המדף</button></div>`+(rf?`</details>`:``)}function zp(e){let t=ef(e);return Tf===`head`?e.headCat??null:typeof Tf==`number`?t[Tf]??null:t.every(e=>e===t[0])&&(!e.head||(e.headCat??null)===t[0])?t[0]:null}function Bp(e,t){return`<div class="acts cats"><span>${e}</span>`+Qd().map(e=>`<button data-cat="${kf(e.id)}" class="cat${t===e.id?` on`:``}" style="--c:${e.color}">${kf(e.name)}</button>`).join(``)+(t?`<button data-cat="">בלי קטגוריה</button>`:``)+`<input id="new-cat" placeholder="קטגוריה חדשה + Enter" maxlength="24" autocomplete="off"></div>`}function Vp(e,t=Yd()){if(Nf&&Mf){let n=Nf,r=[...Ud[n.id]??[]];for(;r.length<n.columns*n.rows;)r.push(null);r[Mf.index]=e,qp(t),Ud={...Ud,[n.id]:r},Jd(),Ff(),Wp(n);return}let n=$.find(e=>e.id===wf);n&&(qp(t),Tf===`head`?n.headCat=e:typeof Tf==`number`?(n.cats=ef(n),n.cats[Tf]=e):(n.cats=n.modules.map(()=>e),n.head&&(n.headCat=e)),jf(),Jd(),Kp(wf))}function Hp(e){let t=Yd(),n=tf(e);n&&Vp(n.id,t)}function Up(e){let t=Ud[e.id]??[],n=of[e.id],r=`<div class="cells" dir="ltr" style="grid-template-columns:repeat(${e.columns},1fr)">`;for(let i=e.rows-1;i>=0;i--)for(let a=0;a<e.columns;a++){let o=i*e.columns+a;if((e.unusable_rows??[]).includes(i)){r+=`<button class="cell" disabled style="background:#d1d5db;color:#6b7280">✕</button>`;continue}let s=n?.[String(o)],c=$d(s?pf(s):t[o]),l=Mf?.id===e.id&&Mf.index===o,u=s?s[cf].length?mf(s[cf][0])+(s[cf].length>1?` +${s[cf].length-1}`:``):``:c?.name??``;r+=`<button data-cell="${o}" class="cell${l?` on`:``}"${c?` style="background:${c.color};color:#fff"`:``} title="${kf(u)}">${u?kf(u):`&nbsp;`}</button>`}r+=`</div>`;let i=Mf?.id===e.id?t[Mf.index]??null:null,a=Mf?.id===e.id?n?.[String(Mf.index)]:void 0,o=a?$d(pf(a)):void 0;return`<b>${e.label}</b> · ${ju(e)} תאים · כל תא רוחב ${e.cell_width} · גובה ${e.cell_height}<br><small>קבועה בקיר: לא זזה ולא נמחקת. לוחצים על תא כדי לראות מה שמים בו. התאים מסודרים כאן כמו שרואים אותם כשעומדים מולה.`+((e.unusable_rows??[]).length?` ✕ = גבוה מדי, לא שמים שם מוצרים.`:``)+`</small>`+r+(a?`<div class="plan"><div class="plan-cat"><i style="background:${o?.color??`#475569`}"></i><b>${kf(o?.name??``)}</b><small>${Ip()}</small></div><div class="lv">${Fp(a[cf].map(e=>[e,0]))}</div></div>`:``)+(!n&&Mf?.id===e.id?Bp(`קטגוריה לתא המסומן:`,i):``)}function Wp(e){Nf=e,vp(Up(e))}var Gp=(e,t)=>`<button data-pick="${e}"${Tf===e?` class="on"`:``}>${t}</button>`;function Kp(e,t,n){n!==void 0&&(Ef=n),Nf=null,Mf&&(Mf=null,Ff()),e!==_p&&(_p=null),Tf=t===void 0?e===wf?Tf:null:t,wf=e;let r=e?_f.get(e):void 0;Cf.visible=!!r,Df.removeFromParent();let i=r&&Tf!==null?r.parts.get(Tf):void 0;if(!i)Tf=null;else{let e=rf&&i.type.kind===`double`&&typeof Tf==`number`;Df.scale.set(Z(i.type.width+3),Z(i.type.height+9),Z((e?i.type.depth/2:i.type.depth)+3)),Df.position.set(0,Z((i.type.height+9)/2),e?Z(Ef*i.type.depth/4):0),i.group.add(Df)}r?(Af(r),vp(Rp(r.u,`<br><small>גרירה מזיזה · R מסובב · חצים מזיזים 1 ס״מ (Shift: 10)</small>`))):vp(``)}function qp(e){Gd.push(e),Gd.length>200&&Gd.shift(),Kd.length=0}function Jp(e){Xd(e),jf(),Ff(),Jd(),Nf?Wp(Nf):Kp(wf)}function Yp(){let e=Gd.pop();e&&(Kd.push(Yd()),Jp(e))}function Xp(){let e=Kd.pop();e&&(Gd.push(Yd()),Jp(e))}function Zp(e){let t=wf?_f.get(wf):void 0;if(!t)return;let n=Yd(),r={x:t.u.x,z:t.u.z,rotation:t.u.rotation};e(t.u),Lf(t.u)?(t.u.position=`manual`,qp(n),Jd(),Kp(t.u.id)):(Object.assign(t.u,r),Af(t),vp(Rp(t.u,`<br><span class="warn">אין שם מקום (יחידה אחרת או קיר).</span>`)))}var Qp=()=>Zp(e=>{e.rotation=(e.rotation+90)%360});Yf(`btn-rotate`).onclick=Qp;var $p=()=>String(Math.max(0,...$.map(e=>Number(e.id)||0))+1).padStart(2,`0`);function em(e,t,n){let r=vu(t,Cm),i=vu(n,Cm);for(let t=0;t<=2e3;t+=20)for(let n=-t;n<=t;n+=20)for(let a=-t;a<=t;a+=20)if(Math.max(Math.abs(n),Math.abs(a))===t&&(e.x=r+n,e.z=i+a,Lf(e)))return!0;return!1}function tm(){let e=ku.registers_seed;if(e&&!Wd.includes(`registers`)&&(Wd=[...Wd,`registers`],!$.some(e=>e.modules.some(e=>Nu.get(e)?.kind===`register`))))for(let t of e.units){let n={id:$p(),label:e.label,modules:[e.type],x:t.x,z:t.z,rotation:t.rotation,position:`manual`};(Lf(n)||em(n,t.x,t.z))&&$.push(n)}}function nm(){let e=ku.shelf_holes_seed;if(e&&!Wd.includes(`shelf-holes`)){Wd=[...Wd,`shelf-holes`];for(let t of e.holes){let e=$.find(e=>e.id===t.unit);if(!e)continue;let n=uu(e,Nu);if(Math.abs(lu(1,0,e.rotation)[1])<.5)continue;let r=n.modules.map((t,n)=>({i:n,z:e.z+lu(t.x,0,e.rotation)[1]})).sort((e,t)=>t.z-e.z)[t.part_from_bottom_in_top_view-1]?.i;if(r===void 0||n.modules[r].type.kind!==`double`)continue;let i=lu(0,1,e.rotation)[0]<0?1:-1,a=t.side_in_top_view===`left`?i:-i;e.blocked=[...(e.blocked??[]).filter(e=>e.part!==r||e.side!==a),{part:r,side:a}]}}}function rm(){let e=Iu.pallets??[],t=`pallets-`+Iu.version,n=[...Nu.values()].find(e=>e.kind===`pallet`);if(!e.length||!n||Wd.includes(t))return;Wd=[...Wd,t];let r=Iu.pallets_prev??{},i=new Set(e.map(e=>e.id));for(let e=$.length-1;e>=0;e--)r[$[e].id]&&!i.has($[e].id)&&$.splice(e,1);for(let t of e){let e=$.find(e=>e.id===t.id),i=r[t.id];e?(Iu.pallets_put_back||i?.some(t=>Math.abs(e.x-t[0])<.5&&Math.abs(e.z-t[1])<.5&&(e.rotation??0)===t[2]))&&(e.x=t.x,e.z=t.z,e.rotation=t.rotation??0):$.push({id:t.id,modules:[n.id],x:t.x,z:t.z,rotation:t.rotation??0,position:`manual`})}}function im(){let e=`placement-`+Iu.version;if(Wd.includes(e)||!Object.keys(Iu.units).length)return;Wd=[...Wd,e];let t=Iu.history??[],n=(e,t)=>!!t&&e.length===t.length&&e.every((e,n)=>(e??null)===(t[n]??null));for(let e of $){let r=Iu.units[e.id];if(!r||r.cats.length!==e.modules.length)continue;let i=ef(e),a=!i.some(e=>e)&&!e.headCat,o=t.some(t=>n(i,t.units[e.id]?.cats)&&(e.headCat??null)===(t.units[e.id]?.head??null));(a||o)&&(e.cats=[...r.cats],e.headCat=e.head?r.head??null:null)}for(let[e,r]of Object.entries(Iu.fixtures)){let i=(Ud[e]??[]).map(e=>e??null);(!i.some(e=>e)||t.some(t=>n(i,t.fixtures[e])))&&(Ud={...Ud,[e]:[...r]})}}var am=`marking-reset-2026-12-06`;function om(){if(!Wd.includes(am)){Wd=[...Wd,am];for(let e of $)delete e.cats,delete e.headCat;Ud={},Hd=[]}}function sm(e,t,n){em(e,t,n)?(qp(Yd()),$.push(e),jf(),Jd(),Kp(e.id)):vp(`<span class="warn">אין מקום פנוי למדף הזה.</span>`)}function cm(e){let t=Wf===`top`?[su(Vf.x),su(Vf.z)]:[su(Uf.target.x),su(Uf.target.z)],n=$.find(e=>e.id===wf),r=n?Of(n):``;sm({id:$p(),label:r,modules:[e],x:0,z:0,rotation:0,position:`manual`},t[0],t[1]),r||document.getElementById(`unit-label`)?.focus()}function lm(e){let t=$.find(e=>e.id===wf),n=e.trim();t&&n!==Of(t)&&(qp(Yd()),t.label=n,jf(),Jd(),Kp(wf))}function um(){let e=$.find(e=>e.id===wf);if(!e)return;let t=Pd(e);t.id=$p(),t.position=`manual`,delete t.note,delete t.blocked,sm(t,e.x,e.z)}function dm(){wf&&_f.has(wf)&&(qp(Yd()),$=$.filter(e=>e.id!==wf),jf(),Jd(),Kp(null))}function fm(e){let t=wf,n=$.find(e=>e.id===t);if(!t||!n)return;let r=Yd();e(n);let i=Lf(n)||em(n,n.x,n.z);i?(n.position=`manual`,qp(r),Jd()):Xd(r),jf(),Kp(t),i||vp(Rp($.find(e=>e.id===t),`<br><span class="warn">אין מקום להאריך כאן. הזז את המדף ונסה שוב.</span>`))}var pm=Yf(`palette-list`);pm.innerHTML=[...Nu.values()].map(e=>`<button data-type="${e.id}"><span>${e.label??e.id}</span>${e.kind===`pallet`?`<small dir="ltr">${e.width} × ${e.depth}</small>`:`<small>רוחב ${e.width} · גובה ${e.height}</small>`}</button>`).join(``),pm.addEventListener(`click`,e=>{let t=e.target.closest(`button`);t?.dataset.type&&cm(t.dataset.type)}),ep.addEventListener(`change`,e=>{let t=e.target;t.id===`unit-label`?lm(t.value):t.id===`new-cat`&&Hp(t.value)}),ep.addEventListener(`keydown`,e=>{let t=e.target.id;e.key===`Enter`&&(t===`unit-label`||t===`new-cat`)&&e.target.blur()}),ep.addEventListener(`click`,e=>{let t=e.target.closest(`button`),n=t?.dataset.act,r=t?.dataset.part;if(r)fm(e=>Mp(e,r));else if(t?.dataset.cat!==void 0)Vp(t.dataset.cat||null);else if(t?.dataset.cell!==void 0&&Nf){let e=Number(t.dataset.cell);Mf=Mf?.id===Nf.id&&Mf.index===e?null:{id:Nf.id,index:e},Ff(),Wp(Nf)}else if(n===`flip`)Kp(wf,Tf,Ef===1?-1:1);else if(n===`merge`)Pp();else if(n===`close`)_p=wf,ep.innerHTML=``,ep.style.display=`none`,Nf&&(Nf=null,Mf=null,Ff());else if(n===`rotate`)Qp();else if(n===`copy`)um();else if(n===`delete`)dm();else if(t?.dataset.pick!==void 0){let e=t.dataset.pick===`head`?`head`:Number(t.dataset.pick);Kp(wf,Tf===e?null:e)}else n===`rmpart`?mm():n===`head`&&fm(e=>{let t=Nu.get(e.modules[e.modules.length-1])?.head_type;t&&!e.head&&(e.head={type:t,end:`start`},jp(e,-Nu.get(t).depth/2))})});function mm(){let e=Tf;e!==null&&(Tf=null,fm(t=>{if(e===`head`){if(!t.head)return;let e=Nu.get(t.head.type).depth;jp(t,t.head.end===`start`?e/2:-e/2),t.head=null,t.headCat=null;return}if(t.modules.length<2||!t.modules[e])return;t.cats=ef(t),t.cats.splice(e,1),t.blocked&&=t.blocked.filter(t=>t.part!==e).map(t=>t.part>e?{...t,part:t.part-1}:t);let n=Nu.get(t.modules.splice(e,1)[0]).width;jp(t,e===0&&t.head?.end!==`start`?n/2:-n/2)}))}Yf(`btn-undo`).onclick=Yp,Yf(`btn-redo`).onclick=Xp,Yf(`btn-reset`).onclick=()=>{qp(Yd()),$=Pd(Pu.units),jf(),Jd(),Kp(null)},Yf(`btn-export`).onclick=()=>{let e=document.createElement(`a`);e.href=URL.createObjectURL(new Blob([qd()],{type:`application/json`})),e.download=`layout.json`,e.click(),URL.revokeObjectURL(e.href)};var hm=Yf(`file-import`);Yf(`btn-import`).onclick=()=>hm.click(),hm.onchange=async()=>{let e=hm.files?.[0];if(hm.value=``,e)try{let t=zd(JSON.parse(await e.text()));if(!t)throw Error(`bad file`);qp(Yd()),$=t.units,Hd=[...Hd,...t.categories.filter(e=>!Hd.some(t=>t.id===e.id))],Ud=t.fixtureCats,Wd=t.seeded,tm(),nm(),rm(),om(),im(),jf(),Ff(),Jd(),Kp(null)}catch{vp(`<span class="warn">הקובץ הזה אינו קובץ פריסה תקין.</span>`)}},window.addEventListener(`keydown`,e=>{if(e.target?.tagName===`INPUT`)return;if(e.ctrlKey&&e.key.toLowerCase()===`z`)return e.preventDefault(),e.shiftKey?Xp():Yp();if(e.ctrlKey&&e.key.toLowerCase()===`y`)return e.preventDefault(),Xp();if(e.ctrlKey&&e.key.toLowerCase()===`d`)return e.preventDefault(),um();if(e.key===`Delete`){let e=$.find(e=>e.id===wf);return e&&Tf!==null&&(Tf===`head`||e.modules.length>1)?mm():dm()}if(e.key.toLowerCase()===`r`||e.key===`ר`)return Qp();let t=e.shiftKey?10:1,n={ArrowLeft:[-t,0],ArrowRight:[t,0],ArrowUp:[0,-t],ArrowDown:[0,t]}[e.key];n&&wf&&(e.preventDefault(),Zp(e=>{e.x+=n[0],e.z+=n[1]}))});var gm=!1,_m=null,vm=new En;Ku.add(vm),Qf.onclick=()=>{gm=!gm,_m=null,vm.clear(),Qf.classList.toggle(`on`,gm),Kp(null),vp(gm?`מדידה: לחץ על שתי נקודות על הרצפה. הנקודה נצמדת לפינת קיר או פינת יחידה קרובה.`:``)};var ym=new So,bm=new Ir(new W(0,1,0),0),xm=15,Sm=8,Cm=ku.settings.snap_step;function wm(e){return new U(e.clientX/window.innerWidth*2-1,-(e.clientY/window.innerHeight)*2+1)}function Tm(e){ym.setFromCamera(wm(e),Jf());let t=new W;return ym.ray.intersectPlane(bm,t)?[su(t.x),su(t.z)]:null}function Em(e){let t=Tm(e);if(!t)return null;let n=xm;for(let e of[...Ju,...$.flatMap(e=>fu(e,Nu))]){let r=cu(t,e);r<n&&(n=r,t=e)}return t}function Dm(e){ym.setFromCamera(wm(e),Jf());let t=ym.intersectObjects(vf.children,!0);for(let e of t){let t=e.object,n=null,r=1;for(;t&&!t.userData.unitId;)t.userData.part!==void 0&&(n=t.userData.part,r=t.worldToLocal(e.point.clone()).z>=0?1:-1),t=t.parent;let i=t?_f.get(t.userData.unitId):void 0;if(i){let e=typeof n==`number`?i.parts.get(n)?.type:void 0;return{...i,part:n,side:e?.kind===`double`?r:1}}}return null}function Om(e,t){vm.clear();let n=new oi({color:2450411,depthTest:!1});for(let r of t?[e,t]:[e]){let e=new vi(new ea(Z(6),16,12),n);e.position.set(Z(r[0]),Z(3),Z(r[1])),e.renderOrder=11,vm.add(e)}if(!t)return;let r=new Gi(new Or().setFromPoints([new W(Z(e[0]),Z(3),Z(e[1])),new W(Z(t[0]),Z(3),Z(t[1]))]),new Li({color:2450411,depthTest:!1}));r.renderOrder=11,vm.add(r);let i=td(`${Dp(cu(e,t))} ס״מ`,{bg:`#2563eb`,fg:`#ffffff`,heightCm:36});i.position.set(Z((e[0]+t[0])/2),Z($u+60),Z((e[1]+t[1])/2)),vm.add(i)}function km(e){if(gm){let t=Em(e);if(!t)return;_m?(Om(_m,t),vp(`<b>מרחק: ${Dp(cu(_m,t))} ס״מ</b><br>לחץ שוב למדידה חדשה.`),_m=null):(_m=t,Om(t,null));return}_p=null;let t=Dm(e),n=t?null:Am(e);Kp(t?.u.id??null,t?.part??null,t?.side),n&&Wp(n)}function Am(e){ym.setFromCamera(wm(e),Jf());for(let e of ym.intersectObjects(rd.children,!0)){let t=e.object;for(;t&&!t.userData.fixtureId;)t=t.parent;let n=t?(ku.fixtures??[]).find(e=>e.id===t.userData.fixtureId):void 0;if(n)return n}return null}var jm=new Map,Mm=null,Nm=!1,Pm=0,Fm=null;function Im(e){if(!Fm)return;let t=Tm(e);if(!t)return;let n=Fm.e.u;n.x=Fm.startX+vu(t[0]-Fm.from[0],Cm),n.z=Fm.startZ+vu(t[1]-Fm.from[1],Cm);let r=Rf(n),i=mu(n,Nu),a=r.filter(e=>e.minZ<i.maxZ+60&&e.maxZ>i.minZ-60),o=r.filter(e=>e.minX<i.maxX+60&&e.maxX>i.minX-60);n.x+=yu(i.minX,i.maxX,a.flatMap(e=>[e.minX,e.maxX]),Sm),n.z+=yu(i.minZ,i.maxZ,o.flatMap(e=>[e.minZ,e.maxZ]),Sm),n.x=Math.round(n.x*100)/100,n.z=Math.round(n.z*100)/100,Fm.ok=Lf(n),Fm.e.bad.visible=!Fm.ok,Af(Fm.e),vp(Rp(n,Fm.ok?``:`<br><span class="warn">אי אפשר להניח כאן.</span>`))}Wu.addEventListener(`pointerdown`,e=>{let t=document.getElementById(`unit-label`);t&&document.activeElement===t&&lm(t.value);let n=document.getElementById(`new-cat`);if(n&&document.activeElement===n&&n.value.trim()&&Hp(n.value),jm.set(e.pointerId,{x:e.clientX,y:e.clientY}),jm.size===1){Mm={x:e.clientX,y:e.clientY},Nm=!1;let t=gm?null:Dm(e),n=t?Tm(e):null;t&&n&&(Uf.enabled=!1,Kp(t.u.id,t.part,t.side),Fm={e:t,startX:t.u.x,startZ:t.u.z,from:n,before:Yd(),ok:!0},Wu.setPointerCapture(e.pointerId))}if(jm.size===2){let[e,t]=[...jm.values()];Pm=Math.hypot(e.x-t.x,e.y-t.y),Nm=!0}},{capture:!0}),Wu.addEventListener(`pointermove`,e=>{let t=jm.get(e.pointerId);if(t){if(Mm&&Math.hypot(e.clientX-Mm.x,e.clientY-Mm.y)>5&&(Nm=!0),Fm)jm.size===1&&Nm&&Im(e);else if(Wf===`top`){let n=2*Vf.half/window.innerHeight;if(jm.size===1&&Nm)Vf.x-=(e.clientX-t.x)*n,Vf.z-=(e.clientY-t.y)*n,Kf();else if(jm.size===2){jm.set(e.pointerId,{x:e.clientX,y:e.clientY});let[t,n]=[...jm.values()],r=Math.hypot(t.x-n.x,t.y-n.y);Pm>0&&r>0&&(Vf.half=Ot.clamp(Vf.half*(Pm/r),.5,60),Kf()),Pm=r}}jm.set(e.pointerId,{x:e.clientX,y:e.clientY})}});var Lm=e=>{let t=jm.delete(e.pointerId);if(Fm){let t=Fm;Fm=null,Uf.enabled=Wf===`3d`,t.e.bad.visible=!1,(t.e.u.x!==t.startX||t.e.u.z!==t.startZ)&&t.ok&&e.type===`pointerup`?(t.e.u.position=`manual`,qp(t.before),Jd()):(t.e.u.x=t.startX,t.e.u.z=t.startZ),Kp(t.e.u.id)}else t&&jm.size===0&&!Nm&&e.type===`pointerup`&&km(e);jm.size===0&&(Mm=null)};Wu.addEventListener(`pointerup`,Lm);var Rm=document.createElement(`div`);Rm.style.cssText=`position:fixed;z-index:5;display:none;pointer-events:none;background:#17384a;color:#fff;font:600 13px Arial,sans-serif;padding:5px 9px;border-radius:6px;max-width:320px;direction:rtl;box-shadow:0 2px 8px rgba(0,0,0,.25)`,document.body.appendChild(Rm);var zm=0;if(Wu.addEventListener(`pointermove`,e=>{e.pointerType!==`mouse`||e.buttons||Wf!==`3d`?Rm.style.display=`none`:zm||=requestAnimationFrame(()=>{zm=0,ym.setFromCamera(wm(e),Jf());let t=ym.intersectObjects(vf.children,!0)[0],n=t?.object.userData.ids,r=t?.object.userData.quadIds,i=t&&n&&t.instanceId!==void 0?n[t.instanceId]:t&&r&&t.faceIndex!=null?r[Math.floor(t.faceIndex/2)]:void 0;i?(Rm.textContent=mf(i),Rm.style.left=Math.min(window.innerWidth-330,e.clientX+14)+`px`,Rm.style.top=e.clientY+16+`px`,Rm.style.display=`block`):Rm.style.display=`none`})}),Wu.addEventListener(`pointerleave`,()=>{Rm.style.display=`none`}),Wu.addEventListener(`pointercancel`,Lm),Wu.addEventListener(`wheel`,e=>{Wf===`top`&&(e.preventDefault(),Vf.half=Ot.clamp(Vf.half*(e.deltaY>0?1.12:1/1.12),.5,60),Kf())},{passive:!1}),tm(),!Wd.includes(am))try{let e=localStorage.getItem(Nd);e&&localStorage.setItem(Nd+`.before-`+am,e)}catch{}om(),nm(),rm(),im(),jf(),Ff(),Jd(),Gu.setAnimationLoop(()=>{Wf===`3d`&&Uf.update(),bf.visible=Wf===`3d`||Vf.half<9,Gu.render(Ku,Jf())}),window.__storelayout={setView:tp,top:Vf,applyTop:Kf,perspCam:Hf,orbit:Uf,getUnits:()=>$};