(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,ne=33779,N=35840,re=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,P=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,De=36494,Oe=36495,ke=36283,Ae=36284,je=36285,Me=36286,Ne=2300,Pe=2301,F=2302,Fe=2303,Ie=2400,Le=2401,I=2402,Re=3200,ze=`srgb`,L=`srgb-linear`,Be=`linear`,Ve=`srgb`,He=7680,Ue=35044,We=2e3;function R(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ge(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ke(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function qe(){let e=Ke(`canvas`);return e.style.display=`block`,e}var Je={};function Ye(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Xe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=Xe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=Xe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ze(...e){let t=e.join(` `);t in Je||(Je[t]=!0,z(...e))}function Qe(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var $e={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},et=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nt=Math.PI/180,rt=180/Math.PI;function it(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(tt[e&255]+tt[e>>8&255]+tt[e>>16&255]+tt[e>>24&255]+`-`+tt[t&255]+tt[t>>8&255]+`-`+tt[t>>16&15|64]+tt[t>>24&255]+`-`+tt[n&63|128]+tt[n>>8&255]+`-`+tt[n>>16&255]+tt[n>>24&255]+tt[r&255]+tt[r>>8&255]+tt[r>>16&255]+tt[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function at(e,t){return(e%t+t)%t}function ot(e,t,n){return(1-n)*e+n*t}function st(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function ct(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lt(e,t){if(t.constructor===Float32Array)return e;let n=ct(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ut(e,t){if(t.constructor===Float32Array)return e;let n=ct(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ft.copy(this).projectOnVector(e),this.sub(ft)}reflect(e){return this.sub(ft.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ft=new U,pt=new dt,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ze(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(mt.makeScale(e,t)),this}rotate(e){return Ze(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(mt.makeRotation(-e)),this}translate(e,t){return Ze(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(mt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mt=new W,ht=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gt=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _t(){let e={enabled:!0,workingColorSpace:L,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=yt(e.r),e.g=yt(e.g),e.b=yt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=bt(e.r),e.g=bt(e.g),e.b=bt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Be:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[L]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:ht,fromXYZ:gt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:ht,fromXYZ:gt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),e}var vt=_t();function yt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function bt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var xt,St=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xt===void 0&&(xt=Ke(`canvas`)),xt.width=e.width,xt.height=e.height;let t=xt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ke(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=yt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(yt(t[e]/255)*255):t[e]=yt(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ct=0,wt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ct++}),this.uuid=it(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Tt(r[t].image)):e.push(Tt(r[t]))}else e=Tt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Tt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?St.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var Et=0,Dt=new U,Ot=class r extends et{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Et++}),this.uuid=it(),this.name=``,this.source=new wt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dt).x}get height(){return this.source.getSize(Dt).y}get depth(){return this.source.getSize(Dt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null,Ot.DEFAULT_MAPPING=300,Ot.DEFAULT_ANISOTROPY=1;var kt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},At=class extends et{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Ot({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new wt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},jt=class extends At{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Mt=class extends Ot{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Nt=class extends Ot{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Pt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ft.setFromMatrixColumn(e,0).length(),i=1/Ft.setFromMatrixColumn(e,1).length(),a=1/Ft.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lt,e,Rt)}lookAt(e,t,n){let r=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),zt.crossVectors(n,Vt),zt.lengthSq()===0&&(Math.abs(n.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),zt.crossVectors(n,Vt)),zt.normalize(),Bt.crossVectors(Vt,zt),r[0]=zt.x,r[4]=Bt.x,r[8]=Vt.x,r[1]=zt.y,r[5]=Bt.y,r[9]=Vt.y,r[2]=zt.z,r[6]=Bt.z,r[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Ft.set(r[0],r[1],r[2]).length(),o=Ft.set(r[4],r[5],r[6]).length(),s=Ft.set(r[8],r[9],r[10]).length();i<0&&(a=-a),It.copy(this);let c=1/a,l=1/o,u=1/s;return It.elements[0]*=c,It.elements[1]*=c,It.elements[2]*=c,It.elements[4]*=l,It.elements[5]*=l,It.elements[6]*=l,It.elements[8]*=u,It.elements[9]*=u,It.elements[10]*=u,t.setFromRotationMatrix(It),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ft=new U,It=new Pt,Lt=new U(0,0,0),Rt=new U(1,1,1),zt=new U,Bt=new U,Vt=new U,Ht=new Pt,Ut=new dt,Wt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ht.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ht,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ut.setFromEuler(this),this.setFromQuaternion(Ut,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wt.DEFAULT_ORDER=`XYZ`;var Gt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Kt=0,qt=new U,Jt=new dt,Yt=new Pt,Xt=new U,Zt=new U,Qt=new U,$t=new dt,en=new U(1,0,0),tn=new U(0,1,0),nn=new U(0,0,1),rn={type:`added`},an={type:`removed`},on={type:`childadded`,child:null},sn={type:`childremoved`,child:null},cn=class e extends et{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kt++}),this.uuid=it(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new Wt,r=new dt,i=new U(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pt},normalMatrix:{value:new W}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Jt.setFromAxisAngle(e,t),this.quaternion.multiply(Jt),this}rotateOnWorldAxis(e,t){return Jt.setFromAxisAngle(e,t),this.quaternion.premultiply(Jt),this}rotateX(e){return this.rotateOnAxis(en,e)}rotateY(e){return this.rotateOnAxis(tn,e)}rotateZ(e){return this.rotateOnAxis(nn,e)}translateOnAxis(e,t){return qt.copy(e).applyQuaternion(this.quaternion),this.position.add(qt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(en,e)}translateY(e){return this.translateOnAxis(tn,e)}translateZ(e){return this.translateOnAxis(nn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xt.copy(e):Xt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Zt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yt.lookAt(Zt,Xt,this.up):Yt.lookAt(Xt,Zt,this.up),this.quaternion.setFromRotationMatrix(Yt),r&&(Yt.extractRotation(r.matrixWorld),Jt.setFromRotationMatrix(Yt),this.quaternion.premultiply(Jt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rn),on.child=e,this.dispatchEvent(on),on.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(an),sn.child=e,this.dispatchEvent(sn),sn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rn),on.child=e,this.dispatchEvent(on),on.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zt,e,Qt),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zt,$t,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};cn.DEFAULT_UP=new U(0,1,0),cn.DEFAULT_MATRIX_AUTO_UPDATE=!0,cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var G=class extends cn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ln={type:`move`},un=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new G,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new G,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new G,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ln)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new G;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},dn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},fn={h:0,s:0,l:0},pn={h:0,s:0,l:0};function mn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=vt.workingColorSpace){if(e=at(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=mn(i,r,e+1/3),this.g=mn(i,r,e),this.b=mn(i,r,e-1/3)}return vt.colorSpaceToWorking(this,r),this}setStyle(e,t=ze){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ze){let n=dn[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yt(e.r),this.g=yt(e.g),this.b=yt(e.b),this}copyLinearToSRGB(e){return this.r=bt(e.r),this.g=bt(e.g),this.b=bt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ze){return vt.workingToColorSpace(hn.copy(this),e),Math.round(V(hn.r*255,0,255))*65536+Math.round(V(hn.g*255,0,255))*256+Math.round(V(hn.b*255,0,255))}getHexString(e=ze){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(hn.copy(this),t);let n=hn.r,r=hn.g,i=hn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=ze){vt.workingToColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,r=hn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(fn),this.setHSL(fn.h+e,fn.s+t,fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fn),e.getHSL(pn);let n=ot(fn.h,pn.h,t),r=ot(fn.s,pn.s,t),i=ot(fn.l,pn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new K;K.NAMES=dn;var gn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new K(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_n=class extends cn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wt,this.environmentIntensity=1,this.environmentRotation=new Wt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vn=new U,yn=new U,bn=new U,xn=new U,Sn=new U,Cn=new U,wn=new U,Tn=new U,En=new U,Dn=new U,On=new kt,kn=new kt,An=new kt,jn=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),vn.subVectors(e,t),r.cross(vn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){vn.subVectors(r,t),yn.subVectors(n,t),bn.subVectors(e,t);let a=vn.dot(vn),o=vn.dot(yn),s=vn.dot(bn),c=yn.dot(yn),l=yn.dot(bn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,xn)!==null&&xn.x>=0&&xn.y>=0&&xn.x+xn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,xn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,xn.x),s.addScaledVector(a,xn.y),s.addScaledVector(o,xn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return On.setScalar(0),kn.setScalar(0),An.setScalar(0),On.fromBufferAttribute(e,t),kn.fromBufferAttribute(e,n),An.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(On,i.x),a.addScaledVector(kn,i.y),a.addScaledVector(An,i.z),a}static isFrontFacing(e,t,n,r){return vn.subVectors(n,t),yn.subVectors(e,t),vn.cross(yn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vn.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),vn.cross(yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Sn.subVectors(r,n),Cn.subVectors(i,n),Tn.subVectors(e,n);let s=Sn.dot(Tn),c=Cn.dot(Tn);if(s<=0&&c<=0)return t.copy(n);En.subVectors(e,r);let l=Sn.dot(En),u=Cn.dot(En);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Sn,a);Dn.subVectors(e,i);let f=Sn.dot(Dn),p=Cn.dot(Dn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Cn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return wn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(wn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Sn,a).addScaledVector(Cn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Pn):Pn.fromBufferAttribute(r,t),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Fn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Fn.copy(e.boundingBox)),Fn.applyMatrix4(e.matrixWorld),this.union(Fn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hn),Un.subVectors(this.max,Hn),In.subVectors(e.a,Hn),Ln.subVectors(e.b,Hn),Rn.subVectors(e.c,Hn),zn.subVectors(Ln,In),Bn.subVectors(Rn,Ln),Vn.subVectors(In,Rn);let t=[0,-zn.z,zn.y,0,-Bn.z,Bn.y,0,-Vn.z,Vn.y,zn.z,0,-zn.x,Bn.z,0,-Bn.x,Vn.z,0,-Vn.x,-zn.y,zn.x,0,-Bn.y,Bn.x,0,-Vn.y,Vn.x,0];return!Kn(t,In,Ln,Rn,Un)||(t=[1,0,0,0,1,0,0,0,1],!Kn(t,In,Ln,Rn,Un))?!1:(Wn.crossVectors(zn,Bn),t=[Wn.x,Wn.y,Wn.z],Kn(t,In,Ln,Rn,Un))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Nn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Nn=[new U,new U,new U,new U,new U,new U,new U,new U],Pn=new U,Fn=new Mn,In=new U,Ln=new U,Rn=new U,zn=new U,Bn=new U,Vn=new U,Hn=new U,Un=new U,Wn=new U,Gn=new U;function Kn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Gn.fromArray(e,a);let o=i.x*Math.abs(Gn.x)+i.y*Math.abs(Gn.y)+i.z*Math.abs(Gn.z),s=t.dot(Gn),c=n.dot(Gn),l=r.dot(Gn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var qn=new U,Jn=new H,Yn=0,Xn=class extends et{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yn++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ue,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:ct(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyMatrix3(e),this.setXY(t,Jn.x,Jn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix3(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix4(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyNormalMatrix(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.transformDirection(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?lt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ut(e,this.array):Math.round(e*t)}},Zn=class extends Xn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Qn=class extends Xn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},$n=class extends Xn{constructor(e,t,n){super(new Float32Array(e),t,n)}},er=new Mn,tr=new U,nr=new U,rr=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?er.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tr.subVectors(e,this.center);let t=tr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(tr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tr.copy(e.center).add(nr)),this.expandByPoint(tr.copy(e.center).sub(nr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ir=0,ar=new Pt,or=new cn,sr=new U,cr=new Mn,lr=new Mn,ur=new U,dr=class e extends et{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=it(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(R(e)?Qn:Zn)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ar.makeRotationFromQuaternion(e),this.applyMatrix4(ar),this}rotateX(e){return ar.makeRotationX(e),this.applyMatrix4(ar),this}rotateY(e){return ar.makeRotationY(e),this.applyMatrix4(ar),this}rotateZ(e){return ar.makeRotationZ(e),this.applyMatrix4(ar),this}translate(e,t,n){return ar.makeTranslation(e,t,n),this.applyMatrix4(ar),this}scale(e,t,n){return ar.makeScale(e,t,n),this.applyMatrix4(ar),this}lookAt(e){return or.lookAt(e),or.updateMatrix(),this.applyMatrix4(or.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new $n(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];cr.setFromBufferAttribute(n),this.morphTargetsRelative?(ur.addVectors(this.boundingBox.min,cr.min),this.boundingBox.expandByPoint(ur),ur.addVectors(this.boundingBox.max,cr.max),this.boundingBox.expandByPoint(ur)):(this.boundingBox.expandByPoint(cr.min),this.boundingBox.expandByPoint(cr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(cr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lr.setFromBufferAttribute(n),this.morphTargetsRelative?(ur.addVectors(cr.min,lr.min),cr.expandByPoint(ur),ur.addVectors(cr.max,lr.max),cr.expandByPoint(ur)):(cr.expandByPoint(lr.min),cr.expandByPoint(lr.max))}cr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ur.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ur));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ur.fromBufferAttribute(a,t),o&&(sr.fromBufferAttribute(e,t),ur.add(sr)),r=Math.max(r,n.distanceToSquared(ur))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Xn(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Xn(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ur.fromBufferAttribute(e,t),ur.normalize(),e.setXYZ(t,ur.x,ur.y,ur.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Xn(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},fr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ue,this.updateRanges=[],this.version=0,this.uuid=it()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function pr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=it()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var mr=new U,hr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ct(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix4(e),this.setXYZ(t,mr.x,mr.y,mr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyNormalMatrix(e),this.setXYZ(t,mr.x,mr.y,mr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.transformDirection(e),this.setXYZ(t,mr.x,mr.y,mr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ye(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Xn(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ye(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?lt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ut(e,this.data.array):Math.round(e*t)}},gr=new U,_r=new U,vr=new W,yr=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=gr.subVectors(n,t).cross(_r.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(gr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vr.getNormalMatrix(e),r=this.coplanarPoint(gr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},br=0,xr=class extends et{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:br++}),this.uuid=it(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=He,this.stencilZFail=He,this.stencilZPass=He,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new yr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Sr=class extends xr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cr,wr=new U,Tr=new U,Er=new U,Dr=new H,Or=new H,kr=new Pt,Ar=new U,jr=new U,Mr=new U,Nr=new H,Pr=new H,Fr=new H,Ir=class extends cn{constructor(e=new Sr){if(super(),this.isSprite=!0,this.type=`Sprite`,Cr===void 0){Cr=new dr;let e=new fr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Cr.setIndex([0,1,2,0,2,3]),Cr.setAttribute(`position`,new hr(e,3,0,!1)),Cr.setAttribute(`uv`,new hr(e,2,3,!1))}this.geometry=Cr,this.material=e,this.center=new H(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&B(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Tr.setFromMatrixScale(this.matrixWorld),kr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Er.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Tr.multiplyScalar(-Er.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Lr(Ar.set(-.5,-.5,0),Er,a,Tr,r,i),Lr(jr.set(.5,-.5,0),Er,a,Tr,r,i),Lr(Mr.set(.5,.5,0),Er,a,Tr,r,i),Nr.set(0,0),Pr.set(1,0),Fr.set(1,1);let o=e.ray.intersectTriangle(Ar,jr,Mr,!1,wr);if(o===null&&(Lr(jr.set(-.5,.5,0),Er,a,Tr,r,i),Pr.set(0,1),o=e.ray.intersectTriangle(Ar,Mr,jr,!1,wr),o===null))return;let s=e.ray.origin.distanceTo(wr);s<e.near||s>e.far||t.push({distance:s,point:wr.clone(),uv:jn.getInterpolation(wr,Ar,jr,Mr,Nr,Pr,Fr,new H),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Lr(e,t,n,r,i,a){Dr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Or.copy(Dr):(Or.x=a*Dr.x-i*Dr.y,Or.y=i*Dr.x+a*Dr.y),e.copy(t),e.x+=Or.x,e.y+=Or.y,e.applyMatrix4(kr)}var Rr=new U,zr=new U,Br=new U,Vr=new U,Hr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Rr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rr.copy(this.origin).addScaledVector(this.direction,t),Rr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){zr.copy(e).add(t).multiplyScalar(.5),Br.copy(t).sub(e).normalize(),Vr.copy(this.origin).sub(zr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Br),o=Vr.dot(this.direction),s=-Vr.dot(Br),c=Vr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(zr).addScaledVector(Br,d),f}intersectSphere(e,t){if(e.radius<0)return null;Rr.subVectors(e.center,this.origin);let n=Rr.dot(this.direction),r=Rr.dot(Rr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Rr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*te,ce=j-ne*te,le=se*oe-ce*ae,P=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(le<0||P<0||ue<0)return null}else if((le<0||P<0||ue<0)&&(le>0||P>0||ue>0))return null;let de=le+P+ue;if(de===0)return null;let fe=N*(le*D+P*A+ue*te);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ur=class extends xr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wr=new Pt,Gr=new Hr,Kr=new rr,qr=new U,Jr=new U,Yr=new U,Xr=new U,Zr=new U,Qr=new U,$r=new U,ei=new U,ti=class extends cn{constructor(e=new dr,t=new Ur){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Qr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Zr.fromBufferAttribute(s,e),a?Qr.addScaledVector(Zr,r):Qr.addScaledVector(Zr.sub(t),r))}t.add(Qr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(i),Gr.copy(e.ray).recast(e.near),Kr.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(Kr,qr)===null||Gr.origin.distanceToSquared(qr)>(e.far-e.near)**2)||(Wr.copy(i).invert(),Gr.copy(e.ray).applyMatrix4(Wr),(n.boundingBox===null||Gr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Gr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ri(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ri(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ri(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ri(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ni(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ei.copy(s),ei.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ei);return l<n.near||l>n.far?null:{distance:l,point:ei.clone(),object:e}}function ri(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Jr),e.getVertexPosition(c,Yr),e.getVertexPosition(l,Xr);let u=ni(e,t,n,r,Jr,Yr,Xr,$r);if(u){let e=new U;jn.getBarycoord($r,Jr,Yr,Xr,e),i&&(u.uv=jn.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=jn.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=jn.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};jn.getNormal(Jr,Yr,Xr,t.normal),u.face=t,u.barycoord=e}return u}var ii=class extends Ot{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ai=class extends Xn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oi=new Pt,si=new Pt,ci=[],li=new Mn,ui=new Pt,di=new ti,fi=new rr,pi=class extends ti{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ui)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oi),li.copy(e.boundingBox).applyMatrix4(oi),this.boundingBox.union(li)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oi),fi.copy(e.boundingSphere).applyMatrix4(oi),this.boundingSphere.union(fi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(di.geometry=this.geometry,di.material=this.material,di.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fi.copy(this.boundingSphere),fi.applyMatrix4(n),e.ray.intersectsSphere(fi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,oi),si.multiplyMatrices(n,oi),di.matrixWorld=si,di.raycast(e,ci);for(let e=0,n=ci.length;e<n;e++){let n=ci[e];n.instanceId=i,n.object=this,t.push(n)}ci.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ii(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},mi=new rr,hi=new H(.5,.5),gi=new U,_i=class{constructor(e=new yr,t=new yr,n=new yr,r=new yr,i=new yr,a=new yr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=We,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(e){return mi.center.set(0,0,0),mi.radius=.7071067811865476+hi.distanceTo(e.center),mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(gi.x=r.normal.x>0?e.max.x:e.min.x,gi.y=r.normal.y>0?e.max.y:e.min.y,gi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(gi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vi=new Pt,yi=class e{constructor(){this.coordinateSystem=We,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];vi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new _i),n[e].setFromProjectionMatrix(vi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new _i),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},bi=class extends xr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xi=new U,Si=new U,Ci=new Pt,wi=new Hr,Ti=new rr,Ei=new U,Di=new U,Oi=class extends cn{constructor(e=new dr,t=new bi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)xi.fromBufferAttribute(t,e-1),Si.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=xi.distanceTo(Si);e.setAttribute(`lineDistance`,new $n(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ti.copy(n.boundingSphere),Ti.applyMatrix4(r),Ti.radius+=i,e.ray.intersectsSphere(Ti)===!1)return;Ci.copy(r).invert(),wi.copy(e.ray).applyMatrix4(Ci);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ki(this,e,wi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ki(this,e,wi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ki(this,e,wi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ki(this,e,wi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ki(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(xi.fromBufferAttribute(s,i),Si.fromBufferAttribute(s,a),n.distanceSqToSegment(xi,Si,Ei,Di)>r)return;Ei.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ei);if(!(c<t.near||c>t.far))return{distance:c,point:Di.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Ai=new U,ji=new U,Mi=class extends Oi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Ai.fromBufferAttribute(t,e),ji.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Ai.distanceTo(ji);e.setAttribute(`lineDistance`,new $n(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Ni=class extends xr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pi=new Pt,Fi=new Hr,Ii=new rr,Li=new U,Ri=class extends cn{constructor(e=new dr,t=new Ni){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ii.copy(n.boundingSphere),Ii.applyMatrix4(r),Ii.radius+=i,e.ray.intersectsSphere(Ii)===!1)return;Pi.copy(r).invert(),Fi.copy(e.ray).applyMatrix4(Pi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Li.fromBufferAttribute(l,n),zi(Li,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Li.fromBufferAttribute(l,a),zi(Li,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function zi(e,t,n,r,i,a,o){let s=Fi.distanceSqToPoint(e);if(s<n){let n=new U;Fi.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Bi=class extends Ot{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vi=class extends Ot{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hi=class extends Ot{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ui=class extends Hi{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Wi=class extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gi=class e extends dr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new $n(c,3)),this.setAttribute(`normal`,new $n(l,3)),this.setAttribute(`uv`,new $n(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ki=new U,qi=new U,Ji=new U,Yi=new jn,Xi=class extends dr{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(nt*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=Yi;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),Yi.getNormal(Ji),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=Yi[c[e]],o=Yi[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(Ji.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:Ji.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;Ki.fromBufferAttribute(a,t),qi.fromBufferAttribute(a,n),d.push(Ki.x,Ki.y,Ki.z),d.push(qi.x,qi.y,qi.z)}this.setAttribute(`position`,new $n(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Zi=class e extends dr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new $n(p,3)),this.setAttribute(`normal`,new $n(m,3)),this.setAttribute(`uv`,new $n(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function Qi(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ea(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ea(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function $i(e){let t={};for(let n=0;n<e.length;n++){let r=Qi(e[n]);for(let e in r)t[e]=r[e]}return t}function ea(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ta(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function na(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:vt.workingColorSpace}var ra={clone:Qi,merge:$i},ia=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,aa=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oa=class extends xr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ia,this.fragmentShader=aa,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=ta(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new kt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Pt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sa=class extends oa{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},q=class extends xr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wt,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ca=class extends xr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Re,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},la=class extends xr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ua(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function da(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var fa=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},pa=class extends fa{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ie,endingEnd:Ie}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Le:i=e,o=2*t-n;break;case I:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Le:a=e,s=2*n-t;break;case I:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ma=class extends fa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ha=class extends fa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ga=class extends fa{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ya(n,t,g,y,r);i[p]=_a(x,o,_,b,m)}return i}};function _a(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function va(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ya(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=_a(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=va(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ba=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ua(t,this.TimeBufferType),this.values=ua(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ua(e.times,Array),values:ua(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),da(e.settings)&&(n.settings={inTangents:ua(e.settings.inTangents,Array),outTangents:ua(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ga(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ne:t=this.InterpolantFactoryMethodDiscrete;break;case Pe:t=this.InterpolantFactoryMethodLinear;break;case F:t=this.InterpolantFactoryMethodSmooth;break;case Fe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ne;case this.InterpolantFactoryMethodLinear:return Pe;case this.InterpolantFactoryMethodSmooth:return F;case this.InterpolantFactoryMethodBezier:return Fe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;da(this.settings)&&(xa(this.settings.inTangents,e),xa(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;da(this.settings)&&(Sa(this.settings.inTangents,e),Sa(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ge(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===F,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,da(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function xa(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Sa(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ba.prototype.ValueTypeName=``,ba.prototype.TimeBufferType=Float32Array,ba.prototype.ValueBufferType=Float32Array,ba.prototype.DefaultInterpolation=Pe;var Ca=class extends ba{constructor(e,t,n){super(e,t,n)}};Ca.prototype.ValueTypeName=`bool`,Ca.prototype.ValueBufferType=Array,Ca.prototype.DefaultInterpolation=Ne,Ca.prototype.InterpolantFactoryMethodLinear=void 0,Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends ba{constructor(e,t,n,r){super(e,t,n,r)}};wa.prototype.ValueTypeName=`color`;var Ta=class extends ba{constructor(e,t,n,r){super(e,t,n,r)}};Ta.prototype.ValueTypeName=`number`;var Ea=class extends fa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)dt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Da=class extends ba{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ea(this.times,this.values,this.getValueSize(),e)}};Da.prototype.ValueTypeName=`quaternion`,Da.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends ba{constructor(e,t,n){super(e,t,n)}};Oa.prototype.ValueTypeName=`string`,Oa.prototype.ValueBufferType=Array,Oa.prototype.DefaultInterpolation=Ne,Oa.prototype.InterpolantFactoryMethodLinear=void 0,Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends ba{constructor(e,t,n,r){super(e,t,n,r)}};ka.prototype.ValueTypeName=`vector`;var Aa=class extends cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ja=class extends Aa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ma=new Pt,Na=new U,Pa=new U,Fa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _i,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Na.setFromMatrixPosition(e.matrixWorld),t.position.copy(Na),Pa.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pa),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ma.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ma,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ma)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ia=new U,La=new dt,Ra=new U,za=class extends cn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=We,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ia,La,Ra),Ra.x===1&&Ra.y===1&&Ra.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,La,Ra.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ia,La,Ra),Ra.x===1&&Ra.y===1&&Ra.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,La,Ra.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ba=new U,Va=new H,Ha=new H,Ua=class extends za{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rt*2*Math.atan(Math.tan(nt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ba.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ba.x,Ba.y).multiplyScalar(-e/Ba.z),Ba.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ba.x,Ba.y).multiplyScalar(-e/Ba.z)}getViewSize(e,t){return this.getViewBounds(e,Va,Ha),t.subVectors(Ha,Va)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wa=class extends Fa{constructor(){super(new Ua(90,1,.5,500)),this.isPointLightShadow=!0}},Ga=class extends Aa{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Wa}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ka=class extends za{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qa=class extends Fa{constructor(){super(new Ka(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ja=class extends Aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new qa}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ya=-90,Xa=1,Za=class extends cn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ua(Ya,Xa,e,t);r.layers=this.layers,this.add(r);let i=new Ua(Ya,Xa,e,t);i.layers=this.layers,this.add(i);let a=new Ua(Ya,Xa,e,t);a.layers=this.layers,this.add(a);let o=new Ua(Ya,Xa,e,t);o.layers=this.layers,this.add(o);let s=new Ua(Ya,Xa,e,t);s.layers=this.layers,this.add(s);let c=new Ua(Ya,Xa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Qa=class extends Ua{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},$a=`\\[\\]\\.:\\/`,eo=RegExp(`[\\[\\]\\.:\\/]`,`g`),to=`[^\\[\\]\\.:\\/]`,no=`[^`+$a.replace(`\\.`,``)+`]`,ro=`((?:WC+[\\/:])*)`.replace(`WC`,to),io=`(WCOD+)?`.replace(`WCOD`,no),ao=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,to),oo=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,to),so=RegExp(`^`+ro+io+ao+oo+`$`),co=[`material`,`materials`,`bones`,`map`],lo=class{constructor(e,t,n){let r=n||uo.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},uo=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(eo,``)}static parseTrackName(e){let t=so.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);co.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};uo.Composite=lo,uo.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},uo.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},uo.prototype.GetterByBindingType=[uo.prototype._getValue_direct,uo.prototype._getValue_array,uo.prototype._getValue_arrayElement,uo.prototype._getValue_toArray],uo.prototype.SetterByBindingTypeAndVersioning=[[uo.prototype._setValue_direct,uo.prototype._setValue_direct_setNeedsUpdate,uo.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[uo.prototype._setValue_array,uo.prototype._setValue_array_setNeedsUpdate,uo.prototype._setValue_array_setMatrixWorldNeedsUpdate],[uo.prototype._setValue_arrayElement,uo.prototype._setValue_arrayElement_setNeedsUpdate,uo.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[uo.prototype._setValue_fromArray,uo.prototype._setValue_fromArray_setNeedsUpdate,uo.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fo=new Pt,po=class{constructor(e,t,n=0,r=1/0){this.ray=new Hr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Gt,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):B(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return fo.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fo),this}intersectObject(e,t=!0,n=[]){return ho(e,this,n,t),n.sort(mo),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)ho(e[r],this,n,t);return n.sort(mo),n}};function mo(e,t){return e.distance-t.distance}function ho(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)ho(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function go(e,t,n,r){let i=_o(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case N:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case ue:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*8;case je:case Me:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function _o(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function vo(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function yo(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var bo={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},J={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},xo={basic:{uniforms:$i([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:bo.meshbasic_vert,fragmentShader:bo.meshbasic_frag},lambert:{uniforms:$i([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:bo.meshlambert_vert,fragmentShader:bo.meshlambert_frag},phong:{uniforms:$i([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bo.meshphong_vert,fragmentShader:bo.meshphong_frag},standard:{uniforms:$i([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bo.meshphysical_vert,fragmentShader:bo.meshphysical_frag},toon:{uniforms:$i([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new K(0)}}]),vertexShader:bo.meshtoon_vert,fragmentShader:bo.meshtoon_frag},matcap:{uniforms:$i([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:bo.meshmatcap_vert,fragmentShader:bo.meshmatcap_frag},points:{uniforms:$i([J.points,J.fog]),vertexShader:bo.points_vert,fragmentShader:bo.points_frag},dashed:{uniforms:$i([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bo.linedashed_vert,fragmentShader:bo.linedashed_frag},depth:{uniforms:$i([J.common,J.displacementmap]),vertexShader:bo.depth_vert,fragmentShader:bo.depth_frag},normal:{uniforms:$i([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:bo.meshnormal_vert,fragmentShader:bo.meshnormal_frag},sprite:{uniforms:$i([J.sprite,J.fog]),vertexShader:bo.sprite_vert,fragmentShader:bo.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bo.background_vert,fragmentShader:bo.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:bo.backgroundCube_vert,fragmentShader:bo.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bo.cube_vert,fragmentShader:bo.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bo.equirect_vert,fragmentShader:bo.equirect_frag},distance:{uniforms:$i([J.common,J.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bo.distance_vert,fragmentShader:bo.distance_frag},shadow:{uniforms:$i([J.lights,J.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:bo.shadow_vert,fragmentShader:bo.shadow_frag}};xo.physical={uniforms:$i([xo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:bo.meshphysical_vert,fragmentShader:bo.meshphysical_frag};var So={r:0,b:0,g:0},Co=new Pt,wo=new W;wo.set(-1,0,0,0,1,0,0,0,1);function To(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new ti(new Gi(1,1,1),new oa({name:`BackgroundCubeMaterial`,uniforms:Qi(xo.backgroundCube.uniforms),vertexShader:xo.backgroundCube.vertexShader,fragmentShader:xo.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Co.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wo),l.material.toneMapped=vt.getTransfer(i.colorSpace)!==Ve,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ti(new Zi(2,2),new oa({name:`BackgroundMaterial`,uniforms:Qi(xo.background.uniforms),vertexShader:xo.background.vertexShader,fragmentShader:xo.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=vt.getTransfer(i.colorSpace)!==Ve,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(So,na(e)),n.buffers.color.setClear(So.r,So.g,So.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Eo(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Do(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Oo(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(z(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function ko(e){let t=this,n=null,r=0,i=!1,a=!1,o=new yr,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ao=class extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Bi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Gi(5,5,5),i=new oa({name:`CubemapFromEquirect`,uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ti(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Za(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},jo=256,Mo=3,No=20,Po=256,Fo=16,Io=3,Lo=new U,Ro=new K,zo=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Za(1,10,null),this._boxMesh=new ti(new Gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Lo}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Ro));let h=new Za(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ko(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Go(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jo,st(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?jo:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Bo(e,!1,!1),n=Math.log2(e)-Mo;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bo(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ko()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Go()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ho(),this._integrationMaterial=Uo());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Fo);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Io)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Po*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Wo());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Bo(e,t,n){return new Ao(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:L,depthBuffer:n})}function Vo(e,t,n){return new oa({name:e,uniforms:t,vertexShader:bo.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ho(){return Vo(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Po}u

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
	`)}function Uo(){return Vo(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fo}},`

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
	`)}function Wo(){return Vo(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${No}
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
	`)}function Go(){return Vo(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Ko(){return Vo(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qo(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Ao(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new zo(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new zo(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Jo(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ze(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Yo(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Qn:Zn)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Xo(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Zo(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Qo(e,t,n){let r=new WeakMap,i=new kt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Mt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new H(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function $o(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var es={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ts(e,t,n,r,i,a){let o=new jt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new dr;u.setAttribute(`position`,new $n([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new $n([0,2,0,0,2,0],2));let d=new sa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ti(u,d),p=new Ka(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new jt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new jt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Hi(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},vt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=es[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var ns=new Ot,rs=new Hi(1,1),is=new Ui(1),as=new Mt,os=new Nt,ss=new Bi,cs=[],ls=[],us=new Float32Array(16),ds=new Float32Array(9),fs=new Float32Array(4);function ps(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=cs[i];if(a===void 0&&(a=new Float32Array(i),cs[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ms(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function hs(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function gs(e,t){let n=ls[t];n===void 0&&(n=new Int32Array(t),ls[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function _s(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function vs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ms(n,t))return;e.uniform2fv(this.addr,t),hs(n,t)}}function ys(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ms(n,t))return;e.uniform3fv(this.addr,t),hs(n,t)}}function bs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ms(n,t))return;e.uniform4fv(this.addr,t),hs(n,t)}}function xs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ms(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),hs(n,t)}else{if(ms(n,r))return;fs.set(r),e.uniformMatrix2fv(this.addr,!1,fs),hs(n,r)}}function Ss(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ms(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),hs(n,t)}else{if(ms(n,r))return;ds.set(r),e.uniformMatrix3fv(this.addr,!1,ds),hs(n,r)}}function Cs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ms(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),hs(n,t)}else{if(ms(n,r))return;us.set(r),e.uniformMatrix4fv(this.addr,!1,us),hs(n,r)}}function ws(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ts(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ms(n,t))return;e.uniform2iv(this.addr,t),hs(n,t)}}function Es(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ms(n,t))return;e.uniform3iv(this.addr,t),hs(n,t)}}function Ds(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ms(n,t))return;e.uniform4iv(this.addr,t),hs(n,t)}}function Os(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ks(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ms(n,t))return;e.uniform2uiv(this.addr,t),hs(n,t)}}function As(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ms(n,t))return;e.uniform3uiv(this.addr,t),hs(n,t)}}function js(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ms(n,t))return;e.uniform4uiv(this.addr,t),hs(n,t)}}function Ms(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Ns(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Ms(rs):ns,n.setTexture2D(t||a,i)}function Ps(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||os,i)}function Fs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Ms(is):ss,n.setTextureCube(t||a,i)}function Is(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||as,i)}function Ls(e){switch(e){case 5126:return _s;case 35664:return vs;case 35665:return ys;case 35666:return bs;case 35674:return xs;case 35675:return Ss;case 35676:return Cs;case 5124:case 35670:return ws;case 35667:case 35671:return Ts;case 35668:case 35672:return Es;case 35669:case 35673:return Ds;case 5125:return Os;case 36294:return ks;case 36295:return As;case 36296:return js;case 35678:case 36198:case 36298:case 36306:case 35682:return Ns;case 35679:case 36299:case 36307:return Ps;case 35680:case 36300:case 36308:case 36293:return Fs;case 36289:case 36303:case 36311:case 36292:return Is}}function Rs(e,t){e.uniform1fv(this.addr,t)}function zs(e,t){let n=ps(t,this.size,2);e.uniform2fv(this.addr,n)}function Bs(e,t){let n=ps(t,this.size,3);e.uniform3fv(this.addr,n)}function Vs(e,t){let n=ps(t,this.size,4);e.uniform4fv(this.addr,n)}function Hs(e,t){let n=ps(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Us(e,t){let n=ps(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ws(e,t){let n=ps(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Gs(e,t){e.uniform1iv(this.addr,t)}function Ks(e,t){e.uniform2iv(this.addr,t)}function qs(e,t){e.uniform3iv(this.addr,t)}function Js(e,t){e.uniform4iv(this.addr,t)}function Ys(e,t){e.uniform1uiv(this.addr,t)}function Xs(e,t){e.uniform2uiv(this.addr,t)}function Zs(e,t){e.uniform3uiv(this.addr,t)}function Qs(e,t){e.uniform4uiv(this.addr,t)}function $s(e,t,n){let r=this.cache,i=t.length,a=gs(n,i);ms(r,a)||(e.uniform1iv(this.addr,a),hs(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Ms(rs):ns;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ec(e,t,n){let r=this.cache,i=t.length,a=gs(n,i);ms(r,a)||(e.uniform1iv(this.addr,a),hs(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||os,a[e])}function tc(e,t,n){let r=this.cache,i=t.length,a=gs(n,i);ms(r,a)||(e.uniform1iv(this.addr,a),hs(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Ms(is):ss;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function nc(e,t,n){let r=this.cache,i=t.length,a=gs(n,i);ms(r,a)||(e.uniform1iv(this.addr,a),hs(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||as,a[e])}function rc(e){switch(e){case 5126:return Rs;case 35664:return zs;case 35665:return Bs;case 35666:return Vs;case 35674:return Hs;case 35675:return Us;case 35676:return Ws;case 5124:case 35670:return Gs;case 35667:case 35671:return Ks;case 35668:case 35672:return qs;case 35669:case 35673:return Js;case 5125:return Ys;case 36294:return Xs;case 36295:return Zs;case 36296:return Qs;case 35678:case 36198:case 36298:case 36306:case 35682:return $s;case 35679:case 36299:case 36307:return ec;case 35680:case 36300:case 36308:case 36293:return tc;case 36289:case 36303:case 36311:case 36292:return nc}}var ic=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ls(t.type)}},ac=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rc(t.type)}},oc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},sc=/(\w+)(\])?(\[|\.)?/g;function cc(e,t){e.seq.push(t),e.map[t.id]=t}function lc(e,t,n){let r=e.name,i=r.length;for(sc.lastIndex=0;;){let a=sc.exec(r),o=sc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){cc(n,l===void 0?new ic(s,e,t):new ac(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new oc(s),cc(n,e)),n=e}}}var uc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);lc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function dc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var fc=37297,pc=0;function mc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var hc=new W;function gc(e){vt._getMatrix(hc,vt.workingColorSpace,e);let t=`mat3( ${hc.elements.map(e=>e.toFixed(4))} )`;switch(vt.getTransfer(e)){case Be:return[t,`LinearTransferOETF`];case Ve:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function _c(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+mc(e.getShaderSource(t),r)}return i}function vc(e,t){let n=gc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var yc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function bc(e,t){let n=yc[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var xc=new U;function Sc(){return vt.getLuminanceCoefficients(xc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${xc.x.toFixed(4)}, ${xc.y.toFixed(4)}, ${xc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Cc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ec).join(`
`)}function wc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Tc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ec(e){return e!==``}function Dc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Oc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var kc=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ac(e){return e.replace(kc,jc)}function jc(e,t){let n=bo[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Ac(n)}var Mc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nc(e){return e.replace(Mc,Pc)}function Pc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Fc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Ic={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Lc(e){return Ic[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Rc={302:`ENVMAP_MODE_REFRACTION`};function zc(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Rc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Bc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Vc(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Bc[e.combine]||`ENVMAP_BLENDING_NONE`}function Hc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Lc(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=zc(n),d=Vc(n),f=Cc(n),p=wc(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ec).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ec).join(`
`),g.length>0&&(g+=`
`)):(h=[Fc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ec).join(`
`),g=[Fc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:bo.tonemapping_pars_fragment,n.toneMapping===0?``:bc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,bo.colorspace_pars_fragment,vc(`linearToOutputTexel`,n.outputColorSpace),Sc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ec).join(`
`)),o=Ac(o),o=Dc(o,n),o=Oc(o,n),s=Ac(s),s=Dc(s,n),s=Oc(s,n),o=Nc(o),s=Nc(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=dc(i,i.VERTEX_SHADER,v),x=dc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=_c(i,b,`vertex`),n=_c(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new uc(i,m),w=Tc(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,fc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=pc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Uc=0,Wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gc(e),t.set(e,n)),n}},Gc=class{constructor(e){this.id=Uc++,this.code=e,this.usedTimes=0}};function Kc(e){return e===1030||e===37490||e===36285}function qc(e,t,n,r,i,a){let o=new Gt,s=new Wc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=xo[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,ne=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,P=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,De=_e&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,ke=!!i.specularColorMap,Ae=!!i.specularIntensityMap,je=ve&&!!i.transmissionMap,Me=ve&&!!i.thicknessMap,Ne=!!i.gradientMap,Pe=!!i.alphaMap,F=i.alphaTest>0,Fe=!!i.alphaHash,Ie=!!i.extensions,Le=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Le=e.toneMapping);let I=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Re={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?I.length-1:null,envMapSize:re?I[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&Kc(i.normalMap.format),metalnessMap:P,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:ke,specularIntensityMap:Ae,transmission:ve,transmissionMap:je,thicknessMap:Me,gradientMap:Ne,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Pe,alphaTest:F,alphaHash:Fe,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:P&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:Oe&&p(i.specularMap.channel),specularColorMapUv:ke&&p(i.specularColorMap.channel),specularIntensityMapUv:Ae&&p(i.specularIntensityMap.channel),transmissionMapUv:je&&p(i.transmissionMap.channel),thicknessMapUv:Me&&p(i.thicknessMap.channel),alphaMapUv:Pe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Pe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&vt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&vt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ie&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ie&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=xo[t];n=ra.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Hc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Jc(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Yc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Xc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Zc(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Yc),r.length>1&&r.sort(t||Xc),i.length>1&&i.sort(t||Xc)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Qc(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Zc,e.set(t,[i])):n>=r.length?(i=new Zc,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function $c(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new K};break;case`SpotLight`:n={position:new U,direction:new U,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function el(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var tl=0;function nl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function rl(e){let t=new $c,n=el(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new Pt,o=new Pt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(nl);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=tl++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function il(e){let t=new rl(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function al(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new il(e),t.set(n,[a])):r>=i.length?(a=new il(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var ol=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sl=`uniform sampler2D shadow_pass;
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
}`,cl=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],ll=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],ul=new Pt,dl=new U,fl=new U;function pl(e,t,n){let i=new _i,a=new H,s=new H,c=new kt,l=new ca,u=new la,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new oa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:ol,fragmentShader:sl}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new dr;y.setAttribute(`position`,new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ti(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){z(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new jt(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Hi(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new Ao(a.x),p.map.depthTexture=new Ui(a.x,m)):(p.map=new jt(a.x,a.y),p.map.depthTexture=new Hi(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),dl.setFromMatrixPosition(d.matrixWorld),e.position.copy(dl),fl.copy(e.position),fl.add(cl[t]),e.up.copy(ll[t]),e.lookAt(fl),e.updateMatrixWorld(),n.makeTranslation(-dl.x,-dl.y,-dl.z),ul.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(ul,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new jt(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ml(e,t){function n(){let t=!1,n=new kt,r=null,i=new kt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=$e[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new K(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,M=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),te=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(ne)[1]),te=M>=1);let N=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new kt().fromArray(ie),se=new kt().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),P(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),P(e.CULL_FACE),ge(0);function P(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(P(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):P(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?ue(e.CULL_FACE):(P(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(te&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?P(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+j-1),N!==t&&(e.activeTexture(t),N=t)}function we(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+j-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function F(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Le(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function I(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function ze(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function L(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new K(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:P,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Pe,texImage3D:F,pixelStorei:Ie,getParameter:Fe,updateUBOMapping:Re,uniformBlockBinding:ze,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Le,viewport:I,reset:L}}function hl(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new H,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Ke(`canvas`)}function O(e,t,n){let r=1,i=je(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Be:vt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),le(e)}function se(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ce(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ce(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function le(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ae(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let P=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(e,t){let n=f.get(e);if(e.isVideoTexture&&ke(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function fe(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?xe(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let pe={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},me={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},he={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function ge(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,pe[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,pe[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,pe[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,me[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,me[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,he[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function _e(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),ne(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=ue(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ce(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ve(r.start,t.width,4),c=ve(n.start,t.width,4);r.start<=o+1&&s===c&&ve(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function be(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=_e(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=vt.getPrimaries(vt.workingColorSpace),n=t.colorSpace===``?null:vt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=Ae(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);ge(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=M(t,e);if(t.isDepthTexture)u=te(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&ye(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=go(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=go(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=je(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=je(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function xe(e,t,n){if(t.image.length!==6)return;let r=_e(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=vt.getPrimaries(vt.workingColorSpace),o=t.colorSpace===``?null:vt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Ae(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h);ge(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=je(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Oe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,De(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ce(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Oe(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,De(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,De(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);Oe(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,De(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,De(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function we(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?fe(t.depthTexture,0):de(t.depthTexture,0);let o=i.__webglTexture,s=De(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Oe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)Oe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)we(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?we(t.__webglFramebuffer[0],e,0):we(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Ce(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Ce(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Ee=[];function De(e){return Math.min(p.maxSamples,e.samples)}function Oe(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function ke(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Ae(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(vt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function je(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=P;return e>=p.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=de,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?be(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?be(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=fe,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&Se(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Te(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ie),ne(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Oe(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=De(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Ce(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),ge(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Se(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),ge(o,r),Se(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),ge(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Se(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Te(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(Oe(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Ee.length=0,Ee.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Ee.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Ee))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Oe,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function gl(e,t){function n(n,r=``){let i,a=vt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var _l=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vl=`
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

}`,yl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Wi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new oa({vertexShader:_l,fragmentShader:vl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ti(new Zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bl=class extends et{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new yl,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new H,k=null,A=null,ee=new Ua;ee.viewport=new kt;let j=new Ua;j.viewport=new kt;let te=[ee,j],M=new Qa,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new un,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new un,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new un,C[e]=t),t.getHandSpace()};function re(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new jt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Hi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new jt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=rt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null;function le(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new Ua,o.layers.enable(n),o.viewport=new kt,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Wi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let P=new vo;P.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},xl=new Pt,Sl=new W;Sl.set(-1,0,0,0,1,0,0,0,1);function Cl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,na(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(xl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Sl),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function wl(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Tl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),El=null;function Dl(){return El===null&&(El=new ii(Tl,16,16,k,g),El.name=`DFG_LUT`,El.minFilter=o,El.magFilter=o,El.wrapS=t,El.wrapT=t,El.generateMipmaps=!1,El.needsUpdate=!0),El}var Ol=class{constructor(e={}){let{canvas:t=qe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,te=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=ze;let ce=0,le=0,P=null,ue=-1,de=null,fe=new kt,pe=new kt,me=null,he=new K(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new kt(0,0,_e,ve),Ce=new kt(0,0,_e,ve),we=!1,Te=new _i,Ee=new yi,De=!1,Oe=!1,ke=new Pt,Ae=new U,je=new kt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Pe(){return P===null?ye:1}let F=n;function Fe(e,n){return t.getContext(e,n)}let Ie,Le,I,Re,L,Be,Ve,He,Ue,R,Ge,Ke,Je,Xe,Ze,$e,et,tt,nt,rt,it,V,at;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ct,!1),t.addEventListener(`webglcontextrestored`,lt,!1),t.addEventListener(`webglcontextcreationerror`,ut,!1),F===null){let t=`webgl2`;if(F=Fe(t,e),F===null)throw Fe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ot()}catch(e){throw t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),B(`WebGLRenderer: `+e.message),e}function ot(){Ie=new Jo(F),Ie.init(),it=new gl(F,Ie),Le=new Oo(F,Ie,e,it),I=new ml(F,Ie),Le.reversedDepthBuffer&&h&&I.buffers.depth.setReversed(!0),ae=F.createFramebuffer(),oe=F.createFramebuffer(),se=F.createFramebuffer(),Re=new Zo(F),L=new Jc,Be=new hl(F,Ie,I,L,Le,it,Re),Ve=new qo(N),He=new yo(F),V=new Eo(F,He),Ue=new Yo(F,He,Re,V),R=new $o(F,Ue,He,V,Re),tt=new Qo(F,Le,Be),Ze=new ko(L),Ge=new qc(N,Ve,Ie,Le,V,Ze),Ke=new Cl(N,L),Je=new Qc,Xe=new al(Ie),et=new To(N,Ve,I,R,x,s),$e=new pl(N,R,Le),at=new wl(F,Re,Le,I),nt=new Do(F,Ie,Re),rt=new Xo(F,Ie,Re),Re.programs=Ge.programs,N.capabilities=Le,N.extensions=Ie,N.properties=L,N.renderLists=Je,N.shadowMap=$e,N.state=I,N.info=Re}S!==1009&&(ne=new ts(S,t.width,t.height,o,r,i));let st=new bl(N,F);this.xr=st,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){st.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(Pe()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=C.has(t)}if(e){let e=P.texture.type,t=w.has(e),n=et.getClearColor(),r=et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,F.clearBufferuiv(F.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferiv(F.COLOR,0,E))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),et.dispose(),Je.dispose(),Xe.dispose(),Be.dispose(),L.dispose(),Ve.dispose(),R.dispose(),Ue.dispose(),V.dispose(),at.dispose(),Ge.dispose(),st.dispose(),st.removeEventListener(`sessionstart`,ht),st.removeEventListener(`sessionend`,gt),_t.stop()};function ct(e){e.preventDefault(),Ye(`WebGLRenderer: Context Lost.`),re=!0}function lt(){Ye(`WebGLRenderer: Context Restored.`),re=!1;let e=Re.autoReset,t=$e.enabled,n=$e.autoUpdate,r=$e.needsUpdate,i=$e.type;ot(),Re.autoReset=e,$e.enabled=t,$e.autoUpdate=n,$e.needsUpdate=r,$e.type=i}function ut(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function H(e){let t=e.target;t.removeEventListener(`dispose`,H),dt(t)}function dt(e){ft(e),L.remove(e)}function ft(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){Ge.releaseProgram(e)}),e.isShaderMaterial&&Ge.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=At(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ue.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;V.setup(i,r,s,n,c);let h,g=nt;if(c!==null&&(h=He.get(c),g=rt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Pe()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Pe()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Ie.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?He.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pt(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),De===!0&&Ze.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tt(e,t,r),e.side=0,e.needsUpdate=!0,Tt(e,t,r),e.side=2):Tt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),j=Xe.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),ie!==null&&ie.updateLights(j.state.lightsArray),Oe=this.localClippingEnabled,De=Ze.init(this.clippingPlanes,Oe),De===!0&&Ze.setGlobalState(this.clippingPlanes,t),ie!==null&&$e.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pt(o,n,t,e),r.add(o)}else pt(i,n,t,e),r.add(i)}}),j=M.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ie.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let W=null;function mt(e){W&&W(e)}function ht(){_t.stop()}function gt(){_t.start()}let _t=new vo;_t.setAnimationLoop(mt),typeof self<`u`&&_t.setContext(self),this.setAnimationLoop=function(e){W=e,st.setAnimationLoop(e),e===null?_t.stop():_t.start()},st.addEventListener(`sessionstart`,ht),st.addEventListener(`sessionend`,gt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=st.enabled===!0&&st.isPresenting===!0,r=ne!==null&&(P===null||n)&&ne.begin(N,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(t),t=st.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,P),j=Xe.get(e,M.length),j.init(t),j.state.textureUnits=Be.getTextureUnits(),M.push(j),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(ke,We,t.reversedDepth),Oe=this.localClippingEnabled,De=Ze.init(this.clippingPlanes,Oe),k=Je.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&yt(e,t,-1/0,N.sortObjects)}yt(e,t,0,N.sortObjects),k.finish(),ie!==null&&ie.updateLights(j.state.lightsArray),N.sortObjects===!0&&k.sort(be,xe),Ne=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Ne&&et.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),De===!0&&Ze.beginShadows();let i=j.state.shadowsArray;if($e.render(i,e,t),De===!0&&Ze.endShadows(),(r&&ne.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)xt(n,r,e,i[t]);Ne&&et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bt(k,e,n,n.viewport)}}else r.length>0&&xt(n,r,e,t),Ne&&et.render(e),bt(k,e,t)}P!==null&&le===0&&(Be.updateMultisampleRenderTarget(P),Be.updateRenderTargetMipmap(P)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),V.resetDefaultState(),ue=-1,de=null,M.pop(),M.length>0?(j=M[M.length-1],Be.setTextureUnits(j.state.textureUnits),De===!0&&Ze.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,ie!==null&&ie.renderEnd()};function yt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&je.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ke);let i=R.update(e),a=e.material;a.visible&&k.push(e,i,a,n,je.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=R.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),je.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),je.copy(e.boundingSphere.center)),je.applyMatrix4(e.matrixWorld).applyMatrix4(ke)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,je.z,s,t)}}else a.visible&&k.push(e,i,a,n,je.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yt(i[e],t,n,r)}function bt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),De===!0&&Ze.setGlobalState(N.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&St(i,t,n),a.length>0&&St(a,t,n),o.length>0&&St(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function xt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Ie.has(`EXT_color_buffer_half_float`)||Ie.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new jt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Le.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(he),ge=N.getClearAlpha(),ge<1&&N.setClearColor(0xffffff,.5),N.clear(),Ne&&et.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),De===!0&&Ze.setGlobalState(N.clippingPlanes,r),St(e,n,r),Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a),Ie.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ct(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(he,ge),p!==void 0&&(r.viewport=p),N.toneMapping=f}function St(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ct(o,t,n,s,l,c)}}function Ct(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function wt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tt(e,t,n){t.isScene!==!0&&(t=Me);let r=L.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=Ge.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=Ge.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ve.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,H),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ot(e,s),d}else s.uniforms=Ge.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=Ge.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ze.uniform),Ot(e,s),r.needsLights=Nt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wt(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Et(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=uc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ot(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function At(e,t,n,r,i){t.isScene!==!0&&(t=Me),Be.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?N.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:vt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ve.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=j.state.lights;if(De===!0&&(Oe===!0||e!==de)){let t=e===de&&r.id===ue;Ze.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ze.numPlanes||v.numIntersection!==Ze.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wt(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Et(r,t,i,s,h):Tt(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(I.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ue&&(ue=r.id,w=!0),C||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(F,`projectionMatrix`,e.projectionMatrix),E.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(F,Ae.setFromMatrixPosition(e.matrixWorld)),Le.logarithmicDepthBuffer&&E.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(F,`sunShadowMap`,y.state.sunShadowMap,Be),y.state.directionalShadowMap.length>0&&E.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,Be),y.state.spotShadowMap.length>0&&E.setValue(F,`spotShadowMap`,y.state.spotShadowMap,Be),y.state.pointShadowMap.length>0&&E.setValue(F,`pointShadowMap`,y.state.pointShadowMap,Be)),i.isSkinnedMesh){E.setOptional(F,i,`bindMatrix`),E.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(F,`boneTexture`,e.boneTexture,Be))}i.isBatchedMesh&&(E.setOptional(F,i,`batchingTexture`),E.setValue(F,`batchingTexture`,i._matricesTexture,Be),E.setOptional(F,i,`batchingIdTexture`),E.setValue(F,`batchingIdTexture`,i._indirectTexture,Be),E.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(F,`batchingColorTexture`,i._colorsTexture,Be));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&tt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Dl()),w){if(E.setValue(F,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&Mt(O,T),a&&r.fog===!0&&Ke.refreshFogUniforms(O,a),Ke.refreshMaterialUniforms(O,r,ye,ve,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}uc.upload(F,Dt(v),O,Be)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(uc.upload(F,Dt(v),O,Be),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(F,`center`,i.center),E.setValue(F,`modelViewMatrix`,i.modelViewMatrix),E.setValue(F,`normalMatrix`,i.normalMatrix),E.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];at.update(n,S),at.bind(n,S)}}return S}function Mt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Nt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)Be.setupRenderTarget(e);else if(o.__hasExternalTextures)Be.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Be.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Be.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).floor(),pe.copy(Ce).multiplyScalar(ye).floor(),me=we;if(n!==0&&(r=ae),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function Ft(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Le.textureFormatReadable(e.format),t.__typeReadable=Le.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=Ft(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,it.convert(c),it.convert(l),a)}finally{let e=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=Ft(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,it.convert(l),it.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Qe(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Be.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=it.convert(t.format),_=it.convert(t.type),v;t.isData3DTexture?(Be.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Be.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(Be.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,oe),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&Be.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Be.setTextureCube(e,0):e.isData3DTexture?Be.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Be.setTexture2DArray(e,0):Be.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ce=0,le=0,P=null,I.reset(),V.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return We}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}},Y={EMPTY:-1,GRASS:0,DIRT:1,STONE:2,WOOD:3,LEAVES:4,PLANKS:5,IRON_SHEET:6,DIAMOND_ORE:7,BRICK:8,BEDROCK:9,GOLD_ORE:10,TORCH:11,LAVA:12,CRAFTING_TABLE:13,CHEST:14,BAMBOO:15,PINE_LEAVES:16,SAND:17,WATER:18,SNOW:19,CONCRETE:20,OBSIDIAN:21,NETHER_PORTAL:22,NETHERRACK:23,GLOWSTONE:24,END_PORTAL_FRAME:25,END_PORTAL:26,END_STONE:27,COAL_ORE:28,COPPER_ORE:29,IRON_ORE:30,LAPIS_ORE:31,EMERALD_ORE:32,BED:33,LANTERN:34,BOOKSHELF:35,FLOWER_POT:36,GOLD_BLOCK:37,SAPLING:38,IRON_INGOT:39,ROSE:40,ENDER_PEARL:41,ICE:42,DRAGON_EGG:43,END_PORTAL_FRAME_FILLED:44,BLAZE_ROD:45,EYE_OF_ENDER:46,SUGAR:47,PAPER:48,MAP:49},kl=[{id:Y.GRASS,name:`Çimen`,color:5025616,breakable:!0,solid:!0,initialCount:0},{id:Y.DIRT,name:`Toprak`,color:9262372,breakable:!0,solid:!0,initialCount:0},{id:Y.STONE,name:`Taş`,color:8422542,breakable:!0,solid:!0,initialCount:0},{id:Y.WOOD,name:`Odun`,color:8145441,breakable:!0,solid:!0,initialCount:0},{id:Y.LEAVES,name:`Yaprak`,color:3050327,breakable:!0,solid:!0,initialCount:0},{id:Y.PLANKS,name:`Tahta`,color:0xc8965a,breakable:!0,solid:!0,initialCount:0},{id:Y.IRON_SHEET,name:`Demir Sac`,color:0x9eb2c4,breakable:!0,solid:!0,initialCount:0},{id:Y.DIAMOND_ORE,name:`Elmas`,color:2282478,breakable:!0,solid:!0,initialCount:0},{id:Y.BRICK,name:`Tuğla`,color:0xb94a3e,breakable:!0,solid:!0,initialCount:0},{id:Y.BEDROCK,name:`Katman Kayası`,color:3356223,breakable:!1,solid:!0,initialCount:0},{id:Y.GOLD_ORE,name:`Altın`,color:0xfacc15,breakable:!0,solid:!0,initialCount:0},{id:Y.TORCH,name:`Meşale`,color:0xfef08a,breakable:!0,solid:!1,initialCount:0},{id:Y.LAVA,name:`Lav`,color:0xf97316,breakable:!0,solid:!1,initialCount:0},{id:Y.CRAFTING_TABLE,name:`Çalışma Masası`,color:0xa16207,breakable:!0,solid:!0,initialCount:0},{id:Y.CHEST,name:`Sandık`,color:0xb45309,breakable:!0,solid:!0,initialCount:0},{id:Y.BAMBOO,name:`Bambu`,color:8702998,breakable:!0,solid:!0,initialCount:0},{id:Y.PINE_LEAVES,name:`Çam Yaprağı`,color:1332013,breakable:!0,solid:!0,initialCount:0},{id:Y.SAND,name:`Kum`,color:0xfde68a,breakable:!0,solid:!0,initialCount:0},{id:Y.WATER,name:`Su`,color:959977,breakable:!0,solid:!1,initialCount:0},{id:Y.SNOW,name:`Kar`,color:0xf8fafc,breakable:!0,solid:!0,initialCount:0},{id:Y.CONCRETE,name:`Beton`,color:9741240,breakable:!0,solid:!0,initialCount:0},{id:Y.OBSIDIAN,name:`Obsidyen`,color:3223169,breakable:!0,solid:!0,initialCount:0},{id:Y.NETHER_PORTAL,name:`Nether Portalı`,color:0xa855f7,breakable:!1,solid:!1,initialCount:0},{id:Y.NETHERRACK,name:`Nether Taşı`,color:8330525,breakable:!0,solid:!0,initialCount:0},{id:Y.GLOWSTONE,name:`Işık Taşı`,color:0xfef08a,breakable:!0,solid:!0,initialCount:0},{id:Y.END_PORTAL_FRAME,name:`End Portal Çerçevesi`,color:3462041,breakable:!1,solid:!0,initialCount:0},{id:Y.END_PORTAL,name:`End Portalı`,color:1973067,breakable:!1,solid:!1,initialCount:0},{id:Y.END_STONE,name:`End Taşı`,color:0xfef3c7,breakable:!0,solid:!0,initialCount:0},{id:Y.COAL_ORE,name:`Kömür`,color:3359061,breakable:!0,solid:!0,initialCount:0},{id:Y.COPPER_ORE,name:`Bakır`,color:0xea580c,breakable:!0,solid:!0,initialCount:0},{id:Y.IRON_ORE,name:`Demir`,color:0xd6b89c,breakable:!0,solid:!0,initialCount:0},{id:Y.LAPIS_ORE,name:`Lapis`,color:2450411,breakable:!0,solid:!0,initialCount:0},{id:Y.EMERALD_ORE,name:`Zümrüt`,color:1096065,breakable:!0,solid:!0,initialCount:0},{id:Y.BED,name:`Yatak`,color:0xef4444,breakable:!0,solid:!0,initialCount:0},{id:Y.LANTERN,name:`Fener`,color:0xfbbf24,breakable:!0,solid:!0,initialCount:0},{id:Y.BOOKSHELF,name:`Kitaplık`,color:9584654,breakable:!0,solid:!0,initialCount:0},{id:Y.FLOWER_POT,name:`Çiçek Saksısı`,color:0xf43f5e,breakable:!0,solid:!0,initialCount:0},{id:Y.GOLD_BLOCK,name:`Altın Blok`,color:0xfacc15,breakable:!0,solid:!0,initialCount:0},{id:Y.SAPLING,name:`Fidan`,color:4906624,breakable:!0,solid:!1,initialCount:0},{id:Y.IRON_INGOT,name:`Erimiş Demir`,color:0xe2e8f0,breakable:!0,solid:!0,initialCount:0},{id:Y.ROSE,name:`Gül`,color:0xe11d48,breakable:!0,solid:!1,initialCount:0},{id:Y.ENDER_PEARL,name:`Ender İncisi`,color:889992,breakable:!0,solid:!1,initialCount:0},{id:Y.ICE,name:`Buz`,color:9684477,breakable:!0,solid:!0,initialCount:0},{id:Y.DRAGON_EGG,name:`Ejderha Yumurtası`,color:5774471,breakable:!0,solid:!0,initialCount:0},{id:Y.END_PORTAL_FRAME_FILLED,name:`End Portalı Çerçevesi (Dolu)`,color:1096065,breakable:!1,solid:!0,initialCount:0},{id:Y.BLAZE_ROD,name:`Blaze Çubuğu`,color:0xf59e0b,breakable:!0,solid:!1,initialCount:0},{id:Y.EYE_OF_ENDER,name:`End Gözü`,color:1357990,breakable:!0,solid:!1,initialCount:0},{id:Y.SUGAR,name:`Şeker`,color:0xf8fafc,breakable:!0,solid:!1,initialCount:0},{id:Y.PAPER,name:`Kağıt`,color:0xf1f5f9,breakable:!0,solid:!1,initialCount:0},{id:Y.MAP,name:`Harita`,color:0xfde68a,breakable:!0,solid:!1,initialCount:0}],Al=[Y.PLANKS,Y.IRON_SHEET,Y.CONCRETE,Y.CRAFTING_TABLE,Y.CHEST,Y.WOOD,Y.STONE,Y.SAND,Y.DIAMOND_ORE],jl=new Map(kl.map(e=>[e.id,e]));function Ml(e){return jl.get(e)}var Nl=null,Pl=!1,Fl=0;function Il(){return Pl=!Pl,Pl}function Ll(){if(Pl)return null;try{if(!Nl){let e=window.AudioContext||window.webkitAudioContext;e&&(Nl=new e)}return Nl&&Nl.state===`suspended`&&Nl.resume(),Nl}catch{return null}}function Rl(e=55){let t=performance.now();return t-Fl<e?!1:(Fl=t,!0)}function zl(e,t,n,r=`sine`,i=.04){if(Rl())try{let a=Ll();if(!a)return;let o=a.currentTime,s=a.createOscillator(),c=a.createBiquadFilter(),l=a.createGain();c.type=`lowpass`,c.frequency.setValueAtTime(1400,o),s.type=r,s.frequency.setValueAtTime(e,o),s.frequency.exponentialRampToValueAtTime(Math.max(55,t),o+n),l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(i,o+.008),l.gain.exponentialRampToValueAtTime(1e-4,o+n),s.connect(c),c.connect(l),l.connect(a.destination),s.start(o),s.stop(o+n+.01)}catch{}}function Bl(e,t,n=.045){if(Rl(40))try{let r=Ll();if(!r)return;let i=Math.max(1,Math.floor(r.sampleRate*e)),a=r.createBuffer(1,i,r.sampleRate),o=a.getChannelData(0);for(let e=0;e<i;e++)o[e]=(Math.random()*2-1)*(1-e/i);let s=r.currentTime,c=r.createBufferSource();c.buffer=a;let l=r.createBiquadFilter();l.type=`lowpass`,l.frequency.setValueAtTime(t,s);let u=r.createGain();u.gain.setValueAtTime(1e-4,s),u.gain.linearRampToValueAtTime(n,s+.01),u.gain.exponentialRampToValueAtTime(1e-4,s+e),c.connect(l),l.connect(u),u.connect(r.destination),c.start(s)}catch{}}function Vl(e,t,n,r=.06){if(Rl(20))try{let i=Ll();if(!i)return;let a=Math.max(1,Math.floor(i.sampleRate*e)),o=i.createBuffer(1,a,i.sampleRate),s=o.getChannelData(0);for(let e=0;e<a;e++)s[e]=(Math.random()*2-1)*(1-e/a);let c=i.currentTime,l=i.createBufferSource();l.buffer=o;let u=i.createBiquadFilter();u.type=`highpass`,u.frequency.setValueAtTime(t,c);let d=i.createBiquadFilter();d.type=`bandpass`,d.frequency.setValueAtTime(n,c),d.Q.setValueAtTime(.85,c);let f=i.createGain();f.gain.setValueAtTime(1e-4,c),f.gain.linearRampToValueAtTime(r,c+.02),f.gain.exponentialRampToValueAtTime(1e-4,c+e),l.connect(u),u.connect(d),d.connect(f),f.connect(i.destination),l.start(c)}catch{}}function Hl(){Bl(.08,700,.05)}function Ul(){zl(190,240,.06,`triangle`,.045)}function Wl(){zl(210,320,.09,`sine`,.032)}function Gl(){zl(520,740,.1,`sine`,.04)}function Kl(){zl(170,95,.09,`triangle`,.045)}function ql(){Vl(.85,2400,4500,.06)}function Jl(){Vl(.65,2100,4200,.075),Bl(.28,140,.04)}function Yl(){Bl(.09,1200,.03)}function Xl(){zl(190,110,.12,`triangle`,.05)}function Zl(){zl(420,620,.11,`sine`,.04)}var X=32;function Ql(){let e=document.createElement(`canvas`);e.width=X,e.height=X;let t=e.getContext(`2d`);if(!t)throw Error(`2D canvas context alınamadı`);return t.imageSmoothingEnabled=!1,[e,t]}function Z(e,t,n,r,i,a){e.fillStyle=a,e.fillRect(t,n,r,i)}function $l(e){let t=new Vi(e);return t.magFilter=r,t.minFilter=r,t.colorSpace=ze,t.needsUpdate=!0,t}function Q(e){let[t,n]=Ql();return e(n),{canvas:t,texture:$l(t),dataUrl:t.toDataURL()}}function eu(e){Z(e,0,0,X,X,`#4eb44f`);for(let t=0;t<24;t++)Z(e,t*7%8*4,t*11%8*4,4,4,t%2==0?`#67d168`:`#3d993e`)}function tu(e){nu(e),Z(e,0,0,X,8,`#4eb44f`),Z(e,0,0,X,3,`#67d168`);for(let t=0;t<X;t+=4)Z(e,t,8,4,t/4%2==0?4:2,`#3d993e`)}function nu(e){Z(e,0,0,X,X,`#82502a`);for(let t=0;t<20;t++)Z(e,t*9%8*4,t*13%8*4,4,4,t%2==0?`#683d1e`:`#9c6538`)}function ru(e){Z(e,0,0,X,X,`#838791`);for(let t=0;t<18;t++)Z(e,t*5%7*4+2,t*11%7*4+2,6,4,t%2==0?`#6c707a`:`#999da8`);Z(e,4,14,10,2,`#5c6069`),Z(e,16,24,10,2,`#5c6069`)}function iu(e){Z(e,0,0,X,X,`#74451f`);for(let t=0;t<X;t+=4)Z(e,t,0,2,X,t%8==0?`#593314`:`#8b572b`)}function au(e){Z(e,0,0,X,X,`#2e8b48`);for(let t=0;t<X;t+=4)for(let n=0;n<X;n+=4)(n+t)%8==0?Z(e,n,t,4,4,`#3fb25e`):(n*3+t)%12==0&&Z(e,n,t,4,4,`#1e6934`)}function ou(e){Z(e,0,0,X,X,`#cfa062`);for(let t=0;t<X;t+=8)Z(e,0,t,X,2,`#9a6b35`),Z(e,0,t+2,X,2,`#dfb477`);Z(e,15,2,2,6,`#9a6b35`),Z(e,7,10,2,6,`#9a6b35`),Z(e,23,18,2,6,`#9a6b35`),Z(e,11,26,2,6,`#9a6b35`)}function su(e){Z(e,0,0,X,X,`#96a9bc`);for(let t=0;t<X;t+=4)Z(e,t,0,2,X,t%8==0?`#d8e5f2`:`#647689`);Z(e,0,0,X,3,`#c1d3e4`),Z(e,0,29,X,3,`#526273`);for(let t of[4,12,20,28])Z(e,t,4,2,2,`#3a4654`),Z(e,t,26,2,2,`#3a4654`)}function cu(e){ru(e),Z(e,5,6,6,6,`#06b6d4`),Z(e,7,7,3,3,`#a5f3fc`),Z(e,19,8,6,5,`#22d3ee`),Z(e,20,9,2,2,`#ffffff`),Z(e,10,20,7,6,`#06b6d4`),Z(e,12,21,3,3,`#cffafe`),Z(e,22,21,5,5,`#22d3ee`)}function lu(e){ru(e),Z(e,6,6,6,5,`#eab308`),Z(e,8,7,3,2,`#fef08a`),Z(e,18,10,6,6,`#facc15`),Z(e,19,11,2,2,`#fef9c3`),Z(e,10,20,7,5,`#eab308`),Z(e,21,21,5,5,`#fde047`)}function uu(e){Z(e,0,0,X,X,`#d6cfc7`);for(let t=0;t<4;t++){let n=t*8;t%2==0?(Z(e,1,n+1,14,6,`#b84b3e`),Z(e,17,n+1,14,6,`#a93f33`)):(Z(e,0,n+1,6,6,`#a93f33`),Z(e,8,n+1,14,6,`#c25447`),Z(e,24,n+1,8,6,`#b84b3e`))}}function du(e){Z(e,0,0,X,X,`#2e313a`);for(let t=0;t<20;t++)Z(e,t*7%8*4,t*11%8*4,4,4,t%2==0?`#1b1d24`:`#4a4e5c`)}function fu(e){Z(e,0,0,X,X,`#ea580c`);for(let t=0;t<16;t++)Z(e,t*7%8*4,t*5%8*4,6,4,t%2==0?`#facc15`:`#dc2626`)}function pu(e){Z(e,13,12,6,18,`#8b572b`),Z(e,12,6,8,7,`#f97316`),Z(e,13,4,6,6,`#fde047`),Z(e,14,6,4,3,`#ffffff`)}function mu(e){Z(e,0,0,X,X,`#8b5a2b`),Z(e,3,3,26,26,`#cfa062`);for(let t=1;t<=2;t++)Z(e,3+t*8,3,2,26,`#593314`),Z(e,3,3+t*8,26,2,`#593314`)}function hu(e){ou(e),Z(e,0,0,X,6,`#7c4a21`),Z(e,6,10,6,16,`#94a3b8`),Z(e,18,10,8,5,`#64748b`),Z(e,21,15,2,11,`#593314`)}function gu(e){Z(e,0,0,X,X,`#b47436`),Z(e,0,0,X,3,`#6b3e14`),Z(e,0,29,X,3,`#6b3e14`),Z(e,0,0,3,X,`#6b3e14`),Z(e,29,0,3,X,`#6b3e14`),Z(e,0,10,X,3,`#451a03`),Z(e,13,8,6,7,`#e2e8f0`),Z(e,15,11,2,3,`#334155`)}function _u(e){Z(e,0,0,X,X,`#a8692f`),Z(e,0,0,X,3,`#6b3e14`),Z(e,0,29,X,3,`#6b3e14`),Z(e,0,10,X,3,`#451a03`)}function vu(e){Z(e,0,0,X,X,`#65a30d`),Z(e,6,0,20,X,`#84cc16`),Z(e,10,0,6,X,`#a3e635`),Z(e,6,10,20,3,`#3f6212`),Z(e,6,22,20,3,`#3f6212`)}function yu(e){Z(e,0,0,X,X,`#14532d`);for(let t=0;t<X;t+=4)for(let n=0;n<X;n+=4)(n+t)%8==0?Z(e,n,t,4,4,`#166534`):(n*3+t)%12==0&&Z(e,n,t,4,4,`#052e16`)}function bu(e){Z(e,0,0,X,X,`#fde68a`);for(let t=0;t<18;t++)Z(e,t*7%8*4,t*11%8*4,4,4,t%2==0?`#fcd34d`:`#fef3c7`)}function xu(e){Z(e,0,0,X,X,`#0284c7`),Z(e,4,6,10,3,`#38bdf8`),Z(e,16,18,12,3,`#7dd3fc`)}function Su(e){Z(e,0,0,X,X,`#ffffff`)}function Cu(e){Z(e,0,0,X,X,`#94a3b8`),Z(e,0,0,X,2,`#cbd5e1`),Z(e,0,30,X,2,`#64748b`);for(let t=0;t<12;t++)Z(e,t*7%8*4,t*9%8*4,3,3,t%2==0?`#7c8b9e`:`#a8b6c7`)}function wu(e){Z(e,0,0,X,X,`#110c1f`);for(let t=0;t<18;t++)Z(e,t*7%8*4,t*11%8*4,4,4,t%3==0?`#4c1d95`:`#1e1633`)}function Tu(e){Z(e,0,0,X,X,`#7e22ce`);for(let t=0;t<20;t++)Z(e,t*5%8*4,t*9%8*4,6,4,t%2==0?`#c084fc`:`#a855f7`);Z(e,8,8,16,16,`#d8b4fe`)}function Eu(e){Z(e,0,0,X,X,`#6b1d1d`);for(let t=0;t<20;t++)Z(e,t*9%8*4,t*5%8*4,4,4,t%2==0?`#450a0a`:`#991b1b`)}function Du(e){Z(e,0,0,X,X,`#d97706`);for(let t=0;t<16;t++)Z(e,t*7%8*4,t*13%8*4,5,5,t%2==0?`#fef08a`:`#f59e0b`)}function Ou(e,t,n){ru(e),Z(e,5,5,6,5,t),Z(e,7,6,3,2,n),Z(e,19,7,7,6,t),Z(e,21,9,2,2,n),Z(e,9,18,7,6,t),Z(e,11,20,3,2,n),Z(e,21,22,6,5,t),Z(e,22,23,2,2,n)}function ku(e){Z(e,0,0,X,X,`#fef3c7`);for(let t=0;t<20;t++)Z(e,t*7%8*4,t*11%8*4,5,4,t%2==0?`#fde68a`:`#e5d39b`)}function Au(e){Z(e,0,0,X,X,`#0f766e`),Z(e,3,3,26,26,`#34d399`),Z(e,7,7,18,18,`#fef3c7`),Z(e,10,10,12,12,`#1e293b`),Z(e,12,12,8,8,`#020617`)}function ju(e){Z(e,0,0,X,X,`#0f766e`),Z(e,3,3,26,26,`#34d399`),Z(e,7,7,18,18,`#fef3c7`),Z(e,10,10,12,12,`#047857`),Z(e,12,12,8,8,`#10b981`),Z(e,14,12,4,8,`#a7f3d0`),Z(e,15,13,2,6,`#022c22`)}function Mu(e){ku(e),Z(e,0,0,X,10,`#0f766e`),Z(e,2,2,28,5,`#34d399`)}function Nu(e){Z(e,0,0,X,X,`#09071a`);for(let t=0;t<24;t++)Z(e,t*5%8*4+1,t*11%8*4+1,2,2,t%3==0?`#38bdf8`:t%3==1?`#34d399`:`#c084fc`)}function Pu(e){Z(e,0,0,X,X,`#dc2626`),Z(e,0,0,X,10,`#f8fafc`),Z(e,2,2,28,6,`#e2e8f0`),Z(e,0,10,X,3,`#b91c1c`),Z(e,4,15,24,12,`#ef4444`)}function Fu(e){Z(e,0,0,X,X,`#dc2626`),Z(e,0,0,10,22,`#f8fafc`),Z(e,0,22,X,10,`#9a6b35`),Z(e,2,24,4,8,`#7c4a21`),Z(e,26,24,4,8,`#7c4a21`)}function Iu(e){Z(e,0,0,X,X,`#1e293b`),Z(e,6,4,20,4,`#475569`),Z(e,6,24,20,4,`#475569`),Z(e,8,8,16,16,`#f59e0b`),Z(e,11,11,10,10,`#fef08a`),Z(e,14,13,4,6,`#ffffff`)}function Lu(e){ou(e),Z(e,2,4,28,10,`#1e293b`),Z(e,2,18,28,10,`#1e293b`);let t=[`#ef4444`,`#3b82f6`,`#22c55e`,`#facc15`,`#a855f7`,`#f97316`];for(let n=0;n<6;n++)Z(e,3+n*4.5,5,4,8,t[n]),Z(e,3+n*4.5,19,4,8,t[(n+3)%t.length])}function Ru(e){Z(e,0,0,X,X,`#4eb44f`),Z(e,9,17,14,13,`#b45309`),Z(e,7,15,18,4,`#d97706`),Z(e,15,7,2,9,`#16a34a`),Z(e,11,4,10,7,`#f43f5e`),Z(e,14,6,4,3,`#fde047`)}function zu(e){Z(e,0,0,X,X,`#facc15`),Z(e,0,0,X,3,`#fef08a`),Z(e,0,29,X,3,`#ca8a04`),Z(e,4,4,24,24,`#eab308`),Z(e,8,8,8,8,`#fef9c3`)}function Bu(e){Z(e,0,0,X,X,`#22c55e`),Z(e,14,16,4,14,`#7c4a21`),Z(e,7,8,18,10,`#4ade80`),Z(e,10,4,12,8,`#86efac`),Z(e,5,13,6,4,`#16a34a`),Z(e,21,13,6,4,`#16a34a`)}function Vu(e){Z(e,0,0,X,X,`#64748b`),Z(e,4,10,24,12,`#cbd5e1`),Z(e,6,8,20,4,`#f8fafc`),Z(e,7,12,18,6,`#e2e8f0`),Z(e,4,20,24,3,`#475569`)}function Hu(e){Z(e,0,0,X,X,`#166534`),Z(e,14,14,4,16,`#22c55e`),Z(e,9,20,6,3,`#4ade80`),Z(e,17,18,6,3,`#4ade80`),Z(e,9,5,14,11,`#e11d48`),Z(e,11,3,10,5,`#f43f5e`),Z(e,13,7,6,5,`#9f1239`)}function Uu(e){Z(e,0,0,X,X,`#042f2e`),Z(e,6,6,20,20,`#0f766e`),Z(e,9,9,14,14,`#14b8a6`),Z(e,12,11,8,8,`#5eead4`),Z(e,14,12,3,3,`#ffffff`)}function Wu(e){Z(e,0,0,X,X,`#7dd3fc`),Z(e,2,2,28,28,`#93c5fd`),Z(e,4,5,10,3,`#e0f2fe`),Z(e,7,8,8,3,`#ffffff`),Z(e,17,17,10,3,`#e0f2fe`),Z(e,20,20,6,3,`#ffffff`)}function Gu(e){Z(e,0,0,X,X,`#090714`),Z(e,8,2,16,4,`#1e1b4b`),Z(e,5,6,22,20,`#131126`),Z(e,7,26,18,4,`#1e1b4b`),Z(e,9,9,4,4,`#a855f7`),Z(e,18,12,5,4,`#d946ef`),Z(e,11,18,4,5,`#7e22ce`),Z(e,19,21,4,4,`#c084fc`)}function Ku(e){Z(e,0,0,X,X,`#1c1008`);for(let t=0;t<6;t++)Z(e,6+t*3,22-t*3,5,5,t%2==0?`#f59e0b`:`#fbbf24`);Z(e,20,6,6,6,`#fde047`),Z(e,22,7,3,3,`#fef9c3`),Z(e,5,22,4,4,`#b45309`)}function qu(e){Z(e,0,0,X,X,`#042f2e`),Z(e,6,6,20,20,`#0f766e`),Z(e,9,9,14,14,`#10b981`),Z(e,12,11,8,10,`#a7f3d0`),Z(e,15,12,2,8,`#022c22`),Z(e,11,12,2,2,`#fef08a`)}function Ju(e){Z(e,0,0,X,X,`#1e293b`),Z(e,8,16,16,10,`#e2e8f0`),Z(e,10,10,12,8,`#f8fafc`),Z(e,13,6,6,5,`#ffffff`),Z(e,11,19,4,4,`#ffffff`)}function Yu(e){Z(e,0,0,X,X,`#334155`),Z(e,6,4,20,24,`#f8fafc`),Z(e,8,8,16,2,`#cbd5e1`),Z(e,8,14,14,2,`#cbd5e1`),Z(e,8,20,12,2,`#cbd5e1`)}function Xu(e){Z(e,0,0,X,X,`#78350f`),Z(e,4,4,24,24,`#fef3c7`),Z(e,6,8,10,12,`#4ade80`),Z(e,14,6,6,20,`#38bdf8`),Z(e,20,10,6,14,`#22c55e`),Z(e,20,18,4,4,`#ef4444`)}function Zu(e,t,n){for(let t=0;t<6;t++)Z(e,5+t*3,24-t*3,4,4,t%2==0?`#8b5a2b`:`#a97442`);Z(e,10,4,14,4,t),Z(e,20,6,6,4,n),Z(e,24,10,4,10,t),Z(e,19,8,4,4,t)}function Qu(e,t=`#155e75`,n=`#22d3ee`,r=`#67e8f9`){Z(e,6,22,4,4,`#78350f`),Z(e,9,19,4,4,`#92400e`),Z(e,10,14,10,4,t);for(let t=0;t<5;t++)Z(e,14+t*3,14-t*3,4,4,t%2==0?n:r)}function $u(e){for(let t=0;t<5;t++)Z(e,6+t*3,24-t*3,4,4,`#78350f`);Z(e,14,4,14,10,`#64748b`),Z(e,16,6,10,4,`#cbd5e1`),Z(e,14,12,14,2,`#334155`)}function ed(){let e=new Map,t=new Map,n=Q(eu),r=Q(tu),i=Q(nu);e.set(Y.GRASS,[new q({map:r.texture}),new q({map:r.texture}),new q({map:n.texture}),new q({map:i.texture}),new q({map:r.texture}),new q({map:r.texture})]),t.set(Y.GRASS,r.dataUrl);let a=[[Y.DIRT,nu],[Y.STONE,ru],[Y.WOOD,iu],[Y.LEAVES,au],[Y.PLANKS,ou],[Y.IRON_SHEET,su],[Y.DIAMOND_ORE,cu],[Y.BRICK,uu],[Y.BEDROCK,du],[Y.GOLD_ORE,lu]];for(let[n,r]of a){let i=Q(r);e.set(n,new q({map:i.texture})),t.set(n,i.dataUrl)}let o=Q(pu);e.set(Y.TORCH,new Ur({color:0xfef08a})),t.set(Y.TORCH,o.dataUrl);let s=Q(fu);e.set(Y.LAVA,new Ur({map:s.texture})),t.set(Y.LAVA,s.dataUrl);let c=Q(mu),l=Q(hu),u=Q(ou);e.set(Y.CRAFTING_TABLE,[new q({map:l.texture}),new q({map:l.texture}),new q({map:c.texture}),new q({map:u.texture}),new q({map:l.texture}),new q({map:l.texture})]),t.set(Y.CRAFTING_TABLE,c.dataUrl);let d=Q(gu),f=Q(_u);e.set(Y.CHEST,[new q({map:f.texture}),new q({map:f.texture}),new q({map:f.texture}),new q({map:f.texture}),new q({map:d.texture}),new q({map:f.texture})]),t.set(Y.CHEST,d.dataUrl);let p=Q(vu);e.set(Y.BAMBOO,new q({map:p.texture})),t.set(Y.BAMBOO,p.dataUrl);let m=Q(yu);e.set(Y.PINE_LEAVES,new q({map:m.texture})),t.set(Y.PINE_LEAVES,m.dataUrl);let h=Q(bu);e.set(Y.SAND,new q({map:h.texture})),t.set(Y.SAND,h.dataUrl);let g=Q(xu);e.set(Y.WATER,new q({map:g.texture,transparent:!0,opacity:.78})),t.set(Y.WATER,g.dataUrl);let _=Q(Su);e.set(Y.SNOW,new q({map:_.texture})),t.set(Y.SNOW,_.dataUrl);let v=Q(Cu);e.set(Y.CONCRETE,new q({map:v.texture})),t.set(Y.CONCRETE,v.dataUrl);let y=Q(wu);e.set(Y.OBSIDIAN,new q({map:y.texture})),t.set(Y.OBSIDIAN,y.dataUrl);let b=Q(Tu);e.set(Y.NETHER_PORTAL,new Ur({map:b.texture,transparent:!0,opacity:.82})),t.set(Y.NETHER_PORTAL,b.dataUrl);let x=Q(Eu);e.set(Y.NETHERRACK,new q({map:x.texture})),t.set(Y.NETHERRACK,x.dataUrl);let S=Q(Du);e.set(Y.GLOWSTONE,new Ur({map:S.texture})),t.set(Y.GLOWSTONE,S.dataUrl);let C=Q(ku);e.set(Y.END_STONE,new q({map:C.texture})),t.set(Y.END_STONE,C.dataUrl);let w=Q(Au),T=Q(ju),E=Q(Mu);e.set(Y.END_PORTAL_FRAME,[new q({map:E.texture}),new q({map:E.texture}),new q({map:w.texture}),new q({map:C.texture}),new q({map:E.texture}),new q({map:E.texture})]),t.set(Y.END_PORTAL_FRAME,w.dataUrl),e.set(Y.END_PORTAL_FRAME_FILLED,[new q({map:E.texture}),new q({map:E.texture}),new q({map:T.texture}),new q({map:C.texture}),new q({map:E.texture}),new q({map:E.texture})]),t.set(Y.END_PORTAL_FRAME_FILLED,T.dataUrl);let D=Q(Nu);e.set(Y.END_PORTAL,new Ur({map:D.texture,transparent:!0,opacity:.9})),t.set(Y.END_PORTAL,D.dataUrl);let O=[[Y.COAL_ORE,`#1e293b`,`#475569`],[Y.COPPER_ORE,`#ea580c`,`#2dd4bf`],[Y.IRON_ORE,`#d6b89c`,`#f8fafc`],[Y.LAPIS_ORE,`#1d4ed8`,`#60a5fa`],[Y.EMERALD_ORE,`#10b981`,`#a7f3d0`]];for(let[n,r,i]of O){let a=Q(e=>Ou(e,r,i));e.set(n,new q({map:a.texture})),t.set(n,a.dataUrl)}let k=Q(Pu),A=Q(Fu);e.set(Y.BED,[new q({map:A.texture}),new q({map:A.texture}),new q({map:k.texture}),new q({map:u.texture}),new q({map:A.texture}),new q({map:A.texture})]),t.set(Y.BED,k.dataUrl);let ee=Q(Iu);e.set(Y.LANTERN,new Ur({map:ee.texture})),t.set(Y.LANTERN,ee.dataUrl);let j=Q(Lu);e.set(Y.BOOKSHELF,[new q({map:j.texture}),new q({map:j.texture}),new q({map:u.texture}),new q({map:u.texture}),new q({map:j.texture}),new q({map:j.texture})]),t.set(Y.BOOKSHELF,j.dataUrl);let te=Q(Ru);e.set(Y.FLOWER_POT,new q({map:te.texture})),t.set(Y.FLOWER_POT,te.dataUrl);let M=Q(zu);e.set(Y.GOLD_BLOCK,new q({map:M.texture})),t.set(Y.GOLD_BLOCK,M.dataUrl);let ne=Q(Bu);e.set(Y.SAPLING,new q({map:ne.texture})),t.set(Y.SAPLING,ne.dataUrl);let N=Q(Vu);e.set(Y.IRON_INGOT,new q({map:N.texture})),t.set(Y.IRON_INGOT,N.dataUrl);let re=Q(Hu);e.set(Y.ROSE,new q({map:re.texture})),t.set(Y.ROSE,re.dataUrl);let ie=Q(Uu);e.set(Y.ENDER_PEARL,new Ur({map:ie.texture})),t.set(Y.ENDER_PEARL,ie.dataUrl);let ae=Q(Wu);e.set(Y.ICE,new q({map:ae.texture,transparent:!0,opacity:.84})),t.set(Y.ICE,ae.dataUrl);let oe=Q(Gu);e.set(Y.DRAGON_EGG,new Ur({map:oe.texture})),t.set(Y.DRAGON_EGG,oe.dataUrl);let se=Q(Ku);e.set(Y.BLAZE_ROD,new Ur({map:se.texture})),t.set(Y.BLAZE_ROD,se.dataUrl);let ce=Q(qu);e.set(Y.EYE_OF_ENDER,new Ur({map:ce.texture})),t.set(Y.EYE_OF_ENDER,ce.dataUrl);let le=Q(Ju);e.set(Y.SUGAR,new Ur({map:le.texture})),t.set(Y.SUGAR,le.dataUrl);let P=Q(Yu);e.set(Y.PAPER,new Ur({map:P.texture})),t.set(Y.PAPER,P.dataUrl);let ue=Q(Xu);return e.set(Y.MAP,new Ur({map:ue.texture})),t.set(Y.MAP,ue.dataUrl),{materials:e,iconDataUrls:t,toolIcons:{woodenPickaxe:Q(e=>Zu(e,`#cfa062`,`#9a6b35`)).dataUrl,stonePickaxe:Q(e=>Zu(e,`#94a3b8`,`#64748b`)).dataUrl,ironPickaxe:Q(e=>Zu(e,`#e2e8f0`,`#94a3b8`)).dataUrl,diamondPickaxe:Q(e=>Zu(e,`#22d3ee`,`#0e7490`)).dataUrl,woodSword:Q(e=>Qu(e,`#a16207`,`#9a6b35`,`#cfa062`)).dataUrl,stoneSword:Q(e=>Qu(e,`#475569`,`#94a3b8`,`#cbd5e1`)).dataUrl,ironSword:Q(e=>Qu(e,`#64748b`,`#cbd5e1`,`#f8fafc`)).dataUrl,goldSword:Q(e=>Qu(e,`#b45309`,`#eab308`,`#fef08a`)).dataUrl,diamondSword:Q(e=>Qu(e,`#155e75`,`#22d3ee`,`#67e8f9`)).dataUrl,sledgehammer:Q($u).dataUrl}}}function td(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0||1337}function nd(e,t,n){let r=e^Math.imul(t,374761393)^Math.imul(n,668265263);return r=Math.imul(r^r>>>13,0x4bf19f61),((r^r>>>16)>>>0)/4294967296}function rd(e,t,n,r){let i=e^Math.imul(t,374761393)^Math.imul(n,0x55fdc781)^Math.imul(r,668265263);return i=Math.imul(i^i>>>13,0x4bf19f61),((i^i>>>16)>>>0)/4294967296}function id(e){return e*e*(3-2*e)}function ad(e,t,n){let r=Math.floor(t),i=Math.floor(n),a=id(t-r),o=id(n-i),s=nd(e,r,i),c=nd(e,r+1,i),l=nd(e,r,i+1),u=nd(e,r+1,i+1),d=s+(c-s)*a;return d+(l+(u-l)*a-d)*o}function od(e,t){return`${e},${t}`}function sd(e){return Math.floor(e/16)}function cd(e){return(e%16+16)%16}var ld=class{chunks=new Map;chunkTorches=new Map;monsterSpawns=[];animalSpawns=[];villagerSpawns=[];golemSpawn={x:-2.5,y:15,z:-9.5};villageCenter={x:-2.5,z:-9.5};villageRadius=11.5;spawnPos={x:.5,y:15,z:.5};seedCode;seedNum;dimension;constructor(e=`FUNCRAFT-1`,t=`overworld`){this.seedCode=e.trim()||`FUNCRAFT-1`,this.dimension=t;let n=t===`nether`?`:NETHER`:t===`end`?`:END`:``;this.seedNum=td(this.seedCode+n),t===`nether`?(this.spawnPos={x:.5,y:14,z:.5},this.monsterSpawns.push({kind:`blaze`,x:-7.5,y:14,z:-4.5},{kind:`blaze`,x:8.5,y:14,z:4.5},{kind:`skeleton`,x:.5,y:14,z:-10.5})):t===`end`?(this.spawnPos={x:.5,y:14,z:.5},this.ensureChunksAround(this.spawnPos.x,this.spawnPos.z,2),this.monsterSpawns.push({kind:`enderman`,x:-10.5,y:14,z:-6.5},{kind:`enderman`,x:11.5,y:14,z:-8.5})):(this.ensureChunksAround(this.spawnPos.x,this.spawnPos.z,2),this.initStarterEntities())}initStarterEntities(){for(let[e,t,n]of[[`chicken`,-12,-10],[`cow`,-15,8],[`sheep`,14,12],[`panda`,-20,-6]]){let r=this.getSurfaceY(t,n);this.animalSpawns.push({kind:e,x:t+.5,y:r+1.1,z:n+.5})}for(let[e,t]of[[-11,-7],[-4,-9],[7,-7]]){let n=this.getSurfaceY(e,t);this.villagerSpawns.push({x:e+.5,y:n+1.1,z:t+.5})}let e=this.getSurfaceY(-3,-10);this.golemSpawn.x=this.villageCenter.x,this.golemSpawn.y=e+1.1,this.golemSpawn.z=this.villageCenter.z,this.monsterSpawns.push({kind:`cave_spider`,x:25.5,y:6.2,z:9.5},{kind:`enderman`,x:26.5,y:6.1,z:6.5},{kind:`warden`,x:-15.5,y:5.1,z:7.5},{kind:`creeper`,x:-24.5,y:(this.getSurfaceY(-25,-18)??13)+1.2,z:-18.5})}inBounds(e,t,n){return t>=0&&t<26}localIdx(e,t,n){return e+n*16+t*16*16}getBiomeAt(e,t){if(e>=-28&&e<=-17&&t>=-14&&t<=2)return`bamboo`;if(Math.hypot(e,t)<24)return`meadow`;let n=ad(this.seedNum+101,e*.022,t*.022),r=ad(this.seedNum+202,e*.022,t*.022);return ad(this.seedNum+303,e*.018,t*.018)<.15?`sea`:n>.64&&r<.48?`desert`:n<.34?`snow`:r>.64&&n>=.45?`bamboo`:r>.48&&n<.56?`pine`:`meadow`}getSurfaceY(e,t){if(this.dimension===`nether`){if(Math.hypot(e,t)<6)return 12;let n=ad(this.seedNum+404,e*.09,t*.09);return Math.max(10,Math.min(18,Math.round(11+n*7)))}if(this.dimension===`end`){if(Math.hypot(e,t)<16)return 12;let n=ad(this.seedNum+455,e*.08,t*.08);return Math.max(11,Math.min(16,Math.round(11+n*5)))}if(e>=-16&&e<=28&&t>=-16&&t<=14)return 13;if(this.getBiomeAt(e,t)===`sea`)return 10;let n=ad(this.seedNum+505,e*.055,t*.055),r=ad(this.seedNum+606,e*.14,t*.14),i=11+n*7+r*2;return Math.max(10,Math.min(20,Math.round(i)))}isMeadowPond(e,t){return Math.hypot((e-11)/3.4,t/3)<=1}ensureChunk(e,t){let n=od(e,t),r=this.chunks.get(n);if(r)return r;let i=new Int8Array(6656).fill(Y.EMPTY),a=[];return this.dimension===`nether`?this.generateNetherChunk(i,a,e,t):this.dimension===`end`?this.generateEndChunk(i,a,e,t):this.generateOverworldChunk(i,a,e,t),this.chunks.set(n,i),a.length>0&&this.chunkTorches.set(n,a),i}ensureChunksAround(e,t,n){let r=sd(Math.floor(e)),i=sd(Math.floor(t)),a=[];for(let e=r-n;e<=r+n;e++)for(let t=i-n;t<=i+n;t++){let n=od(e,t);this.chunks.has(n)||(this.ensureChunk(e,t),a.push(n))}return a}setLocal(e,t,n,r,i){t<0||t>=16||r<0||r>=16||n<0||n>=26||(e[this.localIdx(t,n,r)]=i)}getLocal(e,t,n,r){return t<0||t>=16||r<0||r>=16||n<0||n>=26?Y.EMPTY:e[this.localIdx(t,n,r)]}generateOverworldChunk(e,t,n,r){let i=n*16,a=r*16;for(let n=0;n<16;n++)for(let r=0;r<16;r++){let o=i+n,s=a+r,c=this.getBiomeAt(o,s),l=this.isMeadowPond(o,s),u=this.getSurfaceY(o,s);l&&(u=10);for(let t=0;t<=u;t++)if(t===0)this.setLocal(e,n,t,r,Y.BEDROCK);else if(t===u)this.setLocal(e,n,t,r,c===`sea`||c===`desert`||l?Y.SAND:c===`snow`?Y.SNOW:Y.GRASS);else if(t>=u-2)this.setLocal(e,n,t,r,c===`sea`||c===`desert`||l?Y.SAND:Y.DIRT);else{let i=rd(this.seedNum+707,o,t,s);t<=4&&i<.028?this.setLocal(e,n,t,r,Y.DIAMOND_ORE):t<=5&&i>=.028&&i<.048?this.setLocal(e,n,t,r,Y.EMERALD_ORE):t<=6&&i>=.048&&i<.085?this.setLocal(e,n,t,r,Y.GOLD_ORE):t<=7&&i>=.085&&i<.125?this.setLocal(e,n,t,r,Y.LAPIS_ORE):t<=9&&i>=.125&&i<.195?this.setLocal(e,n,t,r,Y.IRON_ORE):t<=10&&i>=.195&&i<.26?this.setLocal(e,n,t,r,Y.COPPER_ORE):t<=11&&i>=.26&&i<.335?this.setLocal(e,n,t,r,Y.COAL_ORE):this.setLocal(e,n,t,r,Y.STONE)}(c===`sea`||l)&&(this.setLocal(e,n,9,r,Y.SAND),this.setLocal(e,n,10,r,Y.WATER),this.setLocal(e,n,11,r,Y.WATER),this.setLocal(e,n,12,r,Y.WATER),this.setLocal(e,n,13,r,c===`snow`?Y.ICE:Y.WATER));let d=o>=-18&&o<=-12&&s>=4&&s<=10,f=o>=-12&&o<=20&&s>=6&&s<=8,p=o>=-16&&o<=-15&&s>=11&&s<=18,m=d||f||o>=24&&o<=27&&s>=8&&s<=11||o>=-16&&o<=-13&&s>=5&&s<=8||o>=13&&o<=16&&s>=-14&&s<=-11,h=Math.abs(ad(this.seedNum+808,o*.08,s*.08)-.5);if(p){let i=18-s,a=Math.max(5,12-i);this.setLocal(e,n,a,r,Y.STONE);for(let t=a+1;t<=Math.min(25,a+5);t++)this.setLocal(e,n,t,r,Y.EMPTY);o===-16&&(s===17||s===13)&&(this.setLocal(e,n,a+2,r,Y.TORCH),t.push({x:o+.5,y:a+2.7,z:s+.5}))}else if(m||h<.052&&Math.hypot(o,s)>6){d?this.setLocal(e,n,4,r,(o+s)%2==0?Y.OBSIDIAN:Y.STONE):f&&this.setLocal(e,n,4,r,Y.STONE);for(let t=5;t<=8;t++)this.setLocal(e,n,t,r,Y.EMPTY);d&&(o===-18||o===-12)&&(s===4||s===10)?(this.setLocal(e,n,5,r,Y.TORCH),t.push({x:o+.5,y:5.7,z:s+.5})):f&&s===6&&Math.abs(o)%6==0?(this.setLocal(e,n,6,r,Y.TORCH),t.push({x:o+.5,y:6.7,z:s+.5})):!d&&!f&&(Math.abs(o)%10==0&&Math.abs(s)%10==0||m&&o%3==0&&s%3==0)?(this.setLocal(e,n,5,r,Y.TORCH),t.push({x:o+.5,y:5.7,z:s+.5})):!m&&nd(this.seedNum+811,o,s)<.04&&this.setLocal(e,n,4,r,Y.LAVA)}}n===-1&&r===-1?(this.buildVillageWest(e,t,i,a),this.placeOakInChunk(e,2,13,i,a)):n===0&&r===-1&&(this.buildVillageEast(e,t,i,a),this.placeOakInChunk(e,13,4,i,a));for(let t=3;t<=12;t+=4)for(let n=3;n<=12;n+=4){let r=Math.floor(nd(this.seedNum+919,i+t,a+n)*3)-1,o=Math.floor(nd(this.seedNum+929,i+t,a+n)*3)-1,s=Math.max(2,Math.min(13,t+r)),c=Math.max(2,Math.min(13,n+o)),l=i+s,u=a+c;if(Math.hypot(l,u)<13||l>=-16&&l<=12&&u>=-16&&u<=-4||this.isMeadowPond(l,u))continue;let d=this.getBiomeAt(l,u);if(d===`sea`||d===`desert`)continue;let f=nd(this.seedNum+909,l,u);d===`bamboo`&&f<.42?this.placeBambooInChunk(e,s,c,l,u):d===`pine`&&f<.24?this.placePineInChunk(e,s,c,l,u):d===`meadow`&&f<.12?this.placeOakInChunk(e,s,c,i,a):d===`snow`&&f<.1&&this.placePineInChunk(e,s,c,l,u)}n===1&&r===0&&this.buildMineEntranceWithEndPortal(e,t,i,a)}buildVillageHouse(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=Math.floor((o+s)/2);for(let t=i;t<=a;t++)for(let n=o;n<=s;n++){this.setLocal(e,t,13,n,Y.STONE);let r=t===i||t===a,d=n===o||n===s,f=r&&d;for(let i=14;i<=16;i++)!r&&!d||n===s&&t>=c&&t<=l&&i<=15||r&&n===p&&i===15?this.setLocal(e,t,i,n,Y.EMPTY):this.setLocal(e,t,i,n,f?Y.WOOD:Y.PLANKS);this.setLocal(e,t,17,n,u)}for(let t=i+1;t<=a-1;t++)for(let n=o+1;n<=s-1;n++)this.setLocal(e,t,18,n,d);let[m,h]=f;this.setLocal(e,m,16,h,Y.TORCH),t.push({x:n+m+.5,y:16.7,z:r+h+.5})}buildVillageWest(e,t,n,r){this.buildVillageHouse(e,t,n,r,2,7,2,7,4,5,Y.BRICK,Y.BRICK,[4,6]),this.setLocal(e,3,14,3,Y.BED),this.setLocal(e,6,14,3,Y.CRAFTING_TABLE),this.setLocal(e,3,14,8,Y.FLOWER_POT),this.buildVillageHouse(e,t,n,r,10,14,1,5,12,12,Y.PLANKS,Y.WOOD,[12,4]),this.setLocal(e,11,14,2,Y.BOOKSHELF),this.setLocal(e,13,14,2,Y.CHEST);for(let t=3;t<=15;t++)for(let n=8;n<=10;n++)this.setLocal(e,t,13,n,(t+n)%2==0?Y.STONE:Y.SAND);this.setLocal(e,9,14,7,Y.WOOD),this.setLocal(e,9,15,7,Y.WOOD),this.setLocal(e,9,16,7,Y.LANTERN),t.push({x:n+9.5,y:16.5,z:r+7.5})}buildVillageEast(e,t,n,r){this.buildVillageHouse(e,t,n,r,4,10,2,7,7,7,Y.BRICK,Y.BRICK,[7,6]),this.setLocal(e,5,14,3,Y.BED),this.setLocal(e,9,14,3,Y.CHEST),this.setLocal(e,9,14,6,Y.FLOWER_POT);for(let t=0;t<=9;t++)for(let n=8;n<=10;n++)this.setLocal(e,t,13,n,(t+n)%2==0?Y.STONE:Y.SAND);for(let t=0;t<=1;t++)for(let n=11;n<=13;n++)this.setLocal(e,t,13,n,(t+n)%2==0?Y.STONE:Y.SAND)}buildMineEntranceWithEndPortal(e,t,n,r){let i=Math.max(12,Math.min(18,this.getSurfaceY(n+7,r+7)));for(let t=3;t<=12;t++)for(let n=3;n<=12;n++)for(let r=i;r<=Math.min(25,i+6);r++)r===i?this.setLocal(e,t,r,n,Y.STONE):this.setLocal(e,t,r,n,Y.EMPTY);for(let t=1;t<=4;t++)this.setLocal(e,4,i+t,4,t<=3?Y.WOOD:Y.STONE),this.setLocal(e,10,i+t,4,t<=3?Y.WOOD:Y.STONE),this.setLocal(e,4,i+t,10,Y.STONE),this.setLocal(e,10,i+t,10,Y.STONE);for(let t=4;t<=10;t++)this.setLocal(e,t,i+4,4,Y.WOOD);this.setLocal(e,4,i+2,3,Y.TORCH),this.setLocal(e,10,i+2,3,Y.TORCH),t.push({x:n+4.5,y:i+2.7,z:r+3.5}),t.push({x:n+10.5,y:i+2.7,z:r+3.5});let a=Math.max(6,i-6);for(let o=0;o<=a;o++){let a=Math.min(13,2+o),s=Math.max(6,i-o);for(let t=s+1;t<=s+4;t++)this.setLocal(e,11,t,a,Y.EMPTY),this.setLocal(e,12,t,a,Y.EMPTY);this.setLocal(e,11,s,a,Y.STONE),this.setLocal(e,12,s,a,Y.STONE),o===4&&(this.setLocal(e,13,s+2,a,Y.TORCH),t.push({x:n+13.3,y:s+2.6,z:r+a+.5}))}for(let t=4;t<=12;t++)for(let n=4;n<=12;n++){this.setLocal(e,t,5,n,Y.STONE);for(let r=6;r<=10;r++)this.setLocal(e,t,r,n,Y.EMPTY)}for(let[i,a]of[[4,4],[10,4],[4,10],[10,10]])this.setLocal(e,i,8,a,Y.TORCH),t.push({x:n+i+.5,y:8.7,z:r+a+.5});let o=[];for(let e=0;e<5;e++)for(let t=0;t<5;t++)(e===0||e===4||t===0||t===4)&&(e!==0&&e!==4||t!==0&&t!==4)&&o.push([e,t]);let s=1+Math.floor(nd(this.seedNum+888,n,r)*1e3)%4,c=new Set,l=Math.floor(nd(this.seedNum+999,n,r)*o.length);for(let e=0;e<s;e++){let[t,n]=o[(l+e*3)%o.length];c.add(`${t},${n}`)}for(let t=0;t<5;t++)for(let n=0;n<5;n++){let r=t===0||t===4||n===0||n===4,i=(t===0||t===4)&&(n===0||n===4);if(this.setLocal(e,5+t,5,5+n,r&&!i?Y.END_STONE:Y.STONE),r&&!i){let r=`${t},${n}`;this.setLocal(e,5+t,6,5+n,c.has(r)?Y.END_PORTAL_FRAME_FILLED:Y.END_PORTAL_FRAME)}else this.setLocal(e,5+t,6,5+n,Y.EMPTY)}}generateEndChunk(e,t,n,r){let i=n*16,a=r*16;for(let t=0;t<16;t++)for(let n=0;n<16;n++){let r=i+t,o=a+n,s=Math.hypot(r,o),c=ad(this.seedNum+1515,r*.06,o*.06);if(s>24&&c<.38)continue;let l=this.getSurfaceY(r,o),u=s<=24?6:9;for(let i=u;i<=l;i++){let a=rd(this.seedNum+1616,r,i,o);a<.035?this.setLocal(e,t,i,n,Y.EMERALD_ORE):a<.065?this.setLocal(e,t,i,n,Y.LAPIS_ORE):this.setLocal(e,t,i,n,Y.END_STONE)}}if((n!==0||r!==0)&&nd(this.seedNum+1717,n,r)<.35){let o=this.getSurfaceY(i+8,a+8);if(this.getLocal(e,8,o,8)!==Y.EMPTY){let s=4+Math.abs(n+r)%4;for(let t=1;t<=s;t++)this.setLocal(e,8,o+t,8,Y.OBSIDIAN);this.setLocal(e,8,o+s+1,8,Y.GLOWSTONE),t.push({x:i+8.5,y:o+s+1.5,z:a+8.5})}}if(n===0&&r===0)for(let t=0;t<5;t++)for(let n=0;n<5;n++){let r=t===0||t===4||n===0||n===4;(t!==0&&t!==4||n!==0&&n!==4)&&(this.setLocal(e,4+t,12,4+n,Y.END_STONE),this.setLocal(e,4+t,13,4+n,r?Y.END_PORTAL_FRAME_FILLED:Y.END_PORTAL))}}generateNetherChunk(e,t,n,r){let i=n*16,a=r*16;for(let o=0;o<16;o++)for(let s=0;s<16;s++){let c=i+o,l=a+s,u=this.getSurfaceY(c,l);for(let t=0;t<=u;t++)if(t===0)this.setLocal(e,o,t,s,Y.BEDROCK);else if(u===10&&Math.hypot(c,l)>9&&t>=9)this.setLocal(e,o,t,s,Y.LAVA);else{let n=rd(this.seedNum+1111,c,t,l);n<.05?this.setLocal(e,o,t,s,Y.GLOWSTONE):n<.09?this.setLocal(e,o,t,s,Y.GOLD_ORE):n<.115?this.setLocal(e,o,t,s,Y.DIAMOND_ORE):this.setLocal(e,o,t,s,Y.NETHERRACK)}o===8&&s===8&&nd(this.seedNum+1212,n,r)<.35&&(this.setLocal(e,o,u+1,s,Y.NETHERRACK),this.setLocal(e,o,u+2,s,Y.GLOWSTONE),this.setLocal(e,o,u+3,s,Y.GLOWSTONE),t.push({x:c+.5,y:u+3.3,z:l+.5}))}n===0&&r===0&&this.buildLocalPortal(e,4,13,5)}placeOakInChunk(e,t,n,r,i){let a=this.getSurfaceY(r+t,i+n);for(let r=1;r<=4;r++)this.setLocal(e,t,a+r,n,Y.WOOD);let o=a+4;for(let r=-1;r<=1;r++){let i=r===1?1:2;for(let a=-i;a<=i;a++)for(let s=-i;s<=i;s++)(Math.abs(a)!==2||Math.abs(s)!==2)&&this.getLocal(e,t+a,o+r,n+s)===Y.EMPTY&&this.setLocal(e,t+a,o+r,n+s,Y.LEAVES)}}placePineInChunk(e,t,n,r,i){let a=this.getSurfaceY(r,i);for(let r=1;r<=5;r++)this.setLocal(e,t,a+r,n,Y.WOOD);for(let r=0;r<4;r++){let i=a+2+r,o=r===0||r===2?2:+(r===1);for(let r=-o;r<=o;r++)for(let a=-o;a<=o;a++)o===2&&Math.abs(r)+Math.abs(a)>2||this.getLocal(e,t+r,i,n+a)===Y.EMPTY&&this.setLocal(e,t+r,i,n+a,Y.PINE_LEAVES)}this.setLocal(e,t,a+5+1,n,Y.PINE_LEAVES)}placeBambooInChunk(e,t,n,r,i){let a=this.getSurfaceY(r,i),o=4+Math.floor(nd(this.seedNum+1313,r,i)*4);for(let r=1;r<=o;r++)this.setLocal(e,t,a+r,n,Y.BAMBOO)}buildLocalPortal(e,t,n,r){for(let i=-1;i<=4;i++)for(let a=0;a<=5;a++)for(let o=-2;o<=2;o++)this.setLocal(e,t+i,n+a,r+o,Y.EMPTY);for(let i=0;i<4;i++)this.setLocal(e,t+i,n-1,r,Y.OBSIDIAN),this.setLocal(e,t+i,n,r,Y.OBSIDIAN),this.setLocal(e,t+i,n+4,r,Y.OBSIDIAN);for(let i=1;i<=3;i++)this.setLocal(e,t,n+i,r,Y.OBSIDIAN),this.setLocal(e,t+3,n+i,r,Y.OBSIDIAN),this.setLocal(e,t+1,n+i,r,Y.NETHER_PORTAL),this.setLocal(e,t+2,n+i,r,Y.NETHER_PORTAL)}get(e,t,n){if(t<0||t>=26)return Y.EMPTY;let r=sd(e),i=sd(n),a=this.chunks.get(od(r,i));return a?a[this.localIdx(cd(e),t,cd(n))]:Y.EMPTY}set(e,t,n,r){if(t<0||t>=26)return;let i=sd(e),a=sd(n),o=this.ensureChunk(i,a);o[this.localIdx(cd(e),t,cd(n))]=r}isSolid(e,t,n){let r=this.get(e,t,n);return r!==Y.EMPTY&&r!==Y.TORCH&&r!==Y.LAVA&&r!==Y.NETHER_PORTAL&&r!==Y.END_PORTAL&&r!==Y.WATER&&r!==Y.SAPLING&&r!==Y.ROSE&&r!==Y.ENDER_PEARL&&r!==Y.BLAZE_ROD&&r!==Y.EYE_OF_ENDER&&r!==Y.SUGAR&&r!==Y.PAPER&&r!==Y.MAP}hasRoofAbove(e,t,n){let r=Math.floor(e),i=Math.floor(n),a=Math.floor(t)+2;for(let e=a;e<26;e++)if(this.isSolid(r,e,i))return!0;return!1}isExposed(e,t,n){let r=this.get(e,t,n);if(r===Y.EMPTY)return!1;if(r===Y.TORCH||r===Y.LAVA||r===Y.NETHER_PORTAL||r===Y.END_PORTAL||r===Y.WATER||r===Y.ICE||r===Y.DRAGON_EGG||r===Y.BAMBOO||r===Y.BED||r===Y.LANTERN||r===Y.FLOWER_POT||r===Y.SAPLING||r===Y.ROSE)return!0;for(let[r,i,a]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){let o=this.get(e+r,t+i,n+a);if(o===Y.EMPTY||o===Y.TORCH||o===Y.LAVA||o===Y.NETHER_PORTAL||o===Y.END_PORTAL||o===Y.WATER||o===Y.ICE||o===Y.DRAGON_EGG||o===Y.BAMBOO||o===Y.BED||o===Y.LANTERN||o===Y.FLOWER_POT||o===Y.SAPLING||o===Y.ROSE)return!0}return!1}getTopColorHex(e,t){let n=sd(e),r=sd(t),i=this.chunks.get(od(n,r));if(i){let n=cd(e),r=cd(t);for(let e=25;e>=0;e--){let t=i[this.localIdx(n,e,r)];if(t!==Y.EMPTY)return`#${(Ml(t)?.color??5157967).toString(16).padStart(6,`0`)}`}}if(this.dimension===`nether`)return`#7f1d1d`;if(this.dimension===`end`)return`#fef3c7`;let a=this.getBiomeAt(e,t);return a===`sea`?`#0ea5e9`:a===`desert`?`#fde68a`:a===`snow`?`#f8fafc`:a===`pine`?`#166534`:a===`bamboo`?`#65a30d`:`#4caf50`}};function $(e,t,n,r){return new ti(new Gi(e,t,n),new q({color:r}))}function ud(e){let t=document.createElement(`canvas`);t.width=160,t.height=44;let n=t.getContext(`2d`);n&&(n.fillStyle=`rgba(15, 23, 42, 0.72)`,n.beginPath(),n.roundRect(14,6,132,32,8),n.fill(),n.font=`bold 22px system-ui, sans-serif`,n.fillStyle=`#ffffff`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,80,23));let r=new Vi(t);r.colorSpace=ze;let i=new Ir(new Sr({map:r,transparent:!0}));return i.scale.set(1.2,.34,1),i}var dd=[{id:`steve`,name:`Steve`,emoji:`🧑`},{id:`alex`,name:`Alex`,emoji:`🧑‍🦰`},{id:`kai`,name:`Kai`,emoji:`🧑🏽`},{id:`sunny`,name:`Sunny`,emoji:`🧑🏻‍🎨`},{id:`noor`,name:`Noor`,emoji:`🧑🏾`},{id:`makena`,name:`Makena`,emoji:`🧑🏿`}],fd={steve:{skin:0xe6b58f,shirt:440020,sleeve:561586,pants:2450411,boots:3359061,hair:4137746,hairAccent:6043165,eye:1981066,mouth:9129011,belt:1976635,armWidth:.2,hairStyle:`steve`,beard:!0},alex:{skin:0xf7cbb0,shirt:5078031,sleeve:6660877,pants:5716772,boots:2696484,hair:0xd96b27,hairAccent:0xf59e0b,eye:1409085,mouth:0xc26d5a,belt:4137746,armWidth:.16,hairStyle:`alex`},kai:{skin:0xd9a173,shirt:0xea580c,sleeve:0xf97316,pants:3359061,boots:1976635,hair:1973016,hairAccent:4142896,eye:4528643,mouth:0x9a5b40,belt:7877903,armWidth:.2,hairStyle:`kai`},sunny:{skin:0xf5cba8,shirt:0xec4899,sleeve:0xdb2777,pants:1920728,boots:4674921,hair:0xca8a04,hairAccent:0xfacc15,eye:165063,mouth:0xc05a65,belt:0xbe185d,armWidth:.17,hairStyle:`sunny`},noor:{skin:0xb97a56,shirt:8141549,sleeve:7153881,pants:1976635,boots:988970,hair:1841431,hairAccent:4472892,eye:1973016,mouth:8143667,belt:4988309,armWidth:.18,hairStyle:`noor`},makena:{skin:8014126,shirt:0xf59e0b,sleeve:0xd97706,pants:1409085,boots:4137746,hair:1512466,hairAccent:3353382,eye:988970,mouth:6041122,belt:7877903,armWidth:.18,hairStyle:`makena`}};function pd(e=`steve`,t=!0){let n=fd[e],r=dd.find(t=>t.id===e)??dd[0],i=new G,a=new G;a.position.set(0,.85,0),i.add(a);let o=new G;o.position.set(0,-.85,0),a.add(o);let s=new G;s.position.set(-.14,.65,0);let c=$(.24,.49,.24,n.pants);c.position.y=-.245;let l=$(.25,.16,.26,n.boots);l.position.y=-.57,s.add(c,l),o.add(s);let u=new G;u.position.set(.14,.65,0);let d=$(.24,.49,.24,n.pants);d.position.y=-.245;let f=$(.25,.16,.26,n.boots);f.position.y=-.57,u.add(d,f),o.add(u);let p=$(.52,.68,.28,n.shirt);p.position.set(0,.99,0);let m=$(.53,.09,.3,n.belt);m.position.set(0,.69,0),o.add(p,m);let h=.26+n.armWidth*.5,g=new G;g.position.set(-h,1.3,0);let _=$(n.armWidth,.22,.22,n.sleeve);_.position.y=-.11;let v=$(n.armWidth,.42,.22,n.skin);v.position.y=-.43,g.add(_,v),o.add(g);let y=new G;y.position.set(h,1.3,0);let b=$(n.armWidth,.22,.22,n.sleeve);b.position.y=-.11;let x=$(n.armWidth,.42,.22,n.skin);x.position.y=-.43,y.add(b,x);let S=e=>{let t=new G,n=$(.06,.06,.56,9132587);n.position.set(0,0,.24);let r=$(.42,.08,.1,e);return r.position.set(0,0,.48),t.add(n,r),t.position.set(0,-.58,.06),t.rotation.x=.25,t.visible=!1,t},C=S(0xcfa062),w=S(9741240),T=S(0xe2e8f0),E=S(2282478),D=(e,t)=>{let n=new G,r=$(.06,.06,.22,7877903);r.position.set(0,0,.12);let i=$(.22,.07,.06,e);i.position.set(0,0,.24);let a=$(.07,.08,.54,t);return a.position.set(0,0,.54),n.add(r,i,a),n.position.set(0,-.58,.06),n.rotation.x=.2,n.visible=!1,n},O=D(0xa16207,0xcfa062),k=D(4674921,9741240),A=D(6583435,0xf1f5f9),ee=D(0xb45309,0xfacc15),j=D(1400437,2282478),te=new G,M=$(.07,.07,.58,7877903);M.position.set(0,0,.26);let ne=$(.28,.22,.24,6583435);ne.position.set(0,0,.52),te.add(M,ne),te.position.set(0,-.58,.06),te.rotation.x=.25,te.visible=!1,y.add(C,w,T,E,O,k,A,ee,j,te),o.add(y);let N=$(.36,.08,.28,n.sleeve);N.position.set(0,1.33,0);let re=$(.2,.14,.2,n.skin);re.position.set(0,1.37,0);let ie=$(.46,.46,.46,n.skin);ie.position.set(0,1.63,0);let ae=$(.11,.065,.03,0xffffff);ae.position.set(-.11,1.64,.232);let oe=$(.06,.065,.032,n.eye);oe.position.set(-.095,1.64,.235);let se=$(.11,.065,.03,0xffffff);se.position.set(.11,1.64,.232);let ce=$(.06,.065,.032,n.eye);ce.position.set(.095,1.64,.235);let le=$(.12,.035,.035,n.hair);le.position.set(-.11,1.7,.236);let P=$(.12,.035,.035,n.hair);P.position.set(.11,1.7,.236);let ue=$(.15,.045,.03,n.mouth);if(ue.position.set(0,1.5,.233),o.add(N,re,ie,ae,oe,se,ce,le,P,ue),n.beard){let e=$(.22,.075,.032,n.hair);e.position.set(0,1.44,.231),o.add(e)}let de=$(.5,.13,.5,n.hair);de.position.set(0,1.84,0);let fe=$(.5,.44,.11,n.hair);fe.position.set(0,1.65,-.22);let pe=$(.08,.22,.26,n.hair);pe.position.set(-.23,1.72,-.05);let me=$(.08,.22,.26,n.hair);if(me.position.set(.23,1.72,-.05),o.add(de,fe,pe,me),n.hairStyle===`steve`){let e=$(.49,.08,.09,n.hair);e.position.set(0,1.8,.22);let t=$(.16,.06,.14,n.hairAccent);t.position.set(.08,1.88,.14),o.add(e,t)}else if(n.hairStyle===`alex`){let e=$(.42,.09,.1,n.hair);e.position.set(.04,1.79,.22);let t=$(.11,.44,.16,n.hair);t.position.set(-.24,1.54,.04);let r=$(.12,.36,.11,n.hairAccent);r.position.set(-.21,1.24,.15);let i=$(.28,.34,.14,n.hairAccent);i.position.set(0,1.38,-.22),o.add(e,t,r,i)}else if(n.hairStyle===`kai`){let e=$(.48,.11,.44,n.hairAccent);e.position.set(0,1.91,.03);let t=$(.26,.1,.12,n.hair);t.position.set(-.08,1.8,.22),o.add(e,t)}else if(n.hairStyle===`sunny`){let e=$(.48,.08,.09,n.hairAccent);e.position.set(0,1.79,.22);let t=$(.11,.38,.22,n.hair);t.position.set(-.24,1.58,0);let r=$(.11,.38,.22,n.hair);r.position.set(.24,1.58,0),o.add(e,t,r)}else if(n.hairStyle===`noor`){let e=$(.5,.14,.48,n.hairAccent);e.position.set(0,1.9,-.02);let t=$(.11,.4,.16,n.hair);t.position.set(-.24,1.56,.04);let r=$(.11,.4,.16,n.hair);r.position.set(.24,1.56,.04);let i=$(.36,.26,.14,n.hairAccent);i.position.set(0,1.36,-.22),o.add(e,t,r,i)}else if(n.hairStyle===`makena`){let e=$(.56,.22,.56,n.hair);e.position.set(0,1.92,-.02);let t=$(.14,.24,.3,n.hairAccent);t.position.set(-.27,1.78,-.02);let r=$(.14,.24,.3,n.hairAccent);r.position.set(.27,1.78,-.02),o.add(e,t,r)}if(t){let e=ud(r.name);e.position.set(0,2.22,0),i.add(e)}return i.userData={bodyPivot:a,leftLegPivot:s,rightLegPivot:u,leftArmPivot:g,rightArmPivot:y,tools:{woodenPickaxeMesh:C,stonePickaxeMesh:w,ironPickaxeMesh:T,diamondPickaxeMesh:E,woodSwordMesh:O,stoneSwordMesh:k,ironSwordMesh:A,goldSwordMesh:ee,diamondSwordMesh:j,sledgehammerMesh:te}},i}function md(){let e=new G,t=$(.42,.34,.52,0xf8fafc);t.position.set(0,.32,0);let n=$(.28,.28,.28,0xffffff);n.position.set(0,.56,.22);let r=$(.05,.05,.03,988970);r.position.set(-.08,.6,.36);let i=$(.05,.05,.03,988970);i.position.set(.08,.6,.36);let a=$(.14,.08,.14,0xfacc15);a.position.set(0,.53,.4);let o=$(.08,.1,.08,0xef4444);o.position.set(0,.44,.35);let s=$(.07,.18,.07,0xf59e0b);s.position.set(-.1,.09,0);let c=$(.07,.18,.07,0xf59e0b);return c.position.set(.1,.09,0),e.add(t,n,r,i,a,o,s,c),e}function hd(){let e=new G,t=$(.24,.3,.24,0xfef3c7);t.position.y=.16;let n=$(.16,.06,.16,0xffffff);return n.position.y=.33,e.add(t,n),e}function gd(){let e=new G,t=$(.66,.56,.96,0xf8fafc);t.position.set(0,.62,0);let n=$(.68,.26,.32,3877410);n.position.set(0,.68,-.15);let r=$(.46,.44,.42,0xf1f5f9);r.position.set(0,.8,.62);let i=$(.08,.08,.03,988970);i.position.set(-.14,.88,.83);let a=$(.08,.08,.03,988970);a.position.set(.14,.88,.83);let o=$(.32,.18,.1,0xf4b6c2);o.position.set(0,.68,.85);let s=$(.05,.05,.03,8917815);s.position.set(-.08,.7,.91);let c=$(.05,.05,.03,8917815);c.position.set(.08,.7,.91);let l=$(.08,.14,.08,0xcbd5e1);l.position.set(-.22,1.04,.58);let u=$(.08,.14,.08,0xcbd5e1);u.position.set(.22,1.04,.58),e.add(t,n,r,i,a,o,s,c,l,u);for(let[t,n]of[[-.2,.32],[.2,.32],[-.2,-.32],[.2,-.32]]){let r=$(.18,.36,.18,3877410);r.position.set(t,.18,n),e.add(r)}return e}function _d(){let e=new G,t=$(.64,.54,.84,0xffffff);t.position.set(0,.58,0);let n=$(.4,.38,.38,0xfbd3b6);n.position.set(0,.72,.52);let r=$(.42,.14,.4,0xf1f5f9);r.position.set(0,.88,.5);let i=$(.07,.07,.03,988970);i.position.set(-.11,.75,.72);let a=$(.07,.07,.03,988970);a.position.set(.11,.75,.72);let o=$(.12,.05,.03,0xf472b6);o.position.set(0,.62,.72),e.add(t,n,r,i,a,o);for(let[t,n]of[[-.18,.28],[.18,.28],[-.18,-.28],[.18,-.28]]){let r=$(.16,.32,.16,9741240);r.position.set(t,.16,n),e.add(r)}return e}function vd(){let e=new G,t=$(.56,.46,.82,0xf48fb1);t.position.set(0,.5,0);let n=$(.42,.4,.4,0xf8bbd0);n.position.set(0,.64,.5);let r=$(.07,.07,.03,988970);r.position.set(-.12,.7,.71);let i=$(.07,.07,.03,988970);i.position.set(.12,.7,.71);let a=$(.24,.16,.12,0xec407a);a.position.set(0,.56,.72);let o=$(.05,.05,.03,8917815);o.position.set(-.06,.57,.79);let s=$(.05,.05,.03,8917815);s.position.set(.06,.57,.79),e.add(t,n,r,i,a,o,s);for(let[t,n]of[[-.18,.26],[.18,.26],[-.18,-.26],[.18,-.26]]){let r=$(.15,.28,.15,0xf48fb1);r.position.set(t,.14,n),e.add(r)}return e}function yd(){let e=new G,t=$(.42,.36,.68,0xd6d3d1);t.position.set(0,.44,0);let n=$(.44,.1,.12,0xef4444);n.position.set(0,.48,.34);let r=$(.36,.34,.34,0xe7e5e4);r.position.set(0,.62,.44);let i=$(.06,.06,.03,988970);i.position.set(-.1,.67,.62);let a=$(.06,.06,.03,988970);a.position.set(.1,.67,.62);let o=$(.16,.1,.12,1976635);o.position.set(0,.55,.64);let s=$(.1,.14,.08,0xa8a29e);s.position.set(-.13,.82,.4);let c=$(.1,.14,.08,0xa8a29e);c.position.set(.13,.82,.4);let l=$(.1,.1,.3,0xa8a29e);l.position.set(0,.56,-.44),e.add(t,n,r,i,a,o,s,c,l);for(let[t,n]of[[-.14,.22],[.14,.22],[-.14,-.22],[.14,-.22]]){let r=$(.12,.28,.12,0xa8a29e);r.position.set(t,.14,n),e.add(r)}return e}function bd(){let e=new G,t=$(.34,.3,.58,0xfb923c);t.position.set(0,.36,0);let n=$(.3,.28,.28,0xfdba74);n.position.set(0,.52,.38);let r=$(.06,.06,.03,1483594);r.position.set(-.08,.56,.53);let i=$(.06,.06,.03,1483594);i.position.set(.08,.56,.53);let a=$(.08,.05,.03,0xf43f5e);a.position.set(0,.48,.53);let o=$(.08,.1,.06,0xea580c);o.position.set(-.1,.69,.36);let s=$(.08,.1,.06,0xea580c);s.position.set(.1,.69,.36);let c=$(.08,.28,.08,0xea580c);c.position.set(0,.5,-.34),e.add(t,n,r,i,a,o,s,c);for(let[t,n]of[[-.11,.18],[.11,.18],[-.11,-.18],[.11,-.18]]){let r=$(.1,.22,.1,0xfdba74);r.position.set(t,.11,n),e.add(r)}return e}function xd(){let e=new G,t=$(.22,.62,.22,3223169);t.position.set(-.14,.31,0);let n=$(.22,.62,.22,3223169);n.position.set(.14,.31,0);let r=$(.5,.66,.26,889992);r.position.set(0,.95,0);let i=$(.18,.18,.58,4906624);i.position.set(-.34,1.15,.24);let a=$(.18,.18,.58,4906624);a.position.set(.34,1.15,.24);let o=$(.46,.46,.46,2278750);o.position.set(0,1.52,0);let s=$(.09,.06,.03,988970);s.position.set(-.1,1.55,.24);let c=$(.09,.06,.03,988970);c.position.set(.1,1.55,.24);let l=new G,u=new ti(new Gi(.6,.96,.6),new Ur({color:0xf97316,transparent:!0,opacity:.72}));u.position.y=1.05;let d=new ti(new Gi(.42,.62,.42),new Ur({color:0xfde047,transparent:!0,opacity:.85}));d.position.y=1.65;let f=new ti(new Gi(.28,.45,.28),new Ur({color:0xef4444,transparent:!0,opacity:.78}));return f.position.set(.1,1.35,.14),l.add(u,d,f),l.visible=!1,e.add(t,n,r,i,a,o,s,c,l),e.userData.fireGroup=l,e}function Sd(){let e=new G,t=$(.14,.64,.14,0xe2e8f0);t.position.set(-.14,.32,0);let n=$(.14,.64,.14,0xe2e8f0);n.position.set(.14,.32,0);let r=$(.42,.62,.22,0xcbd5e1);r.position.set(0,.95,0);let i=$(.12,.12,.54,0xf1f5f9);i.position.set(-.29,1.12,.22);let a=$(.12,.12,.54,0xf1f5f9);a.position.set(.29,1.12,.22);let o=new G;o.position.set(.26,1.12,.54);let s=$(.08,.42,.08,9584654),c=$(.08,.24,.08,7877903);c.position.set(0,.28,-.09),c.rotation.x=.55;let l=$(.08,.24,.08,7877903);l.position.set(0,-.28,-.09),l.rotation.x=-.55;let u=$(.02,.66,.02,0xf8fafc);u.position.set(0,0,-.15);let d=$(.05,.05,.48,0xfef08a);d.position.set(0,0,.08),o.add(s,c,l,u,d);let f=$(.44,.44,.44,0xf8fafc);f.position.set(0,1.5,0);let p=$(.1,.08,.03,988970);p.position.set(-.1,1.54,.23);let m=$(.1,.08,.03,988970);m.position.set(.1,1.54,.23);let h=new G,g=new ti(new Gi(.52,.88,.52),new Ur({color:0xf97316,transparent:!0,opacity:.65}));g.position.y=1.05;let _=new ti(new Gi(.36,.52,.36),new Ur({color:0xfde047,transparent:!0,opacity:.8}));return _.position.y=1.65,h.add(g,_),h.visible=!1,e.add(t,n,r,i,a,o,f,p,m,h),e.userData.fireGroup=h,e}function Cd(){let e=new G,t=$(.56,.38,.64,1976635);t.position.set(0,.34,-.25);let n=$(.4,.32,.36,988970);n.position.set(0,.32,.24);let r=$(.09,.07,.04,0xef4444);r.position.set(-.1,.36,.43);let i=$(.09,.07,.04,0xef4444);i.position.set(.1,.36,.43),e.add(t,n,r,i);for(let t of[-1,1])for(let n=0;n<4;n++){let r=$(.46,.08,.08,3359061);r.position.set(t*.42,.22,-.25+n*.18),r.rotation.z=t*-.45,e.add(r)}return e}function wd(){let e=new G,t=new q({color:2278750}),n=new ti(new Gi(.48,.78,.28),t);n.position.set(0,.72,0);let r=new ti(new Gi(.48,.48,.48),t);r.position.set(0,1.35,0);let i=$(.22,.34,.2,1483594);i.position.set(-.14,.17,.14);let a=$(.22,.34,.2,1483594);a.position.set(.14,.17,.14);let o=$(.22,.34,.2,1483594);o.position.set(-.14,.17,-.14);let s=$(.22,.34,.2,1483594);s.position.set(.14,.17,-.14);let c=$(.1,.1,.03,988970);c.position.set(-.11,1.41,.25);let l=$(.1,.1,.03,988970);l.position.set(.11,1.41,.25);let u=$(.14,.09,.03,988970);u.position.set(0,1.29,.25);let d=$(.07,.11,.03,988970);d.position.set(-.09,1.22,.25);let f=$(.07,.11,.03,988970);return f.position.set(.09,1.22,.25),e.add(n,r,i,a,o,s,c,l,u,d,f),e.userData.bodyMat=t,e}function Td(){let e=new G,t=$(.06,.06,.62,7877903),n=$(.1,.1,.14,0xcbd5e1);n.position.z=.34;let r=$(.14,.14,.1,0xf8fafc);return r.position.z=-.3,e.add(t,n,r),e}function Ed(){let e=new G,t=$(.52,.88,.32,8145441);t.position.set(0,.68,0);let n=$(.2,.26,.24,4528643);n.position.set(-.13,.13,0);let r=$(.2,.26,.24,4528643);r.position.set(.13,.13,0);let i=$(.68,.22,.24,0x9a5b25);i.position.set(0,.96,.18);let a=$(.44,.52,.44,0xe8b490);a.position.set(0,1.46,0);let o=$(.4,.06,.04,4528643);o.position.set(0,1.56,.23);let s=$(.08,.07,.03,1483594);s.position.set(-.1,1.49,.23);let c=$(.08,.07,.03,1483594);c.position.set(.1,1.49,.23);let l=$(.12,.22,.14,0xd49b75);return l.position.set(0,1.38,.27),e.add(t,n,r,i,a,o,s,c,l),e}function Dd(){let e=new G,t=$(.32,.9,.32,0xcbd5e1);t.position.set(-.24,.45,0);let n=$(.32,.9,.32,0xcbd5e1);n.position.set(.24,.45,0);let r=$(.64,.32,.36,9741240);r.position.set(0,1.06,0);let i=$(1.02,.72,.52,0xe2e8f0);i.position.set(0,1.58,0);let a=$(.35,.55,.54,2278750);a.position.set(-.22,1.54,0);let o=$(.26,1.25,.28,0xcbd5e1);o.position.set(-.66,1.28,0);let s=$(.26,1.25,.28,0xcbd5e1);s.position.set(.66,1.28,0);let c=$(.5,.56,.48,0xf1f5f9);c.position.set(0,2.22,.08);let l=$(.14,.24,.14,0xcbd5e1);l.position.set(0,2.12,.35);let u=new Ur({color:988970}),d=new ti(new Gi(.1,.08,.04),u);d.position.set(-.12,2.28,.33);let f=new ti(new Gi(.1,.08,.04),u);return f.position.set(.12,2.28,.33),e.add(t,n,r,i,a,o,s,c,l,d,f),e.userData.eyeMat=u,e}function Od(){let e=new G,t=$(.7,.58,.94,0xf8fafc);t.position.set(0,.58,0);let n=$(.72,.59,.3,1120295);n.position.set(0,.58,.24);let r=$(.56,.5,.48,0xf8fafc);r.position.set(0,.82,.62);let i=$(.16,.16,.1,1120295);i.position.set(-.24,1.1,.56);let a=$(.16,.16,.1,1120295);a.position.set(.24,1.1,.56);let o=$(.15,.14,.04,1120295);o.position.set(-.13,.86,.86);let s=$(.15,.14,.04,1120295);s.position.set(.13,.86,.86);let c=$(.06,.06,.03,0xffffff);c.position.set(-.13,.87,.88);let l=$(.06,.06,.03,0xffffff);l.position.set(.13,.87,.88);let u=$(.14,.09,.06,1120295);u.position.set(0,.72,.88),e.add(t,n,r,i,a,o,s,c,l,u);for(let[t,n]of[[-.22,.3],[.22,.3],[-.22,-.3],[.22,-.3]]){let r=$(.2,.34,.2,1120295);r.position.set(t,.17,n),e.add(r)}return e}function kd(){let e=new G,t=$(.42,.28,.48,998718);t.position.set(0,.26,-.18);let n=$(.3,.24,.28,1138265);n.position.set(0,.24,.18);let r=new Ur({color:0xef4444}),i=new ti(new Gi(.07,.06,.03),r);i.position.set(-.08,.28,.32);let a=new ti(new Gi(.07,.06,.03),r);a.position.set(.08,.28,.32),e.add(t,n,i,a);for(let t of[-1,1])for(let n=0;n<4;n++){let r=$(.36,.06,.06,1265226);r.position.set(t*.31,.16,-.18+n*.13),r.rotation.z=t*-.45,e.add(r)}return e}function Ad(){let e=new G,t=$(.13,1.36,.13,723730);t.position.set(-.12,.68,0);let n=$(.13,1.36,.13,723730);n.position.set(.12,.68,0);let r=$(.44,.72,.22,1118491);r.position.set(0,1.72,0);let i=$(.11,1.32,.11,723730);i.position.set(-.29,1.42,0);let a=$(.11,1.32,.11,723730);a.position.set(.29,1.42,0);let o=$(.16,.12,.16,723730);o.position.set(0,2.14,0);let s=$(.44,.44,.44,723730);s.position.set(0,2.42,0);let c=new Ur({color:0xe879f9}),l=new ti(new Gi(.11,.05,.03),c);l.position.set(-.11,2.44,.23);let u=new ti(new Gi(.11,.05,.03),c);return u.position.set(.11,2.44,.23),e.add(t,n,r,i,a,o,s,l,u),e.userData={headY:2.44,eyeMat:c},e}function jd(){let e=new G,t=$(1.3,.9,2.8,1118488),n=$(1.36,.25,2.4,1976635);n.position.set(0,-.38,0),e.add(t,n);for(let t=-2;t<=2;t++){let n=$(.16,.34,.34,4674921);n.position.set(0,.58,t*.52),e.add(n)}let r=$(.55,.5,1.1,1973802);r.position.set(0,.28,1.75);let i=$(.84,.68,.96,986903);i.position.set(0,.46,2.58);let a=$(.58,.38,.56,1579046);a.position.set(0,.34,3.22);let o=$(.14,.42,.16,4674921);o.position.set(-.28,.95,2.38);let s=$(.14,.42,.16,4674921);s.position.set(.28,.95,2.38);let c=new Ur({color:0xe879f9}),l=new ti(new Gi(.16,.1,.06),c);l.position.set(-.32,.56,3.06);let u=new ti(new Gi(.16,.1,.06),c);u.position.set(.32,.56,3.06),e.add(r,i,a,o,s,l,u);for(let t=1;t<=5;t++){let n=$(.58-t*.08,.48-t*.06,.56,t%2==0?1973802:986903);n.position.set(0,.06*t,-1.4-t*.52),e.add(n)}let d=e=>{let t=new G;t.position.set(e*.65,.35,.25);let n=$(2.5,.16,.22,3359061);n.position.set(e*1.25,0,.25);let r=new ti(new Gi(2.6,.05,1.55),new q({color:1973067}));return r.position.set(e*1.35,-.04,-.45),t.add(n,r),t},f=d(-1),p=d(1);return e.add(f,p),e.userData={leftWingPivot:f,rightWingPivot:p},e}function Md(){let e=new G,t=$(.56,.56,.56,0xf59e0b);t.position.set(0,1.38,0);let n=$(.42,.14,.42,0xb45309);n.position.set(0,1.7,0);let r=new Ur({color:0xfef9c3}),i=new ti(new Gi(.12,.1,.04),r);i.position.set(-.13,1.4,.29);let a=new ti(new Gi(.12,.1,.04),r);a.position.set(.13,1.4,.29);let o=new ti(new Gi(.28,.34,.28),new Ur({color:0xfde047}));o.position.set(0,.94,0),e.add(t,n,i,a,o);let s=new G;s.position.set(0,1,0);let c=new Ur({color:0xfbbf24}),l=new Ur({color:0xf97316});for(let e=0;e<8;e++){let t=e/8*Math.PI*2,n=e%2==0,r=n?.52:.4,i=new ti(new Gi(.1,.46,.1),n?c:l);i.position.set(Math.cos(t)*r,n?.2:-.22,Math.sin(t)*r),s.add(i)}return e.add(s),e.userData={rodsGroup:s},e}function Nd(){let e=new G,t=$(.38,.9,.38,798010);t.position.set(-.26,.45,0);let n=$(.38,.9,.38,798010);n.position.set(.26,.45,0);let r=$(1.06,1.12,.56,998220);r.position.set(0,1.46,0);let i=new Ur({color:2282478}),a=new ti(new Gi(.46,.46,.58),i);a.position.set(0,1.48,.01);for(let t of[1.66,1.48,1.3]){let n=$(.78,.08,.6,0xcbd5e1);n.position.set(0,t,0),e.add(n)}let o=$(.32,1.36,.34,798010);o.position.set(-.72,1.3,.04);let s=$(.32,1.36,.34,798010);s.position.set(.72,1.3,.04);let c=$(.68,.56,.56,998220);c.position.set(0,2.3,.04);let l=$(.34,.14,.04,1461859);l.position.set(0,2.18,.32);let u=$(.14,.44,.12,1976635);u.position.set(-.36,2.68,.04);let d=new ti(new Gi(.2,.14,.14),new Ur({color:440020}));d.position.set(-.38,2.9,.04);let f=$(.14,.44,.12,1976635);f.position.set(.36,2.68,.04);let p=new ti(new Gi(.2,.14,.14),new Ur({color:440020}));return p.position.set(.38,2.9,.04),e.add(t,n,r,a,o,s,c,l,u,d,f,p),e.userData={soulMat:i},e}var Pd=10,Fd=10,Id=10,Ld=54e5,Rd=class e{container;scene=new _n;camera;renderer;world;static RENDER_RADIUS=2;overworld;netherWorld;endWorld;dimension=`overworld`;overworldReturnPos={x:.5,y:15,z:.5};portalCooldownUntil=0;textures;unitBoxGeo=new Gi(1,1,1);torchGeo=new Gi(.22,.72,.22);bambooGeo=new Gi(.15,1,.15);bedGeo=new Gi(1,.56,1);saplingGeo=new Gi(.42,.72,.42);dragonEggGeo=new Gi(.68,.88,.68);pendingSaplings=[];dragonEggUnclaimed=!1;dragonEggPos={x:6,y:14,z:3};dragonRespawnAt=0;chunkMeshes=new Map;activeTorchLights=[];lastTorchUpdateAt=0;cursorMesh;cursorMat=new bi({color:2278750});hemiLight;sunLight;sunGroup=new G;moonGroup=new G;stars;clouds=[];rainGroup=new G;rainDrops=[];rainDropMat;steveMesh;selectedChar=`steve`;selectedVersion=`v3.0`;playerX=.5;playerY=15;playerZ=.5;playerVy=0;playerOnGround=!1;jumpsUsed=0;isFlying=!1;lastSpaceTapAt=0;walkPhase=0;armSwingUntil=0;camYaw=Math.PI;camPitch=.14;camMode=`back`;hp=Pd;hunger=Fd;hungerDrainAcc=0;oxygen=Id;oxygenDrainAcc=0;drownTickAcc=0;inWater=!1;headUnderwater=!1;swimTilt=0;lastSplashAt=0;enderDragon=null;pickaxeTier=0;unlockedPickaxeTier=0;activeSword=`none`;unlockedWoodSword=!1;unlockedStoneSword=!1;unlockedIronSword=!1;unlockedGoldSword=!1;unlockedDiamondSword=!1;hasSledgehammer=!1;craftPad=[];isHardcore=!1;isCreative=!1;isSecretGodMode=!1;isDead=!1;invulnerableUntil=0;get isImmortal(){return this.isCreative||this.isSecretGodMode}animals=[];villagers=[];golem=null;eggs=[];monsters=[];arrows=[];particles=[];inventory=new Map;chestStorage=new Map;hotbarBlocks=[...Al];selectedHotbarIdx=0;placeMode=!1;isPlaying=!1;modalOpen=!1;externalAppPaused=!1;lang=`tr`;eggsCollected=0;applesCollected=0;omeletsCollected=0;dayTime=.16;isDaylight=!0;isRaining=!1;weatherState=`clear`;weatherCountdown=110;season=`summer`;minimapDirty=!0;lastMinimapAt=0;lastMinimapX=NaN;lastMinimapZ=NaN;minimapBaseCanvas=document.createElement(`canvas`);keys=new Set;pointerDown=!1;pointerMoved=!1;pointerButton=0;pointerStartX=0;pointerStartY=0;lastPointerX=0;lastPointerY=0;holdProgress=0;holdConsumed=!1;holdTargetKey=``;lastMineParticleAt=0;mouseNdc=new H(0,0);raycaster=new po;hudTop=document.getElementById(`hud-top`);hotbarWrap=document.getElementById(`hotbar-wrap`);hotbarEl=document.getElementById(`hotbar`);holdBarWrap=document.getElementById(`hold-bar-wrap`);holdBarLabel=document.getElementById(`hold-bar-label`);holdBarFill=document.getElementById(`hold-bar-fill`);selectedNameEl=document.getElementById(`selected-name`);menuOverlay=document.getElementById(`menu-overlay`);deathOverlay=document.getElementById(`death-overlay`);deathTitleEl=document.getElementById(`death-title`);deathReasonEl=document.getElementById(`death-reason`);victoryOverlay=document.getElementById(`victory-overlay`);victoryStatsEl=document.getElementById(`victory-stats`);btnVictoryMenu=document.getElementById(`btn-victory-menu`);btnVictoryContinue=document.getElementById(`btn-victory-continue`);craftModal=document.getElementById(`craft-modal`);craftTitleEl=document.getElementById(`craft-title`);craftListEl=document.getElementById(`craft-list`);chestModal=document.getElementById(`chest-modal`);chestTitleEl=document.getElementById(`chest-title`);chestListEl=document.getElementById(`chest-list`);crosshairEl=document.getElementById(`crosshair`);underwaterTintEl=document.getElementById(`underwater-tint`);toastEl=document.getElementById(`toast`);lootFeedEl=document.getElementById(`loot-feed`);chatWrapEl=document.getElementById(`chat-wrap`);chatMessagesEl=document.getElementById(`chat-messages`);chatFormEl=document.getElementById(`chat-form`);chatInputEl=document.getElementById(`chat-input`);btnChatClose=document.getElementById(`btn-chat-close`);btnChat=document.getElementById(`btn-chat`);brandEl=document.querySelector(`.brand`);statHeartsEl=document.getElementById(`stat-hearts`);statHungerEl=document.getElementById(`stat-hunger`);statOxygenEl=document.getElementById(`stat-oxygen`);dragonBarWrap=document.getElementById(`dragon-bar-wrap`);dragonBarLabel=document.getElementById(`dragon-bar-label`);dragonBarFill=document.getElementById(`dragon-bar-fill`);statToolEl=document.getElementById(`stat-tool`);statFoodEl=document.getElementById(`stat-food`);statEggsEl=document.getElementById(`stat-eggs`);statDiamondsEl=document.getElementById(`stat-diamonds`);statTimeEl=document.getElementById(`stat-time`);statWeatherEl=document.getElementById(`stat-weather`);btnMode=document.getElementById(`btn-mode`);btnCam=document.getElementById(`btn-cam`);btnCraft=document.getElementById(`btn-craft`);btnEat=document.getElementById(`btn-eat`);btnMap=document.getElementById(`btn-map`);btnSound=document.getElementById(`btn-sound`);minimapWrap=document.getElementById(`minimap-wrap`);minimapCanvas=document.getElementById(`minimap`);minimapCtx=this.minimapCanvas.getContext(`2d`);minimapLabel=document.getElementById(`minimap-label`);invModal=document.getElementById(`inv-modal`);invRecipesEl=document.getElementById(`inv-recipes`);invToolsEl=document.getElementById(`inv-tools`);invExtrasEl=document.getElementById(`inv-extras`);invOresEl=document.getElementById(`inv-ores`);invFoodEl=document.getElementById(`inv-food`);invBlocksEl=document.getElementById(`inv-blocks`);btnInvClose=document.getElementById(`btn-inv-close`);btnPlay=document.getElementById(`btn-play`);btnMenuAdminReq=document.getElementById(`btn-menu-admin-req`);btnSettings=document.getElementById(`btn-settings`);settingsModal=document.getElementById(`settings-modal`);btnSettingsClose=document.getElementById(`btn-settings-close`);btnSetLangTr=document.getElementById(`btn-set-lang-tr`);btnSetLangEn=document.getElementById(`btn-set-lang-en`);btnSetLangAu=document.getElementById(`btn-set-lang-au`);btnSetModeNormal=document.getElementById(`btn-set-mode-normal`);btnSetModeCreative=document.getElementById(`btn-set-mode-creative`);btnSetSound=document.getElementById(`btn-set-sound`);btnSetCam=document.getElementById(`btn-set-cam`);btnSetMap=document.getElementById(`btn-set-map`);btnSetMenu=document.getElementById(`btn-set-menu`);btnAdminRequest=document.getElementById(`btn-admin-request`);adminRequestBox=document.getElementById(`admin-request-box`);adminRequestSub=document.getElementById(`admin-request-sub`);adminRequestForm=document.getElementById(`admin-request-form`);adminRequestInput=document.getElementById(`admin-request-input`);adminRequestList=document.getElementById(`admin-request-list`);btnInstall=document.getElementById(`btn-install`);btnRespawn=document.getElementById(`btn-respawn`);btnLangTr=document.getElementById(`btn-lang-tr`);btnLangEn=document.getElementById(`btn-lang-en`);btnLangAu=document.getElementById(`btn-lang-au`);btnModeNormal=document.getElementById(`btn-mode-normal`);btnModeHardcore=document.getElementById(`btn-mode-hardcore`);btnModeCreative=document.getElementById(`btn-mode-creative`);seedInput=document.getElementById(`seed-input`);btnSeedRand=document.getElementById(`btn-seed-rand`);charPickerEl=document.getElementById(`char-picker`);settingsCharPickerEl=document.getElementById(`settings-char-picker`);btnCharPrev=document.getElementById(`btn-char-prev`);btnCharNext=document.getElementById(`btn-char-next`);versionSelectEl=document.getElementById(`version-select`);settingsVersionSelectEl=document.getElementById(`settings-version-select`);btnCraftClose=document.getElementById(`btn-craft-close`);btnChestClose=document.getElementById(`btn-chest-close`);hotbarSlotEls=[];hotbarImgEls=[];hotbarCountEls=[];toastTimer=0;deferredInstallPrompt=null;adminRequests=[];chatOpen=!1;lastFrameTime=performance.now();rafId=0;disposed=!1;_dummyObj=new cn;_tmpColor=new K;_skyDayColor=new K;_skySunsetColor=new K(0xf97316);_skyNightColor=new K(594212);_tmpDir=new U;_tmpVec=new U;_centerNdc=new H(0,0);_particleGeo=new Gi(.16,.16,.16);chunkRevision=0;cachedMeshKey=``;cachedNearbyMeshes=[];lastHoverAt=0;constructor(e){this.container=e,this.camera=new Ua(65,e.clientWidth/Math.max(1,e.clientHeight),.1,240),this.renderer=new Ol({antialias:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.25)),this.renderer.setSize(e.clientWidth,e.clientHeight),this.renderer.domElement.addEventListener(`webglcontextlost`,e=>e.preventDefault()),e.appendChild(this.renderer.domElement),this.textures=ed(),this.world=new ld(this.seedInput.value),this.scene.background=new K(8308991),this.scene.fog=new gn(8308991,22,38),this.hemiLight=new ja(0xdbeafe,3359061,.9),this.scene.add(this.hemiLight),this.sunLight=new Ja(0xfffbeb,1.05),this.scene.add(this.sunLight);for(let e=0;e<4;e++){let e=new Ga(0xffb74d,0,13,1.5);this.scene.add(e),this.activeTorchLights.push(e)}let t=new ti(new Gi(4.8,4.8,4.8),new Ur({color:0xfde047,fog:!1})),n=new ti(new Gi(6.2,6.2,6.2),new Ur({color:0xfef08a,transparent:!0,opacity:.35,fog:!1}));this.sunGroup.add(t,n);let r=new ti(new Gi(4.2,4.2,4.2),new Ur({color:0xf1f5f9,fog:!1})),i=new ti(new Gi(5.5,5.5,5.5),new Ur({color:0xcbd5e1,transparent:!0,opacity:.3,fog:!1}));this.moonGroup.add(r,i),this.scene.add(this.sunGroup,this.moonGroup),this.stars=this.createStars(),this.scene.add(this.stars),this.createClouds(),this.createRainDrops();let a=new Xi(new Gi(1.02,1.02,1.02));this.cursorMesh=new Mi(a,this.cursorMat),this.cursorMesh.visible=!1,this.scene.add(this.cursorMesh),this.steveMesh=pd(this.selectedChar,!0),this.scene.add(this.steveMesh),this.loadWorld(this.seedInput.value),this.buildHotbarUI(),this.bindEvents(),this.refreshHUD(),this.rafId=requestAnimationFrame(this.loop)}loadWorld(e){this.clearAllChunkMeshes(),this.clearTorchLights();for(let e of this.animals)this.scene.remove(e.mesh);this.animals.length=0;for(let e of this.villagers)this.scene.remove(e.mesh);this.villagers.length=0,this.golem&&=(this.scene.remove(this.golem.mesh),null);for(let e of this.eggs)this.scene.remove(e.mesh);this.eggs.length=0;for(let e of this.monsters)this.scene.remove(e.mesh);this.monsters.length=0;for(let e of this.arrows)this.scene.remove(e.mesh);this.arrows.length=0,this.enderDragon&&=(this.scene.remove(this.enderDragon.mesh),null),this.inventory.clear(),this.chestStorage.clear();let t=e.trim();this.isSecretGodMode=t===`1223`;for(let e of kl)this.inventory.set(e.id,this.isSecretGodMode&&e.breakable?99:e.initialCount),this.chestStorage.set(e.id,0);this.hp=Pd,this.hunger=Fd,this.oxygen=Id,this.oxygenDrainAcc=0,this.drownTickAcc=0,this.inWater=!1,this.headUnderwater=!1,this.swimTilt=0,this.underwaterTintEl.className=`hidden`,this.pendingSaplings.length=0,this.dragonEggUnclaimed=!1,this.dragonRespawnAt=0,this.pickaxeTier=this.isSecretGodMode?4:0,this.unlockedPickaxeTier=this.isSecretGodMode?4:0,this.activeSword=this.isSecretGodMode?`diamond`:`none`,this.unlockedWoodSword=this.isSecretGodMode,this.unlockedStoneSword=this.isSecretGodMode,this.unlockedIronSword=this.isSecretGodMode,this.unlockedGoldSword=this.isSecretGodMode,this.unlockedDiamondSword=this.isSecretGodMode,this.hasSledgehammer=this.isSecretGodMode,this.craftPad=[],this.pointerDown=!1,this.holdProgress=0,this.holdConsumed=!1,this.holdTargetKey=``,this.holdBarWrap.classList.add(`hidden`),this.lootFeedEl.innerHTML=``,this.chatMessagesEl.innerHTML=``,this.chatOpen=!1,this.isFlying=!1,this.jumpsUsed=0,this.eggsCollected=this.isSecretGodMode?99:0,this.applesCollected=this.isSecretGodMode?99:0,this.omeletsCollected=this.isSecretGodMode?99:0,this.isDead=!1,this.victoryOverlay.classList.add(`hidden`),this.dimension=`overworld`,this.portalCooldownUntil=0;for(let e of this.clouds)e.visible=!0;this.statWeatherEl.textContent=`🌤️ Açık`,this.dayTime=.16,this.isRaining=!1,this.weatherState=`clear`,this.weatherCountdown=110+Math.random()*60,this.season=`summer`,this.applyPrecipitationVisuals(),this.hotbarBlocks=[...Al],this.minimapDirty=!0,this.lastMinimapX=NaN,this.lastMinimapZ=NaN,this.overworld=new ld(e,`overworld`),this.netherWorld=new ld(e,`nether`),this.endWorld=new ld(e,`end`),this.world=this.overworld,this.playerX=this.world.spawnPos.x,this.playerY=this.world.spawnPos.y,this.playerZ=this.world.spawnPos.z,this.playerVy=0,this.jumpsUsed=0,this.isFlying=!1,this.steveMesh.position.set(this.playerX,this.playerY,this.playerZ),this.syncChunks(25),this.updateNearestTorchLights(!0),this.spawnAnimals(),this.spawnVillagersAndGolem(),this.spawnMonsters(),this.initEnderDragon(),this.buildHotbarUI(),this.refreshHUD()}createStars(){let e=[];for(let t=0;t<240;t++){let t=Math.random()*Math.PI*2,n=Math.random()*Math.PI*.45;e.push(92*Math.sin(n)*Math.cos(t),14+92*Math.cos(n),92*Math.sin(n)*Math.sin(t))}let t=new dr;return t.setAttribute(`position`,new $n(e,3)),new Ri(t,new Ni({color:0xffffff,size:.85,transparent:!0,opacity:0,fog:!1}))}createClouds(){let e=new q({color:0xffffff,transparent:!0,opacity:.9});for(let t=0;t<16;t++){let n=new ti(new Gi(6+t%3*2,1.1,3.6),e);n.position.set(t*23%104-52,25+t%2*1.5,t*31%104-52),this.clouds.push(n),this.scene.add(n)}}createRainDrops(){let e=new Gi(.05,.75,.05),t=new Ur({color:0xbae6fd,transparent:!0,opacity:.72});this.rainDropMat=t;for(let n=0;n<100;n++){let n=new ti(e,t);n.position.set((Math.random()-.5)*32,14+Math.random()*14,(Math.random()-.5)*32),this.rainDrops.push(n),this.rainGroup.add(n)}this.rainGroup.visible=!1,this.scene.add(this.rainGroup)}applyPrecipitationVisuals(){if(this.dimension!==`overworld`||this.weatherState===`clear`)this.rainGroup.visible=!1;else if(this.rainGroup.visible=!0,this.weatherState===`snow`){this.rainDropMat.color.setHex(0xffffff),this.rainDropMat.opacity=.92;for(let e of this.rainDrops)e.scale.set(3.4,.24,3.4)}else{this.rainDropMat.color.setHex(0xbae6fd),this.rainDropMat.opacity=.72;for(let e of this.rainDrops)e.scale.set(1,1,1)}}disposeChunkMesh(e){let t=this.chunkMeshes.get(e);if(t){this.scene.remove(t.group);for(let e of t.meshes)e.dispose();this.chunkMeshes.delete(e),this.chunkRevision++}}clearAllChunkMeshes(){for(let e of Array.from(this.chunkMeshes.keys()))this.disposeChunkMesh(e)}freezeChunkSurfaceWater(e,t,n){let r=!1,i=e*16,a=t*16;for(let e=0;e<16;e++){let t=i+e;for(let e=0;e<16;e++){let i=a+e;n?this.overworld.get(t,13,i)===Y.WATER&&this.overworld.get(t,14,i)===Y.EMPTY&&(this.overworld.set(t,13,i,Y.ICE),r=!0):this.overworld.get(t,13,i)===Y.ICE&&this.overworld.getBiomeAt(t,i)!==`snow`&&this.overworld.get(t,12,i)===Y.WATER&&(this.overworld.set(t,13,i,Y.WATER),r=!0)}}return r}setSeason(e,t=!1){if(this.season=e,this.dimension===`overworld`){for(let t of Array.from(this.chunkMeshes.keys())){let[n,r]=t.split(`,`),i=Number(n),a=Number(r);this.freezeChunkSurfaceWater(i,a,e===`winter`)&&this.buildChunkMesh(i,a)}this.minimapDirty=!0,this.statWeatherEl.textContent=this.weatherState===`snow`?`🌨️ Kar & Kış`:this.weatherState===`rain`?`🌧️ Yağmurlu`:e===`winter`?`❄️ Kış`:`🌤️ Açık`,t||this.showToast(e===`winter`?`❄️ Kış geldi! Sular donup Buza dönüştü!`:`☀️ Yaz geldi! Buzlar eriyip tekrar su oldu!`)}}buildChunkMesh(e,t){let n=od(e,t);this.disposeChunkMesh(n);let r=e*16,i=t*16;this.world.ensureChunksAround(r+8,i+8,1),this.dimension===`overworld`&&this.season===`winter`&&this.freezeChunkSurfaceWater(e,t,!0);let a=new Map;for(let e=0;e<16;e++){let t=r+e;for(let e=0;e<16;e++){let n=i+e;for(let e=0;e<26;e++){let r=this.world.get(t,e,n);if(r===Y.EMPTY||!this.world.isExposed(t,e,n))continue;let i=a.get(r);i||(i=[],a.set(r,i)),i.push({x:t,y:e,z:n})}}}let o=new G,s=[],c=new Map,l=this._dummyObj,u=new rr(new U(r+8,13,i+8),20);for(let[e,t]of a.entries()){let n=this.textures.materials.get(e);if(!n||t.length===0)continue;let r=new pi(e===Y.TORCH?this.torchGeo:e===Y.BAMBOO?this.bambooGeo:e===Y.BED?this.bedGeo:e===Y.SAPLING||e===Y.ROSE?this.saplingGeo:e===Y.DRAGON_EGG?this.dragonEggGeo:this.unitBoxGeo,n,t.length);for(let n=0;n<t.length;n++){let i=t[n],a=e===Y.TORCH||e===Y.SAPLING||e===Y.ROSE?.36:e===Y.BED?.28:e===Y.DRAGON_EGG?.44:.5;l.position.set(i.x+.5,i.y+a,i.z+.5),l.updateMatrix(),r.setMatrixAt(n,l.matrix)}r.count=t.length,r.instanceMatrix.needsUpdate=!0,r.boundingSphere=u,r.frustumCulled=!0,r.userData={blockId:e},o.add(r),s.push(r),c.set(r,t)}this.scene.add(o),this.chunkMeshes.set(n,{group:o,meshes:s,coords:c}),this.chunkRevision++}rebuildChunkAndNeighbors(e,t){let n=sd(e),r=sd(t),i=(e%16+16)%16,a=(t%16+16)%16,o=new Set([`${n},${r}`]);i===0&&o.add(`${n-1},${r}`),i===15&&o.add(`${n+1},${r}`),a===0&&o.add(`${n},${r-1}`),a===15&&o.add(`${n},${r+1}`);for(let e of o){let[t,n]=e.split(`,`).map(Number);this.chunkMeshes.has(od(t,n))&&this.buildChunkMesh(t,n)}}syncChunks(t=4){let n=sd(Math.floor(this.playerX)),r=sd(Math.floor(this.playerZ)),i=e.RENDER_RADIUS,a=i+1;for(let e of Array.from(this.chunkMeshes.keys())){let[t,i]=e.split(`,`),o=Number(t),s=Number(i);(Math.abs(o-n)>a||Math.abs(s-r)>a)&&this.disposeChunkMesh(e)}let o=[];for(let e=n-i;e<=n+i;e++)for(let t=r-i;t<=r+i;t++)if(!this.chunkMeshes.has(od(e,t))){let i=e-n,a=t-r;o.push({cx:e,cz:t,dist2:i*i+a*a})}if(o.length===0)return;o.sort((e,t)=>e.dist2-t.dist2);let s=Math.min(t,o.length);for(let e=0;e<s;e++)this.buildChunkMesh(o[e].cx,o[e].cz)}collectNearbyBlockMeshes(){let e=sd(Math.floor(this.playerX)),t=sd(Math.floor(this.playerZ)),n=`${e},${t},${this.chunkRevision}`;if(this.cachedMeshKey===n)return this.cachedNearbyMeshes;let r=[];for(let n=e-1;n<=e+1;n++)for(let e=t-1;e<=t+1;e++){let t=this.chunkMeshes.get(od(n,e));if(t)for(let e of t.meshes)r.push(e)}return this.cachedMeshKey=n,this.cachedNearbyMeshes=r,r}getCoordForHit(e,t){let n=sd(Math.floor(this.playerX)),r=sd(Math.floor(this.playerZ));for(let i=n-1;i<=n+1;i++)for(let n=r-1;n<=r+1;n++){let r=this.chunkMeshes.get(od(i,n))?.coords.get(e);if(r)return r[t]}}clearTorchLights(){for(let e of this.activeTorchLights)e.intensity=0}registerTorchLight(e,t,n){let r=od(sd(e),sd(n)),i=this.world.chunkTorches.get(r);i||(i=[],this.world.chunkTorches.set(r,i)),i.push({x:e+.5,y:t+.7,z:n+.5}),this.updateNearestTorchLights(!0)}unregisterTorchLight(e,t,n){let r=od(sd(e),sd(n)),i=this.world.chunkTorches.get(r);if(i){let r=e+.5,a=t+.7,o=n+.5,s=i.findIndex(e=>Math.abs(e.x-r)<.1&&Math.abs(e.y-a)<.1&&Math.abs(e.z-o)<.1);s>=0&&i.splice(s,1)}this.updateNearestTorchLights(!0)}updateNearestTorchLights(e=!1){let t=performance.now();if(!e&&t-this.lastTorchUpdateAt<350)return;this.lastTorchUpdateAt=t;let n=sd(Math.floor(this.playerX)),r=sd(Math.floor(this.playerZ)),i=[];for(let e=n-1;e<=n+1;e++)for(let t=r-1;t<=r+1;t++){let n=this.world.chunkTorches.get(od(e,t));if(n)for(let e of n){let t=e.x-this.playerX,n=e.y-(this.playerY+1),r=e.z-this.playerZ,a=t*t+n*n+r*r;a<=1024&&i.push({x:e.x,y:e.y,z:e.z,dist2:a})}}i.sort((e,t)=>e.dist2-t.dist2);let a=Math.min(this.activeTorchLights.length,i.length);for(let e=0;e<this.activeTorchLights.length;e++){let t=this.activeTorchLights[e];e<a?(t.position.set(i[e].x,i[e].y,i[e].z),t.intensity=4.2):t.intensity=0}}spawnAnimals(){let e={chicken:{speed:.36,sound:`Gıt gıt! 🐔`,factory:md},cow:{speed:.28,sound:`Möö! 🐄`,factory:gd},sheep:{speed:.3,sound:`Mee! 🐑`,factory:_d},pig:{speed:.3,sound:`Oink! 🐷`,factory:vd},dog:{speed:.68,sound:`Hav hav! 🐶`,factory:yd},cat:{speed:.45,sound:`Miyav! 🐱`,factory:bd},panda:{speed:.26,sound:`Mırıl mırıl! 🐼`,factory:Od}},t=performance.now();for(let n=0;n<this.world.animalSpawns.length;n++){let r=this.world.animalSpawns[n],i=e[r.kind],a=i.factory();a.position.set(r.x,r.y,r.z),a.visible=this.isPlaying,a.userData={entityType:`animal`,index:n},this.scene.add(a),this.animals.push({kind:r.kind,mesh:a,x:r.x,y:r.y,z:r.z,vy:0,yaw:Math.random()*Math.PI*2,speed:i.speed,hp:10,maxHp:10,soundText:i.sound,isIdle:n%2==0,nextDecisionAt:t+800+n*250,nextEggAt:t+18e3+n*3e3})}}spawnVillagersAndGolem(){let e=performance.now();for(let t=0;t<this.world.villagerSpawns.length;t++){let n=this.world.villagerSpawns[t],r=Ed();r.position.set(n.x,n.y,n.z),r.visible=this.isPlaying,r.userData={entityType:`villager`,index:t},this.scene.add(r),this.villagers.push({mesh:r,x:n.x,y:n.y,z:n.z,vy:0,yaw:Math.random()*Math.PI*2,hp:4,isIdle:!1,nextDecisionAt:e+1200+t*400})}let t=Dd(),n=this.world.golemSpawn;t.position.set(n.x,n.y,n.z),t.visible=this.isPlaying,t.userData={...t.userData,entityType:`golem`},this.scene.add(t),this.golem={mesh:t,x:n.x,y:n.y,z:n.z,vy:0,yaw:0,hp:10,maxHp:10,active:!0,respawnAt:0,angryAtPlayerUntil:0,nextAttackAt:0,nextDecisionAt:e+1500}}setPlayerCharacter(e,t=!0){this.selectedChar=e;let n=this.steveMesh.position.clone(),r=this.steveMesh.rotation.y,i=this.steveMesh.visible;this.scene.remove(this.steveMesh),this.steveMesh=pd(e,!0),this.steveMesh.position.copy(n),this.steveMesh.rotation.y=r,this.steveMesh.visible=i,this.scene.add(this.steveMesh),this.updateSteveHeldTool();for(let t of[this.charPickerEl,this.settingsCharPickerEl])t.querySelectorAll(`.char-btn`).forEach(t=>{t.classList.toggle(`active`,t.dataset.char===e)});if(t){let t=dd.find(t=>t.id===e);t&&this.showToast(`${t.emoji} Karakter seçildi: ${t.name}!`)}}setGameVersion(e,t=!0){this.selectedVersion=e,this.versionSelectEl.value=e,this.settingsVersionSelectEl.value=e,this.brandEl.textContent=e===`v3.0`?`Fun-Craft`:`Fun-Craft ${e}`,t&&this.showToast(`🎮 Oyun Sürümü seçildi: ${e}`)}setChatOpen(e,t=!1){this.chatOpen=e,this.chatWrapEl.classList.toggle(`hidden`,!this.isPlaying||!this.chatOpen),e&&t?this.chatInputEl.focus():e||this.chatInputEl.blur()}spawnMonsters(){let e={zombie:xd,skeleton:Sd,spider:Cd,cave_spider:kd,creeper:wd,enderman:Ad,blaze:Md,warden:Nd},t=performance.now();for(let n=0;n<this.world.monsterSpawns.length;n++){let r=this.world.monsterSpawns[n],i=e[r.kind]();i.position.set(r.x,r.y,r.z),i.visible=this.isPlaying,i.userData={...i.userData,entityType:`monster`,index:n},this.scene.add(i);let a=r.kind===`warden`?500:r.kind===`enderman`?14:r.kind===`blaze`?10:r.kind===`cave_spider`?6:8;this.monsters.push({kind:r.kind,mesh:i,x:r.x,y:r.y,z:r.z,vy:0,yaw:Math.random()*Math.PI*2,hp:a,maxHp:a,homeX:r.x,homeY:r.y,homeZ:r.z,active:!0,respawnAt:0,nextDecisionAt:t+900,nextAttackAt:t+2e3,fuseTimer:0,nextBurnTickAt:t+1e3,provokedUntil:0,nextTeleportAt:t+3500+Math.random()*4e3,underground:r.y<10})}}initEnderDragon(){let e=jd();e.position.set(0,20,-14),e.visible=this.dimension===`end`,this.scene.add(e),this.enderDragon={mesh:e,active:!0,hp:100,maxHp:100,angle:0,swoopPhase:0,x:0,y:20,z:-14,nextAttackAt:0},this.updateDragonBar()}updateDragonBar(){if(!this.enderDragon||!this.enderDragon.active||this.dimension!==`end`||!this.isPlaying){this.dragonBarWrap.classList.add(`hidden`);return}this.dragonBarWrap.classList.remove(`hidden`),this.dragonBarWrap.style.borderColor=`#a855f7`,this.dragonBarLabel.textContent=`🐉 Ender Ejderhası`;let e=Math.max(0,Math.min(100,this.enderDragon.hp/this.enderDragon.maxHp*100));this.dragonBarFill.style.width=`${e}%`,this.dragonBarFill.style.background=`linear-gradient(90deg, #9333ea, #e879f9)`}buildHotbarUI(){this.hotbarEl.innerHTML=``,this.hotbarSlotEls=[],this.hotbarImgEls=[],this.hotbarCountEls=[],this.hotbarBlocks.forEach((e,t)=>{let n=document.createElement(`div`);n.className=`hotbar-slot`;let r=document.createElement(`img`);r.src=this.textures.iconDataUrls.get(e)??``,r.alt=Ml(e)?.name??``;let i=document.createElement(`span`);i.className=`slot-count`,i.textContent=`${this.inventory.get(e)??0}`,n.append(r,i),n.addEventListener(`click`,e=>{e.stopPropagation(),this.selectedHotbarIdx=t,this.refreshHUD()}),this.hotbarEl.appendChild(n),this.hotbarSlotEls.push(n),this.hotbarImgEls.push(r),this.hotbarCountEls.push(i)});let e=document.createElement(`button`);e.id=`btn-inv-more`,e.className=`hotbar-more-btn`,e.innerHTML=`<span class="dot"></span><span class="dot"></span><span class="dot"></span>`,e.title=`Eşyalar, Kılıçlar, Yatak & Madenler (I)`,e.addEventListener(`click`,t=>{t.stopPropagation(),e.blur(),this.openInventoryModal()}),this.hotbarEl.appendChild(e)}refreshHUD(){this.hotbarSlotEls.forEach((e,t)=>{e.classList.toggle(`active`,t===this.selectedHotbarIdx);let n=this.hotbarBlocks[t],r=this.inventory.get(n)??0;this.hotbarImgEls[t].style.visibility=r>0?`visible`:`hidden`,this.hotbarCountEls[t].textContent=r>0?`${r}`:``});let e=this.hotbarBlocks[this.selectedHotbarIdx],t=this.inventory.get(e)??0,n=this.getCurrentBiomeName();this.selectedNameEl.textContent=`${n} • ${t>0?Ml(e)?.name??``:`Boş`}`;let r=Math.max(0,Math.min(Pd,Math.ceil(this.hp)));this.statHeartsEl.textContent=this.isImmortal?`💖`.repeat(Pd)+` ✨`:`❤️`.repeat(r)+`🖤`.repeat(Pd-r);let i=Math.max(0,Math.min(Fd,Math.floor(this.hunger)));this.statHungerEl.textContent=`🍗`.repeat(i)+`🦴`.repeat(Fd-i);let a=this.headUnderwater||this.oxygen<Id;if(this.statOxygenEl.classList.toggle(`hidden`,!a),a){let e=Math.ceil(this.oxygen/2);this.statOxygenEl.textContent=`🫧`.repeat(Math.max(0,e))+`○`.repeat(Math.max(0,5-e))}this.updateDragonBar();let o=this.hasSledgehammer?`🔨 Süper Balyoz`:this.activeSword===`none`?this.pickaxeTier===4?`⛏️ Elmas Kazma`:this.pickaxeTier===3?`⛏️ Demir Kazma`:this.pickaxeTier===2?`⛏️ Taş Kazma`:this.pickaxeTier===1?`⛏️ Tahta Kazma`:`✋ El`:{none:``,wood:`⚔️ Tahta Kılıç`,stone:`⚔️ Taş Kılıç`,iron:`⚔️ Demir Kılıç`,gold:`⚔️ Altın Kılıç`,diamond:`⚔️ Elmas Kılıç`}[this.activeSword];this.statToolEl.textContent=o,this.updateSteveHeldTool(),this.statFoodEl.textContent=`🍎 ${this.applesCollected+this.omeletsCollected}`,this.statEggsEl.textContent=`🥚 ${this.eggsCollected}`,this.statDiamondsEl.textContent=`💎 ${this.inventory.get(Y.DIAMOND_ORE)??0}`,this.btnMode.textContent=this.placeMode?this.lang===`tr`?`🧱 Blok Koy (F)`:`🧱 Place (F)`:this.lang===`tr`?`🔨 Kır / Savaş (F)`:`🔨 Break / Fight (F)`;let s={back:this.lang===`tr`?`👁️ Arka Açı (V)`:`👁️ Back (V)`,side:this.lang===`tr`?`👁️ Yan Açı (V)`:`👁️ Side (V)`,first:this.lang===`tr`?`👁️ 1. Şahıs (V)`:`👁️ 1st Person (V)`};this.btnCam.textContent=s[this.camMode],this.btnMap.textContent=`🗺️ Harita (M)`,this.brandEl.textContent=this.selectedVersion===`v3.0`?`Fun-Craft`:`Fun-Craft ${this.selectedVersion}`,this.minimapWrap.classList.toggle(`hidden`,!this.isPlaying),this.lootFeedEl.classList.toggle(`hidden`,!this.isPlaying),this.chatWrapEl.classList.toggle(`hidden`,!this.isPlaying||!this.chatOpen),this.crosshairEl.classList.toggle(`hidden`,!this.isPlaying||this.camMode!==`first`)}updateSteveHeldTool(){let e=this.steveMesh.userData.tools;if(!e)return;e.sledgehammerMesh.visible=this.hasSledgehammer;let t=this.hasSledgehammer?`none`:this.activeSword;e.woodSwordMesh.visible=t===`wood`,e.stoneSwordMesh.visible=t===`stone`,e.ironSwordMesh.visible=t===`iron`,e.goldSwordMesh.visible=t===`gold`,e.diamondSwordMesh.visible=t===`diamond`;let n=!this.hasSledgehammer&&t===`none`;e.diamondPickaxeMesh.visible=n&&this.pickaxeTier===4,e.ironPickaxeMesh.visible=n&&this.pickaxeTier===3,e.stonePickaxeMesh.visible=n&&this.pickaxeTier===2,e.woodenPickaxeMesh.visible=n&&this.pickaxeTier===1}getCurrentBiomeName(){if(this.dimension===`nether`)return`🔥 Nether`;if(this.dimension===`end`)return`🌌 End`;if(this.playerY<10.5)return this.lang===`au`?`⛏️ Outback Mine`:this.lang===`en`?`⛏️ Mine`:`⛏️ Maden`;let e=this.world.getBiomeAt(Math.floor(this.playerX),Math.floor(this.playerZ));return this.lang===`au`?{sea:`🌊 Coral Sea`,desert:`🏜️ Outback Desert`,snow:`❄️ Snowy Peaks`,pine:`🌲 Bush Pine`,bamboo:`🎋 Bamboo Creek`,meadow:`🌿 Bush Meadow`}[e]??`🌿 Bush Meadow`:this.lang===`en`?{sea:`🌊 Sea`,desert:`🏜️ Desert`,snow:`❄️ Snow`,pine:`🌲 Pine Forest`,bamboo:`🎋 Bamboo Forest`,meadow:`🌿 Meadow`}[e]??`🌿 Meadow`:{sea:`🌊 Deniz Bölgesi`,desert:`🏜️ Çöl Bölgesi`,snow:`❄️ Kar Bölgesi`,pine:`🌲 Çam Bölgesi`,bamboo:`🎋 Bambu Bölgesi`,meadow:`🌿 Çayır`}[e]??`🌿 Çayır`}canBreakWithCurrentTool(e){if(e===Y.BEDROCK||e===Y.NETHER_PORTAL||e===Y.END_PORTAL||e===Y.END_PORTAL_FRAME||e===Y.END_PORTAL_FRAME_FILLED||e===Y.WATER||e===Y.LAVA)return!1;if(this.isImmortal||this.hasSledgehammer)return!0;let t=this.activeSword===`none`?this.pickaxeTier:0;return e===Y.STONE||e===Y.COAL_ORE||e===Y.NETHERRACK||e===Y.END_STONE||e===Y.BRICK||e===Y.CONCRETE||e===Y.LANTERN?t>=1:e===Y.IRON_ORE||e===Y.COPPER_ORE||e===Y.LAPIS_ORE||e===Y.IRON_SHEET?t>=2:e===Y.GOLD_ORE||e===Y.DIAMOND_ORE||e===Y.EMERALD_ORE||e===Y.GOLD_BLOCK?t>=3:e!==Y.OBSIDIAN||t>=4}switchDimension(e,t){this.portalCooldownUntil=e+3500;let n=this.dimension;n===`overworld`&&t!==`overworld`&&(this.overworldReturnPos={x:this.playerX,y:this.playerY+.5,z:this.playerZ-2.2});let r=!1;n===`end`&&t!==`end`&&this.dragonEggUnclaimed&&(this.endWorld.set(this.dragonEggPos.x,this.dragonEggPos.y,this.dragonEggPos.z,Y.EMPTY),this.dragonEggUnclaimed=!1,r=!0),this.dimension=t,this.world=t===`nether`?this.netherWorld:t===`end`?this.endWorld:this.overworld,this.minimapDirty=!0,this.lastMinimapX=NaN,this.lastMinimapZ=NaN,this.clearAllChunkMeshes(),this.clearTorchLights();for(let e of this.monsters)this.scene.remove(e.mesh);this.monsters.length=0;for(let e of this.arrows)this.scene.remove(e.mesh);this.arrows.length=0;for(let e of this.eggs)this.scene.remove(e.mesh);this.eggs.length=0;let i=this.dimension===`overworld`;for(let e of this.animals)e.mesh.visible=i;for(let e of this.villagers)e.mesh.visible=i;this.golem&&(this.golem.mesh.visible=i);for(let e of this.clouds)e.visible=i;(r||this.enderDragon&&!this.enderDragon.active&&!this.dragonEggUnclaimed&&this.dragonRespawnAt>0&&Date.now()>=this.dragonRespawnAt)&&this.respawnEnderDragon(!1),this.enderDragon&&(this.enderDragon.mesh.visible=this.dimension===`end`&&this.enderDragon.active),t===`nether`?(this.rainGroup.visible=!1,this.playerX=this.netherWorld.spawnPos.x,this.playerY=this.netherWorld.spawnPos.y,this.playerZ=this.netherWorld.spawnPos.z,this.showToast(`🔥 NADİR NETHER PORTALI! Nether dünyasına geçtin!`)):t===`end`?(this.rainGroup.visible=!1,this.playerX=this.endWorld.spawnPos.x,this.playerY=this.endWorld.spawnPos.y,this.playerZ=this.endWorld.spawnPos.z,this.showToast(this.enderDragon?.active?`🌌 END PORTALI! Gizemli End dünyasına geçtin!`:`🌌 End dünyasına döndün! Ejderha daha sonra yeniden doğacak.`)):(this.playerX=this.overworldReturnPos.x,this.playerY=this.overworldReturnPos.y,this.playerZ=this.overworldReturnPos.z,this.applyPrecipitationVisuals(),this.statWeatherEl.textContent=this.weatherState===`snow`?`🌨️ Kar & Kış`:this.weatherState===`rain`?`🌧️ Yağmurlu`:`🌤️ Açık`,this.showToast(r?`🐉 Ejderha Yumurtasını almadan gittin! Ender Ejderhası End’de tekrar doğdu!`:`🌿 Ana dünyaya geri döndün!`)),this.playerVy=0,this.jumpsUsed=0,this.isFlying=!1,this.syncChunks(25),this.updateNearestTorchLights(!0),this.spawnMonsters(),Zl(),this.refreshHUD()}startGame(){document.activeElement?.blur(),this.loadWorld(this.seedInput.value),this.isPlaying=!0,this.camYaw=Math.PI,this.camPitch=.14,this.setChatOpen(!1),this.menuOverlay.classList.add(`hidden`),this.hudTop.classList.remove(`hidden`),this.hotbarWrap.classList.remove(`hidden`),this.minimapWrap.classList.remove(`hidden`),this.refreshHUD(),this.renderMinimap(),this.showToast(this.isSecretGodMode?`👑 1223 AKTİF! Ölümsüzsün, 2×Space ile Uçabilir ve Hayvanları Tekte Yenebilirsin!`:this.isCreative?`✨ YARATICILIK MODU! Ölümsüzsün ve 2×Space ile Uçabilirsin!`:this.isHardcore?`💀 HARDCORE BAŞLADI! Ölürsen yeniden doğamazsın! Önce ağaçtan Odun kır!`:`🌿 Geniş dünyada hoş geldin! Ağaçtan odun kır veya ••• ile tariflere bak!`)}respawnPlayer(){if(document.activeElement?.blur(),this.isHardcore){this.deathOverlay.classList.add(`hidden`),this.hudTop.classList.add(`hidden`),this.hotbarWrap.classList.add(`hidden`),this.minimapWrap.classList.add(`hidden`),this.lootFeedEl.classList.add(`hidden`),this.chatWrapEl.classList.add(`hidden`),this.settingsModal.classList.add(`hidden`),this.isPlaying=!1,this.menuOverlay.classList.remove(`hidden`),this.loadWorld(`HARDCORE-${Math.floor(100+Math.random()*900)}`);return}this.isDead=!1,this.pointerDown=!1,this.holdProgress=0,this.holdConsumed=!1,this.holdTargetKey=``,this.holdBarWrap.classList.add(`hidden`),this.lootFeedEl.innerHTML=``,this.chatMessagesEl.innerHTML=``,this.chatOpen=!1,this.isFlying=!1,this.jumpsUsed=0,this.hp=Pd,this.hunger=Fd,this.oxygen=Id,this.oxygenDrainAcc=0,this.drownTickAcc=0,this.inWater=!1,this.headUnderwater=!1,this.swimTilt=0,this.underwaterTintEl.className=`hidden`;let e=this.dimension!==`overworld`;if(this.dimension=`overworld`,this.world=this.overworld,this.portalCooldownUntil=performance.now()+2500,this.playerX=this.overworld.spawnPos.x,this.playerY=this.overworld.spawnPos.y,this.playerZ=this.overworld.spawnPos.z,this.playerVy=0,this.jumpsUsed=0,this.isFlying=!1,this.minimapDirty=!0,this.lastMinimapX=NaN,this.lastMinimapZ=NaN,e){this.clearAllChunkMeshes(),this.clearTorchLights();for(let e of this.monsters)this.scene.remove(e.mesh);this.monsters.length=0;for(let e of this.arrows)this.scene.remove(e.mesh);this.arrows.length=0;for(let e of this.eggs)this.scene.remove(e.mesh);this.eggs.length=0;for(let e of this.animals)e.mesh.visible=!0;for(let e of this.villagers)e.mesh.visible=!0;this.golem&&(this.golem.mesh.visible=this.golem.active);for(let e of this.clouds)e.visible=!0;this.enderDragon&&(this.enderDragon.mesh.visible=!1),this.applyPrecipitationVisuals(),this.statWeatherEl.textContent=this.weatherState===`snow`?`🌨️ Kar & Kış`:this.weatherState===`rain`?`🌧️ Yağmurlu`:`🌤️ Açık`,this.syncChunks(25),this.updateNearestTorchLights(!0),this.spawnMonsters()}else this.syncChunks(25),this.updateNearestTorchLights(!0);this.invulnerableUntil=performance.now()+2500,this.deathOverlay.classList.add(`hidden`),this.refreshHUD(),this.renderMinimap(),this.showToast(`🌿 Ana dünyada yeniden doğdun!`)}damagePlayer(e,t,n=!1){if(this.isImmortal||this.isDead||!this.isPlaying||performance.now()<this.invulnerableUntil)return;this.invulnerableUntil=performance.now()+850;let r=this.isHardcore?e+1:e;this.hp=Math.max(0,this.hp-r),n||Xl(),this.refreshHUD(),this.hp<=0?(this.isDead=!0,this.pointerDown=!1,this.holdProgress=0,this.holdTargetKey=``,this.holdBarWrap.classList.add(`hidden`),this.deathTitleEl.textContent=this.isHardcore?`💀 HARDCORE BİTTİ!`:`💀 ÖLDÜN!`,this.deathReasonEl.textContent=this.isHardcore?`${t} Hardcore modda yeniden doğulamazsın!`:t,this.btnRespawn.textContent=this.isHardcore?`🌍 Yeni Dünya Başlat`:`🔄 Yeniden Doğ`,this.deathOverlay.classList.remove(`hidden`)):this.showToast(`${t} (-${r} ❤️)`)}eatFood(){this.hunger>=Fd&&this.hp>=Pd?this.showToast(`Karnın da canın da tamamen dolu!`):this.omeletsCollected>0?(--this.omeletsCollected,this.hunger=Math.min(Fd,this.hunger+4),this.hp=Math.min(Pd,this.hp+4),Gl(),this.refreshHUD(),this.showToast(`🍳 Omlet yedin! (+4 ❤️ ve +4 🍗)`)):this.applesCollected>0?(--this.applesCollected,this.hunger=Math.min(Fd,this.hunger+2),this.hp=Math.min(Pd,this.hp+2),Gl(),this.refreshHUD(),this.showToast(`🍎 Elma yedin! (+2 ❤️ ve +2 🍗)`)):this.eggsCollected>0?(--this.eggsCollected,this.hunger=Math.min(Fd,this.hunger+2),this.hp=Math.min(Pd,this.hp+1),Gl(),this.refreshHUD(),this.showToast(`🥚 Yumurta yedin! (+1 ❤️ ve +2 🍗)`)):this.showToast(`Yemeğin yok! Ağaç yaprağından Elma veya tavuktan Yumurta topla!`)}openCraftingModal(e){this.modalOpen=!0,this.chestModal.classList.add(`hidden`),this.invModal.classList.add(`hidden`),this.settingsModal.classList.add(`hidden`),this.craftModal.classList.remove(`hidden`),this.craftTitleEl.textContent=e?`⚒️ Çalışma Masası (9 Blokluk Üretim Alanı)`:`⚒️ 9 Blokluk Üretim Alanı`,this.renderCraftGrid(e)}evaluateCraftPad(){let e=this.craftPad.length;if(e===0)return null;let t=e=>this.craftPad.filter(t=>t===e).length,n=t(Y.WOOD)>0,r=t(Y.PLANKS)>0,i=t(Y.STONE)+t(Y.CONCRETE)>0,a=t(Y.SAND)>0,o=t(Y.DIAMOND_ORE)>0,s=t(Y.BLAZE_ROD)>0,c=t(Y.ENDER_PEARL)>0;return e===1?n?{label:`🪵 4 Tahta Blok`,apply:()=>this.addInv(Y.PLANKS,4)}:t(Y.BAMBOO)===1?{label:`🍬 1 Şeker (Bambu)`,apply:()=>this.addInv(Y.SUGAR,1)}:i?{label:`🔩 2 Demir Sac`,apply:()=>this.addInv(Y.IRON_SHEET,2)}:{label:`🔥 2 Meşale`,apply:()=>this.addInv(Y.TORCH,2)}:e===2?t(Y.SUGAR)===2?{label:`📄 1 Kağıt (2 Şeker)`,apply:()=>this.addInv(Y.PAPER,1)}:s&&c?{label:`👁️ 2 End Gözü (Blaze + İnci)`,apply:()=>{this.addInv(Y.EYE_OF_ENDER,2);let e=this.hotbarBlocks.indexOf(Y.EYE_OF_ENDER);e>=0?this.selectedHotbarIdx=e:(this.hotbarBlocks[this.selectedHotbarIdx]=Y.EYE_OF_ENDER,this.buildHotbarUI())}}:r&&o?{label:`⚔️ Elmas Kılıç`,apply:()=>{this.unlockedDiamondSword=!0,this.activeSword=`diamond`,this.hasSledgehammer=!1}}:r&&t(Y.GOLD_ORE)>0?{label:`⚔️ Altın Kılıç`,apply:()=>{this.unlockedGoldSword=!0,this.activeSword=`gold`,this.hasSledgehammer=!1}}:r&&t(Y.IRON_ORE)+t(Y.IRON_INGOT)>0?{label:`⚔️ Demir Kılıç`,apply:()=>{this.unlockedIronSword=!0,this.activeSword=`iron`,this.hasSledgehammer=!1}}:r&&i?{label:`⚔️ Taş Kılıç`,apply:()=>{this.unlockedStoneSword=!0,this.activeSword=`stone`,this.hasSledgehammer=!1}}:n&&r?{label:`⚔️ Tahta Kılıç`,apply:()=>{this.unlockedWoodSword=!0,this.activeSword=`wood`,this.hasSledgehammer=!1}}:t(Y.PLANKS)===2?{label:`⛏️ Tahta Kazma`,apply:()=>{this.unlockedPickaxeTier=Math.max(this.unlockedPickaxeTier,1),this.pickaxeTier=1,this.activeSword=`none`,this.hasSledgehammer=!1}}:t(Y.DIAMOND_ORE)===2?{label:`⛏️ Elmas Kazma`,apply:()=>{this.unlockedPickaxeTier=4,this.pickaxeTier=4,this.activeSword=`none`,this.hasSledgehammer=!1}}:a&&i?{label:`🧱 4 Beton Blok`,apply:()=>{this.addInv(Y.CONCRETE,4),this.selectedHotbarIdx=Al.indexOf(Y.CONCRETE)}}:t(Y.TORCH)>0&&t(Y.IRON_ORE)+t(Y.IRON_SHEET)+t(Y.IRON_INGOT)>0?{label:`🏮 Fener`,apply:()=>{this.addInv(Y.LANTERN,1)}}:t(Y.GOLD_ORE)===2?{label:`🟨 Altın Blok`,apply:()=>{this.addInv(Y.GOLD_BLOCK,1)}}:{label:`⛏️ Tahta Kazma (2 Blok Özel)`,apply:()=>{this.unlockedPickaxeTier=Math.max(this.unlockedPickaxeTier,1),this.pickaxeTier=Math.max(this.pickaxeTier,1),this.activeSword=`none`}}:e===3?t(Y.PLANKS)===3?{label:`🛏️ Yatak`,apply:()=>{this.addInv(Y.BED,1)}}:t(Y.WOOD)===3?{label:`⚒️ Çalışma Masası (3 Kütük)`,apply:()=>{this.addInv(Y.CRAFTING_TABLE,1),this.selectedHotbarIdx=Al.indexOf(Y.CRAFTING_TABLE)}}:t(Y.DIAMOND_ORE)>=2?{label:`⛏️ Elmas Kazma (Obsidyen kırar!)`,apply:()=>{this.unlockedPickaxeTier=4,this.pickaxeTier=4,this.activeSword=`none`,this.hasSledgehammer=!1}}:t(Y.IRON_ORE)+t(Y.IRON_INGOT)>=2?{label:`⛏️ Demir Kazma (Elmas/Altın kırar!)`,apply:()=>{this.unlockedPickaxeTier=Math.max(this.unlockedPickaxeTier,3),this.pickaxeTier=Math.max(this.pickaxeTier,3),this.activeSword=`none`,this.hasSledgehammer=!1}}:t(Y.STONE)>=2||t(Y.CONCRETE)>=2?{label:`⛏️ Taş Kazma (Demir/Bakır kırar!)`,apply:()=>{this.unlockedPickaxeTier=Math.max(this.unlockedPickaxeTier,2),this.pickaxeTier=Math.max(this.pickaxeTier,2),this.activeSword=`none`}}:{label:`⚔️ Demir Kılıç + 4 Tahta`,apply:()=>{this.unlockedIronSword=!0,this.activeSword=`iron`,this.hasSledgehammer=!1,this.addInv(Y.PLANKS,4)}}:e===4?t(Y.PLANKS)===4?{label:`📚 Kitaplık`,apply:()=>{this.addInv(Y.BOOKSHELF,1)}}:{label:`📦 Sandık + 2 Beton`,apply:()=>{this.addInv(Y.CHEST,1),this.addInv(Y.CONCRETE,2),this.selectedHotbarIdx=Al.indexOf(Y.CHEST)}}:e===5?{label:`🔨 Süper Balyoz (5 Blok Sürprizi!)`,apply:()=>{this.hasSledgehammer=!0,this.activeSword=`none`,this.pickaxeTier=Math.max(this.pickaxeTier,2)}}:e===9&&t(Y.PAPER)===9?{label:`🗺️ Dünya Haritası (9 Kağıt)`,apply:()=>{this.addInv(Y.MAP,1),this.minimapWrap.classList.remove(`hidden`),this.renderMinimap(),this.showToast(`🗺️ Harita eşyası üretildi! Sağ altta harita daima açık (M ile büyüt)!`)}}:{label:e===9?`👑 9 Blok Kral Paketi (Balyoz + Elmas Kılıç)`:`🎁 Süper Karışım (Elmas Kılıç + 4 Demir Sac)`,apply:()=>{this.unlockedDiamondSword=!0,this.activeSword=`diamond`,e===9?(this.hasSledgehammer=!0,this.pickaxeTier=3,this.addInv(Y.PLANKS,4)):this.addInv(Y.IRON_SHEET,4)}}}ensureBlockInHotbar(e){if(this.hotbarBlocks.includes(e))return;let t=this.hotbarBlocks.findIndex(e=>(this.inventory.get(e)??0)<=0);t>=0&&(this.hotbarBlocks[t]=e,this.hotbarImgEls[t]&&(this.hotbarImgEls[t].src=this.textures.iconDataUrls.get(e)??``,this.hotbarImgEls[t].alt=Ml(e)?.name??``))}showLootGain(e,t,n=1,r){if(!this.isPlaying)return;let i=t>>16&255,a=t>>8&255,o=t&255,s=document.createElement(`div`);if(s.className=`loot-pill`,s.style.background=`linear-gradient(90deg, rgba(${i}, ${a}, ${o}, 0.34), rgba(15, 23, 42, 0.88))`,s.style.borderColor=`rgba(${i}, ${a}, ${o}, 0.9)`,s.style.boxShadow=`inset 4px 0 0 rgb(${i}, ${a}, ${o})`,r){let t=document.createElement(`img`);t.src=r,t.alt=e,s.appendChild(t)}let c=document.createElement(`span`);for(c.textContent=n>1?`+${n} ${e} kazandın!`:`${e} kazandın!`,s.appendChild(c),this.lootFeedEl.appendChild(s);this.lootFeedEl.children.length>5;)this.lootFeedEl.removeChild(this.lootFeedEl.firstElementChild);window.setTimeout(()=>s.classList.add(`loot-fade`),3100),window.setTimeout(()=>{s.parentNode===this.lootFeedEl&&this.lootFeedEl.removeChild(s)},3600)}addChatMessage(e,t=`system`){let n=document.createElement(`div`);for(n.className=`chat-line ${t}`,n.textContent=e,this.chatMessagesEl.appendChild(n);this.chatMessagesEl.children.length>24;)this.chatMessagesEl.removeChild(this.chatMessagesEl.firstElementChild);this.chatMessagesEl.scrollTop=this.chatMessagesEl.scrollHeight}handleChatSubmit(e){let t=e.trim();if(!t)return;let n=dd.find(e=>e.id===this.selectedChar)??dd[0];this.addChatMessage(`${n.emoji} ${n.name}: ${t}`,`player`);let r=t.toLowerCase();if(r.startsWith(`/`)){let[e,...t]=r.slice(1).split(/\s+/);if(e===`yardım`||e===`yardim`||e===`help`){this.addChatMessage(`🎮 Komutlar: /gündüz, /gece, /yağmur, /kar, /açık, /ev, /warden, /maden, /yaratıcılık, /normal, /can, /ver elmas`,`system`);return}if(e===`gündüz`||e===`gunduz`||e===`day`){this.dayTime=.18,this.addChatMessage(`☀️ Zaman gündüz yapıldı!`,`system`);return}if(e===`gece`||e===`night`){this.dayTime=.72,this.addChatMessage(`🌙 Zaman gece yapıldı!`,`system`);return}if(e===`yağmur`||e===`yagmur`||e===`rain`){this.dimension===`overworld`&&(this.weatherState=`rain`,this.season=`summer`,this.isRaining=!0,this.weatherCountdown=55,this.applyPrecipitationVisuals()),this.addChatMessage(`🌧️ Yağmur başladı!`,`system`);return}if(e===`kar`||e===`snow`){this.dimension===`overworld`&&(this.weatherState=`snow`,this.season=`winter`,this.isRaining=!1,this.weatherCountdown=55,this.applyPrecipitationVisuals()),this.addChatMessage(`🌨️ Kar yağışı ve kış başladı!`,`system`);return}if(e===`açık`||e===`acik`||e===`clear`){this.dimension===`overworld`&&(this.weatherState=`clear`,this.season=`summer`,this.isRaining=!1,this.weatherCountdown=110,this.applyPrecipitationVisuals()),this.addChatMessage(`🌤️ Hava açıldı!`,`system`);return}if(e===`ev`||e===`spawn`){this.playerX=this.world.spawnPos.x,this.playerY=this.world.spawnPos.y,this.playerZ=this.world.spawnPos.z,this.playerVy=0,this.jumpsUsed=0,this.renderMinimap(),this.addChatMessage(`🏠 Başlangıç noktasına ışınlandın!`,`system`);return}if(e===`warden`){let e=this.monsters.find(e=>e.kind===`warden`);e&&e.active?this.addChatMessage(`🌑 Warden yeraltında X:${Math.floor(e.x)}, Z:${Math.floor(e.z)} konumunda! Yüzey giriş merdiveni: X:-15, Z:18.`,`system`):this.addChatMessage(`🌑 Warden şu an yenilmiş durumda, birazdan yeraltı odasında yeniden doğacak!`,`system`);return}if(e===`maden`||e===`end`){this.addChatMessage(`⛏️ Maden girişi doğuda (X:20, Z:6)! Alt katta 12 gözlü End Portalı ve batıya giden Warden tüneli var.`,`system`);return}if(e===`yaratıcılık`||e===`yaraticilik`||e===`creative`){this.isCreative=!0,this.isHardcore=!1,this.refreshHUD(),this.addChatMessage(`✨ Yaratıcılık modu açıldı (Ölümsüzsün)!`,`system`);return}if(e===`normal`||e===`hayatta`||e===`survival`){this.isCreative=!1,this.refreshHUD(),this.addChatMessage(`🌿 Normal hayatta kalma moduna geçildi!`,`system`);return}if(e===`can`||e===`heal`){this.isImmortal?(this.hp=Pd,this.hunger=Fd,this.refreshHUD(),this.addChatMessage(`💖 Can ve açlık tamamen dolduruldu! (❤️ ${this.hp}/${Pd})`,`system`)):this.addChatMessage(`❤️ Can: ${this.hp}/${Pd} • 🍗 Açlık: ${this.hunger}/${Fd}`,`system`);return}if(e===`ver`||e===`give`){if(!this.isImmortal){this.addChatMessage(`🔒 Eşya verme komutu Yaratıcılık modunda (/yaratıcılık) çalışır!`,`system`);return}let e=t.join(` `),n=[[`elmas`,Y.DIAMOND_ORE],[`odun`,Y.WOOD],[`taş`,Y.STONE],[`tas`,Y.STONE],[`toprak`,Y.DIRT],[`obsidyen`,Y.OBSIDIAN],[`meşale`,Y.TORCH],[`mesale`,Y.TORCH],[`göz`,Y.EYE_OF_ENDER],[`goz`,Y.EYE_OF_ENDER],[`bambu`,Y.BAMBOO],[`altın`,Y.GOLD_ORE],[`altin`,Y.GOLD_ORE],[`demir`,Y.IRON_ORE]].find(([t])=>e.includes(t));n?(this.addInv(n[1],16),this.refreshHUD(),this.addChatMessage(`🎁 Çantana +16 ${Ml(n[1])?.name??`Eşya`} eklendi!`,`system`)):this.addChatMessage(`❓ Örnek: /ver elmas, /ver odun, /ver taş, /ver obsidyen, /ver göz`,`system`);return}this.addChatMessage(`❓ Bilinmeyen komut! Komutları görmek için /yardım yaz.`,`system`)}}addInv(e,t,n=!1){if(this.inventory.set(e,(this.inventory.get(e)??0)+t),t>0&&(this.ensureBlockInHotbar(e),!n&&this.isPlaying)){let n=Ml(e);n&&this.showLootGain(n.name,n.color,t,this.textures.iconDataUrls.get(e))}}returnCraftPadToBag(){for(let e of this.craftPad)this.addInv(e,1,!0);this.craftPad=[]}renderCraftGrid(e){this.craftListEl.innerHTML=``;let t=document.createElement(`div`);t.className=`craft-grid-box`;let n=document.createElement(`div`);n.className=`craft-grid-row`;let r=document.createElement(`div`);r.className=`craft-slots`;for(let t=0;t<9;t++){let n=document.createElement(`div`);n.className=`craft-slot`;let i=this.craftPad[t];if(i!==void 0){let r=document.createElement(`img`);r.src=this.textures.iconDataUrls.get(i)??``,r.title=`Geri almak için tıkla`,n.appendChild(r),n.addEventListener(`click`,()=>{this.craftPad.splice(t,1),this.addInv(i,1,!0),this.refreshHUD(),this.renderCraftGrid(e)})}r.appendChild(n)}let i=document.createElement(`div`);i.style.fontSize=`24px`,i.style.fontWeight=`900`,i.textContent=`➜`;let a=document.createElement(`div`);a.className=`craft-preview`;let o=this.evaluateCraftPad(),s=document.createElement(`div`);s.style.fontWeight=`800`,s.style.fontSize=`14px`,s.style.color=`#fef08a`,s.textContent=o?o.label:`Blok seçip 9’lu alana koy (2 blok = özel, 5 blok = Balyoz!)`;let c=document.createElement(`button`);c.className=`craft-action`,c.textContent=`✨ ÜRET (${this.craftPad.length}/9)`,c.disabled=!o,c.addEventListener(`click`,()=>{o&&(o.apply(),/Kazma|Kılıç|Balyoz/.test(o.label)&&this.showLootGain(o.label,3718648,1),this.craftPad=[],Zl(),this.refreshHUD(),this.renderCraftGrid(e),this.showToast(`🎉 Üretildi: ${o.label}`))}),a.append(s,c),n.append(r,i,a);let l=document.createElement(`div`);l.style.fontSize=`12px`,l.style.fontWeight=`700`,l.style.marginBottom=`6px`,l.textContent=`Çantandan blok seçip çalışma alanına ekle:`;let u=document.createElement(`div`);u.className=`craft-bag`;for(let t of kl){let n=this.inventory.get(t.id)??0;if(n<=0)continue;let r=document.createElement(`button`);r.className=`craft-bag-btn`;let i=document.createElement(`img`);i.src=this.textures.iconDataUrls.get(t.id)??``;let a=document.createElement(`span`);a.textContent=`${t.name} (${n})`,r.append(i,a),r.disabled=this.craftPad.length>=9,r.addEventListener(`click`,()=>{this.craftPad.length>=9||(this.addInv(t.id,-1),this.craftPad.push(t.id),this.refreshHUD(),this.renderCraftGrid(e))}),u.appendChild(r)}u.children.length===0&&this.craftPad.length===0&&(u.textContent=`Çantan boş! Önce dünyadan odun, taş, toprak veya kum kır.`),t.append(n,l,u),this.craftListEl.appendChild(t);let d=document.createElement(`div`);this.renderRecipeGuide(d,`craft`,e),this.craftListEl.appendChild(d)}renderRecipeGuide(e,t,n=!1){e.innerHTML=``;let r=document.createElement(`div`);if(r.className=`recipe-guide-box`,t===`inv`){let e=document.createElement(`button`);e.className=`recipe-open-craft-btn`,e.textContent=`⚒️ Çalışma Masasını Aç ve Üret (C)`,e.addEventListener(`click`,()=>{this.openCraftingModal(!1)}),r.appendChild(e)}else{let e=document.createElement(`div`);e.style.fontSize=`12px`,e.style.fontWeight=`800`,e.style.color=`#fef08a`,e.style.marginBottom=`6px`,e.textContent=`📖 Çalışma Masasında Neler Yapılır? (Tıklayıp malzemeyi koy):`,r.appendChild(e)}let i=document.createElement(`div`);i.className=`recipe-list`;let a=[{title:`🪵 4 Tahta`,formula:`1 Odun`,ingredients:[Y.WOOD]},{title:`⛏️ Tahta Kazma`,formula:`2 Tahta`,ingredients:[Y.PLANKS,Y.PLANKS]},{title:`⚔️ Tahta Kılıç`,formula:`1 Odun + 1 Tahta`,ingredients:[Y.WOOD,Y.PLANKS]},{title:`⚔️ Taş Kılıç`,formula:`1 Taş + 1 Tahta`,ingredients:[Y.STONE,Y.PLANKS]},{title:`⛏️ Taş Kazma`,formula:`2 Taş + 1 Tahta`,ingredients:[Y.STONE,Y.STONE,Y.PLANKS]},{title:`⚔️ Demir Kılıç`,formula:`1 Demir + 1 Tahta`,ingredients:[Y.IRON_ORE,Y.PLANKS]},{title:`⛏️ Demir Kazma`,formula:`2 Demir + 1 Tahta`,ingredients:[Y.IRON_ORE,Y.IRON_ORE,Y.PLANKS]},{title:`💎 Elmas Kazma`,formula:`2 Elmas`,ingredients:[Y.DIAMOND_ORE,Y.DIAMOND_ORE]},{title:`⚔️ Altın Kılıç`,formula:`1 Altın + 1 Tahta`,ingredients:[Y.GOLD_ORE,Y.PLANKS]},{title:`⚔️ Elmas Kılıç`,formula:`1 Elmas + 1 Tahta`,ingredients:[Y.DIAMOND_ORE,Y.PLANKS]},{title:`🛏️ Yatak`,formula:`3 Tahta`,ingredients:[Y.PLANKS,Y.PLANKS,Y.PLANKS]},{title:`⚒️ Çalışma Masası`,formula:`3 Kütük (Odun)`,ingredients:[Y.WOOD,Y.WOOD,Y.WOOD]},{title:`📚 Kitaplık`,formula:`4 Tahta`,ingredients:[Y.PLANKS,Y.PLANKS,Y.PLANKS,Y.PLANKS]},{title:`🍬 1 Şeker`,formula:`1 Bambu`,ingredients:[Y.BAMBOO]},{title:`📄 1 Kağıt`,formula:`2 Şeker`,ingredients:[Y.SUGAR,Y.SUGAR]},{title:`🗺️ Harita`,formula:`9 Kağıt`,ingredients:[Y.PAPER,Y.PAPER,Y.PAPER,Y.PAPER,Y.PAPER,Y.PAPER,Y.PAPER,Y.PAPER,Y.PAPER]},{title:`📦 Sandık`,formula:`4 Odun / 4 Blok`,ingredients:[Y.WOOD,Y.WOOD,Y.WOOD,Y.WOOD]},{title:`👁️ 2 End Gözü`,formula:`1 Blaze Çubuğu + 1 İnci`,ingredients:[Y.BLAZE_ROD,Y.ENDER_PEARL]},{title:`🧱 4 Beton`,formula:`1 Kum + 1 Taş`,ingredients:[Y.SAND,Y.STONE]},{title:`🔩 2 Demir Sac`,formula:`1 Taş`,ingredients:[Y.STONE]},{title:`🔥 2 Meşale`,formula:`1 Kömür / 1 Blok`,ingredients:[Y.COAL_ORE]},{title:`🏮 Fener`,formula:`1 Meşale + 1 Demir Sac`,ingredients:[Y.TORCH,Y.IRON_SHEET]},{title:`🟨 Altın Blok`,formula:`2 Altın`,ingredients:[Y.GOLD_ORE,Y.GOLD_ORE]},{title:`🔨 Süper Balyoz`,formula:`Herhangi 5 Blok`,ingredients:[]}];for(let e of a){let r=document.createElement(`button`);r.className=`recipe-row`,r.innerHTML=`<span>${e.title}</span><small>${e.formula}</small>`,r.addEventListener(`click`,()=>{if(t===`inv`){this.openCraftingModal(!1),this.showToast(`📖 Tarif: ${e.formula} ➜ ${e.title}`);return}if(e.ingredients.length===0){this.showToast(`🔨 Çantandan herhangi 5 bloğu çalışma alanına koyunca Süper Balyoz olur!`);return}this.returnCraftPadToBag();let r=new Map,i=[],a=!0;for(let t of e.ingredients){let e=r.get(t)??this.inventory.get(t)??0;if(e>0)r.set(t,e-1),i.push(t);else if(t===Y.IRON_ORE){let e=r.get(Y.IRON_INGOT)??this.inventory.get(Y.IRON_INGOT)??0;if(e>0)r.set(Y.IRON_INGOT,e-1),i.push(Y.IRON_INGOT);else{a=!1;break}}else{a=!1;break}}if(a){for(let e of i)this.addInv(e,-1),this.craftPad.push(e);this.refreshHUD(),this.renderCraftGrid(n)}else this.renderCraftGrid(n),this.showToast(`❗ Eksik malzeme! Gerekli: ${e.formula}`)}),i.appendChild(r)}r.appendChild(i),e.appendChild(r)}openChestModal(){this.modalOpen=!0,this.craftModal.classList.add(`hidden`),this.invModal.classList.add(`hidden`),this.chestModal.classList.remove(`hidden`),this.chestTitleEl.textContent=`📦 Sandık (Eşya Sakla / Al)`,this.renderChestItems()}renderChestItems(){this.chestListEl.innerHTML=``;for(let e of kl){if(!e.breakable)continue;let t=e.id,n=this.inventory.get(t)??0,r=this.chestStorage.get(t)??0;if(n===0&&r===0)continue;let i=document.createElement(`div`);i.className=`craft-row`;let a=document.createElement(`span`);a.textContent=`${e.name} — Çanta: ${n} | Sandık: ${r}`;let o=document.createElement(`div`);o.style.display=`flex`,o.style.gap=`6px`;let s=document.createElement(`button`);s.className=`craft-action`,s.textContent=`Koy (+1)`,s.disabled=n<=0,s.addEventListener(`click`,()=>{this.inventory.set(t,n-1),this.chestStorage.set(t,r+1),this.refreshHUD(),this.renderChestItems()});let c=document.createElement(`button`);c.className=`craft-action`,c.textContent=`Al (+1)`,c.disabled=r<=0,c.addEventListener(`click`,()=>{this.chestStorage.set(t,r-1),this.inventory.set(t,n+1),this.refreshHUD(),this.renderChestItems()}),o.append(s,c),i.append(a,o),this.chestListEl.appendChild(i)}if(this.chestListEl.children.length===0){let e=document.createElement(`div`);e.className=`craft-row`,e.textContent=`Sandık ve çanta şu an boş!`,this.chestListEl.appendChild(e)}}openInventoryModal(){this.modalOpen=!0,this.craftModal.classList.add(`hidden`),this.chestModal.classList.add(`hidden`),this.invModal.classList.remove(`hidden`),this.renderInventoryModal()}renderInventoryModal(){this.renderRecipeGuide(this.invRecipesEl,`inv`);let e=this.inventory.get(Y.WOOD)??0,t=this.inventory.get(Y.PLANKS)??0,n=(this.inventory.get(Y.STONE)??0)+(this.inventory.get(Y.CONCRETE)??0),r=this.inventory.get(Y.IRON_ORE)??0,i=this.inventory.get(Y.IRON_INGOT)??0,a=r+i,o=this.inventory.get(Y.GOLD_ORE)??0,s=this.inventory.get(Y.DIAMOND_ORE)??0;this.invToolsEl.innerHTML=``;let c=(e,t)=>{this.activeSword=e,this.hasSledgehammer=!1,this.refreshHUD(),this.renderInventoryModal(),this.showToast(`⚔️ ${t} eline alındı!`)},l=e=>{let t=e,n=Math.min(r,t);n>0&&(this.inventory.set(Y.IRON_ORE,r-n),t-=n),t>0&&this.inventory.set(Y.IRON_INGOT,Math.max(0,i-t))},u=[{name:`Tahta Kılıç`,status:this.unlockedWoodSword?`✅ Adet: 1 (Hazır)`:e>=1&&t>=1?`🔨 Üret (1 Odun + 1 Tahta)`:`🔒 Adet: 0 (1 Odun + 1 Tahta)`,icon:this.textures.toolIcons.woodSword,equipped:!this.hasSledgehammer&&this.activeSword===`wood`,onClick:()=>{this.unlockedWoodSword?c(`wood`,`Tahta Kılıç`):e>=1&&t>=1?(this.inventory.set(Y.WOOD,e-1),this.inventory.set(Y.PLANKS,t-1),this.unlockedWoodSword=!0,Zl(),this.showLootGain(`Tahta Kılıç`,0xcfa062,1,this.textures.toolIcons.woodSword),c(`wood`,`Tahta Kılıç`)):this.showToast(`Tahta Kılıç için 1 Odun + 1 Tahta toplayıp Çalışma Masasında (C) üret!`)}},{name:`Taş Kılıç`,status:this.unlockedStoneSword?`✅ Adet: 1 (Hazır)`:n>=1&&t>=1?`🔨 Üret (1 Taş + 1 Tahta)`:`🔒 Adet: 0 (1 Taş + 1 Tahta)`,icon:this.textures.toolIcons.stoneSword,equipped:!this.hasSledgehammer&&this.activeSword===`stone`,onClick:()=>{this.unlockedStoneSword?c(`stone`,`Taş Kılıç`):(this.inventory.get(Y.STONE)??0)>=1&&t>=1?(this.inventory.set(Y.STONE,(this.inventory.get(Y.STONE)??0)-1),this.inventory.set(Y.PLANKS,t-1),this.unlockedStoneSword=!0,Zl(),this.showLootGain(`Taş Kılıç`,9741240,1,this.textures.toolIcons.stoneSword),c(`stone`,`Taş Kılıç`)):this.showToast(`Taş Kılıç için 1 Taş + 1 Tahta toplayıp Çalışma Masasında (C) üret!`)}},{name:`Demir Kılıç`,status:this.unlockedIronSword?`✅ Adet: 1 (Güçlü Savaş)`:a>=1&&t>=1?`🔨 Üret (1 Demir + 1 Tahta)`:`🔒 Adet: 0 (1 Demir + 1 Tahta)`,icon:this.textures.toolIcons.ironSword,equipped:!this.hasSledgehammer&&this.activeSword===`iron`,onClick:()=>{this.unlockedIronSword?c(`iron`,`Demir Kılıç`):a>=1&&t>=1?(l(1),this.inventory.set(Y.PLANKS,t-1),this.unlockedIronSword=!0,Zl(),this.showLootGain(`Demir Kılıç`,0xf1f5f9,1,this.textures.toolIcons.ironSword),c(`iron`,`Demir Kılıç`)):this.showToast(`Demir Kılıç için 1 Demir + 1 Tahta toplayıp Çalışma Masasında (C) üret!`)}},{name:`Altın Kılıç`,status:this.unlockedGoldSword?`✅ Adet: 1 (Parlak Kılıç)`:o>=1&&t>=1?`🔨 Üret (1 Altın + 1 Tahta)`:`🔒 Adet: 0 (1 Altın + 1 Tahta)`,icon:this.textures.toolIcons.goldSword,equipped:!this.hasSledgehammer&&this.activeSword===`gold`,onClick:()=>{this.unlockedGoldSword?c(`gold`,`Altın Kılıç`):o>=1&&t>=1?(this.inventory.set(Y.GOLD_ORE,o-1),this.inventory.set(Y.PLANKS,t-1),this.unlockedGoldSword=!0,Zl(),this.showLootGain(`Altın Kılıç`,0xfacc15,1,this.textures.toolIcons.goldSword),c(`gold`,`Altın Kılıç`)):this.showToast(`Altın Kılıç için 1 Altın + 1 Tahta toplayıp Çalışma Masasında (C) üret!`)}},{name:`Elmas Kılıç`,status:this.unlockedDiamondSword?`✅ Adet: 1 (En Güçlü)`:s>=1&&t>=1?`🔨 Üret (1 Elmas + 1 Tahta)`:`🔒 Adet: 0 (1 Elmas + 1 Tahta)`,icon:this.textures.toolIcons.diamondSword,equipped:!this.hasSledgehammer&&this.activeSword===`diamond`,onClick:()=>{this.unlockedDiamondSword?c(`diamond`,`Elmas Kılıç`):s>=1&&t>=1?(this.inventory.set(Y.DIAMOND_ORE,s-1),this.inventory.set(Y.PLANKS,t-1),this.unlockedDiamondSword=!0,Zl(),this.showLootGain(`Elmas Kılıç`,2282478,1,this.textures.toolIcons.diamondSword),c(`diamond`,`Elmas Kılıç`)):this.showToast(`Elmas Kılıç için madenden 1 Elmas + 1 Tahta topla!`)}},{name:`Tahta Kazma`,status:this.unlockedPickaxeTier>=1?`✅ Adet: 1 (Taş/Kömür/Nether)`:t>=2?`🔨 Üret (2 Tahta)`:`🔒 Adet: 0 (2 Tahta)`,icon:this.textures.toolIcons.woodenPickaxe,equipped:!this.hasSledgehammer&&this.activeSword===`none`&&this.pickaxeTier===1,onClick:()=>{this.unlockedPickaxeTier>=1?(this.pickaxeTier=1,this.activeSword=`none`,this.hasSledgehammer=!1,this.refreshHUD(),this.renderInventoryModal(),this.showToast(`⛏️ Tahta Kazma eline alındı!`)):t>=2?(this.inventory.set(Y.PLANKS,t-2),this.unlockedPickaxeTier=Math.max(this.unlockedPickaxeTier,1),this.pickaxeTier=1,this.activeSword=`none`,this.hasSledgehammer=!1,Zl(),this.showLootGain(`Tahta Kazma`,0xcfa062,1,this.textures.toolIcons.woodenPickaxe),this.refreshHUD(),this.renderInventoryModal(),this.showToast(`⛏️ Tahta Kazma üretildi ve Steve’in eline verildi!`)):this.showToast(`Tahta Kazma için en az 2 Tahta topla (Ağaç kır -> C)!`)}},{name:`Taş Kazma`,status:this.unlockedPickaxeTier>=2?`✅ Adet: 1 (Demir/Bakır/Lapis)`:n>=2&&t>=1?`🔨 Üret (2 Taş + 1 Tahta)`:`🔒 Adet: 0 (2 Taş + 1 Tahta)`,icon:this.textures.toolIcons.stonePickaxe,equipped:!this.hasSledgehammer&&this.activeSword===`none`&&this.pickaxeTier===2,onClick:()=>{if(this.unlockedPickaxeTier>=2)this.pickaxeTier=2,this.activeSword=`none`,this.hasSledgehammer=!1,this.refreshHUD(),this.renderInventoryModal(),this.showToast(`⛏️ Taş Kazma eline alındı!`);else if(n>=2&&t>=1){let e=this.inventory.get(Y.STONE)??0;if(e>=2)this.inventory.set(Y.STONE,e-2);else{let t=2-e;this.inventory.set(Y.STONE,0),this.inventory.set(Y.CONCRETE,Math.max(0,(this.inventory.get(Y.CONCRETE)??0)-t))}this.inventory.set(Y.PLANKS,t-1),this.unlockedPickaxeTier=Math.max(this.unlockedPickaxeTier,2),this.pickaxeTier=2,this.activeSword=`none`,this.hasSledgehammer=!1,Zl(),this.showLootGain(`Taş Kazma`,9741240,1,this.textures.toolIcons.stonePickaxe),this.refreshHUD(),this.renderInventoryModal(),this.showToast(`⛏️ Taş Kazma üretildi! Artık Demir ve Bakır kazabilirsin!`)}else this.showToast(`Taş Kazma için 2 Taş + 1 Tahta topla (veya C ile üret)!`)}},{name:`Demir Kazma`,status:this.unlockedPickaxeTier>=3?`✅ Adet: 1 (Elmas/Altın/Zümrüt)`:a>=2?`🔨 Üret (2 Demir)`:`🔒 Adet: 0 (2 Demir)`,icon:this.textures.toolIcons.ironPickaxe,equipped:!this.hasSledgehammer&&this.activeSword===`none`&&this.pickaxeTier===3,onClick:()=>{this.unlockedPickaxeTier>=3?(this.pickaxeTier=3,this.activeSword=`none`,this.hasSledgehammer=!1,this.refreshHUD(),this.renderInventoryModal(),this.showToast(`⛏️ Demir Kazma eline alındı!`)):a>=2?(l(2),this.unlockedPickaxeTier=Math.max(this.unlockedPickaxeTier,3),this.pickaxeTier=3,this.activeSword=`none`,this.hasSledgehammer=!1,Zl(),this.showLootGain(`Demir Kazma`,0xe2e8f0,1,this.textures.toolIcons.ironPickaxe),this.refreshHUD(),this.renderInventoryModal(),this.showToast(`⛏️ Demir Kazma üretildi! Artık Elmas ve Altın kazabilirsin!`)):this.showToast(`Demir Kazma için madenden 2 Demir cevheri kaz!`)}},{name:`Elmas Kazma`,status:this.unlockedPickaxeTier>=4?`✅ Adet: 1 (Obsidyen kırar)`:s>=2?`🔨 Üret (2 Elmas)`:`🔒 Adet: 0 (2 Elmas)`,icon:this.textures.toolIcons.diamondPickaxe,equipped:!this.hasSledgehammer&&this.activeSword===`none`&&this.pickaxeTier===4,onClick:()=>{this.unlockedPickaxeTier>=4?(this.pickaxeTier=4,this.activeSword=`none`,this.hasSledgehammer=!1,this.refreshHUD(),this.renderInventoryModal(),this.showToast(`💎 Elmas Kazma eline alındı!`)):s>=2?(this.inventory.set(Y.DIAMOND_ORE,s-2),this.unlockedPickaxeTier=4,this.pickaxeTier=4,this.activeSword=`none`,this.hasSledgehammer=!1,Zl(),this.showLootGain(`Elmas Kazma`,2282478,1,this.textures.toolIcons.diamondPickaxe),this.refreshHUD(),this.renderInventoryModal(),this.showToast(`💎 Elmas Kazma üretildi! Artık Obsidyen bile kırabilirsin!`)):this.showToast(`Elmas Kazma için madenden 2 Elmas topla!`)}},{name:`Süper Balyoz`,status:this.hasSledgehammer?`✅ Adet: 1 (Her şeyi kırar)`:`🔒 Adet: 0 (Masada 5 Blok)`,icon:this.textures.toolIcons.sledgehammer,equipped:this.hasSledgehammer,onClick:()=>{this.hasSledgehammer?(this.activeSword=`none`,this.refreshHUD(),this.renderInventoryModal()):this.showToast(`Süper Balyoz için Çalışma Masasında 5 blok birleştir!`)}}];for(let e of u){let t=document.createElement(`button`);t.className=`inv-item${e.equipped?` equipped`:``}`;let n=document.createElement(`img`);n.src=e.icon;let r=document.createElement(`div`);r.innerHTML=`<div>${e.name}</div><div style="font-size:11px;color:#cbd5e1">${e.status}</div>`,t.append(n,r),t.addEventListener(`click`,e.onClick),this.invToolsEl.appendChild(t)}let d=(e,t,n,r)=>{let i=Ml(t);if(!i)return;let a=this.inventory.get(t)??0,o=document.createElement(`button`);o.className=`inv-item`,o.style.opacity=a>0?`1`:`0.48`;let s=document.createElement(`img`);s.src=this.textures.iconDataUrls.get(t)??``;let c=document.createElement(`div`);c.innerHTML=`<div>${i.name}</div><div style="font-size:11px;color:${a>0?`#fde047`:`#94a3b8`}">Adet: ${a}</div>`,o.append(s,c),o.addEventListener(`click`,()=>{if(a<=0){this.showToast(`🔒 Çantanda 0 ${i.name} var! ${r}`);return}let e=this.hotbarBlocks.indexOf(t);e>=0?this.selectedHotbarIdx=e:(this.hotbarBlocks[this.selectedHotbarIdx]=t,this.buildHotbarUI()),this.refreshHUD(),this.closeModals(),this.showToast(`${n} ${i.name} eline alındı!`)}),e.appendChild(o)},f=[Y.BED,Y.CRAFTING_TABLE,Y.CHEST,Y.LANTERN,Y.BOOKSHELF,Y.FLOWER_POT,Y.GOLD_BLOCK,Y.TORCH,Y.ROSE,Y.SAPLING,Y.SUGAR,Y.PAPER,Y.MAP];this.invExtrasEl.innerHTML=``;for(let e of f)d(this.invExtrasEl,e,`🛋️`,`Önce kendin topla veya Çalışma Masasında (C) üret!`);let p=[Y.COAL_ORE,Y.COPPER_ORE,Y.IRON_ORE,Y.IRON_INGOT,Y.LAPIS_ORE,Y.GOLD_ORE,Y.EMERALD_ORE,Y.DIAMOND_ORE,Y.ENDER_PEARL,Y.BLAZE_ROD,Y.EYE_OF_ENDER,Y.DRAGON_EGG,Y.STONE];this.invOresEl.innerHTML=``;for(let e of p)d(this.invOresEl,e,`⛏️`,`Önce dünyadan kendin topla!`);this.invFoodEl.innerHTML=``;for(let[e,t]of[[`🍎 Elma`,this.applesCollected],[`🥚 Yumurta`,this.eggsCollected],[`🍳 Omlet`,this.omeletsCollected]]){let n=document.createElement(`button`);n.className=`inv-item`,n.innerHTML=`<div>${e}: <strong>${t}</strong></div>`,n.addEventListener(`click`,()=>{this.eatFood(),this.renderInventoryModal()}),this.invFoodEl.appendChild(n)}let m=new Set([...f,...p]);this.invBlocksEl.innerHTML=``;for(let e of kl)e.breakable&&!m.has(e.id)&&d(this.invBlocksEl,e.id,`🎒`,`Önce dünyadan kendin topla!`)}bakeMinimapTerrain(e,t){this.minimapBaseCanvas.width=96,this.minimapBaseCanvas.height=96;let n=this.minimapBaseCanvas.getContext(`2d`);if(!n)return;let r=n.createImageData(96,96),i=r.data;for(let n=0;n<96;n++){let r=t-48+n;for(let t=0;t<96;t++){let a=e-48+t,o=this.world.getTopColorHex(a,r),s=Number.parseInt(o.slice(1),16),c=s>>16&255,l=s>>8&255,u=s&255,d=this.world.getSurfaceY(a,r),f=this.world.getSurfaceY(a-1,r-1),p=Math.max(.74,Math.min(1.22,1+(d-f)*.14)),m=a+r&1?.97:1.03;c=Math.min(255,Math.round(c*p*m)),l=Math.min(255,Math.round(l*p*m)),u=Math.min(255,Math.round(u*p*m));let h=(n*96+t)*4;i[h]=c,i[h+1]=l,i[h+2]=u,i[h+3]=255}}n.putImageData(r,0,0),this.minimapDirty=!1,this.lastMinimapX=e,this.lastMinimapZ=t}renderMinimap(){if(!this.isPlaying)return;(this.minimapCanvas.width!==96||this.minimapCanvas.height!==96)&&(this.minimapCanvas.width=96,this.minimapCanvas.height=96);let e=Math.floor(this.playerX),t=Math.floor(this.playerZ);(this.minimapDirty||Number.isNaN(this.lastMinimapX)||Math.abs(e-this.lastMinimapX)>=3||Math.abs(t-this.lastMinimapZ)>=3)&&this.bakeMinimapTerrain(e,t),this.minimapCtx.clearRect(0,0,96,96),this.minimapCtx.drawImage(this.minimapBaseCanvas,0,0);let n=Math.max(2,Math.min(93,Math.round(this.world.spawnPos.x-e+48))),r=Math.max(2,Math.min(93,Math.round(this.world.spawnPos.z-t+48)));if(this.minimapCtx.fillStyle=`#0f172a`,this.minimapCtx.fillRect(n-2,r-2,5,5),this.minimapCtx.fillStyle=`#fde047`,this.minimapCtx.fillRect(n-1,r-1,3,3),this.dimension===`overworld`){this.minimapCtx.fillStyle=`#f97316`;for(let n of this.villagers){let r=Math.round(n.x-e+48),i=Math.round(n.z-t+48);r>=0&&r<96&&i>=0&&i<96&&this.minimapCtx.fillRect(r,i,2,2)}if(this.golem){let n=Math.round(this.golem.x-e+48),r=Math.round(this.golem.z-t+48);n>=0&&n<96&&r>=0&&r<96&&(this.minimapCtx.fillStyle=`#e2e8f0`,this.minimapCtx.fillRect(n-1,r-1,3,3))}for(let n of this.monsters){if(n.kind!==`warden`||!n.active)continue;let r=Math.max(2,Math.min(93,Math.round(n.x-e+48))),i=Math.max(2,Math.min(93,Math.round(n.z-t+48)));this.minimapCtx.fillStyle=`#0f172a`,this.minimapCtx.fillRect(r-2,i-2,5,5),this.minimapCtx.fillStyle=`#22d3ee`,this.minimapCtx.fillRect(r-1,i-1,3,3)}}this.minimapCtx.fillStyle=`#ef4444`,this.minimapCtx.fillRect(46,46,4,4),this.minimapCtx.fillStyle=`#ffffff`,this.minimapCtx.fillRect(47,47,2,2);let i=Math.round(48-Math.sin(this.camYaw)*4),a=Math.round(48-Math.cos(this.camYaw)*4);this.minimapCtx.fillStyle=`#38bdf8`,this.minimapCtx.fillRect(i,a,2,2),this.minimapCtx.font=`bold 8px system-ui, sans-serif`,this.minimapCtx.textAlign=`center`,this.minimapCtx.textBaseline=`middle`,this.minimapCtx.fillStyle=`rgba(248, 250, 252, 0.85)`,this.minimapCtx.fillText(`K`,48,7),this.minimapCtx.fillText(`G`,48,89),this.minimapCtx.fillText(`B`,7,48),this.minimapCtx.fillText(`D`,89,48),this.minimapLabel.textContent=this.lang===`tr`?`🗺️ Harita · X:${e} Z:${t}`:`🗺️ Map · X:${e} Z:${t}`}toggleMapExpand(){this.minimapWrap.classList.toggle(`expanded`)}loadAdminRequests(){try{let e=window.localStorage.getItem(`funcraft_admin_requests`);if(e){let t=JSON.parse(e);Array.isArray(t)&&(this.adminRequests=t.filter(e=>typeof e==`string`).slice(0,12))}}catch{this.adminRequests=[]}this.renderAdminRequests()}renderAdminRequests(){this.adminRequestList.innerHTML=``;for(let e of this.adminRequests){let t=document.createElement(`div`);t.className=`admin-req-item`,t.textContent=`📩 "${e}" — ⏳ Admin onayı bekleniyor`,this.adminRequestList.appendChild(t)}}submitAdminRequest(e){let t=e.trim()||`Yeni güncelleme ve sürpriz özellik isteği!`;this.adminRequests.unshift(t),this.adminRequests=this.adminRequests.slice(0,12);try{window.localStorage.setItem(`funcraft_admin_requests`,JSON.stringify(this.adminRequests))}catch{}this.renderAdminRequests(),this.adminRequestInput.value=``,this.isPlaying&&this.addChatMessage(`👑 Admin İsteği gönderildi: "${t}"`,`system`),this.showToast(`📩 İsteğin Admin’e iletildi: "${t}"`)}triggerInstallPrompt(){this.adminRequestSub.classList.remove(`hidden`),this.adminRequestInput.focus(),this.deferredInstallPrompt?(this.deferredInstallPrompt.prompt(),this.deferredInstallPrompt=null):this.showToast(`📲 Fun-Craft yüklendi/hazır! Aşağıdan Admin’den bir şey isteyebilirsin!`)}openSettingsModal(e=!1){this.modalOpen=!0,this.keys.clear(),this.craftModal.classList.add(`hidden`),this.chestModal.classList.add(`hidden`),this.invModal.classList.add(`hidden`),this.settingsModal.classList.remove(`hidden`),this.btnSetLangTr.classList.toggle(`active`,this.lang===`tr`),this.btnSetLangEn.classList.toggle(`active`,this.lang===`en`),this.btnSetLangAu.classList.toggle(`active`,this.lang===`au`),this.btnSetModeNormal.classList.toggle(`active`,!this.isCreative&&!this.isHardcore),this.btnSetModeCreative.classList.toggle(`active`,this.isCreative),this.adminRequestBox.classList.toggle(`hidden`,!e),this.adminRequestSub.classList.add(`hidden`),this.loadAdminRequests()}closeModals(){this.returnCraftPadToBag(),this.modalOpen=!1,this.pointerDown=!1,this.holdProgress=0,this.holdConsumed=!1,this.holdTargetKey=``,this.holdBarWrap.classList.add(`hidden`),this.craftModal.classList.add(`hidden`),this.chestModal.classList.add(`hidden`),this.invModal.classList.add(`hidden`),this.settingsModal.classList.add(`hidden`),this.refreshHUD()}setLanguage(e){this.lang=e,this.btnLangTr.classList.toggle(`active`,e===`tr`),this.btnLangEn.classList.toggle(`active`,e===`en`),this.btnLangAu.classList.toggle(`active`,e===`au`),e===`au`?(this.btnPlay.textContent=`▶ PLAY, MATE!`,this.btnModeCreative.textContent=`✨ Outback Creative`,this.btnCraft.textContent=`⚒️ Craft (C)`,this.btnEat.textContent=`🍎 Tucker (G)`,this.btnChat.textContent=`💬 Yarn (T)`,this.btnSettings.textContent=`⚙️ Settings`):e===`en`?(this.btnPlay.textContent=`▶ PLAY`,this.btnModeCreative.textContent=`✨ Creative`,this.btnCraft.textContent=`⚒️ Craft (C)`,this.btnEat.textContent=`🍎 Eat (G)`,this.btnChat.textContent=`💬 Chat (T)`,this.btnSettings.textContent=`⚙️ Settings`):(this.btnPlay.textContent=`▶ OYNA`,this.btnModeCreative.textContent=`✨ Yaratıcılık`,this.btnCraft.textContent=`⚒️ Çalışma Masası (C)`,this.btnEat.textContent=`🍎 Yemek Ye (G)`,this.btnChat.textContent=`💬 Sohbet (T)`,this.btnSettings.textContent=`⚙️ Ayarlar`),this.refreshHUD()}cycleCameraMode(){this.camMode===`back`?(this.camMode=`side`,this.camYaw=Math.PI*.5):this.camMode===`side`?this.camMode=`first`:(this.camMode=`back`,this.camYaw=Math.PI),this.refreshHUD()}bindEvents(){window.addEventListener(`resize`,this.onResize),window.addEventListener(`keydown`,this.onKeyDown),window.addEventListener(`keyup`,this.onKeyUp);let e=this.renderer.domElement;e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointerdown`,this.onPointerDown),window.addEventListener(`pointermove`,this.onPointerMove),window.addEventListener(`pointerup`,this.onPointerUp),e.addEventListener(`wheel`,this.onWheel,{passive:!0}),window.addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),this.deferredInstallPrompt=e}),this.chatWrapEl.addEventListener(`pointerdown`,e=>e.stopPropagation()),this.btnChatClose.addEventListener(`click`,()=>this.setChatOpen(!1)),this.btnChat.addEventListener(`click`,e=>{e.currentTarget.blur(),this.setChatOpen(!this.chatOpen,!this.chatOpen)}),this.chatFormEl.addEventListener(`submit`,e=>{e.preventDefault(),this.handleChatSubmit(this.chatInputEl.value),this.chatInputEl.value=``,this.chatInputEl.blur()}),this.chatInputEl.addEventListener(`keydown`,e=>{e.stopPropagation(),e.code===`Escape`&&this.setChatOpen(!1)}),e.addEventListener(`click`,e=>{if(!(this.isPlaying||this.modalOpen)&&(this.updateMouseNdc(e),this.raycaster.setFromCamera(this.mouseNdc,this.camera),this.raycaster.intersectObject(this.steveMesh,!0).length>0)){let e=dd[(dd.findIndex(e=>e.id===this.selectedChar)+1)%dd.length];this.setPlayerCharacter(e.id)}});for(let e of[this.charPickerEl,this.settingsCharPickerEl])e.querySelectorAll(`.char-btn`).forEach(e=>{e.addEventListener(`click`,t=>{t.currentTarget.blur();let n=e.dataset.char;n&&this.setPlayerCharacter(n)})});this.btnCharPrev.addEventListener(`click`,e=>{e.currentTarget.blur();let t=dd[(dd.findIndex(e=>e.id===this.selectedChar)-1+dd.length)%dd.length];this.setPlayerCharacter(t.id)}),this.btnCharNext.addEventListener(`click`,e=>{e.currentTarget.blur();let t=dd[(dd.findIndex(e=>e.id===this.selectedChar)+1)%dd.length];this.setPlayerCharacter(t.id)}),this.versionSelectEl.addEventListener(`change`,()=>{this.setGameVersion(this.versionSelectEl.value)}),this.settingsVersionSelectEl.addEventListener(`change`,()=>{this.setGameVersion(this.settingsVersionSelectEl.value)}),this.btnPlay.addEventListener(`click`,()=>this.startGame()),this.btnMenuAdminReq.addEventListener(`click`,()=>this.openSettingsModal(!0)),this.btnSettings.addEventListener(`click`,e=>{e.currentTarget.blur(),this.openSettingsModal(!1)}),this.btnSettingsClose.addEventListener(`click`,()=>this.closeModals()),this.btnSetLangTr.addEventListener(`click`,()=>{this.setLanguage(`tr`),this.openSettingsModal(!this.adminRequestBox.classList.contains(`hidden`))}),this.btnSetLangEn.addEventListener(`click`,()=>{this.setLanguage(`en`),this.openSettingsModal(!this.adminRequestBox.classList.contains(`hidden`))}),this.btnSetLangAu.addEventListener(`click`,()=>{this.setLanguage(`au`),this.openSettingsModal(!this.adminRequestBox.classList.contains(`hidden`))}),this.btnSetModeNormal.addEventListener(`click`,()=>{this.isCreative=!1,this.isHardcore=!1,this.btnModeNormal.classList.add(`active`),this.btnModeCreative.classList.remove(`active`),this.btnModeHardcore.classList.remove(`active`),this.refreshHUD(),this.openSettingsModal(!this.adminRequestBox.classList.contains(`hidden`)),this.showToast(`🌿 Normal hayatta kalma moduna geçildi!`)}),this.btnSetModeCreative.addEventListener(`click`,()=>{this.isCreative=!0,this.isHardcore=!1,this.btnModeCreative.classList.add(`active`),this.btnModeNormal.classList.remove(`active`),this.btnModeHardcore.classList.remove(`active`),this.refreshHUD(),this.openSettingsModal(!this.adminRequestBox.classList.contains(`hidden`)),this.showToast(`✨ Yaratıcılık modu açıldı (Ölümsüzsün)!`)}),this.btnSetSound.addEventListener(`click`,()=>{let e=Il();this.btnSound.textContent=e?`🔇 Sessiz`:`🔊 Ses`,this.btnSetSound.textContent=e?`🔇 Ses Kapalı`:`🔊 Ses Açık`}),this.btnSetCam.addEventListener(`click`,()=>this.cycleCameraMode()),this.btnSetMap.addEventListener(`click`,()=>this.toggleMapExpand()),this.btnSetMenu.addEventListener(`click`,()=>{this.closeModals(),this.hudTop.classList.add(`hidden`),this.hotbarWrap.classList.add(`hidden`),this.minimapWrap.classList.add(`hidden`),this.lootFeedEl.classList.add(`hidden`),this.chatOpen=!1,this.chatWrapEl.classList.add(`hidden`),this.dragonBarWrap.classList.add(`hidden`),this.crosshairEl.classList.add(`hidden`),this.isPlaying=!1,this.isFlying=!1,this.menuOverlay.classList.remove(`hidden`)}),this.btnAdminRequest.addEventListener(`click`,()=>{this.adminRequestBox.classList.remove(`hidden`),this.adminRequestSub.classList.add(`hidden`)}),this.adminRequestForm.addEventListener(`submit`,e=>{e.preventDefault(),this.submitAdminRequest(this.adminRequestInput.value)}),this.adminRequestInput.addEventListener(`keydown`,e=>{e.stopPropagation(),e.code===`Escape`&&this.closeModals()}),this.btnInstall.addEventListener(`click`,()=>this.triggerInstallPrompt()),this.btnRespawn.addEventListener(`click`,()=>this.respawnPlayer()),this.btnVictoryMenu.addEventListener(`click`,()=>{this.victoryOverlay.classList.add(`hidden`),this.hudTop.classList.add(`hidden`),this.hotbarWrap.classList.add(`hidden`),this.minimapWrap.classList.add(`hidden`),this.lootFeedEl.classList.add(`hidden`),this.chatWrapEl.classList.add(`hidden`),this.settingsModal.classList.add(`hidden`),this.dragonBarWrap.classList.add(`hidden`),this.crosshairEl.classList.add(`hidden`),this.isPlaying=!1,this.menuOverlay.classList.remove(`hidden`),this.seedInput.value=`FUNCRAFT-${Math.floor(100+Math.random()*900)}`,this.loadWorld(this.seedInput.value)}),this.btnVictoryContinue.addEventListener(`click`,()=>{this.victoryOverlay.classList.add(`hidden`),this.isPlaying=!0,this.hudTop.classList.remove(`hidden`),this.hotbarWrap.classList.remove(`hidden`),this.minimapWrap.classList.remove(`hidden`),this.overworldReturnPos={x:this.overworld.spawnPos.x,y:this.overworld.spawnPos.y,z:this.overworld.spawnPos.z},this.switchDimension(performance.now(),`overworld`),this.refreshHUD()}),this.btnLangTr.addEventListener(`click`,()=>this.setLanguage(`tr`)),this.btnLangEn.addEventListener(`click`,()=>this.setLanguage(`en`)),this.btnLangAu.addEventListener(`click`,()=>this.setLanguage(`au`)),this.btnModeNormal.addEventListener(`click`,()=>{this.isHardcore=!1,this.isCreative=!1,this.btnModeNormal.classList.add(`active`),this.btnModeHardcore.classList.remove(`active`),this.btnModeCreative.classList.remove(`active`)}),this.btnModeHardcore.addEventListener(`click`,()=>{this.isHardcore=!0,this.isCreative=!1,this.btnModeHardcore.classList.add(`active`),this.btnModeNormal.classList.remove(`active`),this.btnModeCreative.classList.remove(`active`)}),this.btnModeCreative.addEventListener(`click`,()=>{this.isHardcore=!1,this.isCreative=!0,this.btnModeCreative.classList.add(`active`),this.btnModeNormal.classList.remove(`active`),this.btnModeHardcore.classList.remove(`active`)}),this.btnSeedRand.addEventListener(`click`,()=>{this.seedInput.value=`FUNCRAFT-${Math.floor(100+Math.random()*900)}`}),this.btnMode.addEventListener(`click`,e=>{e.currentTarget.blur(),this.placeMode=!this.placeMode,this.refreshHUD()}),this.btnCam.addEventListener(`click`,e=>{e.currentTarget.blur(),this.cycleCameraMode()}),this.btnCraft.addEventListener(`click`,e=>{e.currentTarget.blur(),this.openCraftingModal(!1)}),this.btnEat.addEventListener(`click`,e=>{e.currentTarget.blur(),this.eatFood()}),this.btnMap.addEventListener(`click`,e=>{e.currentTarget.blur(),this.toggleMapExpand()}),this.btnSound.addEventListener(`click`,e=>{e.currentTarget.blur();let t=Il();this.btnSound.textContent=t?`🔇 Sessiz`:`🔊 Ses`}),this.minimapWrap.addEventListener(`click`,e=>{e.stopPropagation(),this.toggleMapExpand()}),this.btnCraftClose.addEventListener(`click`,()=>this.closeModals()),this.btnChestClose.addEventListener(`click`,()=>this.closeModals()),this.btnInvClose.addEventListener(`click`,()=>this.closeModals())}onResize=()=>{if(this.disposed)return;let e=this.container.clientWidth,t=Math.max(1,this.container.clientHeight);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)};setExternalPaused(e){this.externalAppPaused=e,e&&(this.keys.clear(),this.pointerDown=!1,this.holdProgress=0,this.holdConsumed=!1,this.holdTargetKey=``,this.holdBarWrap.classList.add(`hidden`))}onKeyDown=e=>{if(!this.externalAppPaused&&document.activeElement!==this.seedInput&&document.activeElement!==this.chatInputEl&&document.activeElement!==this.adminRequestInput){if(e.code===`Space`&&e.preventDefault(),!this.isPlaying&&!this.modalOpen&&(e.code===`Space`||e.code===`Enter`))this.startGame();else if(this.isDead&&(e.code===`Space`||e.code===`Enter`))this.respawnPlayer();else if(this.modalOpen&&e.code===`Escape`)this.closeModals();else{if(this.isPlaying&&!this.isDead&&!this.modalOpen){if(e.code===`KeyT`){e.preventDefault(),this.keys.clear(),this.setChatOpen(!this.chatOpen,!this.chatOpen);return}if(e.key===`/`){e.preventDefault(),this.keys.clear(),this.setChatOpen(!0,!0),this.chatInputEl.value=`/`;return}}if(this.keys.add(e.code),!(!this.isPlaying||this.isDead||this.modalOpen)){if(e.code===`Space`&&!e.repeat&&!this.inWater){let e=performance.now();if(this.isImmortal){let t=e-this.lastSpaceTapAt<340||!this.playerOnGround&&this.jumpsUsed>=1;this.lastSpaceTapAt=e,t?(this.isFlying=!this.isFlying,this.playerVy=this.isFlying?3.5:0,this.jumpsUsed=0,Wl(),this.spawnParticles(this.playerX,this.playerY+.2,this.playerZ,0xfef08a,8),this.showToast(this.isFlying?`🦅 Uçuş modu açıldı! (Space: Yüksel • Shift: Alçal • 2×Space: İn)`:`⬇️ Uçuş modu kapandı!`)):this.playerOnGround&&(this.playerVy=7.4,this.playerOnGround=!1,this.jumpsUsed=1,Wl())}else this.playerOnGround?(this.playerVy=7.4,this.playerOnGround=!1,this.jumpsUsed=1,Wl()):this.jumpsUsed<2&&(this.playerVy=7.4,this.jumpsUsed=2,Wl(),this.spawnParticles(this.playerX,this.playerY+.1,this.playerZ,0xe0f2fe,6))}if(e.code===`KeyF`)this.placeMode=!this.placeMode,this.refreshHUD();else if(e.code===`KeyV`)this.cycleCameraMode();else if(e.code===`KeyC`)this.openCraftingModal(!1);else if(e.code===`KeyI`)this.openInventoryModal();else if(e.code===`KeyM`)this.toggleMapExpand();else if(e.code===`KeyO`)this.openSettingsModal(!1);else if(e.code===`KeyG`)this.eatFood();else if(e.code.startsWith(`Digit`)){let t=Number(e.code.replace(`Digit`,``))-1;t>=0&&t<this.hotbarBlocks.length&&(this.selectedHotbarIdx=t,this.refreshHUD())}}}}};onKeyUp=e=>{this.keys.delete(e.code),this.externalAppPaused};onPointerDown=e=>{this.externalAppPaused||!this.isPlaying||this.isDead||this.modalOpen||(this.pointerDown=!0,this.pointerMoved=!1,this.pointerButton=e.button,this.pointerStartX=e.clientX,this.pointerStartY=e.clientY,this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,this.holdProgress=0,this.holdConsumed=!1,this.holdTargetKey=``,this.updateMouseNdc(e))};onPointerMove=e=>{if(this.externalAppPaused||(this.updateMouseNdc(e),!this.pointerDown||!this.isPlaying||this.isDead||this.modalOpen))return;let t=e.clientX-this.lastPointerX,n=e.clientY-this.lastPointerY;this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,Math.hypot(e.clientX-this.pointerStartX,e.clientY-this.pointerStartY)>5&&(this.pointerMoved=!0),this.pointerMoved&&(this.camYaw-=t*.0075,this.camPitch=Math.max(-1.05,Math.min(1.15,this.camPitch+n*.0045)),this.steveMesh.rotation.y=Math.atan2(-Math.sin(this.camYaw),-Math.cos(this.camYaw)))};onPointerUp=e=>{if(this.externalAppPaused||!this.pointerDown||(this.pointerDown=!1,this.holdBarWrap.classList.add(`hidden`),this.holdProgress=0,this.holdTargetKey=``,!this.isPlaying||this.isDead||this.modalOpen||this.pointerMoved||this.holdConsumed))return;this.updateMouseNdc(e);let t=this.pointerButton===2||this.pointerButton===0&&this.placeMode;this.handleWorldAction(t,!0)};onWheel=e=>{if(this.externalAppPaused||!this.isPlaying||this.modalOpen)return;let t=e.deltaY>0?1:-1;this.selectedHotbarIdx=(this.selectedHotbarIdx+t+this.hotbarBlocks.length)%this.hotbarBlocks.length,this.refreshHUD()};updateMouseNdc(e){let t=this.renderer.domElement.getBoundingClientRect();this.mouseNdc.x=(e.clientX-t.left)/t.width*2-1,this.mouseNdc.y=-((e.clientY-t.top)/t.height)*2+1}handleWorldAction(e,t=!1){this.armSwingUntil=performance.now()+240;let n=this.camMode===`first`?this._centerNdc:this.mouseNdc;if(this.raycaster.setFromCamera(n,this.camera),this.dimension===`overworld`&&this.golem&&this.golem.active){let t=this.raycaster.intersectObject(this.golem.mesh,!0);if(t.length>0&&t[0].distance<=16.5){let t=this.hotbarBlocks[this.selectedHotbarIdx],n=this.inventory.get(Y.ROSE)??0;if(t===Y.ROSE&&n>0){this.inventory.set(Y.ROSE,n-1),this.addInv(Y.IRON_INGOT,1),this.golem.angryAtPlayerUntil=0,this.spawnParticles(this.golem.x,this.golem.y+1.8,this.golem.z,0xf43f5e,8),Zl(),this.refreshHUD(),this.showToast(`🌹 Demir Goleme Gül verdin! Sana +1 Erimiş Demir verdi! 🔩`);return}if(!e){let e={none:1,wood:2,stone:2,iron:3,gold:3,diamond:4};this.golem.hp-=e[this.activeSword],this.golem.angryAtPlayerUntil=performance.now()+25e3,Kl(),this.spawnParticles(this.golem.x,this.golem.y+1.3,this.golem.z,0xe2e8f0,8),this.golem.hp<=0?(this.golem.active=!1,this.golem.mesh.visible=!1,this.golem.respawnAt=performance.now()+3e4,this.addInv(Y.IRON_INGOT,4),this.addInv(Y.ROSE,1),this.refreshHUD(),this.showToast(`🛡️ Demir Golem yenildi! +4 Erimiş Demir ve +1 Gül çıktı! 🌹`)):this.showToast(`🛡️ Demir Goleme vurdun! Sana saldırıyor! (${this.golem.hp}/${this.golem.maxHp})`);return}}}if(e){let e=this.hotbarBlocks[this.selectedHotbarIdx],t=this.inventory.get(Y.ENDER_PEARL)??0;if(e===Y.ENDER_PEARL&&t>0){this.inventory.set(Y.ENDER_PEARL,t-1),this.camera.getWorldDirection(this._tmpDir);let e=Math.floor(this.playerX+this._tmpDir.x*11),n=Math.floor(this.playerZ+this._tmpDir.z*11),r=this.world.getSurfaceY(e,n);this.spawnParticles(this.playerX,this.playerY+1,this.playerZ,1357990,10),this.playerX=e+.5,this.playerY=r+1.05,this.playerZ=n+.5,this.playerVy=0,this.spawnParticles(this.playerX,this.playerY+1,this.playerZ,6220500,10),Zl(),this.refreshHUD(),this.showToast(`🟣 Ender İncisi ile ışınlandın!`);return}}if(!e){if(this.dimension===`end`&&this.enderDragon&&this.enderDragon.active){let e=this.raycaster.intersectObject(this.enderDragon.mesh,!0),t=Math.hypot(this.enderDragon.x-this.playerX,this.enderDragon.y-(this.playerY+1),this.enderDragon.z-this.playerZ);if(e.length>0&&e[0].distance<=20.5||t<=5.5){this.attackEnderDragon();return}}let e=this.monsters.filter(e=>e.active).map(e=>e.mesh),t=this.raycaster.intersectObjects(e,!0);if(t.length>0&&t[0].distance<=16.5){let e=this.findMonsterByChild(t[0].object);if(e){this.attackMonster(e);return}}let n=this.villagers.map(e=>e.mesh),r=this.raycaster.intersectObjects(n,!0);if(r.length>0&&r[0].distance<=16.5){let e=this.findVillagerByChild(r[0].object);if(e){if(e.hp-={none:1,wood:2,stone:2,iron:3,gold:3,diamond:4}[this.activeSword],Kl(),this.spawnParticles(e.x,e.y+1,e.z,0xf87171,6),this.golem&&(this.golem.angryAtPlayerUntil=performance.now()+2e4),e.hp<=0){let t=this.villagers.indexOf(e);if(this.scene.remove(e.mesh),t>=0){this.villagers.splice(t,1);for(let e=t;e<this.villagers.length;e++)this.villagers[e].mesh.userData.index=e}this.addInv(Y.EMERALD_ORE,1),this.refreshHUD(),this.showToast(`💀 Köylü yenildi! +1 Zümrüt çıktı!`)}else this.showToast(`🚨 Köylüye vurdun (Can: ${e.hp}/4)! Demir Golem çok sinirlendi!`);return}}let i=this.animals.map(e=>e.mesh),a=this.raycaster.intersectObjects(i,!0);if(a.length>0&&a[0].distance<=16.5){let e=this.findAnimalByChild(a[0].object);if(e){let t=this.isSecretGodMode?e.hp:e.hp>6?4:3;if(e.hp=Math.max(0,e.hp-t),e.vy=Math.min(0,e.vy),Kl(),this.spawnParticles(e.x,e.y+.7,e.z,0xf87171,6),e.hp<=0){let t=this.animals.indexOf(e);if(this.scene.remove(e.mesh),t>=0){this.animals.splice(t,1);for(let e=t;e<this.animals.length;e++)this.animals[e].mesh.userData.index=e}e.kind===`chicken`?(this.eggsCollected+=1,this.showLootGain(`Yumurta`,0xfef3c7,1),this.refreshHUD(),this.showToast(`🍗 Tavuk yenildi! +1 Yumurta çıktı!`)):e.kind===`cow`||e.kind===`pig`||e.kind===`sheep`?(this.omeletsCollected+=1,this.showLootGain(`Yemek`,0xf59e0b,1),this.refreshHUD(),this.showToast(`🥩 Hayvan yenildi! +1 Yemek çıktı!`)):e.kind===`panda`?(this.addInv(Y.BAMBOO,2),this.refreshHUD(),this.showToast(`🐼 Panda yenildi! +2 Bambu çıktı!`)):(this.refreshHUD(),this.showToast(`🎉 Hayvan yenildi!`))}else this.showToast(`⚔️ Hayvana vurdun! Can: ${e.hp}/${e.maxHp}`);return}}let o=null,s=3.2;for(let e of this.monsters){if(!e.active)continue;let t=Math.hypot(e.x-this.playerX,e.y-this.playerY,e.z-this.playerZ);t<s&&(s=t,o=e)}if(o){this.attackMonster(o);return}}let r=this.collectNearbyBlockMeshes(),i=this.raycaster.intersectObjects(r,!1);if(i.length===0)return;let a=i[0],o=a.instanceId===void 0?null:this.getCoordForHit(a.object,a.instanceId);if(!e)for(let e of i){if(e.instanceId===void 0)continue;let t=this.getCoordForHit(e.object,e.instanceId);if(!t)continue;let n=this.world.get(t.x,t.y,t.z);if(n!==Y.WATER&&n!==Y.LAVA){a=e,o=t;break}}if(!o)return;if(Math.hypot(o.x+.5-this.playerX,o.y+.5-(this.playerY+1),o.z+.5-this.playerZ)>8.5){this.showToast(`🔵 Çok uzakta! Yaklaşınca çerçeve yeşil olur.`);return}let s=this.world.get(o.x,o.y,o.z);if(s===Y.END_PORTAL_FRAME){let e=this.hotbarBlocks[this.selectedHotbarIdx],t=this.inventory.get(Y.EYE_OF_ENDER)??0;e===Y.EYE_OF_ENDER&&t>0?(this.inventory.set(Y.EYE_OF_ENDER,t-1),this.world.set(o.x,o.y,o.z,Y.END_PORTAL_FRAME_FILLED),this.rebuildChunkAndNeighbors(o.x,o.z),this.spawnParticles(o.x+.5,o.y+.85,o.z+.5,1096065,10),Zl(),this.refreshHUD(),this.tryActivateEndPortal(o.x,o.y,o.z)):this.showToast(`🟢 Buraya End Gözü takmalısın! Nether’daki Blaze Çubuğu + Enderman İncisini (C) birleştir!`)}else if(s===Y.END_PORTAL_FRAME_FILLED)this.showToast(`👁️ Bu çerçevede End Gözü zaten takılı! Boş olanları tamamla.`);else if(!e&&s===Y.CRAFTING_TABLE)this.openCraftingModal(!0);else if(!e&&s===Y.CHEST)this.openChestModal();else if(!e&&s===Y.BED){if(this.dimension!==`overworld`){this.showToast(`🛏️ Yatak sadece ana dünyada kullanılabilir!`);return}this.dayTime=.16,this.hp=Pd,this.hunger=Fd,this.hungerDrainAcc=0,Zl(),this.refreshHUD(),this.showToast(`🛏️ Yatağında uyudun! Canın ve açlığın tamamen doldu! ☀️❤️🍗`)}else if(!e&&s===Y.DRAGON_EGG&&this.dimension===`end`&&this.dragonEggUnclaimed)this.claimDragonEgg();else if(e){let e=a.face?.normal;if(!e)return;let t=o.x+Math.round(e.x),n=o.y+Math.round(e.y),r=o.z+Math.round(e.z);if(!this.world.inBounds(t,n,r)||this.world.get(t,n,r)!==Y.EMPTY)return;let i=this.hotbarBlocks[this.selectedHotbarIdx];if(i===Y.BLAZE_ROD){this.showToast(`🔥 Blaze Çubuğunu Çalışma Masasında (C) Ender İncisi ile birleştirip End Gözü yap!`);return}if(i===Y.EYE_OF_ENDER){this.showToast(`👁️ End Gözünü alt kat madendeki boş End Portalı çerçevelerine tıkla!`);return}if(i===Y.SUGAR||i===Y.PAPER||i===Y.MAP){this.showToast(i===Y.SUGAR?`🍬 2 Şekeri Çalışma Masasında (C) birleştirip Kağıt yap!`:i===Y.PAPER?`📄 9 Kağıdı Çalışma Masasında (C) birleştirip Harita yap!`:`🗺️ Haritayı M tuşuyla veya sağ alttan büyütebilirsin!`);return}let s=Ml(i);if(s?.solid&&this.overlapsEntity(this.playerX,this.playerY,this.playerZ,.3,1.75,t,n,r))return;let c=this.inventory.get(i)??0;if(c<=0){this.showToast(`Çantanda bu bloktan yok! Önce kır veya C / ••• ile al.`);return}this.world.set(t,n,r,i),this.inventory.set(i,c-1),i===Y.TORCH||i===Y.LANTERN?this.registerTorchLight(t,n,r):i===Y.SAPLING&&(this.pendingSaplings.push({x:t,y:n,z:r,growAt:performance.now()+5e3}),this.showToast(`🌱 Fidan diktin! Birazdan ağaç olacak!`)),i===Y.WATER||i===Y.LAVA?this.tryMixWaterAndLava(t,n,r,i):(i===Y.OBSIDIAN||i===Y.TORCH)&&this.tryActivateNetherPortal(t,n,r),this.minimapDirty=!0,this.rebuildChunkAndNeighbors(t,r),this.spawnParticles(t+.5,n+.5,r+.5,s?.color??0xffffff,6),Ul(),this.refreshHUD()}else this.canBreakWithCurrentTool(s)?t?this.showToast(`⛏️ Bloğu kırmak için üzerine basılı tut!`):this.breakBlockAt(o,s):this.showUnbreakableToast(s)}showUnbreakableToast(e){if(e===Y.WATER||e===Y.LAVA){this.showToast(`💧 Sıvılar (Su ve Lav) kırılamaz!`);return}let t=this.activeSword!==`none`&&this.pickaxeTier>0?` (Elinde kılıç var — ••• içinden kazmanı seç!)`:``;e===Y.OBSIDIAN?this.showToast(`🟣 Obsidyeni sadece Elmas Kazma (veya Balyoz) kırar!${t}`):e===Y.GOLD_ORE||e===Y.DIAMOND_ORE||e===Y.EMERALD_ORE||e===Y.GOLD_BLOCK?this.showToast(`🔵 Elmas/Altın/Zümrüt için Demir Kazma (veya Elmas Kazma) gerekli!${t}`):e===Y.IRON_ORE||e===Y.COPPER_ORE||e===Y.LAPIS_ORE||e===Y.IRON_SHEET?this.showToast(`🔵 Demir/Bakır/Lapis için en az Taş Kazma gerekli (2 Taş + 1 Tahta)!${t}`):e===Y.STONE||e===Y.COAL_ORE||e===Y.NETHERRACK||e===Y.END_STONE||e===Y.BRICK||e===Y.CONCRETE||e===Y.LANTERN?this.showToast(`🔵 Taş ve Kömür için Tahta Kazma yapmalısın (••• veya C)!${t}`):this.showToast(`🔵 Bu blok kırılamaz!`)}breakBlockAt(e,t){let n=Ml(t);n&&(this.world.set(e.x,e.y,e.z,Y.EMPTY),(t===Y.TORCH||t===Y.LANTERN)&&this.unregisterTorchLight(e.x,e.y,e.z),this.inventory.set(t,(this.inventory.get(t)??0)+1),this.ensureBlockInHotbar(t),this.showLootGain(n.name,n.color,1,this.textures.iconDataUrls.get(t)),this.minimapDirty=!0,this.rebuildChunkAndNeighbors(e.x,e.z),this.spawnParticles(e.x+.5,e.y+.5,e.z+.5,n.color,9),Hl(),t===Y.LEAVES||t===Y.PINE_LEAVES?Math.random()<.5?(this.applesCollected+=1,this.showLootGain(`Elma`,0xef4444,1),this.showToast(`🍎 Yapraktan Elma düştü! Havaya basılı tutarak yiyebilirsin!`)):(this.addInv(Y.SAPLING,1),this.showToast(`🌱 Yapraktan Fidan düştü! Yere dikince ağaç olur!`)):t===Y.BAMBOO?this.showToast(`🎍 Bambu topladın! C ile 1 Bambu➜Şeker, 2 Şeker➜Kağıt, 9 Kağıt➜Harita!`):t===Y.DIAMOND_ORE?this.showToast(`💎 Madenden Elmas çıkardın!`):t===Y.EMERALD_ORE?this.showToast(`💚 Zümrüt çıkardın!`):t===Y.LAPIS_ORE?this.showToast(`🔷 Lapis çıkardın!`):t===Y.IRON_ORE?this.showToast(`🔩 Demir cevheri çıkardın! (••• ile Demir Kazma yapabilirsin)`):t===Y.COPPER_ORE?this.showToast(`🟠 Bakır cevheri çıkardın!`):t===Y.COAL_ORE?this.showToast(`🪨 Kömür çıkardın!`):t===Y.GOLD_ORE?this.showToast(`✨ Altın cevheri çıkardın!`):t===Y.WOOD?this.showToast(`🪵 Odun topladın! C ile 3 Kütük➜Çalışma Masası veya 1 Kütük➜Tahta yap!`):(t===Y.WATER||t===Y.LAVA)&&this.showToast(t===Y.WATER?`💧 Su aldın! Lavın yanına koyunca Obsidyen olur!`:`🔥 Lav aldın! Suyun yanına koyunca Obsidyen olur!`),this.refreshHUD())}updateHoldActions(e,t){if(!this.pointerDown||this.pointerMoved||!this.isPlaying||this.isDead||this.modalOpen){this.holdBarWrap.classList.add(`hidden`),this.holdProgress=0;return}let n=this.pointerButton===2||this.pointerButton===0&&this.placeMode;if(n&&this.hotbarBlocks[this.selectedHotbarIdx]===Y.ENDER_PEARL&&(this.inventory.get(Y.ENDER_PEARL)??0)>0){this.holdBarWrap.classList.add(`hidden`);return}let r=this.camMode===`first`?this._centerNdc:this.mouseNdc;this.raycaster.setFromCamera(r,this.camera);let i=[...this.monsters.filter(e=>e.active).map(e=>e.mesh),...this.animals.map(e=>e.mesh),...this.villagers.map(e=>e.mesh)];this.golem&&this.golem.active&&i.push(this.golem.mesh),this.dimension===`end`&&this.enderDragon&&this.enderDragon.active&&i.push(this.enderDragon.mesh);let a=this.raycaster.intersectObjects(i,!0);if(a.length>0&&a[0].distance<=16.5){this.holdBarWrap.classList.add(`hidden`);return}let o=this.raycaster.intersectObjects(this.collectNearbyBlockMeshes(),!1),s=null;for(let e of o){if(e.instanceId===void 0)continue;let t=this.getCoordForHit(e.object,e.instanceId);if(!t)continue;let n=this.world.get(t.x,t.y,t.z);if(n!==Y.WATER&&n!==Y.LAVA){s=t;break}}if(s){let r=s;if(Math.hypot(r.x+.5-this.playerX,r.y+.5-(this.playerY+1),r.z+.5-this.playerZ)<=8.5){if(n){this.holdBarWrap.classList.add(`hidden`);return}let i=this.world.get(r.x,r.y,r.z);if(i===Y.CRAFTING_TABLE||i===Y.CHEST||i===Y.BED||i===Y.DRAGON_EGG||i===Y.END_PORTAL_FRAME||i===Y.END_PORTAL_FRAME_FILLED){this.holdBarWrap.classList.add(`hidden`);return}if(!this.canBreakWithCurrentTool(i)){this.holdConsumed||(this.holdConsumed=!0,this.showUnbreakableToast(i)),this.holdBarWrap.classList.add(`hidden`);return}let a=`${r.x},${r.y},${r.z}`;this.holdTargetKey!==a&&(this.holdTargetKey=a,this.holdProgress=0);let o=this.isImmortal?.14:this.hasSledgehammer||this.pickaxeTier>=3?.22:i===Y.STONE||i===Y.CONCRETE||i===Y.OBSIDIAN||i===Y.BRICK||i===Y.COAL_ORE||i===Y.COPPER_ORE||i===Y.IRON_ORE||i===Y.LAPIS_ORE||i===Y.GOLD_ORE||i===Y.EMERALD_ORE||i===Y.DIAMOND_ORE?.55:.36;this.holdProgress+=e,this.armSwingUntil=t+150;let s=Ml(i);t-this.lastMineParticleAt>120&&(this.lastMineParticleAt=t,this.spawnParticles(r.x+.5,r.y+.5,r.z+.5,s?.color??0xffffff,3)),this.holdBarLabel.textContent=`⛏️ ${s?.name??`Blok`} kırılıyor...`,this.holdBarFill.style.width=`${Math.min(100,Math.round(this.holdProgress/o*100))}%`,this.holdBarWrap.classList.remove(`hidden`),this.holdProgress>=o&&(this.breakBlockAt(r,i),this.holdConsumed=!0,this.holdProgress=0,this.holdTargetKey=``,this.holdBarWrap.classList.add(`hidden`));return}}if(o.length>0){let e=o[0];if(e.instanceId!==void 0){let t=this.getCoordForHit(e.object,e.instanceId);if(t){let e=this.world.get(t.x,t.y,t.z);if(e===Y.WATER||e===Y.LAVA){!n&&!this.holdConsumed&&(this.holdConsumed=!0,this.showUnbreakableToast(e)),this.holdBarWrap.classList.add(`hidden`);return}}}}let c=this.applesCollected+this.omeletsCollected+this.eggsCollected;if(c>0&&(this.hunger<Fd||this.hp<Pd)){this.holdTargetKey!==`AIR_EAT`&&(this.holdTargetKey=`AIR_EAT`,this.holdProgress=0),this.holdProgress+=e,this.armSwingUntil=t+150;let n=.75;this.holdBarLabel.textContent=`🍎 Yemek yeniyor...`,this.holdBarFill.style.width=`${Math.min(100,Math.round(this.holdProgress/n*100))}%`,this.holdBarWrap.classList.remove(`hidden`),this.holdProgress>=n&&(this.eatFood(),this.holdConsumed=!0,this.holdProgress=0,this.holdTargetKey=``,this.holdBarWrap.classList.add(`hidden`))}else this.holdBarWrap.classList.add(`hidden`),this.holdProgress+=e,!this.holdConsumed&&this.holdProgress>=.4&&(this.holdConsumed=!0,this.showToast(c<=0?`🍎 Yemek yok! Yaprak kırıp Elma veya tavuktan Yumurta topla!`:`❤️🍗 Canın ve açlığın zaten tamamen dolu!`))}tryMixWaterAndLava(e,t,n,r){let i=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],a=!1;for(let[o,s,c]of i){let i=e+o,l=t+s,u=n+c,d=this.world.get(i,l,u);r===Y.WATER&&d===Y.LAVA?(this.world.set(i,l,u,Y.OBSIDIAN),this.rebuildChunkAndNeighbors(i,u),this.spawnParticles(i+.5,l+.7,u+.5,0xe2e8f0,8),a=!0):r===Y.LAVA&&d===Y.WATER&&(this.world.set(e,t,n,Y.OBSIDIAN),this.spawnParticles(e+.5,t+.7,n+.5,0xe2e8f0,8),a=!0)}a&&(Zl(),this.showToast(`🟣 Su ile Lav birleşti → Obsidyen oluştu!`))}tryActivateNetherPortal(e,t,n){let r=(e,t,n,r)=>{for(let i=0;i<4;i++){let a=r?e+i:e,o=r?n:n+i;if(this.world.get(a,t,o)!==Y.OBSIDIAN||this.world.get(a,t+4,o)!==Y.OBSIDIAN)return!1}for(let i=1;i<=3;i++){let a=r?e+3:e,o=r?n:n+3;if(this.world.get(e,t+i,n)!==Y.OBSIDIAN||this.world.get(a,t+i,o)!==Y.OBSIDIAN)return!1;for(let a=1;a<=2;a++){let o=r?e+a:e,s=r?n:n+a,c=this.world.get(o,t+i,s);if(c!==Y.EMPTY&&c!==Y.TORCH)return!1}}for(let i=1;i<=3;i++)for(let a=1;a<=2;a++){let o=r?e+a:e,s=r?n:n+a;this.unregisterTorchLight(o,t+i,s),this.world.set(o,t+i,s,Y.NETHER_PORTAL),this.rebuildChunkAndNeighbors(o,s)}return Zl(),this.showToast(`🔥🟣 Kendi Nether Portalını açtın! Mor alana gir!`),!0};for(let i=-3;i<=0;i++)for(let a=-4;a<=0;a++)if(r(e+i,t+a,n,!0))return;for(let i=-3;i<=0;i++)for(let a=-4;a<=0;a++)if(r(e,t+a,n+i,!1))return}tryActivateEndPortal(e,t,n){for(let r=-4;r<=0;r++)for(let i=-4;i<=0;i++){let a=e+r,o=n+i,s=!0,c=0;for(let e=0;e<5&&s;e++)for(let n=0;n<5;n++){let r=e===0||e===4||n===0||n===4;if((e===0||e===4)&&(n===0||n===4))continue;let i=this.world.get(a+e,t,o+n);if(r){if(i===Y.END_PORTAL_FRAME)c++;else if(i!==Y.END_PORTAL_FRAME_FILLED){s=!1;break}}else if(i!==Y.EMPTY&&i!==Y.END_PORTAL){s=!1;break}}if(s){if(c===0){for(let e=1;e<=3;e++)for(let n=1;n<=3;n++)this.world.set(a+e,t,o+n,Y.END_PORTAL);this.rebuildChunkAndNeighbors(a+2,o+2),this.spawnParticles(a+2.5,t+.9,o+2.5,0xa855f7,18),Zl(),this.showToast(`🟣✨ END PORTALI AÇILDI! Mor alana atlayıp Ender Ejderhasına git!`)}else this.showToast(`👁️ End Gözü yerleştirildi! Açılması için ${c} göz daha kaldı!`);return}}this.showToast(`👁️ End Gözü yerleştirildi!`)}findMonsterByChild(e){let t=e;for(;t;){if(t.userData?.entityType===`monster`)return this.monsters[t.userData.index];t=t.parent}}findVillagerByChild(e){let t=e;for(;t;){if(t.userData?.entityType===`villager`)return this.villagers[t.userData.index];t=t.parent}}findAnimalByChild(e){let t=e;for(;t;){if(t.userData?.entityType===`animal`)return this.animals[t.userData.index];t=t.parent}}respawnEnderDragon(e=!1){let t=this.enderDragon;t&&(t.hp=t.maxHp,t.active=!0,t.angle=0,t.swoopPhase=0,this.dragonRespawnAt=0,t.mesh.visible=this.dimension===`end`,this.updateDragonBar(),e&&this.showToast(`🐉 Ender Ejderhası tekrar doğdu!`))}claimDragonEgg(){this.dragonEggUnclaimed&&(this.dragonEggUnclaimed=!1,this.endWorld.set(this.dragonEggPos.x,this.dragonEggPos.y,this.dragonEggPos.z,Y.EMPTY),this.rebuildChunkAndNeighbors(this.dragonEggPos.x,this.dragonEggPos.z),this.addInv(Y.DRAGON_EGG,1),this.dragonRespawnAt=Date.now()+Ld,this.spawnParticles(this.dragonEggPos.x+.5,this.dragonEggPos.y+.6,this.dragonEggPos.z+.5,0xe879f9,14),Zl(),this.isPlaying=!1,this.modalOpen=!1,this.keys.clear(),this.hudTop.classList.add(`hidden`),this.hotbarWrap.classList.add(`hidden`),this.minimapWrap.classList.add(`hidden`),this.lootFeedEl.classList.add(`hidden`),this.chatWrapEl.classList.add(`hidden`),this.settingsModal.classList.add(`hidden`),this.dragonBarWrap.classList.add(`hidden`),this.crosshairEl.classList.add(`hidden`),this.craftModal.classList.add(`hidden`),this.chestModal.classList.add(`hidden`),this.invModal.classList.add(`hidden`),this.victoryStatsEl.textContent=`🌍 Dünya: ${this.world.seedCode}  •  🥚 Ejderha Yumurtası: ${this.inventory.get(Y.DRAGON_EGG)??0}  •  💎 Elmas: ${this.inventory.get(Y.DIAMOND_ORE)??0}  •  🔩 Erimiş Demir: ${this.inventory.get(Y.IRON_INGOT)??0}`,this.victoryOverlay.classList.remove(`hidden`))}attackEnderDragon(){let e=this.enderDragon;if(!e||!e.active)return;let t=this.hasSledgehammer||this.activeSword===`diamond`?10:this.activeSword===`none`?1:2;e.hp-=t,Kl(),this.spawnParticles(e.x,e.y,e.z,0xd946ef,10),e.hp<=0?(e.hp=0,e.active=!1,e.mesh.visible=!1,this.spawnParticles(e.x,e.y+1,e.z,0xfef08a,18),Zl(),this.endWorld.get(this.dragonEggPos.x,this.dragonEggPos.y-1,this.dragonEggPos.z)===Y.EMPTY&&this.endWorld.set(this.dragonEggPos.x,this.dragonEggPos.y-1,this.dragonEggPos.z,Y.END_STONE),this.endWorld.set(this.dragonEggPos.x,this.dragonEggPos.y,this.dragonEggPos.z,Y.DRAGON_EGG),this.rebuildChunkAndNeighbors(this.dragonEggPos.x,this.dragonEggPos.z),this.dragonEggUnclaimed=!0,this.dragonRespawnAt=Date.now()+Ld,this.showToast(`🏆🐉 ENDER EJDERHASINI YENDİN! Ejderha Yumurtasını al — almadan gidersen tekrar doğar!`)):this.showToast(`🐉 Ender Ejderhasına vurdun! Can: ${e.hp}/${e.maxHp}`),this.updateDragonBar()}updateEnderDragon(e,t){let n=this.enderDragon;if(!n)return;if(!n.active){!this.dragonEggUnclaimed&&this.dragonRespawnAt>0&&Date.now()>=this.dragonRespawnAt&&this.respawnEnderDragon(!0);return}n.mesh.visible=!0,n.angle=(n.angle+e*.55)%(Math.PI*2),n.swoopPhase+=e*.85;let r=13.5,i=Math.sin(n.swoopPhase)>.65?-4.2:0,a=Math.cos(n.angle)*r,o=Math.sin(n.angle)*r,s=19.2+Math.sin(n.swoopPhase*2)*1.4+i,c=a-n.x,l=o-n.z;n.x=a,n.y=s,n.z=o,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.y=Math.atan2(c,l);let{leftWingPivot:u,rightWingPivot:d}=n.mesh.userData,f=Math.sin(t*.008)*.52;u&&(u.rotation.z=f),d&&(d.rotation.z=-f);let p=Math.hypot(n.x-this.playerX,n.y-(this.playerY+1),n.z-this.playerZ);this.isPlaying&&!this.isDead&&p<2.6&&t>=n.nextAttackAt&&(n.nextAttackAt=t+2200,this.playerVy=7.2,this.damagePlayer(2,`🐉 Ender Ejderhası çarptı!`))}teleportEnderman(e,t){if(this.spawnParticles(e.x,e.y+1.4,e.z,0xc084fc,8),e.underground&&this.dimension===`overworld`){let n=t&&this.playerY<10?this.playerX:e.homeX,r=t&&this.playerY<10?this.playerZ:e.homeZ;for(let t=0;t<18;t++){let t=Math.random()*Math.PI*2,i=2+Math.random()*4,a=Math.floor(n+Math.cos(t)*i),o=Math.floor(r+Math.sin(t)*i);for(let t of[6,5,7]){let n=this.world.get(a,t-1,o);if(n!==Y.WATER&&n!==Y.LAVA&&this.world.isSolid(a,t-1,o)&&this.world.get(a,t,o)===Y.EMPTY&&this.world.get(a,t+1,o)===Y.EMPTY&&this.world.get(a,t+2,o)===Y.EMPTY){e.x=a+.5,e.y=t+.05,e.z=o+.5,e.vy=0,e.mesh.position.set(e.x,e.y,e.z),this.spawnParticles(e.x,e.y+1.4,e.z,0xe879f9,8);return}}}return}let n=t?this.playerX:e.x,r=t?this.playerZ:e.z;for(let i=0;i<6;i++){let i=Math.random()*Math.PI*2,a=t?4+Math.random()*5:6+Math.random()*10,o=Math.floor(n+Math.cos(i)*a),s=Math.floor(r+Math.sin(i)*a),c=this.world.getSurfaceY(o,s),l=this.world.get(o,c,s);if(l!==Y.EMPTY&&l!==Y.WATER&&l!==Y.LAVA){e.x=o+.5,e.y=c+1.05,e.z=s+.5,e.vy=0,e.mesh.position.set(e.x,e.y,e.z),this.spawnParticles(e.x,e.y+1.4,e.z,0xe879f9,8);return}}}attackMonster(e,t=!0,n){let r=e.kind===`warden`?{none:1,wood:2,stone:2,iron:4,gold:4,diamond:10}:{none:1,wood:2,stone:2,iron:3,gold:3,diamond:4},i=n??(e.kind===`warden`&&this.hasSledgehammer?15:r[this.activeSword]);e.hp-=i,e.kind===`enderman`&&(e.provokedUntil=performance.now()+18e3);let a=e.x-this.playerX,o=e.z-this.playerZ,s=Math.max(.1,Math.hypot(a,o));this.tryMoveEntity(e,a/s*.65,o/s*.65,.35,1.7),this.spawnParticles(e.x,e.y+.9,e.z,4906624,8),t&&Kl(),e.hp<=0?this.defeatMonster(e,t):(t&&this.showToast(`⚔️ ${{spider:`Örümcek`,cave_spider:`Mağara Örümceği`,skeleton:`İskelet`,zombie:`Zombi`,creeper:`Creeper`,enderman:`Enderman`,blaze:`Blaze`,warden:`Warden`}[e.kind]} hasar aldı! Can: ${e.hp}/${e.maxHp}`),e.kind===`enderman`&&Math.random()<.75&&this.teleportEnderman(e,!0)),e.kind===`warden`&&this.updateDragonBar()}defeatMonster(e,t){e.active=!1,e.mesh.visible=!1,e.fuseTimer=0,e.provokedUntil=0,e.respawnAt=performance.now()+(e.kind===`warden`?45e3:14e3),e.kind===`warden`&&this.updateDragonBar(),t&&(e.kind===`warden`?(this.addInv(Y.DIAMOND_ORE,2),this.addInv(Y.EMERALD_ORE,1),this.refreshHUD(),this.showToast(`🏆🌑 WARDEN YENİLDİ! +2 Elmas ve +1 Zümrüt çıktı!`)):e.kind===`enderman`?(this.addInv(Y.ENDER_PEARL,1),this.refreshHUD(),this.showToast(`🟣 Enderman yenildi! +1 Ender İncisi çıktı!`)):e.kind===`blaze`?(this.addInv(Y.BLAZE_ROD,1),this.refreshHUD(),this.showToast(`🔥 Blaze yenildi! +1 Blaze Çubuğu çıktı!`)):this.showToast(`🎉 ${{spider:`Örümcek`,cave_spider:`Mağara Örümceği`,skeleton:`İskelet`,zombie:`Zombi`,creeper:`Creeper`,enderman:`Enderman`,blaze:`Blaze`,warden:`Warden`}[e.kind]} yenildi!`))}explodeCreeper(e){Jl(),this.spawnParticles(e.x,e.y+.8,e.z,0xfef08a,18),this.spawnParticles(e.x,e.y+.8,e.z,4906624,14);let t=Math.floor(e.x),n=Math.floor(e.y),r=Math.floor(e.z);for(let e=-2;e<=2;e++)for(let i=-1;i<=2;i++)for(let a=-2;a<=2;a++)if(e*e+i*i+a*a<=4){let o=this.world.get(t+e,n+i,r+a);o!==Y.EMPTY&&o!==Y.BEDROCK&&this.world.set(t+e,n+i,r+a,Y.EMPTY)}this.minimapDirty=!0;let i=new Set;for(let e=-2;e<=2;e+=2)for(let n=-2;n<=2;n+=2)i.add(`${sd(t+e)},${sd(r+n)}`);for(let e of i){let[t,n]=e.split(`,`).map(Number);this.chunkMeshes.has(od(t,n))&&this.buildChunkMesh(t,n)}Math.hypot(e.x-this.playerX,e.y-this.playerY,e.z-this.playerZ)<4.5?(this.playerVy=7.5,this.damagePlayer(4,`💥 Creeper patladı!`,!0)):this.showToast(`💥 Yakında bir Creeper patladı!`),this.defeatMonster(e,!1)}overlapsEntity(e,t,n,r,i,a,o,s){return e+r>a&&e-r<a+1&&t+i>o&&t<o+1&&n+r>s&&n-r<s+1}collidesAt(e,t,n,r,i){let a=Math.floor(e-r),o=Math.floor(e+r),s=Math.floor(t),c=Math.floor(t+i-.02),l=Math.floor(n-r),u=Math.floor(n+r);for(let e=a;e<=o;e++)for(let t=s;t<=c;t++)for(let n=l;n<=u;n++)if(t<0&&this.dimension!==`end`||this.world.isSolid(e,t,n))return!0;return!1}tryMoveEntity(e,t,n,r,i,a=!1){let o=!1;if(!this.collidesAt(e.x+t,e.y,e.z,r,i))e.x+=t;else if(a){let n=Math.floor(e.y)+1.001;!this.collidesAt(e.x,n,e.z,r,i)&&!this.collidesAt(e.x+t,n,e.z,r,i)?(e.y=n,e.x+=t):o=!0}else o=!0;if(!this.collidesAt(e.x,e.y,e.z+n,r,i))e.z+=n;else if(a){let t=Math.floor(e.y)+1.001;!this.collidesAt(e.x,t,e.z,r,i)&&!this.collidesAt(e.x,t,e.z+n,r,i)?(e.y=t,e.z+=n):o=!0}else o=!0;return o}loop=e=>{if(this.disposed)return;if(this.externalAppPaused){this.lastFrameTime=e,this.rafId=requestAnimationFrame(this.loop);return}let t=Math.min(.05,(e-this.lastFrameTime)/1e3);this.lastFrameTime=e,this.updateDayNightAndWeather(t),this.updateClouds(t),this.updateRain(t),this.updatePlayer(t,e),this.updateHoldActions(t,e),this.syncChunks(1),this.updateNearestTorchLights(),this.dimension===`overworld`?(this.updateAnimals(t,e),this.updateVillagersAndGolem(t,e),this.updateEggs(t),this.updateSaplings(e)):this.dimension===`end`&&this.updateEnderDragon(t,e),this.updateMonsters(t,e),this.updateArrows(t),this.updateParticles(t),this.updateCamera(),this.updateHoverCursor(e),e-this.lastMinimapAt>260&&(this.lastMinimapAt=e,this.renderMinimap()),this.renderer.render(this.scene,this.camera),this.rafId=requestAnimationFrame(this.loop)};updateDayNightAndWeather(e){if(this.dimension===`nether`){this.isDaylight=!1,this.sunGroup.visible=!1,this.moonGroup.visible=!1,this.stars.material.opacity=0,this._tmpColor.setHex(4524554),this.scene.background.copy(this._tmpColor),this.scene.fog.color.copy(this._tmpColor),this.hemiLight.intensity=.72,this.sunLight.intensity=.35,this.statTimeEl.textContent=`🔥 Nether`,this.statWeatherEl.textContent=`🌋 Sıcak`;return}if(this.dimension===`end`){this.isDaylight=!1,this.sunGroup.visible=!1,this.moonGroup.visible=!1,this.stars.position.set(this.playerX,0,this.playerZ),this.stars.material.opacity=.95,this._tmpColor.setHex(1247524),this.scene.background.copy(this._tmpColor),this.scene.fog.color.copy(this._tmpColor),this.hemiLight.intensity=.78,this.sunLight.intensity=.45,this.statTimeEl.textContent=`🌌 End`,this.statWeatherEl.textContent=`✨ Uzay`;return}this.dayTime=(this.dayTime+e/420)%1;let t=this.dayTime*Math.PI*2,n=Math.max(0,Math.sin(t));this.isDaylight=n>.25&&this.weatherState===`clear`,this.sunGroup.position.set(this.playerX+Math.cos(t)*28,12+Math.sin(t)*18,this.playerZ-32),this.moonGroup.position.set(this.playerX-Math.cos(t)*28,12-Math.sin(t)*18,this.playerZ-32),this.stars.position.set(this.playerX,0,this.playerZ),this.sunGroup.visible=this.sunGroup.position.y>10,this.moonGroup.visible=this.moonGroup.position.y>10,this.sunLight.position.copy(this.sunGroup.position),this.sunLight.intensity=.16+n*.95,this.hemiLight.intensity=.35+n*.62;let r=this.stars.material;r.opacity=Math.max(0,(.35-n)*2.8);let i=this.weatherState===`rain`?6064821:this.season===`winter`?0xa5d8ff:8308991;this._skyDayColor.setHex(i),n>.25?this._tmpColor.copy(this._skyDayColor).lerp(this._skySunsetColor,Math.max(0,(.42-n)*2.5)):this._tmpColor.copy(this._skyNightColor).lerp(this._skySunsetColor,n*3),this.scene.background.copy(this._tmpColor),this.scene.fog.color.copy(this._tmpColor);let a=n<.15?`🌙 Gece`:n<.35?`🌅 Akşam`:`☀️ Gündüz`;this.statTimeEl.textContent!==a&&(this.statTimeEl.textContent=a),this.isPlaying&&!this.isDead&&(this.weatherCountdown-=e,this.weatherCountdown<=0&&(this.weatherState===`clear`?Math.random()<.3?(this.weatherState=`snow`,this.isRaining=!1,this.weatherCountdown=55+Math.random()*20,this.setSeason(`winter`,!0),this.applyPrecipitationVisuals(),this.showToast(`🌨️❄️ Nadir bir kış başladı! Kar yağıyor ve sular buza dönüştü!`)):(this.weatherState=`rain`,this.isRaining=!0,this.weatherCountdown=18+Math.random()*8,this.applyPrecipitationVisuals(),this.statWeatherEl.textContent=`🌧️ Yağmurlu`,this.showToast(`🌧️ Hafif yağmur başladı!`)):this.weatherState===`rain`?(this.weatherState=`clear`,this.isRaining=!1,this.weatherCountdown=115+Math.random()*65,this.applyPrecipitationVisuals(),this.statWeatherEl.textContent=`🌤️ Açık`,this.showToast(`☀️ Yağmur dindi, hava açıldı!`)):(this.weatherState=`clear`,this.isRaining=!1,this.weatherCountdown=120+Math.random()*70,this.setSeason(`summer`,!0),this.applyPrecipitationVisuals(),this.showToast(`☀️ Kar dindi, hava açıldı ve buzlar eridi!`))))}updateClouds(e){for(let t of this.clouds)t.position.x+=.7*e,t.position.x>this.playerX+52?t.position.x-=104:t.position.x<this.playerX-52&&(t.position.x+=104),t.position.z>this.playerZ+52?t.position.z-=104:t.position.z<this.playerZ-52&&(t.position.z+=104)}updateRain(e){if(this.dimension!==`overworld`||this.weatherState===`clear`)return;let t=this.weatherState===`snow`,n=performance.now()*.002;for(let r=0;r<this.rainDrops.length;r++){let i=this.rainDrops[r];t?(i.position.y-=3.2*e,i.position.x+=Math.sin(n+r)*.85*e):(i.position.y-=11*e,i.position.x-=+e);let a=Math.floor(i.position.x),o=Math.floor(i.position.y),s=Math.floor(i.position.z);(i.position.y<1||this.world.isSolid(a,o,s))&&i.position.set(this.playerX+(Math.random()-.5)*28,Math.max(this.playerY+14,22)+Math.random()*6,this.playerZ+(Math.random()-.5)*28)}}updatePlayer(e,t){if(!this.isPlaying){this.camYaw=Math.sin(t*55e-5)*.45,this.steveMesh.visible=!0,this.steveMesh.rotation.y=0;return}if(this.isDead||this.modalOpen)return;this.keys.has(`KeyQ`)&&(this.camYaw+=2.5*e,this.steveMesh.rotation.y=Math.atan2(-Math.sin(this.camYaw),-Math.cos(this.camYaw))),this.keys.has(`KeyE`)&&(this.camYaw-=2.5*e,this.steveMesh.rotation.y=Math.atan2(-Math.sin(this.camYaw),-Math.cos(this.camYaw)));let n=0,r=0;(this.keys.has(`KeyW`)||this.keys.has(`ArrowUp`))&&(n+=1),(this.keys.has(`KeyS`)||this.keys.has(`ArrowDown`))&&--n,(this.keys.has(`KeyA`)||this.keys.has(`ArrowLeft`))&&--r,(this.keys.has(`KeyD`)||this.keys.has(`ArrowRight`))&&(r+=1);let i=e=>e===Y.WATER||e===Y.LAVA,a=Math.floor(this.playerX),o=Math.floor(this.playerZ),s=this.world.get(a,Math.floor(this.playerY+.1),o),c=this.world.get(a,Math.floor(this.playerY+1),o),l=this.world.get(a,Math.floor(this.playerY+1.45),o),u=this.world.get(a,Math.floor(this.playerY-.1),o),d=s===Y.LAVA||c===Y.LAVA||l===Y.LAVA;this.inWater=i(s)||i(c),this.headUnderwater=i(l);let f=Math.sin(this.camYaw),p=Math.cos(this.camYaw),m=-f*n+p*r,h=-p*n-f*r,g=Math.hypot(m,h),_=this.isFlying?8.6:this.hunger<=0?d?1.4:this.inWater?2.4:2.3:d?2.1:this.inWater?4.8:u===Y.ICE?6.6:5.6,v=!1;if(g>.01){m=m/g*_*e,h=h/g*_*e;let t={x:this.playerX,y:this.playerY,z:this.playerZ};v=this.tryMoveEntity(t,m,h,.28,1.72,(this.playerOnGround||this.isFlying)&&!this.inWater),this.playerX=t.x,this.playerY=t.y,this.playerZ=t.z,this.steveMesh.rotation.y=Math.atan2(m,h),this.walkPhase+=e*(this.hunger<=0?7:this.inWater?14:11),this.isImmortal||(this.hungerDrainAcc+=e*(this.isHardcore?.012:.005))}else this.walkPhase=0;this.isImmortal?(this.hunger=Fd,this.hungerDrainAcc=0):this.hunger>0&&this.hungerDrainAcc>=1?(--this.hungerDrainAcc,--this.hunger,this.refreshHUD(),this.hunger===0?this.showToast(`🍗 Açlığın bitti! Yavaş yürüyorsun, G ile yemek ye!`):this.hunger<=2&&this.showToast(`🍗 Karnın acıktı! G tuşuyla veya 🍎 butonuyla yemek ye!`)):this.hunger<=0&&this.hungerDrainAcc>=12&&(this.hungerDrainAcc=0,this.damagePlayer(1,`🍗 Açlıktan canın azaldı!`));let y=Math.sin(this.walkPhase)*.65,{bodyPivot:b,leftLegPivot:x,rightLegPivot:S,leftArmPivot:C,rightArmPivot:w}=this.steveMesh.userData,T=this.inWater&&!d?g>.01?1.32:.35:0;if(this.swimTilt+=(T-this.swimTilt)*Math.min(1,e*10),b&&(b.rotation.x=this.swimTilt),this.inWater&&!d){let e=t*.012;g>.01?(C.rotation.x=-2.35+Math.sin(e)*.85,w.rotation.x=t<this.armSwingUntil?-1.4:-2.35-Math.sin(e)*.85,x.rotation.x=Math.sin(e*1.6)*.55,S.rotation.x=-Math.sin(e*1.6)*.55,t-this.lastSplashAt>140&&(this.lastSplashAt=t,this.spawnParticles(this.playerX,this.playerY+.7,this.playerZ,0xbae6fd,3))):(C.rotation.x=-1.1+Math.sin(e*.6)*.28,w.rotation.x=t<this.armSwingUntil?-1.4:-1.1-Math.sin(e*.6)*.28,x.rotation.x=Math.sin(e*.8)*.25,S.rotation.x=-Math.sin(e*.8)*.25)}else x.rotation.x=y,S.rotation.x=-y,C.rotation.x=this.inWater?-1.1+y*.5:-y,w.rotation.x=t<this.armSwingUntil?-1.4:this.inWater?-1.1-y*.5:y;if(this.isFlying){this.jumpsUsed=0;let e=this.keys.has(`Space`),t=this.keys.has(`ShiftLeft`)||this.keys.has(`ShiftRight`);this.playerVy=e?6.2:t?-6.2:0}else if(this.inWater){if(this.jumpsUsed=0,d)this.playerVy=this.keys.has(`Space`)?4.2:Math.max(-2.2,this.playerVy-6.5*e);else{let n=this.keys.has(`ShiftLeft`)||this.keys.has(`ShiftRight`)||g>.01&&this.camPitch>.35,r=this.keys.has(`Space`)||g>.01&&this.camPitch<-.25;if(this.keys.has(`Space`))this.playerVy=v&&!this.headUnderwater?6.2:4.6;else if(n)this.playerVy=-3.4;else if(r)this.playerVy=Math.min(3.4,-this.camPitch*4.5);else if(this.headUnderwater)this.playerVy=Math.max(-.85,this.playerVy-2*e);else{let n=Math.sin(t*.005)*.35;this.playerVy+=(n-this.playerVy)*Math.min(1,e*8)}}}else this.keys.has(`Space`)&&this.playerOnGround&&(this.playerVy=7.4,this.playerOnGround=!1,this.jumpsUsed=1,Wl()),this.playerVy-=21*e;let E=this.playerY+this.playerVy*e;if(this.collidesAt(this.playerX,E,this.playerZ,.28,1.72)?(this.playerVy<0&&(this.playerY=Math.floor(E)+1.001,this.playerOnGround=!0,this.jumpsUsed=0,this.isFlying&&=!1),this.playerVy=0):(this.playerY=E,this.playerOnGround=!1),this.steveMesh.position.set(this.playerX,this.playerY,this.playerZ),this.steveMesh.visible=this.camMode!==`first`,this.dimension===`end`&&this.playerY<-4){if(this.isImmortal){this.playerX=this.endWorld.spawnPos.x,this.playerY=this.endWorld.spawnPos.y,this.playerZ=this.endWorld.spawnPos.z,this.playerVy=0;return}this.invulnerableUntil=0,this.damagePlayer(Pd,`🌌 End boşluğuna düştün!`);return}if(this.dimension===`end`&&this.dragonEggUnclaimed){let e=this.dragonEggPos.x+.5,t=this.dragonEggPos.z+.5;if(Math.hypot(this.playerX-e,this.playerY-this.dragonEggPos.y,this.playerZ-t)<1.6){this.claimDragonEgg();return}}let D=this.world.get(Math.floor(this.playerX),Math.floor(this.playerY+.1),Math.floor(this.playerZ)),O=this.world.get(Math.floor(this.playerX),Math.floor(this.playerY+1),Math.floor(this.playerZ)),k=this.world.get(Math.floor(this.playerX),Math.floor(this.playerY+1.45),Math.floor(this.playerZ));if(this.inWater=i(D)||i(O),this.headUnderwater=i(k),k===Y.LAVA?this.underwaterTintEl.className=`lava`:k===Y.WATER?this.underwaterTintEl.className=`water`:this.underwaterTintEl.className=`hidden`,this.isImmortal)this.oxygen=Id,this.oxygenDrainAcc=0,this.drownTickAcc=0;else if(this.headUnderwater)this.drownTickAcc=0,this.oxygenDrainAcc+=e,this.oxygenDrainAcc>=1.2&&(this.oxygenDrainAcc-=1.2,this.oxygen>0?(--this.oxygen,this.refreshHUD(),this.oxygen===4&&this.showToast(`🫧 Sıvının altında nefesin azalıyor! SPACE ile yukarı yüz!`)):this.damagePlayer(1,`🫧 Sıvı altında nefesin bitti! Yüzeye çık!`));else if(this.oxygen<Id&&(this.oxygenDrainAcc=0,this.drownTickAcc+=e*3.5,this.drownTickAcc>=1)){let e=Math.floor(this.drownTickAcc);this.drownTickAcc-=e,this.oxygen=Math.min(Id,this.oxygen+e),this.refreshHUD()}D===Y.LAVA||O===Y.LAVA||k===Y.LAVA?(this.spawnParticles(this.playerX,this.playerY+.8,this.playerZ,0xf97316,4),this.damagePlayer(3,`🔥 Lava girdin! Yanıyorsun!`)):t>=this.portalCooldownUntil&&(D===Y.NETHER_PORTAL||O===Y.NETHER_PORTAL?this.switchDimension(t,this.dimension===`nether`?`overworld`:`nether`):(D===Y.END_PORTAL||O===Y.END_PORTAL)&&this.switchDimension(t,this.dimension===`end`?`overworld`:`end`))}updateAnimals(e,t){for(let e of this.animals)e.mesh.visible=this.isPlaying;if(this.isPlaying)for(let n=this.animals.length-1;n>=0;n--){let r=this.animals[n],i=this.world.get(Math.floor(r.x),Math.floor(r.y+.05),Math.floor(r.z)),a=this.world.get(Math.floor(r.x),Math.floor(r.y-.15),Math.floor(r.z));if(i===Y.LAVA||a===Y.LAVA){this.spawnParticles(r.x,r.y+.5,r.z,0xf97316,8),Xl(),this.scene.remove(r.mesh),this.animals.splice(n,1);for(let e=n;e<this.animals.length;e++)this.animals[e].mesh.userData.index=e;continue}let o=Math.hypot(this.playerX-r.x,this.playerZ-r.z),s=this.world.getBiomeAt(Math.floor(r.x),Math.floor(r.z))===`bamboo`;if(r.kind===`panda`){if(o>32||!s)for(let e=0;e<24;e++){let e=Math.random()*Math.PI*2,t=8+Math.random()*16,n=Math.floor(this.playerX+Math.cos(e)*t),i=Math.floor(this.playerZ+Math.sin(e)*t);if(this.world.getBiomeAt(n,i)===`bamboo`){let e=this.world.getSurfaceY(n,i),t=this.world.get(n,e,i);if(t!==Y.WATER&&t!==Y.LAVA&&this.world.get(n,e+1,i)===Y.EMPTY){r.x=n+.5,r.y=e+1.05,r.z=i+.5,r.vy=0;break}}}t>=r.nextDecisionAt&&(r.isIdle=Math.random()<.55,r.isIdle||(r.yaw=Math.random()*Math.PI*2),r.nextDecisionAt=t+3e3+Math.random()*3e3)}else{if(s){let e=!1;for(let t=0;t<20;t++){let n=t<10?this.playerX:0,i=t<10?this.playerZ:0,a=Math.random()*Math.PI*2,o=4+Math.random()*16,s=Math.floor(n+Math.cos(a)*o),c=Math.floor(i+Math.sin(a)*o);if(this.world.getBiomeAt(s,c)!==`bamboo`){let t=this.world.getSurfaceY(s,c),n=this.world.get(s,t,c);if(n!==Y.WATER&&n!==Y.LAVA){r.x=s+.5,r.y=t+1.05,r.z=c+.5,r.vy=0,e=!0;break}}}if(!e){let e=this.world.getSurfaceY(0,0);r.x=.5,r.y=e+1.05,r.z=.5,r.vy=0}}if(r.kind===`dog`){if(o>28){for(let e=0;e<16;e++){let e=Math.random()*Math.PI*2,t=2+Math.random()*8,n=Math.floor(this.playerX+Math.cos(e)*t),i=Math.floor(this.playerZ+Math.sin(e)*t);if(this.world.getBiomeAt(n,i)!==`bamboo`){let e=this.world.getSurfaceY(n,i),t=this.world.get(n,e,i);if(t!==Y.WATER&&t!==Y.LAVA){r.x=n+.5,r.y=e+1.05,r.z=i+.5,r.vy=0;break}}}r.isIdle=!1}else{let e=this.playerX-r.x,t=this.playerZ-r.z;o>3.5&&o<16?(r.yaw=Math.atan2(e,t),r.isIdle=!1):r.isIdle=o<=3.5}}else{if(o>44)for(let e=0;e<16;e++){let e=Math.random()*Math.PI*2,t=14+Math.random()*14,n=Math.floor(this.playerX+Math.cos(e)*t),i=Math.floor(this.playerZ+Math.sin(e)*t);if(this.world.getBiomeAt(n,i)!==`bamboo`){let e=this.world.getSurfaceY(n,i),t=this.world.get(n,e,i);if(t!==Y.WATER&&t!==Y.LAVA){r.x=n+.5,r.y=e+1.05,r.z=i+.5,r.vy=0;break}}}t>=r.nextDecisionAt&&(r.isIdle=Math.random()<.45,r.isIdle||(r.yaw=Math.random()*Math.PI*2),r.nextDecisionAt=t+2400+Math.random()*2800)}}if(!r.isIdle){let t=Math.sin(r.yaw)*r.speed*e,n=Math.cos(r.yaw)*r.speed*e,i=this.world.getBiomeAt(Math.floor(r.x+t),Math.floor(r.z+n));r.kind===`panda`&&s&&i!==`bamboo`||r.kind!==`panda`&&i===`bamboo`?r.kind!==`dog`&&(r.yaw+=Math.PI+(Math.random()-.5)*.8):this.tryMoveEntity(r,t,n,.3,.9,Math.abs(r.vy)<.1)&&r.kind!==`dog`&&(r.yaw+=Math.PI+(Math.random()-.5)*.8)}r.vy-=20*e;let c=r.y+r.vy*e;if(this.collidesAt(r.x,c,r.z,.3,.9)?(r.vy<0&&(r.y=Math.floor(c)+1.001),r.vy=0):r.y=c,r.mesh.position.set(r.x,r.y,r.z),r.mesh.rotation.y=r.yaw,r.kind===`chicken`&&t>=r.nextEggAt&&(r.nextEggAt=t+28e3+Math.random()*2e4,this.eggs.length<4)){let e=hd();e.position.set(r.x,r.y+.1,r.z),this.scene.add(e),this.eggs.push({mesh:e,x:r.x,y:r.y+.1,z:r.z,vy:2.5})}}}updateVillagersAndGolem(e,t){let n=this.world.villageCenter,r=this.world.villageRadius,i=Math.hypot(this.playerX-this.world.spawnPos.x,this.playerZ-this.world.spawnPos.z),a=Math.hypot(this.playerX-n.x,this.playerZ-n.z),o=this.isPlaying&&Math.min(i,a)<=52;for(let e of this.villagers)e.mesh.visible=o;if(this.golem&&(this.golem.mesh.visible=o&&this.golem.active),!o)return;for(let i of this.villagers){let a=Math.hypot(i.x-n.x,i.z-n.z);if(a>r-1?(i.isIdle=!1,i.yaw=Math.atan2(n.x-i.x,n.z-i.z)):t>=i.nextDecisionAt&&(i.isIdle=Math.random()<.55,i.isIdle||(i.yaw=Math.random()*Math.PI*2),i.nextDecisionAt=t+3200+Math.random()*3e3),!i.isIdle){let t=Math.sin(i.yaw)*.28*e,o=Math.cos(i.yaw)*.28*e,s=Math.hypot(i.x+t-n.x,i.z+o-n.z);s>r-.5&&s>a&&(i.yaw=Math.atan2(n.x-i.x,n.z-i.z),t=Math.sin(i.yaw)*.28*e,o=Math.cos(i.yaw)*.28*e),this.tryMoveEntity(i,t,o,.28,1.6,Math.abs(i.vy)<.1)&&(i.yaw+=Math.PI+(Math.random()-.5)*.8)}i.vy-=20*e;let o=i.y+i.vy*e;this.collidesAt(i.x,o,i.z,.28,1.6)?(i.vy<0&&(i.y=Math.floor(o)+1.001),i.vy=0):i.y=o,i.mesh.position.set(i.x,i.y,i.z),i.mesh.rotation.y=i.yaw}if(!this.golem)return;let s=this.golem;if(!s.active){t>=s.respawnAt&&(s.x=this.world.golemSpawn.x,s.y=this.world.golemSpawn.y,s.z=this.world.golemSpawn.z,s.vy=0,s.hp=s.maxHp,s.angryAtPlayerUntil=0,s.active=!0,s.mesh.visible=!0);return}let c=s.mesh.userData.eyeMat,l=t<s.angryAtPlayerUntil&&this.isPlaying&&!this.isDead;c&&c.color.setHex(l?0xef4444:988970);let u=.45;if(l){let e=Math.hypot(this.playerX-n.x,this.playerZ-n.z)<=r,i=this.playerX-s.x,a=this.playerZ-s.z,o=Math.hypot(i,this.playerY-s.y,a);e?(s.yaw=Math.atan2(i,a),u=2.6,o<1.8&&t>=s.nextAttackAt&&(s.nextAttackAt=t+1100,this.playerVy=8.5,this.damagePlayer(4,`🛡️ Demir Golem vurdu!`))):(s.yaw=Math.atan2(n.x-s.x,n.z-s.z),u=Math.hypot(s.x-n.x,s.z-n.z)>2?1.1:0)}else{let e=null,i=22;for(let a of this.monsters){if(!a.active||a.kind===`enderman`&&t>=a.provokedUntil||Math.hypot(a.x-n.x,a.z-n.z)>r+1.5)continue;let o=Math.hypot(a.x-s.x,a.y-s.y,a.z-s.z);o<i&&(i=o,e=a)}e?(s.yaw=Math.atan2(e.x-s.x,e.z-s.z),u=2.6,i<2.1&&t>=s.nextAttackAt&&(s.nextAttackAt=t+850,this.attackMonster(e,!1,4))):t>=s.nextDecisionAt&&(s.yaw=Math.random()*Math.PI*2,s.nextDecisionAt=t+2200+Math.random()*2e3)}let d=Math.hypot(s.x-n.x,s.z-n.z);d>r-1.5&&(s.yaw=Math.atan2(n.x-s.x,n.z-s.z));let f=Math.sin(s.yaw)*u*e,p=Math.cos(s.yaw)*u*e,m=Math.hypot(s.x+f-n.x,s.z+p-n.z);m>r&&m>d&&(s.yaw=Math.atan2(n.x-s.x,n.z-s.z),f=Math.sin(s.yaw)*u*e,p=Math.cos(s.yaw)*u*e),this.tryMoveEntity(s,f,p,.45,2.3,Math.abs(s.vy)<.1)&&!l&&(s.yaw+=Math.PI+(Math.random()-.5)*.8),Math.hypot(s.x-n.x,s.z-n.z)>r+2&&(s.x=this.world.golemSpawn.x,s.y=this.world.golemSpawn.y,s.z=this.world.golemSpawn.z,s.vy=0),s.vy-=20*e;let h=s.y+s.vy*e;this.collidesAt(s.x,h,s.z,.45,2.3)?(s.vy<0&&(s.y=Math.floor(h)+1.001),s.vy=0):s.y=h,s.mesh.position.set(s.x,s.y,s.z),s.mesh.rotation.y=s.yaw}updateEggs(e){for(let t=this.eggs.length-1;t>=0;t--){let n=this.eggs[t];n.vy-=16*e;let r=n.y+n.vy*e;this.collidesAt(n.x,r,n.z,.12,.3)?(n.vy<0&&(n.y=Math.floor(r)+1.001),n.vy=0):n.y=r,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.y+=1.6*e,Math.hypot(n.x-this.playerX,n.y-this.playerY,n.z-this.playerZ)<1.25&&(this.scene.remove(n.mesh),this.eggs.splice(t,1),this.eggsCollected+=1,this.showLootGain(`Yumurta`,0xfef3c7,1),this.refreshHUD(),Gl(),this.showToast(`🥚 Yumurta topladın! Toplam: ${this.eggsCollected}`))}}updateSaplings(e){for(let t=this.pendingSaplings.length-1;t>=0;t--){let n=this.pendingSaplings[t];if(e<n.growAt||(this.pendingSaplings.splice(t,1),this.world.get(n.x,n.y,n.z)!==Y.SAPLING))continue;for(let e=0;e<4;e++)this.world.set(n.x,n.y+e,n.z,Y.WOOD);let r=n.y+4-1;for(let e=-1;e<=1;e++){let t=e===1?1:2;for(let i=-t;i<=t;i++)for(let a=-t;a<=t;a++)(Math.abs(i)!==2||Math.abs(a)!==2)&&this.world.get(n.x+i,r+e,n.z+a)===Y.EMPTY&&this.world.set(n.x+i,r+e,n.z+a,Y.LEAVES)}this.minimapDirty=!0;for(let e=-2;e<=2;e+=2)for(let t=-2;t<=2;t+=2)this.rebuildChunkAndNeighbors(n.x+e,n.z+t);this.spawnParticles(n.x+.5,n.y+2,n.z+.5,4906624,10),this.showToast(`🌳 Fidanın büyüyüp ağaç oldu!`)}}updateMonsters(e,t){for(let n of this.monsters){if(!this.isPlaying){n.mesh.visible=!1;continue}if(!n.active){if(t>=n.respawnAt){if(!n.underground&&Math.hypot(n.homeX-this.playerX,n.homeZ-this.playerZ)>42){let e=Math.random()*Math.PI*2,t=18+Math.random()*10,r=Math.floor(this.playerX+Math.cos(e)*t),i=Math.floor(this.playerZ+Math.sin(e)*t),a=this.world.getSurfaceY(r,i);n.homeX=r+.5,n.homeY=a+1.1,n.homeZ=i+.5}n.x=n.homeX,n.y=n.homeY,n.z=n.homeZ,n.vy=0,n.hp=n.maxHp,n.fuseTimer=0,n.active=!0,n.mesh.scale.setScalar(1),n.mesh.visible=!0}continue}if(!n.underground&&Math.hypot(this.playerX-n.x,this.playerZ-n.z)>46){let e=Math.random()*Math.PI*2,t=18+Math.random()*10,r=Math.floor(this.playerX+Math.cos(e)*t),i=Math.floor(this.playerZ+Math.sin(e)*t),a=this.world.getSurfaceY(r,i),o=this.world.get(r,a,i);o!==Y.WATER&&o!==Y.LAVA&&(n.x=r+.5,n.y=a+1.1,n.z=i+.5,n.homeX=n.x,n.homeY=n.y,n.homeZ=n.z,n.vy=0)}if(n.kind===`zombie`||n.kind===`skeleton`){let e=this.dimension===`overworld`&&this.isDaylight&&!this.world.hasRoofAbove(n.x,n.y,n.z),r=n.mesh.userData.fireGroup;if(r&&(r.visible=e,e&&r.scale.set(1,.9+Math.sin(t*.02+n.x)*.16,1)),e&&t>=n.nextBurnTickAt&&(n.nextBurnTickAt=t+1300,--n.hp,this.spawnParticles(n.x,n.y+1.1,n.z,0xf97316,5),n.hp<=0)){this.defeatMonster(n,!1);continue}}let r=this.playerX-n.x,i=this.playerY-n.y,a=this.playerZ-n.z,o=Math.hypot(r,i,a);if(n.kind===`enderman`){let e=n.mesh.userData.eyeMat;if(e&&e.color.setHex(t<n.provokedUntil?0xff1e56:0xe879f9),(this.world.get(Math.floor(n.x),Math.floor(n.y+.1),Math.floor(n.z))===Y.WATER||this.dimension===`overworld`&&this.isRaining&&!this.world.hasRoofAbove(n.x,n.y,n.z))&&this.teleportEnderman(n,!1),this.isPlaying&&!this.isDead&&o<22&&t>=n.provokedUntil){let e=n.x,i=n.y+2.44,s=n.z,c=this.playerX,l=this.playerY+1.55,u=this.playerZ;this.camera.getWorldDirection(this._tmpDir),this._tmpVec.set(e-this.camera.position.x,i-this.camera.position.y,s-this.camera.position.z).normalize();let d=this._tmpDir.dot(this._tmpVec)>(this.camMode===`first`?.92:.94),f=-Math.sin(this.camYaw)*Math.cos(this.camPitch),p=-Math.sin(this.camPitch),m=-Math.cos(this.camYaw)*Math.cos(this.camPitch),h=e-c,g=i-l,_=s-u,v=Math.max(.01,Math.hypot(h,g,_)),y=(f*h+p*g+m*_)/v,b=Math.max(.01,Math.hypot(h,_)),x=(-Math.sin(this.camYaw)*h-Math.cos(this.camYaw)*_)/b,S=y>.9||x>.94&&o<14&&Math.abs(this.camPitch)<.55,C=!1;if(this.camMode!==`first`&&o<20){this.raycaster.setFromCamera(this.mouseNdc,this.camera);let t=this.raycaster.ray.origin,n=this.raycaster.ray.direction,r=e-t.x,a=i-t.y,o=s-t.z,c=r*n.x+a*n.y+o*n.z,l=r*r+a*a+o*o-c*c;C=c>0&&l<.55*.55}let w=(Math.sin(n.yaw)*r+Math.cos(n.yaw)*a)/b>.78&&x>.78&&o<14;(d||S||C||w)&&(n.provokedUntil=t+22e3,n.yaw=Math.atan2(r,a),n.nextTeleportAt=t+2400,this.spawnParticles(e,i,s,0xff1e56,8),Kl(),this.showToast(`🟣👁️ Enderman ile göz göze geldin! Sana saldırıyor!`))}t>=n.nextTeleportAt&&(n.nextTeleportAt=t+(t<n.provokedUntil?2600:7500)+Math.random()*2500,t<n.provokedUntil&&o>5&&o<24&&this.teleportEnderman(n,!0))}if(n.kind===`creeper`&&this.isPlaying&&!this.isDead){let t=n.mesh.userData.bodyMat;if(o<3.1||n.fuseTimer>0){n.fuseTimer===0&&(ql(),this.showToast(`⚠️ Creeper tıslıyor! Kaç veya vur!`)),n.fuseTimer+=e;let r=1+Math.sin(n.fuseTimer*26)*.14;if(n.mesh.scale.set(r,1+n.fuseTimer*.15,r),t&&t.color.setHex(Math.floor(n.fuseTimer*10)%2==0?0xffffff:2278750),n.fuseTimer>=1.35){t&&t.color.setHex(2278750),n.mesh.scale.setScalar(1),this.explodeCreeper(n);continue}}else t&&(t.color.setHex(2278750),n.mesh.scale.setScalar(1))}if(n.kind===`blaze`){let i=n.mesh.userData.rodsGroup;i&&(i.rotation.y+=e*3.4),this.dimension===`nether`&&this.isPlaying&&!this.isDead&&o<15&&t>=n.nextAttackAt&&(n.nextAttackAt=t+(this.isHardcore?1800:2400),n.yaw=Math.atan2(r,a),this.shootBlazeFireball(n))}if(n.kind===`skeleton`&&this.isPlaying&&!this.isDead&&o<13&&t>=n.nextAttackAt&&(n.nextAttackAt=t+(this.isHardcore?2100:2800),n.yaw=Math.atan2(r,a),this.shootSkeletonArrow(n)),n.kind===`warden`){let e=n.mesh.userData.soulMat;if(e){let n=.55+.45*Math.sin(t*.005);e.color.setRGB(.08*n,.72*n+.15,.88*n+.1)}}let s=n.kind===`enderman`&&t<n.provokedUntil,c=n.kind===`enderman`&&s?24:n.kind===`warden`||n.kind===`blaze`?14:9.5;this.isPlaying&&!this.isDead&&o<c&&(n.kind!==`enderman`||s)?n.yaw=Math.atan2(r,a):t>=n.nextDecisionAt&&(n.yaw=Math.random()*Math.PI*2,n.nextDecisionAt=t+1500+Math.random()*2e3);let l=n.kind===`warden`?o<14?1.55:.65:n.kind===`enderman`?s?3.8:1.15:n.kind===`blaze`?o<14?2:1.3:n.kind===`cave_spider`?2.9:n.kind===`spider`?2.6:n.kind===`creeper`&&n.fuseTimer>0?.6:1.75,u=n.kind===`warden`?2.7:n.kind===`enderman`?2.65:1.5,d=this.tryMoveEntity(n,Math.sin(n.yaw)*l*e,Math.cos(n.yaw)*l*e,n.kind===`warden`?.45:.34,u,n.kind===`warden`&&Math.abs(n.vy)<.1);d&&n.kind!==`warden`&&Math.abs(n.vy)<.01?n.vy=6.8:d&&n.kind===`warden`&&(n.yaw+=Math.PI+(Math.random()-.5)*.8),n.vy-=20*e;let f=n.y+n.vy*e;this.collidesAt(n.x,f,n.z,n.kind===`warden`?.45:.34,u)?(n.vy<0&&(n.y=Math.floor(f)+1.001),n.vy=0):n.y=f;let p=this.world.get(Math.floor(n.x),Math.floor(n.y+.05),Math.floor(n.z)),m=this.world.get(Math.floor(n.x),Math.floor(n.y-.15),Math.floor(n.z));if(n.kind!==`blaze`&&(p===Y.LAVA||m===Y.LAVA)){this.spawnParticles(n.x,n.y+.7,n.z,0xf97316,8),Xl(),this.defeatMonster(n,!1);continue}n.mesh.position.set(s?n.x+(Math.random()-.5)*.06:n.x,n.kind===`blaze`?n.y+Math.sin(t*.005+n.x)*.18:n.y,s?n.z+(Math.random()-.5)*.06:n.z),n.mesh.rotation.y=n.yaw;let h=n.kind!==`creeper`&&(n.kind!==`enderman`||s),g=n.kind===`warden`?1.9:n.kind===`enderman`?1.65:1.2;if(h&&this.isPlaying&&!this.isDead&&o<g){this.playerVy=n.kind===`warden`?7.2:5.5;let e=n.kind===`warden`?`Warden`:n.kind===`cave_spider`?`Mağara Örümceği`:n.kind===`spider`?`Örümcek`:n.kind===`skeleton`?`İskelet`:n.kind===`enderman`?`Enderman`:n.kind===`blaze`?`Blaze`:`Zombi`;this.damagePlayer(n.kind===`warden`?4:2,`⚔️ ${e} vurdu!`)}}this.updateDragonBar()}shootBlazeFireball(e){let t=e.x,n=e.y+1.35,r=e.z,i=this.playerX-t,a=this.playerY+1-n,o=this.playerZ-r,s=Math.max(.1,Math.hypot(i,a,o)),c=11.5,l=new G,u=new ti(new Gi(.28,.28,.28),new Ur({color:0xf97316})),d=new ti(new Gi(.16,.16,.16),new Ur({color:0xfef08a}));l.add(u,d),l.position.set(t,n,r),this.scene.add(l),this.arrows.push({mesh:l,x:t,y:n,z:r,vx:i/s*c,vy:a/s*c+.35,vz:o/s*c,life:2.8,isFireball:!0}),Yl()}shootSkeletonArrow(e){let t=e.x,n=e.y+1.25,r=e.z,i=this.playerX-t,a=this.playerY+1-n,o=this.playerZ-r,s=Math.max(.1,Math.hypot(i,a,o)),c=Td();c.position.set(t,n,r),c.lookAt(this.playerX,this.playerY+1,this.playerZ),this.scene.add(c),this.arrows.push({mesh:c,x:t,y:n,z:r,vx:i/s*13,vy:a/s*13+1.2,vz:o/s*13,life:2.5}),Yl()}updateArrows(e){for(let t=this.arrows.length-1;t>=0;t--){let n=this.arrows[t];n.life-=e,n.vy-=(n.isFireball?1.2:5.5)*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.mesh.position.set(n.x,n.y,n.z),n.isFireball&&(n.mesh.rotation.y+=8*e,n.mesh.rotation.x+=6*e);let r=this.world.isSolid(Math.floor(n.x),Math.floor(n.y),Math.floor(n.z)),i=Math.hypot(n.x-this.playerX,n.y-(this.playerY+.9),n.z-this.playerZ)<.75;i&&this.isPlaying&&!this.isDead&&(n.isFireball?(this.spawnParticles(n.x,n.y,n.z,0xf97316,8),this.damagePlayer(2,`🔥 Blaze ateş topu isabet etti!`)):this.damagePlayer(2,`🏹 İskelet oku isabet etti!`)),(n.life<=0||r||i)&&(n.isFireball&&r&&this.spawnParticles(n.x,n.y,n.z,0xf97316,5),this.scene.remove(n.mesh),this.arrows.splice(t,1))}}spawnParticles(e,t,n,r,i){let a=new Ur({color:r});for(let r=0;r<i&&!(this.particles.length>=48);r++){let r=new ti(this._particleGeo,a);r.position.set(e,t,n),this.scene.add(r),this.particles.push({mesh:r,vx:(Math.random()-.5)*5,vy:2+Math.random()*4,vz:(Math.random()-.5)*5,life:.45})}}updateParticles(e){for(let t=this.particles.length-1;t>=0;t--){let n=this.particles[t];n.life-=e,n.life<=0?(this.scene.remove(n.mesh),this.particles.splice(t,1)):(n.vy-=14*e,n.mesh.position.x+=n.vx*e,n.mesh.position.y+=n.vy*e,n.mesh.position.z+=n.vz*e,n.mesh.scale.setScalar(Math.max(.1,n.life*2)))}}updateCamera(){let e=this.playerX,t=this.playerY+1.55,n=this.playerZ;if(this.camMode===`first`&&this.isPlaying){this.camera.position.set(e,t,n);let r=e-Math.sin(this.camYaw)*Math.cos(this.camPitch),i=t-Math.sin(this.camPitch),a=n-Math.cos(this.camYaw)*Math.cos(this.camPitch);this.camera.lookAt(r,i,a);return}if(!this.isPlaying){let r=3.8,i=.08,a=Math.sin(this.camYaw)*Math.cos(i),o=Math.sin(i),s=Math.cos(this.camYaw)*Math.cos(i);this.camera.position.set(e+a*r,t-.15+o*r,n+s*r),this.camera.lookAt(e,t-.35,n);return}let r=this.camMode===`side`?7:6.2,i=Math.sin(this.camYaw)*Math.cos(this.camPitch),a=Math.sin(this.camPitch),o=Math.cos(this.camYaw)*Math.cos(this.camPitch),s=r;for(let c=1;c<=r;c+=.4){let r=e+i*c,l=t+a*c,u=n+o*c;if(this.world.isSolid(Math.floor(r),Math.floor(l),Math.floor(u))){s=Math.max(1.4,c-.5);break}}this.camera.position.set(e+i*s,Math.max(1.5,t+a*s),n+o*s),this.camera.lookAt(e,t-.1,n)}updateHoverCursor(e){if(!this.isPlaying||this.isDead||this.modalOpen){this.cursorMesh.visible=!1;return}if(e-this.lastHoverAt<70)return;this.lastHoverAt=e;let t=this.camMode===`first`?this._centerNdc:this.mouseNdc;this.raycaster.setFromCamera(t,this.camera);let n=this.raycaster.intersectObjects(this.collectNearbyBlockMeshes(),!1);if(n.length===0||n[0].instanceId===void 0){this.cursorMesh.visible=!1,this.placeMode||(this.btnMode.className=`hud-btn btn-blue`);return}let r=n[0].object,i=this.getCoordForHit(r,n[0].instanceId);if(!i){this.cursorMesh.visible=!1;return}let a=Math.hypot(i.x+.5-this.playerX,i.y+.5-(this.playerY+1),i.z+.5-this.playerZ),o=this.world.get(i.x,i.y,i.z),s=this.placeMode?a<=8.5:a<=8.5&&this.canBreakWithCurrentTool(o);this.cursorMat.color.setHex(s?2278750:3718648),this.cursorMesh.position.set(i.x+.5,i.y+.5,i.z+.5),this.cursorMesh.visible=!0,this.placeMode?this.btnMode.className=`hud-btn btn-green`:this.btnMode.className=`hud-btn ${s?`btn-green`:`btn-blue`}`}showToast(e){this.toastEl.textContent=e,this.toastEl.classList.remove(`hidden`),window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.add(`hidden`)},3600)}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),window.removeEventListener(`resize`,this.onResize),window.removeEventListener(`keydown`,this.onKeyDown),window.removeEventListener(`keyup`,this.onKeyUp),window.removeEventListener(`pointermove`,this.onPointerMove),window.removeEventListener(`pointerup`,this.onPointerUp),this.renderer.dispose(),this.renderer.domElement.remove()}};function zd(e){return{minX:e.x+36,maxX:e.x+e.w-36,minY:e.y+34,maxY:e.y+e.h-46}}function Bd(e){let t=zd(e);return{x:t.minX+Math.random()*Math.max(10,t.maxX-t.minX),y:t.minY+Math.random()*Math.max(8,t.maxY-t.minY)}}function Vd(e){let t=Date.now(),n=[],r=[{kind:`chicken`,count:4,speed:34},{kind:`cow`,count:3,speed:22},{kind:`pig`,count:3,speed:28},{kind:`sheep`,count:4,speed:26},{kind:`lamb`,count:4,speed:32},{kind:`goat`,count:3,speed:30}],i=0;for(let a of r){let r=e[a.kind],o=zd(r);for(let e=0;e<a.count;e++){let s=o.minX+(o.maxX-o.minX)*(e+.5)/a.count,c=o.minY+(o.maxY-o.minY)*(e%2==0?.38:.72),l=Bd(r);n.push({kind:a.kind,x:s,y:c,targetX:l.x,targetY:l.y,facing:e%2==0?1:-1,speed:a.speed+e%2*4,waitUntil:t+600+e*500,walkPhase:i*1.4,actionPhase:i*.9,blinkUntil:0,nextBlinkAt:t+1800+i*600,seed:i+1}),i++}}return n}function Hd(e,t,n,r,i){for(let a of e){if(r>=a.nextBlinkAt&&(a.blinkUntil=r+140,a.nextBlinkAt=r+2200+Math.random()*2800),!i[a.kind]||(a.actionPhase+=n*3.5,r<a.waitUntil))continue;let e=a.targetX-a.x,o=a.targetY-a.y,s=Math.hypot(e,o);if(s<4){a.waitUntil=r+1200+Math.random()*2e3;let e=Bd(t[a.kind]);a.targetX=e.x,a.targetY=e.y;continue}Math.abs(e)>1.5&&(a.facing=e>=0?1:-1);let c=Math.min(s,a.speed*n);a.x+=e/s*c,a.y+=o/s*c,a.walkPhase+=n*(a.kind===`chicken`?11:7)}}function Ud(e,t,n,r,i){i?(e.strokeStyle=`#1e293b`,e.lineWidth=1.6,e.beginPath(),e.moveTo(t-r,n),e.lineTo(t+r,n),e.stroke()):(e.fillStyle=`#0f172a`,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill(),e.fillStyle=`#ffffff`,e.beginPath(),e.arc(t-r*.32,n-r*.35,Math.max(.8,r*.38),0,Math.PI*2),e.fill())}function Wd(e,t,n,r,i){let a=r>=t.waitUntil,o=!a&&Math.sin(t.actionPhase+t.seed)>.35,s=n?Math.abs(Math.sin(i*5.2+t.seed))*4.5:a?Math.abs(Math.sin(t.walkPhase))*1.8:0,c=a?Math.sin(t.walkPhase)*3.5:0,l=r<t.blinkUntil;e.save(),e.translate(t.x,t.y),e.fillStyle=`rgba(20, 83, 45, 0.25)`,e.beginPath(),e.ellipse(0,8,12,4.5,0,0,Math.PI*2),e.fill(),e.scale(t.facing,1),e.translate(0,-s),e.strokeStyle=`#ea580c`,e.lineWidth=2.2,e.lineCap=`round`,e.beginPath(),e.moveTo(-3,2),e.lineTo(-3-c,7.5),e.moveTo(3,2),e.lineTo(3+c,7.5),e.stroke(),e.fillStyle=`#fef3c7`,e.strokeStyle=`#d97706`,e.lineWidth=1.4,e.beginPath(),e.moveTo(-8,-2),e.quadraticCurveTo(-16,-9,-12,1),e.quadraticCurveTo(-17,-2,-10,4),e.closePath(),e.fill(),e.stroke(),e.fillStyle=`#fffbeb`,e.strokeStyle=`#b45309`,e.lineWidth=1.6,e.beginPath(),e.ellipse(0,-1,10.5,8,0,0,Math.PI*2),e.fill(),e.stroke();let u=n?Math.sin(i*12+t.seed)*.35:-.1;e.save(),e.translate(-1,-1),e.rotate(u),e.fillStyle=`#fde68a`,e.strokeStyle=`#d97706`,e.lineWidth=1.3,e.beginPath(),e.ellipse(0,0,6,4.2,.2,0,Math.PI*2),e.fill(),e.stroke(),e.restore(),e.save(),e.translate(7,-6),e.rotate(o?.55:0),e.fillStyle=`#ef4444`,e.beginPath(),e.arc(-1,-6.5,2.6,0,Math.PI*2),e.arc(2,-7,2.8,0,Math.PI*2),e.arc(4.8,-5.5,2.2,0,Math.PI*2),e.fill(),e.fillStyle=`#fffbeb`,e.strokeStyle=`#b45309`,e.lineWidth=1.5,e.beginPath(),e.arc(1.5,-1,5.8,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#ef4444`,e.beginPath(),e.ellipse(4.5,3.8,2,2.8,0,0,Math.PI*2),e.fill(),e.fillStyle=`#f97316`,e.beginPath(),e.moveTo(6.5,-2.5),e.lineTo(11.5,-.5),e.lineTo(6.5,1.5),e.closePath(),e.fill(),Ud(e,3.5,-2,1.7,l),e.restore(),e.restore()}function Gd(e,t,n,r,i){let a=r>=t.waitUntil,o=!a&&Math.sin(t.actionPhase+t.seed)>.25,s=n?Math.abs(Math.sin(i*4.2+t.seed))*3.5:a?Math.abs(Math.sin(t.walkPhase))*1.4:0,c=a?Math.sin(t.walkPhase)*3.2:0,l=r<t.blinkUntil;e.save(),e.translate(t.x,t.y),e.fillStyle=`rgba(20, 83, 45, 0.28)`,e.beginPath(),e.ellipse(0,12,20,6,0,0,Math.PI*2),e.fill(),e.scale(t.facing,1),e.translate(0,-s);let u=Math.sin(i*4+t.seed)*4;e.strokeStyle=`#334155`,e.lineWidth=2,e.beginPath(),e.moveTo(-17,-4),e.quadraticCurveTo(-23,2,-21+u*.4,8),e.stroke(),e.fillStyle=`#1e293b`,e.beginPath(),e.ellipse(-21+u*.4,9,2.8,3.4,0,0,Math.PI*2),e.fill();let d=[-12,-6,6,12];for(let t=0;t<4;t++){let n=t%2==0?1:-1,r=d[t]+n*c*.6;e.strokeStyle=`#f8fafc`,e.lineWidth=4,e.lineCap=`round`,e.beginPath(),e.moveTo(d[t],3),e.lineTo(r,11.5),e.stroke(),e.fillStyle=`#334155`,e.fillRect(r-2.3,10,4.6,2.5)}e.fillStyle=`#f9a8d4`,e.strokeStyle=`#db2777`,e.lineWidth=1.2,e.beginPath(),e.ellipse(-5,6.5,5.5,3.6,0,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#ffffff`,e.strokeStyle=`#475569`,e.lineWidth=1.7,e.beginPath(),e.ellipse(-1,-3,18,11.5,0,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#1e293b`,e.beginPath(),e.ellipse(-8,-6,5,3.8,-.3,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(2,-1,4.5,4.2,.4,0,Math.PI*2),e.fill(),e.strokeStyle=`#dc2626`,e.lineWidth=3,e.beginPath(),e.moveTo(11,-10),e.lineTo(13,3),e.stroke(),e.fillStyle=`#facc15`,e.strokeStyle=`#92400e`,e.lineWidth=1.2,e.beginPath(),e.arc(13.5,5.2,3.2,0,Math.PI*2),e.fill(),e.stroke(),e.save(),e.translate(15,-7),e.rotate(o?.35:0),e.fillStyle=`#ffffff`,e.strokeStyle=`#475569`,e.lineWidth=1.4,e.beginPath(),e.ellipse(-4,-5,4.8,2.3,-.5,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#fde68a`,e.strokeStyle=`#b45309`,e.lineWidth=1.2,e.beginPath(),e.moveTo(-2,-7),e.quadraticCurveTo(-4,-13,0,-12),e.quadraticCurveTo(1,-9,1,-7),e.fill(),e.stroke(),e.fillStyle=`#ffffff`,e.strokeStyle=`#475569`,e.lineWidth=1.6,e.beginPath(),e.ellipse(3,-1,8.2,7.2,0,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#1e293b`,e.beginPath(),e.arc(4,-3.5,3.2,0,Math.PI*2),e.fill(),Ud(e,4.2,-3.6,1.9,l),e.fillStyle=`#fbcfe8`,e.strokeStyle=`#db2777`,e.lineWidth=1.3,e.beginPath(),e.ellipse(7.5,2.5,5.5,4,0,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#9d174d`,e.beginPath(),e.arc(6.5,2,1.1,0,Math.PI*2),e.arc(9.8,2.2,1.1,0,Math.PI*2),e.fill(),e.restore(),e.restore()}function Kd(e,t,n,r,i){let a=r>=t.waitUntil,o=n?Math.abs(Math.sin(i*4.8+t.seed))*3.5:a?Math.abs(Math.sin(t.walkPhase))*1.5:0,s=a?Math.sin(t.walkPhase)*3:0,c=r<t.blinkUntil,l=n?1.12:1;e.save(),e.translate(t.x,t.y),e.fillStyle=`rgba(20, 83, 45, 0.25)`,e.beginPath(),e.ellipse(0,10,15,5,0,0,Math.PI*2),e.fill(),e.scale(t.facing,1),e.translate(0,-o);let u=[-8,-3,3,8];for(let t=0;t<4;t++){let n=t%2==0?1:-1;e.strokeStyle=`#334155`,e.lineWidth=2.8,e.lineCap=`round`,e.beginPath(),e.moveTo(u[t],3),e.lineTo(u[t]+n*s*.6,9.5),e.stroke()}e.save(),e.scale(l,l);let d=[[-9,-2,6.2],[-4,-7,6.8],[3,-7,6.8],[8,-2,6.2],[4,2.5,6.2],[-4,2.5,6.2],[0,-2,7.8]];e.fillStyle=n?`#fffbeb`:`#f8fafc`,e.strokeStyle=n?`#fbbf24`:`#94a3b8`,e.lineWidth=1.6;for(let[t,n,r]of d)e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill(),e.stroke();e.fillStyle=n?`#fffbeb`:`#f8fafc`;for(let[t,n,r]of d)e.beginPath(),e.arc(t,n,Math.max(2,r-1.2),0,Math.PI*2),e.fill();e.restore(),e.save(),e.translate(11,-3),e.fillStyle=`#334155`,e.strokeStyle=`#1e293b`,e.lineWidth=1.4,e.beginPath(),e.ellipse(-4,-3,4.2,2.1,-.5,0,Math.PI*2),e.fill(),e.stroke(),e.beginPath(),e.ellipse(1,0,5.8,5.2,0,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#f8fafc`,e.beginPath(),e.arc(0,-5,3.6,0,Math.PI*2),e.arc(2.5,-4.5,2.8,0,Math.PI*2),e.fill(),c?(e.strokeStyle=`#e2e8f0`,e.lineWidth=1.5,e.beginPath(),e.moveTo(1.2,-1),e.lineTo(4.2,-1),e.stroke()):(e.fillStyle=`#ffffff`,e.beginPath(),e.arc(2.8,-1,2.1,0,Math.PI*2),e.fill(),e.fillStyle=`#0f172a`,e.beginPath(),e.arc(3.2,-1,1.2,0,Math.PI*2),e.fill()),e.restore(),e.restore()}function qd(e,t,n,r,i){e.save(),e.translate(t,n);let a=Math.sin(i*4)*2.5;e.strokeStyle=`rgba(224, 242, 254, 0.85)`,e.lineWidth=1.8,e.beginPath(),e.ellipse(0,6,17+a,5.5,0,0,Math.PI*2),e.stroke(),e.scale(r,1);let o=Math.sin(i*3.8)*1.4;e.translate(0,o),e.fillStyle=`#fde047`,e.strokeStyle=`#ca8a04`,e.lineWidth=1.5,e.beginPath(),e.ellipse(0,1,12,7.5,0,0,Math.PI*2),e.fill(),e.stroke(),e.beginPath(),e.moveTo(-10,-1),e.lineTo(-15,-6),e.lineTo(-7,-3),e.closePath(),e.fill(),e.fillStyle=`#facc15`,e.beginPath(),e.ellipse(-1,1.5,6.5,4,-.15,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#fef08a`,e.beginPath(),e.arc(8.5,-5.5,5.5,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#f97316`,e.beginPath(),e.ellipse(15,-4.8,4.2,2,.1,0,Math.PI*2),e.fill(),Ud(e,10,-6.5,1.5,!1),e.restore()}function Jd(e,t,n,r,i){let a=r>=t.waitUntil,o=n?Math.abs(Math.sin(i*4.8+t.seed))*4:a?Math.abs(Math.sin(t.walkPhase))*1.5:0,s=a?Math.sin(t.walkPhase)*3.2:0,c=r<t.blinkUntil;e.save(),e.translate(t.x,t.y),e.fillStyle=`rgba(20, 83, 45, 0.25)`,e.beginPath(),e.ellipse(0,10,16,5.2,0,0,Math.PI*2),e.fill(),e.scale(t.facing,1),e.translate(0,-o),e.strokeStyle=`#db2777`,e.lineWidth=2.1,e.beginPath(),e.moveTo(-14,-2),e.bezierCurveTo(-21,-8,-22,2,-17,1),e.stroke();let l=[-9,-4,4,9];for(let t=0;t<4;t++){let n=t%2==0?1:-1,r=l[t]+n*s*.6;e.strokeStyle=`#fda4af`,e.lineWidth=3.2,e.lineCap=`round`,e.beginPath(),e.moveTo(l[t],2),e.lineTo(r,9.5),e.stroke(),e.fillStyle=`#475569`,e.fillRect(r-2,8,4,2.2)}e.fillStyle=`#fda4af`,e.strokeStyle=`#be185d`,e.lineWidth=1.6,e.beginPath(),e.ellipse(-1,-2,15,10,0,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#fb7185`,e.beginPath(),e.ellipse(-5,-5,4.5,3,-.2,0,Math.PI*2),e.fill(),e.save(),e.translate(12,-5),e.fillStyle=`#fb7185`,e.strokeStyle=`#be185d`,e.lineWidth=1.4,e.beginPath(),e.ellipse(-3,-6,4.4,2.6,-.5,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#fecdd3`,e.beginPath(),e.arc(1,0,7.2,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#fb7185`,e.beginPath(),e.ellipse(7.2,1.5,4.2,3.3,0,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#881337`,e.beginPath(),e.arc(6.5,1.2,1,0,Math.PI*2),e.arc(9,1.4,1,0,Math.PI*2),e.fill(),Ud(e,2.8,-2.5,1.7,c),e.restore(),e.restore()}function Yd(e,t,n,r,i){let a=r>=t.waitUntil,o=!a&&Math.sin(t.actionPhase+t.seed)>.3,s=n?Math.abs(Math.sin(i*4.6+t.seed))*3.8:a?Math.abs(Math.sin(t.walkPhase))*1.6:0,c=a?Math.sin(t.walkPhase)*3.2:0,l=r<t.blinkUntil;e.save(),e.translate(t.x,t.y),e.fillStyle=`rgba(20, 83, 45, 0.25)`,e.beginPath(),e.ellipse(0,10,15,5,0,0,Math.PI*2),e.fill(),e.scale(t.facing,1),e.translate(0,-s),e.fillStyle=`#fde68a`,e.strokeStyle=`#92400e`,e.lineWidth=1.4,e.beginPath(),e.ellipse(-14,-6,3.8,2.2,-.7,0,Math.PI*2),e.fill(),e.stroke();let u=[-8,-3,3,8];for(let t=0;t<4;t++){let n=t%2==0?1:-1,r=u[t]+n*c*.6;e.strokeStyle=`#fef3c7`,e.lineWidth=2.8,e.lineCap=`round`,e.beginPath(),e.moveTo(u[t],2),e.lineTo(r,9.5),e.stroke(),e.fillStyle=`#334155`,e.fillRect(r-1.8,8,3.6,2)}e.fillStyle=`#fef3c7`,e.strokeStyle=`#92400e`,e.lineWidth=1.5,e.beginPath(),e.ellipse(0,-2,14,8.8,0,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#d6d3d1`,e.beginPath(),e.ellipse(-2,-4,6.5,4.2,.1,0,Math.PI*2),e.fill(),e.save(),e.translate(12,-7),e.rotate(o?.35:0),e.strokeStyle=`#78350f`,e.lineWidth=2.6,e.beginPath(),e.moveTo(-1,-5),e.quadraticCurveTo(-5,-13,-10,-10),e.moveTo(2,-5),e.quadraticCurveTo(0,-13,-5,-11),e.stroke(),e.fillStyle=`#e7e5e4`,e.strokeStyle=`#78350f`,e.lineWidth=1.3,e.beginPath(),e.ellipse(-3.5,-2,4.5,2,-.4,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#e7e5e4`,e.beginPath(),e.moveTo(2,4),e.lineTo(6.5,4),e.lineTo(4.2,9.5),e.closePath(),e.fill(),e.stroke(),e.fillStyle=`#fef3c7`,e.beginPath(),e.ellipse(2,0,6.5,5.2,0,0,Math.PI*2),e.fill(),e.stroke(),Ud(e,3.8,-1.2,1.6,l),e.restore(),e.restore()}function Xd(e,t,n,r,i,a){e.save(),e.translate(t,n),e.strokeStyle=`rgba(224, 242, 254, 0.55)`,e.lineWidth=1.4,e.beginPath(),e.ellipse(0,2,14+Math.sin(a*4)*2,5,0,0,Math.PI*2),e.stroke(),e.scale(r,1);let o=Math.sin(a*9)*3;e.fillStyle=i,e.strokeStyle=`#0f172a`,e.lineWidth=1.1,e.beginPath(),e.moveTo(-7,0),e.lineTo(-14,-5+o*.4),e.lineTo(-14,5+o*.4),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.moveTo(-2,-4),e.lineTo(-6,-8),e.lineTo(3,-4),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.ellipse(0,0,8.5,4.8,0,0,Math.PI*2),e.fill(),e.stroke(),Ud(e,4.5,-1,1.2,!1),e.restore()}function Zd(e,t,n,r,i){let a=r>=t.waitUntil,o=n?Math.abs(Math.sin(i*6+t.seed))*4.5:a?Math.abs(Math.sin(t.walkPhase))*2.2:Math.max(0,Math.sin(i*3.5+t.seed))*1.4,s=a?Math.sin(t.walkPhase)*2.6:0,c=r<t.blinkUntil;e.save(),e.translate(t.x,t.y),e.fillStyle=`rgba(20, 83, 45, 0.22)`,e.beginPath(),e.ellipse(0,8.5,11.5,4.2,0,0,Math.PI*2),e.fill(),e.scale(t.facing,1),e.translate(0,-o);let l=[-6,-2.5,2.5,6];for(let t=0;t<4;t++){let n=t%2==0?1:-1;e.strokeStyle=`#334155`,e.lineWidth=2.4,e.lineCap=`round`,e.beginPath(),e.moveTo(l[t],2),e.lineTo(l[t]+n*s*.6,7.8),e.stroke()}let u=[[-7,-1.5,5],[-3,-5.5,5.4],[2.5,-5.5,5.4],[6.5,-1.5,5],[3,2,5],[-3,2,5],[0,-1.5,6.2]];e.fillStyle=n?`#fffbeb`:`#fef9c3`,e.strokeStyle=n?`#f472b6`:`#d6d3d1`,e.lineWidth=1.4;for(let[t,n,r]of u)e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill(),e.stroke();e.fillStyle=n?`#fffbeb`:`#fef9c3`;for(let[t,n,r]of u)e.beginPath(),e.arc(t,n,Math.max(1.8,r-1.1),0,Math.PI*2),e.fill();e.save(),e.translate(9,-2.8),e.fillStyle=`#fef3c7`,e.strokeStyle=`#a8a29e`,e.lineWidth=1.2,e.beginPath(),e.ellipse(-3.5,-2.5,3.8,1.9,-.5,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#fda4af`,e.beginPath(),e.ellipse(-3.5,-2.5,2.2,.9,-.5,0,Math.PI*2),e.fill(),e.fillStyle=`#fef3c7`,e.strokeStyle=`#a8a29e`,e.lineWidth=1.3,e.beginPath(),e.ellipse(.8,0,5.2,4.6,0,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#fffbeb`,e.beginPath(),e.arc(0,-4.4,3,0,Math.PI*2),e.arc(2.2,-4,2.4,0,Math.PI*2),e.fill(),e.fillStyle=`#fda4af`,e.beginPath(),e.arc(2.6,1.5,1.4,0,Math.PI*2),e.fill(),Ud(e,2.8,-.8,1.6,c),e.restore(),e.restore()}function Qd(e,t,n,r,i){let a=Math.sin(i*5)*2.5;if(e.save(),e.translate(n,r+a),t===`chicken`)e.fillStyle=`#d97706`,e.strokeStyle=`#92400e`,e.lineWidth=1.4,e.beginPath(),e.ellipse(0,4,12,5.5,0,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#fffbeb`,e.strokeStyle=`#b45309`,e.beginPath(),e.ellipse(-4,0,4.2,5.5,-.2,0,Math.PI*2),e.fill(),e.stroke(),e.beginPath(),e.ellipse(4,0,4.2,5.5,.2,0,Math.PI*2),e.fill(),e.stroke();else if(t===`cow`)e.fillStyle=`#cbd5e1`,e.strokeStyle=`#475569`,e.lineWidth=1.5,e.beginPath(),e.moveTo(-8,-5),e.lineTo(8,-5),e.lineTo(6.5,8),e.lineTo(-6.5,8),e.closePath(),e.fill(),e.stroke(),e.fillStyle=`#ffffff`,e.beginPath(),e.ellipse(0,-5,8,3,0,0,Math.PI*2),e.fill(),e.stroke();else if(t===`pig`){e.fillStyle=`#92400e`,e.strokeStyle=`#451a03`,e.lineWidth=1.3,e.beginPath(),e.roundRect(-11,-3,22,10,4),e.fill(),e.stroke();for(let t of[-1,3])e.fillStyle=`#dc2626`,e.fillRect(-8,t,16,3),e.fillStyle=`#fef3c7`,e.fillRect(-8,t+1,16,1)}else t===`goat`?(e.fillStyle=`#fef3c7`,e.strokeStyle=`#92400e`,e.lineWidth=1.4,e.beginPath(),e.roundRect(-6,-6,12,14,4),e.fill(),e.stroke(),e.fillStyle=`#ffffff`,e.beginPath(),e.ellipse(0,-6,5.5,2.5,0,0,Math.PI*2),e.fill(),e.stroke()):t===`lamb`?(e.fillStyle=`#fffbeb`,e.strokeStyle=`#a8a29e`,e.lineWidth=1.4,e.beginPath(),e.arc(-4,0,5.5,0,Math.PI*2),e.arc(4,0,5.5,0,Math.PI*2),e.arc(0,-3.5,5.8,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#f472b6`,e.fillRect(-7,-1,14,3)):(e.fillStyle=`#b45309`,e.strokeStyle=`#78350f`,e.lineWidth=1.4,e.beginPath(),e.moveTo(-9,0),e.lineTo(9,0),e.lineTo(7,8),e.lineTo(-7,8),e.closePath(),e.fill(),e.stroke(),e.fillStyle=`#f8fafc`,e.strokeStyle=`#94a3b8`,e.beginPath(),e.arc(-3,-2,4.5,0,Math.PI*2),e.arc(3,-2,4.5,0,Math.PI*2),e.arc(0,-5,4.5,0,Math.PI*2),e.fill(),e.stroke());e.restore()}function $d(e,t,n){return{kind:e,x:t,y:n,targetX:t,targetY:n,facing:1,speed:0,waitUntil:2**53-1,walkPhase:0,actionPhase:0,blinkUntil:0,nextBlinkAt:2**53-1,seed:1}}function ef(e){let t=document.createElement(`canvas`);t.className=`fh-preview-canvas`,t.width=300,t.height=136;let n=t.getContext(`2d`);n.scale(2,2);let r=n.createLinearGradient(0,0,0,68);switch(r.addColorStop(0,`#fef9c3`),r.addColorStop(.68,`#fef3c7`),r.addColorStop(1,`#dcfce7`),n.fillStyle=r,n.fillRect(0,0,150,68),e){case`wheat`:for(let e=-3;e<=3;e++)n.strokeStyle=`#ca8a04`,n.lineWidth=2.6,n.beginPath(),n.moveTo(75+e*3,56),n.quadraticCurveTo(75+e*4,36,75+e*7,20),n.stroke(),n.fillStyle=`#fde047`,n.strokeStyle=`#a16207`,n.lineWidth=1.2,n.beginPath(),n.ellipse(75+e*7,20,4.2,8.2,e*.1,0,Math.PI*2),n.fill(),n.stroke();n.fillStyle=`#dc2626`,n.fillRect(64,41,22,5);break;case`corn`:n.save(),n.translate(75,36),n.fillStyle=`#16a34a`,n.strokeStyle=`#14532d`,n.lineWidth=1.5,n.beginPath(),n.ellipse(-10,6,8,18,-.35,0,Math.PI*2),n.ellipse(10,6,8,18,.35,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle=`#facc15`,n.strokeStyle=`#a16207`,n.beginPath(),n.ellipse(0,-2,10,21,0,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle=`#fde047`;for(let e=-14;e<=8;e+=7)for(let t=-4;t<=4;t+=4)n.beginPath(),n.arc(t,e,1.8,0,Math.PI*2),n.fill();n.restore();break;case`carrot`:for(let[e,t]of[[-16,-.25],[0,0],[16,.25]])n.save(),n.translate(75+e,38),n.rotate(t),n.fillStyle=`#22c55e`,n.beginPath(),n.ellipse(-3,-17,3.2,7.5,-.35,0,Math.PI*2),n.ellipse(3,-17,3.2,7.5,.35,0,Math.PI*2),n.fill(),n.fillStyle=`#f97316`,n.strokeStyle=`#c2410c`,n.lineWidth=1.4,n.beginPath(),n.moveTo(-6.5,-10),n.lineTo(6.5,-10),n.lineTo(0,16),n.closePath(),n.fill(),n.stroke(),n.restore();break;case`strawberry`:for(let[e,t,r]of[[59,38,.85],[91,38,.85],[75,40,1.05]]){n.save(),n.translate(e,t),n.scale(r,r),n.fillStyle=`#ef4444`,n.strokeStyle=`#991b1b`,n.lineWidth=1.4,n.beginPath(),n.moveTo(-10,-8),n.quadraticCurveTo(0,-13,10,-8),n.quadraticCurveTo(12,8,0,14),n.quadraticCurveTo(-12,8,-10,-8),n.closePath(),n.fill(),n.stroke(),n.fillStyle=`#16a34a`,n.beginPath(),n.ellipse(-4,-10,5,2.5,-.3,0,Math.PI*2),n.ellipse(4,-10,5,2.5,.3,0,Math.PI*2),n.fill(),n.fillStyle=`#fef08a`;for(let[e,t]of[[-4,-2],[4,-2],[0,3],[-3,7],[3,7]])n.beginPath(),n.arc(e,t,1,0,Math.PI*2),n.fill();n.restore()}break;case`egg`:n.fillStyle=`#d97706`,n.strokeStyle=`#92400e`,n.lineWidth=1.6,n.beginPath(),n.ellipse(75,48,30,10,0,0,Math.PI*2),n.fill(),n.stroke();for(let[e,t,r]of[[63,37,-.25],[87,37,.25],[75,34,0]])n.save(),n.translate(e,t),n.rotate(r),n.fillStyle=`#fffbeb`,n.strokeStyle=`#b45309`,n.lineWidth=1.5,n.beginPath(),n.ellipse(0,0,8,11,0,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle=`#ffffff`,n.beginPath(),n.arc(-2.5,-4,2,0,Math.PI*2),n.fill(),n.restore();break;case`milk`:n.fillStyle=`#e0f2fe`,n.strokeStyle=`#0284c7`,n.lineWidth=1.6,n.beginPath(),n.roundRect(51,26,18,28,5),n.fill(),n.stroke(),n.fillStyle=`#ffffff`,n.fillRect(53,34,14,18),n.fillStyle=`#dc2626`,n.fillRect(55,21,10,5),n.fillStyle=`#cbd5e1`,n.strokeStyle=`#475569`,n.beginPath(),n.moveTo(77,28),n.lineTo(101,28),n.lineTo(97,54),n.lineTo(81,54),n.closePath(),n.fill(),n.stroke(),n.fillStyle=`#ffffff`,n.beginPath(),n.ellipse(89,28,12,4,0,0,Math.PI*2),n.fill(),n.stroke();break;case`wool`:for(let[e,t,r]of[[61,42,`#f8fafc`],[89,42,`#e2e8f0`],[75,29,`#fffbeb`]])n.fillStyle=r,n.strokeStyle=`#94a3b8`,n.lineWidth=1.6,n.beginPath(),n.arc(e,t,12,0,Math.PI*2),n.fill(),n.stroke(),n.strokeStyle=`#cbd5e1`,n.lineWidth=1.2,n.beginPath(),n.arc(e,t,7,.2,Math.PI*1.4),n.stroke();break;case`bread`:n.fillStyle=`#d97706`,n.strokeStyle=`#78350f`,n.lineWidth=2,n.beginPath(),n.ellipse(75,39,28,15,0,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle=`#f59e0b`,n.beginPath(),n.ellipse(75,35,22,10,0,0,Math.PI*2),n.fill(),n.strokeStyle=`#fde68a`,n.lineWidth=2.4;for(let e of[-11,0,11])n.beginPath(),n.moveTo(75+e-3,28),n.lineTo(75+e+4,37),n.stroke();break;case`cornbread`:n.fillStyle=`#facc15`,n.strokeStyle=`#b45309`,n.lineWidth=2,n.beginPath(),n.moveTo(51,50),n.lineTo(99,50),n.lineTo(93,24),n.lineTo(57,24),n.closePath(),n.fill(),n.stroke(),n.fillStyle=`#fef9c3`,n.strokeStyle=`#ca8a04`,n.lineWidth=1.3,n.fillRect(69,21,12,7),n.strokeRect(69,21,12,7);break;case`cake`:n.fillStyle=`#cbd5e1`,n.beginPath(),n.ellipse(75,53,28,6,0,0,Math.PI*2),n.fill(),n.fillStyle=`#fbcfe8`,n.strokeStyle=`#be185d`,n.lineWidth=1.6,n.beginPath(),n.roundRect(54,30,42,22,6),n.fill(),n.stroke(),n.fillStyle=`#ffffff`,n.beginPath(),n.roundRect(53,26,44,10,5),n.fill(),n.stroke();for(let e of[-10,0,10])n.fillStyle=`#ef4444`,n.beginPath(),n.arc(75+e,23,4.2,0,Math.PI*2),n.fill();break;case`bacon`:n.fillStyle=`#b45309`,n.strokeStyle=`#78350f`,n.lineWidth=1.8,n.beginPath(),n.roundRect(47,24,56,30,7),n.fill(),n.stroke();for(let e of[-6,1,8])n.fillStyle=`#dc2626`,n.fillRect(54,36+e-2,42,5),n.fillStyle=`#fef3c7`,n.fillRect(54,36+e,42,1.8);break;case`goatMilk`:n.fillStyle=`#fef3c7`,n.strokeStyle=`#92400e`,n.lineWidth=1.8,n.beginPath(),n.roundRect(61,25,28,30,8),n.fill(),n.stroke(),n.beginPath(),n.arc(90,39,7,-Math.PI/2,Math.PI/2),n.stroke(),n.fillStyle=`#ffffff`,n.beginPath(),n.ellipse(75,25,13,5,0,0,Math.PI*2),n.fill(),n.stroke();break;case`fish`:n.fillStyle=`#38bdf8`,n.strokeStyle=`#0284c7`,n.lineWidth=1.6,n.beginPath(),n.ellipse(75,40,42,18,0,0,Math.PI*2),n.fill(),n.stroke(),n.save(),n.translate(75,38),n.scale(1.6,1.6),Xd(n,0,0,1,`#f97316`,.4),n.restore();break;case`water`:{n.strokeStyle=`#38bdf8`,n.lineWidth=1.6,n.beginPath(),n.ellipse(75,52,20,5,0,0,Math.PI*2),n.stroke();let e=n.createRadialGradient(71,32,2,75,38,18);e.addColorStop(0,`#e0f2fe`),e.addColorStop(.45,`#38bdf8`),e.addColorStop(1,`#0284c7`),n.fillStyle=e,n.strokeStyle=`#0369a1`,n.lineWidth=2,n.beginPath(),n.moveTo(75,16),n.bezierCurveTo(91,34,91,50,75,50),n.bezierCurveTo(59,50,59,34,75,16),n.fill(),n.stroke(),n.fillStyle=`rgba(255, 255, 255, 0.85)`,n.beginPath(),n.ellipse(70,37,2.5,5.5,-.35,0,Math.PI*2),n.fill();break}case`softWool`:n.fillStyle=`#fffbeb`,n.strokeStyle=`#a8a29e`,n.lineWidth=1.6;for(let[e,t]of[[63,41],[87,41],[75,30]])n.beginPath(),n.arc(e,t,12,0,Math.PI*2),n.fill(),n.stroke();n.fillStyle=`#f472b6`,n.fillRect(61,28,28,5);break;case`cowPen`:n.fillStyle=`#84cc16`,n.fillRect(10,18,130,44),n.strokeStyle=`#92400e`,n.lineWidth=3,n.strokeRect(10,18,130,44),Gd(n,$d(`cow`,75,42),!1,0,0);break;case`pigPen`:n.fillStyle=`#84cc16`,n.fillRect(10,18,130,44),n.strokeStyle=`#92400e`,n.lineWidth=3,n.strokeRect(10,18,130,44),Jd(n,$d(`pig`,75,40),!1,0,0);break;case`sheepPen`:n.fillStyle=`#84cc16`,n.fillRect(10,18,130,44),n.strokeStyle=`#92400e`,n.lineWidth=3,n.strokeRect(10,18,130,44),Kd(n,$d(`sheep`,75,40),!1,0,0);break;case`lambPen`:n.fillStyle=`#84cc16`,n.fillRect(10,18,130,44),n.strokeStyle=`#92400e`,n.lineWidth=3,n.strokeRect(10,18,130,44),Zd(n,$d(`lamb`,75,40),!1,0,0);break;case`goatPen`:n.fillStyle=`#84cc16`,n.fillRect(10,18,130,44),n.strokeStyle=`#92400e`,n.lineWidth=3,n.strokeRect(10,18,130,44),Yd(n,$d(`goat`,75,40),!1,0,0);break;case`well`:n.fillStyle=`#84cc16`,n.fillRect(10,18,130,44),n.strokeStyle=`#65a30d`,n.lineWidth=2,n.strokeRect(10,18,130,44),n.fillStyle=`#94a3b8`,n.strokeStyle=`#475569`,n.lineWidth=2,n.beginPath(),n.roundRect(57,38,36,20,6),n.fill(),n.stroke(),n.fillStyle=`#38bdf8`,n.beginPath(),n.ellipse(75,40,14,5,0,0,Math.PI*2),n.fill(),n.fillStyle=`#78350f`,n.fillRect(60,20,4,20),n.fillRect(86,20,4,20),n.fillRect(60,22,30,3),n.strokeStyle=`#a16207`,n.lineWidth=1.4,n.beginPath(),n.moveTo(75,25),n.lineTo(75,33),n.stroke(),n.fillStyle=`#b45309`,n.fillRect(71,33,8,6),n.fillStyle=`#b91c1c`,n.strokeStyle=`#7f1d1d`,n.lineWidth=1.8,n.beginPath(),n.moveTo(53,23),n.lineTo(75,8),n.lineTo(97,23),n.closePath(),n.fill(),n.stroke();break;case`fertilizer`:n.fillStyle=`#16a34a`,n.strokeStyle=`#14532d`,n.lineWidth=2,n.beginPath(),n.roundRect(58,22,34,32,8),n.fill(),n.stroke(),n.fillStyle=`#facc15`,n.beginPath(),n.arc(75,38,7,0,Math.PI*2),n.fill(),n.fillStyle=`#fef08a`;for(let[e,t]of[[51,24],[99,28],[95,48]])n.beginPath(),n.arc(e,t,3.2,0,Math.PI*2),n.fill();break;case`feedPack`:n.fillStyle=`#b45309`,n.strokeStyle=`#78350f`,n.lineWidth=2,n.beginPath(),n.roundRect(51,32,48,22,5),n.fill(),n.stroke(),n.fillStyle=`#fde047`,n.strokeStyle=`#a16207`,n.lineWidth=1.4;for(let e of[-14,-4,6,15])n.beginPath(),n.ellipse(75+e,25,4.5,9,.2,0,Math.PI*2),n.fill(),n.stroke()}return t}var tf=`funhay_save_v1`,nf=`Benim Çiftliğim`,rf=2200,af=1400,of=24,sf=[{id:`wheat`,nameTr:`Buğday`,nameEn:`Wheat`,nameAu:`Aussie Wheat`,seedCost:0,growMs:4e3,yieldCount:2,sellPrice:6,xp:4},{id:`corn`,nameTr:`Mısır`,nameEn:`Corn`,nameAu:`Sweet Corn`,seedCost:5,growMs:7e3,yieldCount:2,sellPrice:14,xp:7},{id:`carrot`,nameTr:`Havuç`,nameEn:`Carrot`,nameAu:`Outback Carrot`,seedCost:10,growMs:1e4,yieldCount:2,sellPrice:26,xp:11},{id:`strawberry`,nameTr:`Çilek`,nameEn:`Strawberry`,nameAu:`Bush Berry`,seedCost:18,growMs:14e3,yieldCount:2,sellPrice:45,xp:16}],cf={wheat:{id:`wheat`,nameTr:`Buğday`,nameEn:`Wheat`,nameAu:`Aussie Wheat`,sellPrice:6},corn:{id:`corn`,nameTr:`Mısır`,nameEn:`Corn`,nameAu:`Sweet Corn`,sellPrice:14},carrot:{id:`carrot`,nameTr:`Havuç`,nameEn:`Carrot`,nameAu:`Outback Carrot`,sellPrice:26},strawberry:{id:`strawberry`,nameTr:`Çilek`,nameEn:`Strawberry`,nameAu:`Bush Berry`,sellPrice:45},egg:{id:`egg`,nameTr:`Yumurta`,nameEn:`Egg`,nameAu:`Chook Egg`,sellPrice:18},milk:{id:`milk`,nameTr:`Süt`,nameEn:`Milk`,nameAu:`Dairy Milk`,sellPrice:32},wool:{id:`wool`,nameTr:`Yün`,nameEn:`Wool`,nameAu:`Merino Wool`,sellPrice:50},softWool:{id:`softWool`,nameTr:`Kuzu Yünü`,nameEn:`Lamb Wool`,nameAu:`Aussie Fleece`,sellPrice:48},bacon:{id:`bacon`,nameTr:`Pastırma`,nameEn:`Bacon`,nameAu:`Aussie Bacon`,sellPrice:42},goatMilk:{id:`goatMilk`,nameTr:`Keçi Sütü`,nameEn:`Goat Milk`,nameAu:`Bush Goat Milk`,sellPrice:56},fish:{id:`fish`,nameTr:`Balık`,nameEn:`Fish`,nameAu:`Barramundi`,sellPrice:30},water:{id:`water`,nameTr:`Su`,nameEn:`Water`,nameAu:`Spring Water`,sellPrice:16},bread:{id:`bread`,nameTr:`Ekmek`,nameEn:`Bread`,nameAu:`Damper Bread`,sellPrice:24},cornbread:{id:`cornbread`,nameTr:`Mısır Ekmeği`,nameEn:`Cornbread`,nameAu:`Bush Cornbread`,sellPrice:36},cake:{id:`cake`,nameTr:`Çilekli Pasta`,nameEn:`Strawberry Cake`,nameAu:`Aussie Pavlova`,sellPrice:110}},lf=[`wheat`,`corn`,`carrot`,`strawberry`,`egg`,`milk`,`wool`,`softWool`,`bacon`,`goatMilk`,`fish`,`water`,`bread`,`cornbread`,`cake`],uf=[{id:`chicken`,titleTr:`Tavuk Kümesi`,titleEn:`Chicken Coop`,titleAu:`Chook Coop`,unlockCost:0,feedGood:`wheat`,feedCount:1,productGood:`egg`,yieldCount:2,durationMs:8e3,xp:10},{id:`cow`,titleTr:`İnek Çayırı`,titleEn:`Cow Pasture`,titleAu:`Cattle Paddock`,unlockCost:60,feedGood:`corn`,feedCount:1,productGood:`milk`,yieldCount:2,durationMs:1e4,xp:16},{id:`pig`,titleTr:`Domuz Ağılı`,titleEn:`Pig Pen`,titleAu:`Piggy Pen`,unlockCost:85,feedGood:`carrot`,feedCount:1,productGood:`bacon`,yieldCount:2,durationMs:11e3,xp:20},{id:`lamb`,titleTr:`Kuzu Çayırı`,titleEn:`Lamb Pasture`,titleAu:`Lamb Paddock`,unlockCost:95,feedGood:`wheat`,feedCount:1,productGood:`softWool`,yieldCount:2,durationMs:9e3,xp:21},{id:`sheep`,titleTr:`Koyun Çayırı`,titleEn:`Sheep Pasture`,titleAu:`Merino Paddock`,unlockCost:110,feedGood:`carrot`,feedCount:1,productGood:`wool`,yieldCount:2,durationMs:12e3,xp:22},{id:`goat`,titleTr:`Keçi Çayırı`,titleEn:`Goat Pasture`,titleAu:`Billy Paddock`,unlockCost:140,feedGood:`corn`,feedCount:1,productGood:`goatMilk`,yieldCount:2,durationMs:12e3,xp:24}],df=[{id:`bread`,titleTr:`Ekmek`,titleEn:`Bread`,titleAu:`Damper Bread`,ingredients:{wheat:2},productGood:`bread`,yieldCount:1,durationMs:5e3,xp:12},{id:`cornbread`,titleTr:`Mısır Ekmeği`,titleEn:`Cornbread`,titleAu:`Bush Cornbread`,ingredients:{corn:2},productGood:`cornbread`,yieldCount:1,durationMs:6e3,xp:18},{id:`cake`,titleTr:`Çilekli Pasta`,titleEn:`Strawberry Cake`,titleAu:`Aussie Pavlova`,ingredients:{strawberry:1,egg:1,milk:1},productGood:`cake`,yieldCount:1,durationMs:7e3,xp:35}],ff=[`Ayşe Teyze`,`Usta Mehmet`,`Ali`,`Zeynep Nine`,`Köylü Hasan`,`Pastacı Ece`],pf={x:170,y:195,w:265,h:205},mf={x:500,y:190,w:250,h:205},hf={x:810,y:215,w:230,h:185},gf={x:1100,y:145,w:175,h:235},_f={x:1360,y:205,w:455,h:170},vf={x:180,y:905,w:155,h:115},yf={x:380,y:950,w:220,h:105},bf={x:760,y:952,w:175,h:105},xf={x:1180,y:865,w:180,h:120},Sf={x:1700,y:910,w:260,h:140},Cf={chicken:{x:1030,y:445,w:335,h:185},cow:{x:1385,y:445,w:335,h:185},pig:{x:1740,y:445,w:335,h:185},sheep:{x:1030,y:660,w:335,h:185},lamb:{x:1385,y:660,w:335,h:185},goat:{x:1740,y:660,w:335,h:185}},wf=6e3,Tf=2,Ef=14,Df=100,Of=3e3,kf=2,Af=8;function jf(e){return e*40}function Mf(e){return sf.find(t=>t.id===e)??sf[0]}function Nf(e,t,n){return t>=e.x&&t<=e.x+e.w&&n>=e.y&&n<=e.y+e.h}function Pf(e){let t=e%6,n=Math.floor(e/6);return{x:156+t*134,y:458+n*102,w:120,h:88}}function Ff(e,t=0){let n=[`wheat`,`corn`,`egg`,`fish`,`bread`,`cornbread`,`carrot`];e.animals.cow.unlocked&&n.push(`milk`,`strawberry`,`cake`),e.animals.pig.unlocked&&n.push(`bacon`),e.animals.lamb.unlocked&&n.push(`softWool`),e.animals.sheep.unlocked&&n.push(`wool`),e.animals.goat.unlocked&&n.push(`goatMilk`),e.well.unlocked&&n.push(`water`);let r=n[Math.floor(Math.random()*n.length)],i=r===`cake`?1:r===`wheat`?4:2+Math.floor(Math.random()*2),a=cf[r].sellPrice*i;return{id:`${Date.now()}-${t}-${Math.floor(Math.random()*9999)}`,customer:ff[Math.floor(Math.random()*ff.length)],item:r,qty:i,rewardCoins:Math.round(a*1.35)+8,rewardXp:Math.max(8,Math.round(i*5+cf[r].sellPrice*.25))}}function If(){let e={farmName:nf,lang:`tr`,coins:120,diamonds:5,xp:0,level:1,activeTool:`wheat`,barn:{wheat:4,corn:0,carrot:0,strawberry:0,egg:0,milk:0,wool:0,softWool:0,bacon:0,goatMilk:0,fish:0,water:0,bread:0,cornbread:0,cake:0},plots:Array.from({length:of},()=>({crop:null,plantedAt:0,readyAt:0})),animals:{chicken:{unlocked:!0,startedAt:0,readyAt:0},cow:{unlocked:!1,startedAt:0,readyAt:0},pig:{unlocked:!1,startedAt:0,readyAt:0},lamb:{unlocked:!1,startedAt:0,readyAt:0},sheep:{unlocked:!1,startedAt:0,readyAt:0},goat:{unlocked:!1,startedAt:0,readyAt:0}},pond:{startedAt:0,readyAt:0},well:{unlocked:!1,startedAt:0,readyAt:0},bakery:{bread:{startedAt:0,readyAt:0},cornbread:{startedAt:0,readyAt:0},cake:{startedAt:0,readyAt:0}},orders:[]};return e.orders=[Ff(e,1),Ff(e,2),Ff(e,3)],e}function Lf(){try{let e=localStorage.getItem(tf);if(!e)return If();let t=JSON.parse(e),n=If(),r=Array.isArray(t.plots)?t.plots:[],i=Array.from({length:of},(e,t)=>{let n=r[t];return n&&typeof n==`object`?{crop:n.crop??null,plantedAt:Number(n.plantedAt)||0,readyAt:Number(n.readyAt)||0}:{crop:null,plantedAt:0,readyAt:0}}),a=t.selectedSeed??t.activeTool,o=a===`sickle`||a===`wheat`||a===`corn`||a===`carrot`||a===`strawberry`?a:n.activeTool;return{farmName:typeof t.farmName==`string`&&t.farmName.trim().length>0?t.farmName.trim().slice(0,28):n.farmName,lang:t.lang===`au`?`au`:t.lang===`en`?`en`:`tr`,coins:typeof t.coins==`number`?t.coins:n.coins,diamonds:typeof t.diamonds==`number`?t.diamonds:n.diamonds,xp:typeof t.xp==`number`?t.xp:n.xp,level:typeof t.level==`number`?t.level:n.level,activeTool:o,barn:{...n.barn,...t.barn??{}},plots:i,animals:{chicken:t.animals?.chicken??n.animals.chicken,cow:t.animals?.cow??n.animals.cow,pig:t.animals?.pig??n.animals.pig,lamb:t.animals?.lamb??n.animals.lamb,sheep:t.animals?.sheep??n.animals.sheep,goat:t.animals?.goat??n.animals.goat},pond:t.pond&&typeof t.pond==`object`?t.pond:n.pond,well:t.well&&typeof t.well==`object`?{unlocked:!!t.well.unlocked,startedAt:Number(t.well.startedAt)||0,readyAt:Number(t.well.readyAt)||0}:n.well,bakery:{bread:t.bakery?.bread??n.bakery.bread,cornbread:t.bakery?.cornbread??n.bakery.cornbread,cake:t.bakery?.cake??n.bakery.cake},orders:Array.isArray(t.orders)&&t.orders.length===3?t.orders:n.orders}}catch{return If()}}function Rf(e){try{localStorage.setItem(tf,JSON.stringify(e))}catch{}}function zf(e,t,n,r,i,a){e.beginPath(),e.roundRect(t,n,r,i,a)}function Bf(e,t,n,r){let i=.8+r*.55;e.save(),e.translate(t,n+8),e.scale(i,i),e.strokeStyle=`#15803d`,e.lineWidth=3.2,e.lineCap=`round`,e.beginPath(),e.moveTo(0,4),e.lineTo(0,-11),e.stroke(),e.fillStyle=`#4ade80`,e.strokeStyle=`#166534`,e.lineWidth=1.4,e.beginPath(),e.ellipse(-6.5,-11,7,3.4,-.45,0,Math.PI*2),e.fill(),e.stroke(),e.beginPath(),e.ellipse(6.5,-11,7,3.4,.45,0,Math.PI*2),e.fill(),e.stroke(),e.restore()}function Vf(e,t,n,r,i){if(e.save(),e.translate(n,r),e.scale(1.18,1.18),t===`wheat`)for(let t of[-18,-6,6,18])e.strokeStyle=`#ca8a04`,e.lineWidth=2.4,e.beginPath(),e.moveTo(t,10),e.quadraticCurveTo(t+i*.5,-2,t+i,-12),e.stroke(),e.fillStyle=`#fde047`,e.strokeStyle=`#a16207`,e.lineWidth=1.2,e.beginPath(),e.ellipse(t+i,-12,4.2,7.5,.15,0,Math.PI*2),e.fill(),e.stroke();else if(t===`corn`)for(let t of[-16,0,16])e.fillStyle=`#16a34a`,e.beginPath(),e.ellipse(t-4,2,4,11,-.25,0,Math.PI*2),e.ellipse(t+4,2,4,11,.25,0,Math.PI*2),e.fill(),e.fillStyle=`#facc15`,e.strokeStyle=`#ca8a04`,e.lineWidth=1.3,e.beginPath(),e.ellipse(t+i*.6,-5,4.8,9.5,0,0,Math.PI*2),e.fill(),e.stroke();else if(t===`carrot`)for(let t of[-18,0,18])e.fillStyle=`#22c55e`,e.strokeStyle=`#15803d`,e.lineWidth=1.2,e.beginPath(),e.ellipse(t-3+i*.5,-10,3,6,-.35,0,Math.PI*2),e.ellipse(t+3+i*.5,-10,3,6,.35,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#f97316`,e.strokeStyle=`#c2410c`,e.beginPath(),e.moveTo(t-5.5,-4),e.lineTo(t+5.5,-4),e.lineTo(t,9),e.closePath(),e.fill(),e.stroke();else{e.fillStyle=`#15803d`;for(let[t,n,r]of[[-14,0,10],[0,-2,12],[14,0,10]])e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill();for(let[t,n]of[[-14+i*.4,1],[-2+i*.4,-4],[12+i*.4,2],[5+i*.4,5]])e.fillStyle=`#ef4444`,e.strokeStyle=`#991b1b`,e.lineWidth=1.1,e.beginPath(),e.arc(t,n,4.2,0,Math.PI*2),e.fill(),e.stroke()}e.restore()}function Hf(e,t,n){e.save(),e.translate(t,n),e.strokeStyle=`#78350f`,e.lineWidth=5,e.lineCap=`round`,e.beginPath(),e.moveTo(-10,12),e.lineTo(-2,2),e.stroke(),e.strokeStyle=`#fde047`,e.fillStyle=`#e2e8f0`,e.lineWidth=2.5,e.beginPath(),e.arc(4,-4,13,Math.PI*.8,Math.PI*2.05,!1),e.quadraticCurveTo(8,-8,-3,3),e.closePath(),e.fill(),e.stroke(),e.restore()}function Uf(e,t){let n=Lf(),r=!1,i=null,a=0,o=0,s=!1,c=0,l=!1,u=0,d=[],f=[],p=Vd(Cf),m=(e,t,r)=>n.lang===`au`?r??t:n.lang===`en`?t:e,h=e=>n.lang===`au`?cf[e].nameAu:n.lang===`en`?cf[e].nameEn:cf[e].nameTr,g=e=>n.lang===`au`?e.titleAu:n.lang===`en`?e.titleEn:e.titleTr,_=e=>n.lang===`au`?e.titleAu:n.lang===`en`?e.titleEn:e.titleTr,v=document.createElement(`div`);v.className=`fh-stage`;let y=document.createElement(`canvas`);y.className=`fh-canvas`;let b=y.getContext(`2d`),x=document.createElement(`div`);x.className=`fh-start-overlay`;let S=document.createElement(`div`);S.className=`fh-start-top`;let C=document.createElement(`img`);C.className=`fh-start-logo`,C.src=`./fun-hay-icon.svg`,C.alt=`Fun-Hay Logo`;let w=document.createElement(`h1`);w.className=`fh-start-title`,w.textContent=`Fun-Hay`;let T=document.createElement(`div`);T.className=`fh-start-title-row`,T.append(C,w);let E=document.createElement(`div`);E.className=`fh-start-sub`,S.append(T,E);let D=document.createElement(`div`);D.className=`fh-start-dock`;let O=document.createElement(`input`);O.type=`text`,O.className=`fh-name-input`,O.maxLength=28,O.value=n.farmName,O.addEventListener(`input`,()=>{let e=O.value.trim();e.length>0&&(n.farmName=e.slice(0,28),Rf(n),qe())});let k=document.createElement(`div`);k.className=`fh-start-row`;let A=document.createElement(`button`);A.type=`button`,A.className=`fh-lang-btn`,A.textContent=`🇹🇷 TR`;let ee=document.createElement(`button`);ee.type=`button`,ee.className=`fh-lang-btn`,ee.textContent=`🇬🇧 EN`;let j=document.createElement(`button`);j.type=`button`,j.className=`fh-lang-btn`,j.textContent=`🇦🇺 AV`;let te=document.createElement(`button`);te.type=`button`,te.className=`fh-start-play-btn`,k.append(A,ee,j),D.append(O,k,te),x.append(S,D);let M=document.createElement(`div`);M.className=`fh-top-hud`;let ne=document.createElement(`button`);ne.type=`button`,ne.className=`fh-star-badge`;let N=document.createElement(`div`);N.className=`fh-star-circle`;let re=document.createElement(`div`);re.className=`fh-xp-col`;let ie=document.createElement(`div`);ie.className=`fh-farm-name`;let ae=document.createElement(`div`);ae.className=`fh-xp-label`;let oe=document.createElement(`div`);oe.className=`fh-xp-bar`;let se=document.createElement(`div`);se.className=`fh-xp-fill`,oe.appendChild(se),re.append(ie,ae,oe),ne.append(N,re),ne.addEventListener(`click`,()=>et(`farmName`));let ce=document.createElement(`div`);ce.className=`fh-res-pill`;let le=document.createElement(`div`);le.className=`fh-res-pill`;let P=e=>{let t=document.createElement(`button`);return t.type=`button`,t.className=`fh-wood-btn`,t.addEventListener(`click`,()=>et(e)),t},ue=P(`barn`),de=P(`orders`),fe=P(`bakery`),pe=P(`shop`),me=document.createElement(`div`);me.className=`fh-hud-lang-group`;let he=document.createElement(`button`);he.type=`button`,he.className=`fh-hud-lang-btn`,he.textContent=`🇹🇷 TR`,he.addEventListener(`click`,()=>Je(`tr`));let ge=document.createElement(`button`);ge.type=`button`,ge.className=`fh-hud-lang-btn`,ge.textContent=`🇬🇧 EN`,ge.addEventListener(`click`,()=>Je(`en`));let _e=document.createElement(`button`);_e.type=`button`,_e.className=`fh-hud-lang-btn`,_e.textContent=`🇦🇺 AV`,_e.addEventListener(`click`,()=>Je(`au`)),me.append(he,ge,_e);let ve=document.createElement(`button`);ve.type=`button`,ve.className=`fh-wood-btn`,ve.addEventListener(`click`,()=>{r=!1,et(null),qe()}),M.append(ne,ce,le,ue,de,fe,pe,me,ve);let ye=document.createElement(`div`);ye.className=`fh-toast`;let be=document.createElement(`div`);be.className=`fh-dock`;let xe=new Map,Se=e=>{let t=document.createElement(`button`);t.type=`button`,t.className=`fh-tool-btn`,t.addEventListener(`click`,()=>{n.activeTool=e,Rf(n),qe()}),xe.set(e,t),be.appendChild(t)};Se(`sickle`);for(let e of sf)Se(e.id);let Ce=document.createElement(`button`);Ce.type=`button`,Ce.className=`fh-tool-btn tractor-btn`,be.append(Ce);let we=document.createElement(`div`);we.className=`fh-zoom-controls`;let Te=document.createElement(`button`);Te.type=`button`,Te.className=`fh-zoom-btn`,Te.textContent=`+`;let Ee=document.createElement(`button`);Ee.type=`button`,Ee.className=`fh-zoom-btn`,Ee.textContent=`-`;let De=document.createElement(`button`);De.type=`button`,De.className=`fh-zoom-btn`,we.append(Te,Ee,De);let Oe=document.createElement(`button`);Oe.type=`button`,Oe.className=`fh-market-btn`,Oe.textContent=`Market`,Oe.addEventListener(`click`,()=>et(`market`));let ke=document.createElement(`div`);ke.className=`fh-modal-backdrop hidden`;let Ae=document.createElement(`div`);Ae.className=`fh-modal-card`;let je=document.createElement(`div`);je.className=`fh-modal-header`;let Me=document.createElement(`h3`),Ne=document.createElement(`button`);Ne.type=`button`,Ne.className=`fh-modal-close`,je.append(Me,Ne);let Pe=document.createElement(`div`);Pe.className=`fh-modal-body`,Ae.append(je,Pe),ke.appendChild(Ae),Ne.addEventListener(`click`,()=>et(null)),ke.addEventListener(`pointerdown`,e=>{e.target===ke&&et(null)}),v.append(y,x,M,ye,be,we,Oe,ke),e.appendChild(v);let F=1,Fe=1200,Ie=720,Le=1120,I=630,Re=.85,ze=.35,L=1.45,Be=!1,Ve=()=>{let e=Fe/(2*Re),t=Ie/(2*Re);Le=e*2>=rf?rf/2:Math.max(e,Math.min(rf-e,Le)),I=t*2>=af?af/2:Math.max(t,Math.min(af-t,I))},He=()=>{let e=v.getBoundingClientRect();if(e.width<=0||e.height<=0)return;F=Math.min(2,window.devicePixelRatio||1),Fe=e.width,Ie=e.height,y.width=Math.round(Fe*F),y.height=Math.round(Ie*F);let t=Math.min(Fe/rf,Ie/af);ze=Math.max(.32,t*.94),Be?Re=Math.max(ze,Math.min(L,Re)):(Be=!0,Re=Math.max(ze,Math.min(1.05,t*1.45))),Ve()};He(),window.addEventListener(`resize`,He);let Ue=(e,t)=>{let n=y.getBoundingClientRect();return[(e-n.left-Fe/2)/Re+Le,(t-n.top-Ie/2)/Re+I]},We=e=>{Re=Math.max(ze,Math.min(L,e)),Ve()};Te.addEventListener(`click`,()=>We(Re*1.2)),Ee.addEventListener(`click`,()=>We(Re/1.2)),De.addEventListener(`click`,()=>{Re=Math.min(Fe/rf,Ie/af),Le=rf/2,I=af/2,Ve()}),y.addEventListener(`wheel`,e=>{if(!r||i!==null)return;e.preventDefault();let t=e.deltaY<0?1.12:.89;We(Re*t)},{passive:!1});let R=e=>{ye.textContent=e},Ge=(e,t,n,r,i)=>{for(let i=0;i<r;i++){let a=Math.PI*2*i/r+Math.random()*.4,o=55+Math.random()*110;d.push({x:e,y:t,vx:Math.cos(a)*o,vy:Math.sin(a)*o-40,life:.75+Math.random()*.3,maxLife:1,size:5+Math.random()*4,color:n})}i&&d.push({x:e,y:t-12,vx:0,vy:-60,life:1.25,maxLife:1.25,size:20,color:n,text:i})},Ke=e=>{for(n.xp+=e;n.xp>=jf(n.level);)n.xp-=jf(n.level),n.level+=1,n.coins+=30,n.diamonds+=1,t(587.33,.35),Ge(Le,I-120,`#facc15`,14,m(`Seviye ${n.level}! +30 Altın`,`Level ${n.level}! +30 Coins`)),R(m(`Tebrikler! Seviye ${n.level} oldun! +30 Altın ve +1 Elmas kazandın!`,`Congrats! You reached Level ${n.level}! +30 Coins & +1 Diamond!`))},qe=()=>{let e=jf(n.level);x.classList.toggle(`hidden`,r),M.classList.toggle(`hidden`,!r),ye.classList.toggle(`hidden`,!r),be.classList.toggle(`hidden`,!r),we.classList.toggle(`hidden`,!r),Oe.classList.toggle(`hidden`,!r),E.textContent=n.farmName,O.placeholder=m(`Çiftliğine isim ver...`,`Name your farm...`,`Name your station, mate...`),document.activeElement!==O&&(O.value=n.farmName),A.classList.toggle(`active`,n.lang===`tr`),ee.classList.toggle(`active`,n.lang===`en`),j.classList.toggle(`active`,n.lang===`au`),he.classList.toggle(`active`,n.lang===`tr`),ge.classList.toggle(`active`,n.lang===`en`),_e.classList.toggle(`active`,n.lang===`au`),te.textContent=m(`OYNA`,`PLAY`,`PLAY, MATE!`),ne.title=m(`Çiftliğine isim ver veya ismini değiştir`,`Name or rename your farm`,`Name or rename your station`),N.textContent=String(n.level),ie.textContent=n.farmName,ae.textContent=`XP ${n.xp}/${e}`,se.style.width=`${Math.min(100,Math.round(n.xp/e*100))}%`,ce.textContent=m(`Altın: ${n.coins}`,`Coins: ${n.coins}`,`Gold: ${n.coins}`),le.textContent=m(`Elmas: ${n.diamonds}`,`Diamonds: ${n.diamonds}`,`Gems: ${n.diamonds}`),ue.textContent=m(`Ambar`,`Barn`,`Shed`),de.textContent=m(`Siparişler`,`Orders`,`Trucking`),fe.textContent=m(`Fırın`,`Bakery`,`Outback Bakery`),pe.textContent=m(`Tezgah`,`Shop`,`Farm Shop`),ve.textContent=m(`Menü`,`Menu`,`Menu`),Ne.textContent=m(`Kapat`,`Close`,`Close`),Oe.textContent=`Market`;let t=xe.get(`sickle`);t&&(t.textContent=m(`Orak (Biç)`,`Sickle (Harvest)`,`Reap the Crop`),t.classList.toggle(`active`,n.activeTool===`sickle`));for(let e of sf){let t=xe.get(e.id);if(!t)continue;let r=e.seedCost===0?m(`Ücretsiz`,`Free`,`On the House`):m(`${e.seedCost} Altın`,`${e.seedCost} Coins`,`${e.seedCost} Gold`);t.textContent=`${h(e.id)} (${r})`,t.classList.toggle(`active`,n.activeTool===e.id)}Ce.textContent=m(`Traktör`,`Tractor`,`Ute Tractor`),De.textContent=m(`Tam`,`Full`,`Wide View`),De.title=m(`Tüm Çiftliği Gör`,`View Whole Farm`,`See the Whole Station`),Te.title=m(`Yakınlaştır`,`Zoom In`,`Zoom In`),Ee.title=m(`Uzaklaştır`,`Zoom Out`,`Zoom Out`)},Je=e=>{n.lang=e,Rf(n),qe(),i!==null&&$e(),R(m(`Dil Türkçe olarak ayarlandı!`,`Language switched to English!`,`G'day mate! Aussie mode on!`))};A.addEventListener(`click`,()=>Je(`tr`)),ee.addEventListener(`click`,()=>Je(`en`)),j.addEventListener(`click`,()=>Je(`au`)),te.addEventListener(`click`,()=>{let e=O.value.trim();e.length>0&&(n.farmName=e.slice(0,28),Rf(n)),r=!0,t(523.25,.22),qe(),R(m(`Büyük çiftliğine hoş geldin! Sürükleyerek gez, tarlaya ek, gölette balık tut!`,`Welcome to your big farm! Drag to explore, plant fields, and fish in the pond!`,`G'day mate! Welcome to your Aussie station! Drag to explore, sow crops, and catch barramundi!`))});let Ye=(e,r,i=!1)=>{let a=n.plots[e];if(a.crop!==null)return!1;let o=Mf(r);if(n.coins<o.seedCost)return i||R(m(`${o.nameTr} tohumu için ${o.seedCost} Altın gerekiyor!`,`Need ${o.seedCost} Coins for ${o.nameEn} seeds!`)),!1;n.coins-=o.seedCost;let s=Date.now();a.crop=o.id,a.plantedAt=s,a.readyAt=s+o.growMs;let c=Pf(e);return Ge(c.x+c.w/2,c.y+c.h/2,`#4ade80`,6),i||(t(392,.12),R(m(`${o.nameTr} ekildi!`,`${o.nameEn} planted!`))),qe(),!0},Xe=(e,r=!1)=>{let i=n.plots[e];if(!i.crop||Date.now()<i.readyAt)return!1;let a=Mf(i.crop);n.barn[a.id]+=a.yieldCount,Ke(a.xp),i.crop=null,i.plantedAt=0,i.readyAt=0;let o=Pf(e);return Ge(o.x+o.w/2,o.y+o.h/2,`#fde047`,8,`+${a.yieldCount} ${h(a.id)}`),r||(t(523.25,.18),R(m(`+${a.yieldCount} ${a.nameTr} toplandı!`,`Harvested +${a.yieldCount} ${a.nameEn}!`))),qe(),!0},z=()=>{l||(l=!0,c=0);let e=0;for(let t=0;t<n.plots.length;t++)Xe(t,!0)&&e++;t(220,.14),window.setTimeout(()=>t(329.63,.18),90),e>0?(Rf(n),R(m(`Traktör geçti ve ${e} tarlayı tek seferde biçti!`,`Tractor swept through and harvested ${e} plots!`))):R(m(`Düt düüt! Traktör gezintiye çıktı.`,`Honk honk! Tractor went for a ride.`))};Ce.addEventListener(`click`,z);let B=e=>{let r=uf.find(t=>t.id===e),i=n.animals[e],a=Cf[e],o=a.x+a.w/2,s=a.y+a.h/2,c=Date.now(),l=g(r);if(!i.unlocked){if(n.coins<r.unlockCost){R(m(`${l} açmak için ${r.unlockCost} Altın biriktir!`,`Save ${r.unlockCost} Coins to unlock ${l}!`));return}n.coins-=r.unlockCost,i.unlocked=!0,t(523.25,.24),Ge(o,s,`#facc15`,14,m(`${l} Açıldı!`,`${l} Unlocked!`)),R(m(`${l} çiftliğine eklendi!`,`${l} added to your farm!`)),Rf(n),qe();return}if(i.readyAt===0){let e=h(r.feedGood);if(n.barn[r.feedGood]<r.feedCount){R(m(`Beslemek için ${r.feedCount} ${e} yetiştir!`,`Grow ${r.feedCount} ${e} to feed!`));return}n.barn[r.feedGood]-=r.feedCount,i.startedAt=c,i.readyAt=c+r.durationMs,t(440,.16),Ge(o,s,`#4ade80`,8,`-${r.feedCount} ${e}`),R(m(`${l} beslendi! ${Math.round(r.durationMs/1e3)} sn sonra hazır!`,`${l} fed! Ready in ${Math.round(r.durationMs/1e3)}s!`)),Rf(n),qe();return}if(c>=i.readyAt){let e=h(r.productGood);n.barn[r.productGood]+=r.yieldCount,Ke(r.xp),i.startedAt=0,i.readyAt=0,t(659.25,.22),Ge(o,s,`#fde047`,12,`+${r.yieldCount} ${e}`),R(m(`+${r.yieldCount} ${e} toplandı!`,`Collected +${r.yieldCount} ${e}!`)),Rf(n),qe();return}let u=Math.ceil((i.readyAt-c)/1e3);R(m(`${l}: ürün hazırlanıyor (${u} sn kaldı)!`,`${l}: preparing (${u}s left)!`))},Ze=()=>{let e=Date.now(),r=_f.x+_f.w/2,i=_f.y+_f.h/2;if(n.pond.readyAt===0){let a=h(`wheat`);if(n.barn.wheat<1){R(m(`Balık tutmak için 1 ${a} gerekli!`,`Need 1 ${a} to go fishing!`));return}--n.barn.wheat,n.pond.startedAt=e,n.pond.readyAt=e+wf,t(493.88,.16),Ge(r,i,`#38bdf8`,10,m(`Olta atıldı!`,`Line cast!`)),R(m(`Olta atıldı! 6 sn sonra balıklar hazır!`,`Line cast! Fish ready in 6s!`)),Rf(n),qe();return}if(e>=n.pond.readyAt){let e=h(`fish`);n.barn.fish+=Tf,Ke(Ef),n.pond.startedAt=0,n.pond.readyAt=0,t(659.25,.22),Ge(r,i,`#fde047`,12,`+${Tf} ${e}`),R(m(`+${Tf} ${e} yakalandı!`,`Caught +${Tf} ${e}!`)),Rf(n),qe();return}let a=Math.max(1,Math.ceil((n.pond.readyAt-e)/1e3));R(m(`Balıklar oltaya geliyor... ${a} sn kaldı!`,`Reeling in fish... ${a}s left!`))},Qe=()=>{let e=Date.now(),r=xf.x+xf.w/2,i=xf.y+xf.h/2;if(!n.well.unlocked){if(n.coins<Df){R(m(`Su Kuyusu açmak için 100 Altın biriktir!`,`Save 100 Coins to unlock Water Well!`,`Save 100 Gold to unlock Bush Well!`));return}n.coins-=Df,n.well.unlocked=!0,t(587.33,.24),Ge(r,i,`#38bdf8`,14,m(`Su Kuyusu Açıldı!`,`Water Well Unlocked!`,`Bush Well Unlocked!`)),R(m(`Su Kuyusu açıldı! Kuyuya basarak taze su çekebilirsin!`,`Water Well unlocked! Tap the well to draw fresh water!`,`Bush Well unlocked! Tap it to draw spring water!`)),Rf(n),qe();return}if(e>=n.well.readyAt){let a=h(`water`);n.barn.water+=kf,Ke(Af),n.well.startedAt=e,n.well.readyAt=e+Of,t(698.46,.2),Ge(r,i-12,`#38bdf8`,14,`+${kf} ${a}`),R(m(`+${kf} ${a} çekildi! Satış tezgahında satabilirsin!`,`Drew +${kf} ${a}! Sell it at the Shop!`,`Grabbed +${kf} ${a}, mate!`)),Rf(n),qe();return}let a=Math.max(1,Math.ceil((n.well.readyAt-e)/1e3));R(m(`Kuyu doluyor... ${a} sn kaldı!`,`Well refilling... ${a}s left!`,`Well refilling... ${a}s left, mate!`))},$e=()=>{if(i){if(Pe.innerHTML=``,i===`farmName`){Me.textContent=m(`Çiftliğine İsim Ver`,`Name Your Farm`);let e=document.createElement(`div`);e.className=`fh-crate-card ready`;let r=document.createElement(`div`);r.className=`fh-crate-title`,r.textContent=m(`Şu anki isim: ${n.farmName}`,`Current name: ${n.farmName}`);let i=document.createElement(`div`);i.className=`fh-crate-sub`,i.textContent=m(`Seviye ${n.level} · XP ${n.xp}/${jf(n.level)} · Kaydedilen isim hep kalır, istediğin zaman değiştirebilirsin.`,`Level ${n.level} · XP ${n.xp}/${jf(n.level)} · Saved permanently, change anytime.`),e.append(r,i);let a=document.createElement(`form`);a.className=`fh-name-form`;let o=document.createElement(`input`);o.type=`text`,o.className=`fh-name-input`,o.maxLength=28,o.value=n.farmName,o.placeholder=m(`Yeni çiftlik ismini yaz...`,`Enter new farm name...`);let s=document.createElement(`button`);s.type=`submit`,s.className=`fh-btn-green`,s.textContent=m(`İsmi Kaydet`,`Save Name`),a.append(o,s),a.addEventListener(`submit`,e=>{e.preventDefault();let r=o.value.trim();r&&(n.farmName=r.slice(0,28),Rf(n),qe(),t(659.25,.22),Ge(mf.x+125,mf.y+60,`#facc15`,12,n.farmName),R(m(`Çiftliğinin yeni adı: ${n.farmName}`,`Farm renamed to: ${n.farmName}`)),et(null))}),Pe.append(e,a),window.setTimeout(()=>{o.focus(),o.select()},20)}else if(i===`market`){Me.textContent=m(`Çiftlik Marketi`,`Farm Market`);let e=document.createElement(`div`);e.className=`fh-modal-grid`;let r=(t,r,i,a,o,s,c)=>{let l=document.createElement(`div`);l.className=`fh-crate-card${s?``:` ready`}`;let u=document.createElement(`div`);u.className=`fh-crate-title`,u.textContent=t;let d=ef(r),f=document.createElement(`div`);f.className=`fh-crate-sub`,f.textContent=i;let p=document.createElement(`button`);p.type=`button`,p.className=`fh-btn-green`,p.disabled=s||n.coins<o,p.textContent=a,p.addEventListener(`click`,c),l.append(u,d,f,p),e.appendChild(l)},i=n.animals.cow.unlocked;r(m(`İnek Çayırı`,`Cow Pasture`),`cowPen`,m(`Mısır ile besle, 2 Süt topla.`,`Feed Corn, collect 2 Milk.`),i?m(`Alındı`,`Owned`):m(`Satın Al (60 Altın)`,`Buy (60 Coins)`),60,i,()=>{n.animals.cow.unlocked||n.coins<60||(n.coins-=60,n.animals.cow.unlocked=!0,t(523.25,.24),R(m(`İnek Çayırı açıldı!`,`Cow Pasture unlocked!`)),Rf(n),qe(),$e())});let a=n.animals.pig.unlocked;r(m(`Domuz Ağılı`,`Pig Pen`),`pigPen`,m(`Havuç ile besle, 2 Pastırma çıkar.`,`Feed Carrot, collect 2 Bacon.`),a?m(`Alındı`,`Owned`):m(`Satın Al (85 Altın)`,`Buy (85 Coins)`),85,a,()=>{n.animals.pig.unlocked||n.coins<85||(n.coins-=85,n.animals.pig.unlocked=!0,t(554.37,.24),R(m(`Domuz Ağılı açıldı! Artık Pastırma üretebilirsin!`,`Pig Pen unlocked! Produce Bacon now!`)),Rf(n),qe(),$e())});let o=n.animals.lamb.unlocked;r(m(`Kuzu Çayırı`,`Lamb Pasture`,`Lamb Paddock`),`lambPen`,m(`Buğday ile besle, 2 Kuzu Yünü topla.`,`Feed Wheat, collect 2 Lamb Wool.`,`Feed Aussie Wheat, grab 2 Aussie Fleece.`),o?m(`Alındı`,`Owned`):m(`Satın Al (95 Altın)`,`Buy (95 Coins)`,`Buy (95 Gold)`),95,o,()=>{n.animals.lamb.unlocked||n.coins<95||(n.coins-=95,n.animals.lamb.unlocked=!0,t(568,.24),R(m(`Kuzu Çayırı açıldı! Kuzuları besleyebilirsin!`,`Lamb Pasture unlocked!`,`Lamb Paddock unlocked, mate!`)),Rf(n),qe(),$e())});let s=n.animals.sheep.unlocked;r(m(`Koyun Çayırı`,`Sheep Pasture`),`sheepPen`,m(`Havuç ile besle, 2 Yün topla.`,`Feed Carrot, collect 2 Wool.`),s?m(`Alındı`,`Owned`):m(`Satın Al (110 Altın)`,`Buy (110 Coins)`),110,s,()=>{n.animals.sheep.unlocked||n.coins<110||(n.coins-=110,n.animals.sheep.unlocked=!0,t(587.33,.24),R(m(`Koyun Çayırı açıldı!`,`Sheep Pasture unlocked!`)),Rf(n),qe(),$e())});let c=n.animals.goat.unlocked;r(m(`Keçi Çayırı`,`Goat Pasture`),`goatPen`,m(`Mısır ile besle, 2 Keçi Sütü topla.`,`Feed Corn, collect 2 Goat Milk.`),c?m(`Alındı`,`Owned`):m(`Satın Al (140 Altın)`,`Buy (140 Coins)`),140,c,()=>{n.animals.goat.unlocked||n.coins<140||(n.coins-=140,n.animals.goat.unlocked=!0,t(622.25,.24),R(m(`Keçi Çayırı açıldı!`,`Goat Pasture unlocked!`)),Rf(n),qe(),$e())});let l=n.well.unlocked;r(m(`Su Kuyusu`,`Water Well`,`Bush Well`),`well`,m(`Kuyuya basarak 2 Su çek, Tezgah ve siparişlerde sat.`,`Tap the well for 2 Water to sell at the Shop or orders.`,`Tap for 2 Spring Water to flog at the Farm Shop.`),l?m(`Alındı`,`Owned`):m(`Satın Al (100 Altın)`,`Buy (100 Coins)`,`Buy (100 Gold)`),Df,l,()=>{n.well.unlocked||n.coins<Df||(n.coins-=Df,n.well.unlocked=!0,t(587.33,.24),R(m(`Su Kuyusu açıldı! Kuyuya basarak taze su çekebilirsin!`,`Water Well unlocked! Tap the well to draw fresh water!`,`Bush Well unlocked! Tap it to draw spring water!`)),Rf(n),qe(),$e())});let u=n.plots.filter(e=>e.crop!==null&&Date.now()<e.readyAt).length;r(m(`Süper Gübre`,`Super Fertilizer`),`fertilizer`,m(`Büyüyen tüm tarlaları hemen olgunlaştırır.`,`Instantly ripens all growing crops.`),m(`Satın Al (1 Altın)`,`Buy (1 Coin)`,`Buy (1 Gold)`),1,u===0,()=>{if(n.coins<1)return;let e=Date.now(),r=0;for(let t of n.plots)t.crop!==null&&e<t.readyAt&&(t.readyAt=e,r++);r!==0&&(--n.coins,t(659.25,.22),R(m(`Süper Gübre kullanıldı! ${r} tarla hemen büyüdü!`,`Used Super Fertilizer! ${r} crops ripened!`)),Rf(n),qe(),et(null))}),r(m(`Yem Paketi`,`Feed Crate`),`feedPack`,m(`Ambara +5 Buğday ve +3 Mısır ekler.`,`Adds +5 Wheat and +3 Corn to Barn.`),m(`Satın Al (35 Altın)`,`Buy (35 Coins)`),35,!1,()=>{n.coins<35||(n.coins-=35,n.barn.wheat+=5,n.barn.corn+=3,t(493.88,.18),R(m(`Ambara +5 Buğday ve +3 Mısır eklendi!`,`Added +5 Wheat and +3 Corn to Barn!`)),Rf(n),qe(),$e())}),Pe.appendChild(e)}else if(i===`barn`){Me.textContent=m(`Kırmızı Ahır & Silo (Ambarım)`,`Red Barn & Silo (My Barn)`);let e=lf.filter(e=>n.barn[e]>0);if(e.length===0){let e=document.createElement(`div`);e.className=`fh-crate-card`;let t=document.createElement(`div`);t.className=`fh-crate-title`,t.textContent=m(`Ambarında henüz eşya yok — tarladan ürün topla!`,`Your barn is empty — harvest some crops!`),e.appendChild(t),Pe.appendChild(e)}else{let t=document.createElement(`div`);t.className=`fh-modal-grid`;for(let r of e){let e=n.barn[r],i=document.createElement(`div`);i.className=`fh-crate-card ready`;let a=document.createElement(`div`);a.className=`fh-crate-title`,a.textContent=h(r);let o=ef(r),s=document.createElement(`div`);s.className=`fh-crate-sub`,s.textContent=m(`Miktar: ${e} adet`,`Amount: ${e}`),i.append(a,o,s),t.appendChild(i)}Pe.appendChild(t)}let r=document.createElement(`div`);r.className=`fh-modal-footer`;let i=document.createElement(`span`);i.className=`fh-crate-sub`,i.textContent=m(`Çiftliğin her işlemde otomatik kaydedilir.`,`Your farm saves automatically.`);let o=document.createElement(`button`);o.type=`button`,o.className=`fh-btn-red`,o.textContent=Date.now()<=a?m(`Emin misin? Tekrar Tıkla`,`Are you sure? Click Again`):m(`Çiftliği Sıfırla`,`Reset Farm`),o.addEventListener(`click`,()=>{let e=Date.now();if(e>a){a=e+4e3,o.textContent=m(`Emin misin? Tekrar Tıkla`,`Are you sure? Click Again`);return}a=0;let r=n.lang;n=If(),n.lang=r,Rf(n),qe(),t(392,.2),R(m(`Yepyeni bir çiftlik kuruldu!`,`Started a brand new farm!`)),$e()}),r.append(i,o),Pe.appendChild(r)}else if(i===`bakery`){Me.textContent=m(`Köy Fırını`,`Village Bakery`);let e=document.createElement(`div`);e.className=`fh-modal-grid`;let r=Date.now();for(let i of df){let a=n.bakery[i.id],o=h(i.productGood),s=Object.entries(i.ingredients).map(([e,t])=>`${t}x ${h(e)} (${n.barn[e]})`).join(`, `),c=document.createElement(`div`),l=a.readyAt>0&&r>=a.readyAt;c.className=`fh-crate-card${l?` ready`:``}`;let u=document.createElement(`div`);u.className=`fh-crate-title`,u.textContent=_(i);let d=ef(i.productGood),f=document.createElement(`div`);if(f.className=`fh-crate-sub`,a.readyAt===0){f.textContent=m(`Malzeme: ${s} · ${Math.round(i.durationMs/1e3)} sn`,`Needs: ${s} · ${Math.round(i.durationMs/1e3)}s`);let e=document.createElement(`button`);e.type=`button`,e.className=`fh-btn-green`,e.textContent=m(`Pişir`,`Bake`),e.addEventListener(`click`,()=>{for(let[e,t]of Object.entries(i.ingredients))if(n.barn[e]<t){R(m(`Eksik: ${t} ${h(e)} gerekli!`,`Missing: need ${t} ${h(e)}!`));return}for(let[e,t]of Object.entries(i.ingredients))n.barn[e]-=t;let e=Date.now();a.startedAt=e,a.readyAt=e+i.durationMs,t(349.23,.16),R(m(`${_(i)} fırında pişiyor!`,`${_(i)} is baking!`)),Rf(n),$e()}),c.append(u,d,f,e)}else if(l){f.textContent=m(`Sıcak ${_(i)} hazır!`,`Fresh ${_(i)} is ready!`);let e=document.createElement(`button`);e.type=`button`,e.className=`fh-btn-amber`,e.textContent=m(`Fırından Al`,`Collect`),e.addEventListener(`click`,()=>{n.barn[i.productGood]+=i.yieldCount,Ke(i.xp),a.startedAt=0,a.readyAt=0,t(587.33,.22),Ge(hf.x+hf.w/2,hf.y+50,`#fde047`,10,`+1 ${o}`),R(m(`Taze ${o} ambara eklendi!`,`Added fresh ${o} to Barn!`)),Rf(n),qe(),$e()}),c.append(u,d,f,e)}else{let e=Math.max(1,Math.ceil((a.readyAt-r)/1e3));f.textContent=m(`Pişiyor... ${e} sn kaldı`,`Baking... ${e}s left`);let i=document.createElement(`button`);i.type=`button`,i.className=`fh-btn-blue`,i.disabled=n.diamonds<1,i.textContent=m(`1 Elmasla Hemen Bitir`,`Finish Now (1 Diamond)`),i.addEventListener(`click`,()=>{n.diamonds<1||(--n.diamonds,a.readyAt=Date.now(),t(659.25,.2),Rf(n),qe(),$e())}),c.append(u,d,f,i)}e.appendChild(c)}Pe.appendChild(e)}else if(i===`orders`){Me.textContent=m(`Kamyon Sipariş Panosu`,`Truck Order Board`);let e=document.createElement(`div`);e.className=`fh-modal-grid`,n.orders.forEach((r,i)=>{let a=n.barn[r.item],c=a>=r.qty,l=document.createElement(`div`);l.className=`fh-crate-card${c?` ready`:``}`;let u=document.createElement(`div`);u.className=`fh-crate-title`,u.textContent=r.customer;let d=ef(r.item),f=document.createElement(`div`);f.className=`fh-crate-sub`,f.textContent=m(`Sipariş: ${r.qty}x ${h(r.item)} (Sende: ${a})`,`Order: ${r.qty}x ${h(r.item)} (Have: ${a})`);let p=document.createElement(`div`);p.className=`fh-crate-sub`,p.textContent=m(`Ödül: +${r.rewardCoins} Altın · +${r.rewardXp} XP`,`Reward: +${r.rewardCoins} Coins · +${r.rewardXp} XP`);let g=document.createElement(`div`);g.style.display=`flex`,g.style.gap=`6px`;let _=document.createElement(`button`);_.type=`button`,_.className=`fh-btn-green`,_.style.flex=`1`,_.disabled=!c,_.textContent=m(`Kamyonla Gönder!`,`Deliver by Truck!`),_.addEventListener(`click`,()=>{n.barn[r.item]<r.qty||(n.barn[r.item]-=r.qty,n.coins+=r.rewardCoins,Ke(r.rewardXp),n.orders[i]=Ff(n,i+1),s=!0,o=0,t(659.25,.24),Ge(yf.x+110,yf.y+30,`#facc15`,14,m(`+${r.rewardCoins} Altın`,`+${r.rewardCoins} Coins`)),R(m(`Teslimat kamyonu yola çıktı! +${r.rewardCoins} Altın ve +${r.rewardXp} XP!`,`Delivery truck departed! +${r.rewardCoins} Coins & +${r.rewardXp} XP!`)),Rf(n),qe(),et(null))});let v=document.createElement(`button`);v.type=`button`,v.className=`fh-btn-amber`,v.textContent=m(`Değiştir`,`New`),v.addEventListener(`click`,()=>{n.orders[i]=Ff(n,i+1),Rf(n),$e()}),g.append(_,v),l.append(u,d,f,p,g),e.appendChild(l)}),Pe.appendChild(e)}else if(i===`shop`){Me.textContent=m(`Yol Kenarı Satış Tezgahı (+%15 Kâr!)`,`Roadside Shop (+15% Bonus!)`);let e=document.createElement(`div`);e.className=`fh-modal-grid`;for(let r of lf){let i=n.barn[r],a=Math.max(cf[r].sellPrice+1,Math.round(cf[r].sellPrice*1.15)),o=document.createElement(`div`);o.className=`fh-crate-card${i>0?` ready`:``}`;let s=document.createElement(`div`);s.className=`fh-crate-title`,s.textContent=`${h(r)} (${i})`;let c=ef(r),l=document.createElement(`div`);l.className=`fh-crate-sub`,l.textContent=m(`Tezgah Fiyatı: ${a} Altın`,`Shop Price: ${a} Coins`);let u=document.createElement(`button`);u.type=`button`,u.className=`fh-btn-amber`,u.disabled=i<=0,u.textContent=m(`Tezgaha Koy (+${a} Altın)`,`Sell (+${a} Coins)`),u.addEventListener(`click`,()=>{n.barn[r]<=0||(--n.barn[r],n.coins+=a,t(587.33,.16),Ge(Sf.x+120,Sf.y+45,`#facc15`,10,m(`+${a} Altın`,`+${a} Coins`)),R(m(`Tezgahından 1 ${h(r)} satıldı! +${a} Altın`,`Sold 1 ${h(r)}! +${a} Coins`)),Rf(n),qe(),$e())}),o.append(s,c,l,u),e.appendChild(o)}Pe.appendChild(e)}}},et=e=>{i=e,ke.classList.toggle(`hidden`,e===null),e!==null&&$e()},tt=`none`,nt=!1,rt=0,it=0,V=0,at=0,ot=new Set,st=(e,t)=>{for(let n=0;n<of;n++)if(Nf(Pf(n),e,t))return!0;return!1},ct=(e,t)=>{for(let r=0;r<of;r++){if(ot.has(r)||!Nf(Pf(r),e,t))continue;ot.add(r);let i=n.plots[r];if(i.crop!==null&&Date.now()>=i.readyAt)Xe(r)&&Rf(n);else if(n.activeTool===`sickle`){if(i.crop!==null){let e=Math.max(1,Math.ceil((i.readyAt-Date.now())/1e3));R(m(`Biçmek için ${e} sn daha bekle!`,`Wait ${e}s more to harvest!`))}}else i.crop===null&&Ye(r,n.activeTool)&&Rf(n)}};y.addEventListener(`pointerdown`,e=>{if(!r||i!==null)return;nt=!1,rt=e.clientX,it=e.clientY,V=e.clientX,at=e.clientY,ot.clear(),y.setPointerCapture(e.pointerId);let[t,n]=Ue(e.clientX,e.clientY);st(t,n)?(tt=`plot`,f.push({x:t,y:n,life:.35}),ct(t,n)):tt=`pan`}),y.addEventListener(`pointermove`,e=>{if(!r||tt===`none`||i!==null)return;let t=e.clientX-V,n=e.clientY-at;if(V=e.clientX,at=e.clientY,Math.hypot(e.clientX-rt,e.clientY-it)>8&&(nt=!0),tt===`pan`){Le-=t/Re,I-=n/Re,Ve();return}let[a,o]=Ue(e.clientX,e.clientY);f.push({x:a,y:o,life:.35}),ct(a,o)}),y.addEventListener(`pointerup`,e=>{if(tt===`none`)return;let a=tt;if(tt=`none`,!r||nt||i!==null||a===`plot`)return;let[o,s]=Ue(e.clientX,e.clientY);if(Nf(pf,o,s))t(440,.12),et(`barn`);else if(Nf(mf,o,s))t(523.25,.15),Ge(mf.x+125,mf.y+60,`#fde047`,10,n.farmName),et(`farmName`);else if(Nf(hf,o,s)){let e=Date.now(),r=!1;for(let t of df){let i=n.bakery[t.id];i.readyAt>0&&e>=i.readyAt&&(n.barn[t.productGood]+=t.yieldCount,Ke(t.xp),i.startedAt=0,i.readyAt=0,r=!0,Ge(hf.x+115,hf.y+45,`#fde047`,10,`+1 ${h(t.productGood)}`))}r?(t(587.33,.22),R(m(`Fırından taze ürünler toplandı!`,`Collected fresh items from Bakery!`)),Rf(n),qe()):(t(440,.12),et(`bakery`))}else if(Nf(gf,o,s))t(493.88,.14),Ge(gf.x+88,gf.y+85,`#fef08a`,10,m(`Rüzgar esiyor!`,`Wind is blowing!`)),R(m(`Yel değirmeni rüzgarla hızla dönüyor!`,`The windmill spins in the breeze!`));else if(Nf(_f,o,s))Ze();else if(Nf(vf,o,s)||Nf(yf,o,s))t(440,.12),et(`orders`);else if(Nf(bf,o,s))z();else if(Nf(xf,o,s))Qe();else if(Nf(Sf,o,s))t(493.88,.12),et(`shop`);else for(let e of[`chicken`,`cow`,`pig`,`lamb`,`sheep`,`goat`])if(Nf(Cf[e],o,s)){B(e);return}}),y.addEventListener(`pointercancel`,()=>{tt=`none`});let lt=(e,t)=>{let n=t/2-I*Re,r=Math.max(t*.22,n+340*Re),i=b.createLinearGradient(0,0,0,Math.min(t,r));if(i.addColorStop(0,`#38bdf8`),i.addColorStop(.65,`#bae6fd`),i.addColorStop(1,`#fef9c3`),b.fillStyle=i,b.fillRect(0,0,e,t),r<t){let n=b.createLinearGradient(0,Math.max(0,r-20),0,t);n.addColorStop(0,`#84cc16`),n.addColorStop(.45,`#65a30d`),n.addColorStop(1,`#4d7c0f`),b.fillStyle=n,b.fillRect(0,Math.max(0,r-20),e,t-Math.max(0,r-20))}},ut=(e,t)=>{b.save(),b.translate(1980,105),b.rotate(e*.18),b.fillStyle=`rgba(254, 240, 138, 0.45)`;for(let e=0;e<12;e++)b.rotate(Math.PI*2/12),b.beginPath(),b.moveTo(-8,-46),b.lineTo(8,-46),b.lineTo(0,-82),b.closePath(),b.fill();b.restore(),b.fillStyle=`#fde047`,b.beginPath(),b.arc(1980,105,42,0,Math.PI*2),b.fill(),b.fillStyle=`#a3e635`,b.beginPath(),b.moveTo(0,355),b.quadraticCurveTo(450,270,950,340),b.quadraticCurveTo(1550,260,2200,345),b.lineTo(2200,420),b.lineTo(0,420),b.closePath(),b.fill();let r=(e,t,n)=>{b.fillStyle=`rgba(255, 255, 255, 0.9)`,b.beginPath(),b.arc(e,t,30*n,0,Math.PI*2),b.arc(e+30*n,t-10*n,36*n,0,Math.PI*2),b.arc(e+64*n,t,28*n,0,Math.PI*2),b.fill()};r((160+e*16)%2400-120,88,1.15),r((760+e*11)%2400-120,68,.95),r((1380+e*14)%2400-120,98,1.05),r((1880+e*12)%2400-120,74,.9),b.save(),b.fillStyle=`#0ea5e9`,b.strokeStyle=`#d9f99d`,b.lineWidth=8,b.beginPath(),b.ellipse(1595,290,215,76,0,0,Math.PI*2),b.fill(),b.stroke(),b.strokeStyle=`rgba(224, 242, 254, 0.7)`,b.lineWidth=2.5;let i=Math.sin(e*2.5)*8;b.beginPath(),b.ellipse(1565+i,280,52,13,0,0,Math.PI*2),b.stroke();let a=[[1520,260,.95,`#f97316`],[1585,315,1.15,`#38bdf8`],[1680,268,.85,`#facc15`],[1725,306,1.05,`#fb7185`],[1540,326,.75,`#f59e0b`]];for(let t=0;t<a.length;t++){let[n,r,i,o]=a[t],s=n+Math.sin(e*i+t*1.4)*38,c=r+Math.cos(e*1.3+t)*7,l=Math.cos(e*i+t*1.4)>=0?1:-1;Xd(b,s,c,l,o,e+t)}let o=1585+Math.sin(e*.8)*65,s=274+Math.cos(e*1.4)*6;qd(b,o,s,Math.cos(e*.8)>=0?1:-1,e);let c=1665+Math.sin(e*.65+2.2)*58,l=304+Math.cos(e*1.2+1.5)*5;qd(b,c,l,Math.cos(e*.65+2.2)>=0?1:-1,e+1.2);let u=n.pond.readyAt>0&&t>=n.pond.readyAt,d=n.pond.readyAt>0&&t<n.pond.readyAt,f=1364,p=10.4;b.fillStyle=`rgba(3, 105, 161, 0.4)`,zf(b,1372,284,104,42,6),b.fill();for(let t of[1392,1426,1460])b.fillStyle=`#78350f`,b.strokeStyle=`#451a03`,b.lineWidth=2,b.fillRect(t-4,308,8,16),b.strokeRect(t-4,308,8,16),b.strokeStyle=`rgba(224, 242, 254, 0.85)`,b.lineWidth=1.6,b.beginPath(),b.ellipse(t,323,8+Math.sin(e*3+t)*1.5,2.6,0,0,Math.PI*2),b.stroke();b.fillStyle=`#78350f`,b.strokeStyle=`#451a03`,b.lineWidth=2,zf(b,f,306,104,8,2),b.fill(),b.stroke();for(let e=0;e<10;e++){let t=f+e*p;b.fillStyle=e%2==0?`#d97706`:`#b45309`,b.strokeStyle=`#451a03`,b.lineWidth=2,b.fillRect(t,272,p,36),b.strokeRect(t,272,p,36),b.fillStyle=`rgba(254, 243, 199, 0.35)`,b.fillRect(t+2,274,6.4,4),b.fillStyle=`#451a03`,b.beginPath(),b.arc(t+p*.5,280,1.3,0,Math.PI*2),b.arc(t+p*.5,302,1.3,0,Math.PI*2),b.fill()}let g=(e,t)=>{b.fillStyle=`#92400e`,b.strokeStyle=`#451a03`,b.lineWidth=2,zf(b,1366,e,98,6,2),b.fill(),b.stroke();for(let e of[1372,1414,1456])b.fillStyle=`#b45309`,b.fillRect(e-4,t,8,12),b.strokeRect(e-4,t,8,12),b.fillStyle=`#f59e0b`,b.fillRect(e-5,t-2,10,4),b.strokeRect(e-5,t-2,10,4)};g(266,262),g(306,300);let _=1504;b.strokeStyle=`#78350f`,b.lineWidth=3.2,b.lineCap=`round`,b.beginPath(),b.moveTo(1464,276),b.lineTo(_,248),b.stroke();let v=d||u?3.5:1.5,y=d||u?6.5:2.8,x=286+Math.sin(e*y)*v;b.strokeStyle=`rgba(255, 255, 255, 0.85)`,b.lineWidth=1.4,b.beginPath(),b.moveTo(_,248),b.lineTo(_,x),b.stroke();let S=8+Math.sin(e*y+.8)*(d||u?4.5:2);if(b.strokeStyle=`rgba(224, 242, 254, 0.9)`,b.lineWidth=1.6,b.beginPath(),b.ellipse(_,x+3,S,S*.35,0,0,Math.PI*2),b.stroke(),b.fillStyle=`#ffffff`,b.strokeStyle=`#1e293b`,b.lineWidth=1.4,b.beginPath(),b.arc(_,x,4.5,0,Math.PI),b.fill(),b.stroke(),b.fillStyle=`#ef4444`,b.beginPath(),b.arc(_,x,4.5,Math.PI,Math.PI*2),b.fill(),b.stroke(),b.fillStyle=u?`#fef08a`:`rgba(255, 251, 235, 0.95)`,zf(b,1460,355,270,26,12),b.fill(),b.fillStyle=`#0369a1`,b.font=`bold 13px system-ui`,b.textAlign=`center`,b.textBaseline=`middle`,u)b.fillText(m(`Balık Hazır: +${Tf} Balık Topla!`,`Fish Ready: Collect +${Tf} Fish!`),1595,368);else if(d){let e=Math.max(1,Math.ceil((n.pond.readyAt-t)/1e3));b.fillText(m(`Balık Tutuluyor (${e} sn)`,`Fishing (${e}s)`),1595,368)}else b.fillText(m(`Balık Göleti: ${h(`wheat`)} ile Olta At`,`Fish Pond: Cast with ${h(`wheat`)}`),1595,368);b.restore(),b.fillStyle=`#d97706`,zf(b,50,972,2100,114,34),b.fill(),b.fillStyle=`#f59e0b`,zf(b,64,984,2072,90,28),b.fill(),b.strokeStyle=`rgba(120, 53, 15, 0.28)`,b.lineWidth=3,b.setLineDash([24,20]),b.beginPath(),b.moveTo(95,1029),b.lineTo(2105,1029),b.stroke(),b.setLineDash([]);let C=(e,t,n=1)=>{b.save(),b.translate(e,t),b.scale(n,n),b.fillStyle=`#78350f`,b.fillRect(-9,0,18,42),b.fillStyle=`#15803d`,b.beginPath(),b.arc(0,-12,34,0,Math.PI*2),b.arc(-20,3,25,0,Math.PI*2),b.arc(20,3,25,0,Math.PI*2),b.fill(),b.fillStyle=`#ef4444`;for(let[e,t]of[[-12,-8],[14,5],[3,-22]])b.beginPath(),b.arc(e,t,4.5,0,Math.PI*2),b.fill();b.restore()};C(78,320,1.2),C(75,510,1.1),C(85,730,1.15),C(1300,285,1.05),C(1920,290,1.2),C(2130,440,1.15),C(2130,680,1.2),C(2090,860,1.1);let w=(e,t)=>{b.save(),b.fillStyle=`#eab308`,b.strokeStyle=`#a16207`,b.lineWidth=2.5,zf(b,e,t,56,36,10),b.fill(),b.stroke(),b.strokeStyle=`#ca8a04`,b.beginPath(),b.moveTo(e+16,t),b.lineTo(e+16,t+36),b.moveTo(e+40,t),b.lineTo(e+40,t+36),b.stroke(),b.restore()};w(615,1175),w(280,1170),w(1460,1180),w(1980,1175)},H=(e,t)=>{b.save(),b.fillStyle=`#cbd5e1`,b.strokeStyle=`#64748b`,b.lineWidth=4,zf(b,368,212,60,178,12),b.fill(),b.stroke(),b.fillStyle=`#dc2626`,b.beginPath(),b.arc(398,220,30,Math.PI,0),b.fill(),b.fillStyle=`#dc2626`,b.strokeStyle=`#7f1d1d`,b.lineWidth=4,zf(b,180,260,198,134,10),b.fill(),b.stroke(),b.fillStyle=`#991b1b`,b.beginPath(),b.moveTo(166,268),b.lineTo(279,194),b.lineTo(392,268),b.closePath(),b.fill(),b.stroke(),b.fillStyle=`#78350f`,b.strokeStyle=`#fffbeb`,b.lineWidth=3.5,b.fillRect(236,310,86,84),b.strokeRect(236,310,86,84),b.beginPath(),b.moveTo(236,310),b.lineTo(322,394),b.moveTo(322,310),b.lineTo(236,394),b.stroke(),b.fillStyle=`rgba(255, 251, 235, 0.95)`,zf(b,214,382,130,26,12),b.fill(),b.fillStyle=`#78350f`,b.font=`bold 14px system-ui`,b.textAlign=`center`,b.fillText(m(`Ahır & Silo`,`Barn & Silo`),279,400),b.restore(),b.save(),b.fillStyle=`#b45309`,b.fillRect(674,198,26,52);for(let t=0;t<3;t++){let n=(e*.6+t*.33)%1;b.fillStyle=`rgba(255, 255, 255, ${(1-n)*.65})`,b.beginPath(),b.arc(687+Math.sin(e*2+t)*8,190-n*44,8+n*10,0,Math.PI*2),b.fill()}b.fillStyle=`#fef3c7`,b.strokeStyle=`#92400e`,b.lineWidth=4,zf(b,514,260,212,126,10),b.fill(),b.stroke(),b.fillStyle=`#0284c7`,b.beginPath(),b.moveTo(498,266),b.lineTo(620,196),b.lineTo(742,266),b.closePath(),b.fill(),b.stroke(),b.fillStyle=`#92400e`,zf(b,598,314,44,72,6),b.fill(),b.fillStyle=`#bae6fd`,b.fillRect(536,294,38,38),b.fillRect(666,294,38,38),b.fillStyle=`rgba(255, 251, 235, 0.96)`,zf(b,522,378,196,26,12),b.fill(),b.fillStyle=`#78350f`,b.font=`bold 14px system-ui`,b.textAlign=`center`;let r=n.farmName.length>20?`${n.farmName.slice(0,19)}...`:n.farmName;b.fillText(r,620,396),b.restore(),b.save();let i=0,a=!1;for(let e of df){let r=n.bakery[e.id];r.readyAt>0&&(t>=r.readyAt?i++:a=!0)}if(b.fillStyle=`#fed7aa`,b.strokeStyle=`#9a3412`,b.lineWidth=4,zf(b,825,272,196,118,14),b.fill(),b.stroke(),b.fillStyle=`#ea580c`,b.beginPath(),b.moveTo(810,278),b.lineTo(923,218),b.lineTo(1036,278),b.closePath(),b.fill(),b.stroke(),b.fillStyle=a||i>0?`#f97316`:`#451a03`,b.beginPath(),b.arc(923,352,34,Math.PI,0),b.lineTo(957,386),b.lineTo(889,386),b.closePath(),b.fill(),i>0){let t=Math.sin(e*5)*5;b.fillStyle=`#facc15`,b.strokeStyle=`#78350f`,b.lineWidth=2.5,zf(b,862,184+t,122,28,13),b.fill(),b.stroke(),b.fillStyle=`#451a03`,b.font=`bold 14px system-ui`,b.textAlign=`center`,b.fillText(m(`Fırın Hazır!`,`Bakery Ready!`),923,203+t)}b.fillStyle=`rgba(255, 251, 235, 0.95)`,zf(b,858,378,130,26,12),b.fill(),b.fillStyle=`#78350f`,b.font=`bold 14px system-ui`,b.textAlign=`center`,b.fillText(m(`Köy Fırını`,`Bakery`),923,396),b.restore(),b.save(),b.fillStyle=`#fef3c7`,b.strokeStyle=`#92400e`,b.lineWidth=4,b.beginPath(),b.moveTo(1148,368),b.lineTo(1228,368),b.lineTo(1212,224),b.lineTo(1164,224),b.closePath(),b.fill(),b.stroke(),b.fillStyle=`#dc2626`,b.beginPath(),b.moveTo(1154,226),b.lineTo(1188,178),b.lineTo(1222,226),b.closePath(),b.fill(),b.stroke(),b.fillStyle=`#78350f`,zf(b,1173,320,30,48,6),b.fill(),b.save(),b.translate(1188,228),b.rotate(e*.9);for(let e=0;e<4;e++)b.rotate(Math.PI/2),b.strokeStyle=`#78350f`,b.lineWidth=4,b.beginPath(),b.moveTo(0,0),b.lineTo(0,-82),b.stroke(),b.fillStyle=`#fffbeb`,b.strokeStyle=`#b45309`,b.lineWidth=2,b.fillRect(3,-78,22,54),b.strokeRect(3,-78,22,54);b.fillStyle=`#92400e`,b.beginPath(),b.arc(0,0,9,0,Math.PI*2),b.fill(),b.restore(),b.fillStyle=`rgba(255, 251, 235, 0.95)`,zf(b,1126,360,124,26,12),b.fill(),b.fillStyle=`#78350f`,b.font=`bold 13px system-ui`,b.textAlign=`center`,b.fillText(m(`Yel Değirmeni`,`Windmill`),1188,378),b.restore()},dt=(e,t)=>{b.save(),b.fillStyle=`rgba(120, 53, 15, 0.24)`,zf(b,134,440,834,434,24),b.fill(),b.strokeStyle=`#92400e`,b.lineWidth=5,b.stroke();for(let r=0;r<of;r++){let i=Pf(r),a=n.plots[r],o=a.crop!==null&&t>=a.readyAt,s=a.crop!==null&&t<a.readyAt;b.fillStyle=o?`#854d0e`:s?`#713f12`:`#92400e`,b.strokeStyle=o?`#fde047`:`#451a03`,b.lineWidth=o?3.5:2.5,zf(b,i.x,i.y,i.w,i.h,12),b.fill(),b.stroke(),b.strokeStyle=`rgba(69, 26, 3, 0.45)`,b.lineWidth=2;for(let e=22;e<=i.h-18;e+=18)b.beginPath(),b.moveTo(i.x+12,i.y+e),b.lineTo(i.x+i.w-12,i.y+e),b.stroke();if(a.crop){if(o){let t=Math.sin(e*4+r*.7)*3;Vf(b,a.crop,i.x+i.w/2,i.y+34,t);let n=.72+.28*Math.sin(e*6+r);b.fillStyle=`rgba(254, 240, 138, ${n})`,zf(b,i.x+22,i.y+i.h-24,i.w-44,18,9),b.fill(),b.fillStyle=`#78350f`,b.font=`bold 11px system-ui`,b.textAlign=`center`,b.fillText(m(`Biç!`,`Reap!`),i.x+i.w/2,i.y+i.h-11)}else{let e=Math.max(.05,Math.min(.98,(t-a.plantedAt)/Math.max(1,a.readyAt-a.plantedAt))),n=Math.max(1,Math.ceil((a.readyAt-t)/1e3));Bf(b,i.x+i.w/2,i.y+30,e),b.fillStyle=`rgba(15, 23, 42, 0.55)`,zf(b,i.x+12,i.y+i.h-24,i.w-24,16,8),b.fill(),b.fillStyle=`#4ade80`,zf(b,i.x+12,i.y+i.h-24,(i.w-24)*e,16,8),b.fill(),b.fillStyle=`#ffffff`,b.font=`bold 11px system-ui`,b.textAlign=`center`,b.fillText(`${h(a.crop)} ${n}s`,i.x+i.w/2,i.y+i.h-12)}}}b.restore()},U=(e,t)=>{for(let r of uf){let i=Cf[r.id],a=n.animals[r.id],o=a.unlocked&&a.readyAt>0&&t>=a.readyAt,s=a.unlocked&&a.readyAt>0&&t<a.readyAt;b.save(),b.fillStyle=a.unlocked?o?`#bef264`:`#a3e635`:`rgba(120, 113, 108, 0.5)`,b.strokeStyle=o?`#fde047`:`#92400e`,b.lineWidth=o?5:4,zf(b,i.x,i.y,i.w,i.h,18),b.fill(),b.stroke(),b.fillStyle=`#65a30d`;for(let e=i.x+32;e<i.x+i.w-28;e+=62)b.beginPath(),b.arc(e,i.y+42,3.5,0,Math.PI*2),b.arc(e+6,i.y+40,2.8,0,Math.PI*2),b.fill();b.fillStyle=`#b45309`;for(let e=i.x+20;e<i.x+i.w-18;e+=48)b.fillRect(e,i.y-6,8,15);let c=p.filter(e=>e.kind===r.id).sort((e,t)=>e.y-t.y);b.globalAlpha=a.unlocked?1:.48;for(let n of c)r.id===`chicken`?Wd(b,n,o,t,e):r.id===`cow`?Gd(b,n,o,t,e):r.id===`pig`?Jd(b,n,o,t,e):r.id===`lamb`?Zd(b,n,o,t,e):r.id===`sheep`?Kd(b,n,o,t,e):Yd(b,n,o,t,e);b.globalAlpha=1,o&&Qd(b,r.id,i.x+i.w-40,i.y+i.h-62,e);let l=i.w-28,u=i.x+14,d=i.y+i.h-38;b.fillStyle=o?`#fef08a`:`rgba(255, 251, 235, 0.95)`,zf(b,u,d,l,28,12),b.fill(),b.fillStyle=`#78350f`,b.font=`bold 12px system-ui`,b.textAlign=`center`,b.textBaseline=`middle`;let f=g(r),_=h(r.feedGood),v=h(r.productGood);if(!a.unlocked)b.fillText(m(`${f} · ${r.unlockCost} Altın`,`${f} · ${r.unlockCost} Coins`),i.x+i.w/2,d+14);else if(o)b.fillText(m(`${f}: +${r.yieldCount} ${v} Topla!`,`${f}: Collect +${r.yieldCount} ${v}!`),i.x+i.w/2,d+14);else if(s){let e=Math.max(1,Math.ceil((a.readyAt-t)/1e3));b.fillText(m(`${f}: ${v} (${e} sn)`,`${f}: ${v} (${e}s)`),i.x+i.w/2,d+14)}else b.fillText(m(`${f}: ${_} Ver → +${r.yieldCount} ${v}`,`${f}: Feed ${_} → +${r.yieldCount} ${v}`),i.x+i.w/2,d+14);b.restore()}},ft=(e,t)=>{if(b.save(),b.fillStyle=`#78350f`,b.fillRect(216,976,14,42),b.fillRect(284,976,14,42),b.fillStyle=`#b45309`,b.strokeStyle=`#451a03`,b.lineWidth=3.5,zf(b,188,912,138,72,10),b.fill(),b.stroke(),b.fillStyle=`#fef9c3`,b.fillRect(204,926,28,34),b.fillRect(243,922,28,38),b.fillRect(282,928,28,32),n.orders.some(e=>n.barn[e.item]>=e.qty)){let t=Math.sin(e*5)*4;b.fillStyle=`#22c55e`,b.beginPath(),b.arc(316,916+t,14,0,Math.PI*2),b.fill(),b.strokeStyle=`#ffffff`,b.lineWidth=3,b.beginPath(),b.moveTo(310,916+t),b.lineTo(315,921+t),b.lineTo(323,911+t),b.stroke()}b.fillStyle=`rgba(255, 251, 235, 0.95)`,zf(b,196,996,122,24,11),b.fill(),b.fillStyle=`#78350f`,b.font=`bold 13px system-ui`,b.textAlign=`center`,b.fillText(m(`Siparişler`,`Orders`),257,1013),b.restore(),b.save();let r=0;s&&(r=o<.5?o*2*1650:(1-(o-.5)*2)*1650);let i=yf.x+r,a=yf.y+Math.sin(e*(s?18:2.5))*(s?2.5:.8);b.fillStyle=`#fef3c7`,b.strokeStyle=`#92400e`,b.lineWidth=3.5,zf(b,i+10,a+18,124,60,10),b.fill(),b.stroke(),b.fillStyle=`#ef4444`,b.strokeStyle=`#7f1d1d`,zf(b,i+130,a+26,72,52,10),b.fill(),b.stroke(),b.fillStyle=`#bae6fd`,zf(b,i+154,a+34,34,22,5),b.fill(),b.fillStyle=`#1e293b`,b.beginPath(),b.arc(i+52,a+82,16,0,Math.PI*2),b.arc(i+168,a+82,16,0,Math.PI*2),b.fill(),b.fillStyle=`#fde047`,b.beginPath(),b.arc(i+52,a+82,7.5,0,Math.PI*2),b.arc(i+168,a+82,7.5,0,Math.PI*2),b.fill(),b.fillStyle=`rgba(255, 251, 235, 0.95)`,zf(b,i+40,a-8,130,24,11),b.fill(),b.fillStyle=`#78350f`,b.font=`bold 13px system-ui`,b.textAlign=`center`,b.fillText(m(`Teslimat`,`Delivery`),i+105,a+9),b.restore(),b.save();let u=0;l&&(u=c<.5?c*2*1120:(1-(c-.5)*2)*1120);let d=bf.x+u,f=bf.y+Math.sin(e*(l?22:8))*(l?3:.9);b.fillStyle=`#334155`,b.fillRect(d+114,f+10,9,28);let p=e*1.4%1;b.fillStyle=`rgba(255, 255, 255, ${(1-p)*.7})`,b.beginPath(),b.arc(d+118,f+6-p*28,5+p*8,0,Math.PI*2),b.fill(),b.fillStyle=`#dc2626`,b.strokeStyle=`#7f1d1d`,b.lineWidth=3.5,zf(b,d+34,f+10,56,46,8),b.fill(),b.stroke(),zf(b,d+78,f+32,68,38,8),b.fill(),b.stroke(),b.fillStyle=`#bae6fd`,b.fillRect(d+42,f+18,38,22),b.fillStyle=`#1e293b`,b.beginPath(),b.arc(d+56,f+74,24,0,Math.PI*2),b.arc(d+132,f+80,17,0,Math.PI*2),b.fill(),b.fillStyle=`#facc15`,b.beginPath(),b.arc(d+56,f+74,12,0,Math.PI*2),b.arc(d+132,f+80,8,0,Math.PI*2),b.fill(),b.fillStyle=`rgba(255, 251, 235, 0.95)`,zf(b,d+36,f-14,108,24,11),b.fill(),b.fillStyle=`#b91c1c`,b.font=`bold 13px system-ui`,b.textAlign=`center`,b.fillText(m(`Traktör`,`Tractor`),d+90,f+3),b.restore(),b.save(),b.fillStyle=`#92400e`,b.strokeStyle=`#451a03`,b.lineWidth=3.5,b.fillRect(1724,936,16,106),b.fillRect(1918,936,16,106),zf(b,1714,984,230,58,10),b.fill(),b.stroke();let g=244/6;for(let e=0;e<6;e++)b.fillStyle=e%2==0?`#dc2626`:`#fffbeb`,b.fillRect(1707+e*g,916,g,32);b.strokeStyle=`#7f1d1d`,b.lineWidth=3.5,b.strokeRect(1707,916,244,32),b.fillStyle=`rgba(255, 251, 235, 0.96)`,zf(b,1746,1002,166,26,12),b.fill(),b.fillStyle=`#78350f`,b.font=`bold 14px system-ui`,b.textAlign=`center`,b.fillText(m(`Satış Tezgahı`,`Roadside Shop`),1829,1020),b.restore(),b.save();let _=xf.x+xf.w/2,v=xf.y+xf.h/2-4,y=n.well.unlocked,x=y&&t>=n.well.readyAt,S=y&&t<n.well.readyAt;if(b.fillStyle=`rgba(20, 83, 45, 0.25)`,b.beginPath(),b.ellipse(_,v+28,44,13,0,0,Math.PI*2),b.fill(),b.fillStyle=y?`#94a3b8`:`#a8a29e`,b.strokeStyle=`#475569`,b.lineWidth=3,zf(b,_-34,v-6,68,36,12),b.fill(),b.stroke(),b.strokeStyle=`rgba(71, 85, 105, 0.35)`,b.lineWidth=1.6,b.beginPath(),b.moveTo(_-32,v+8),b.lineTo(_+32,v+8),b.moveTo(_-30,v+20),b.lineTo(_+30,v+20),b.stroke(),b.fillStyle=`#cbd5e1`,b.strokeStyle=`#475569`,b.lineWidth=2.5,b.beginPath(),b.ellipse(_,v-6,33,10,0,0,Math.PI*2),b.fill(),b.stroke(),y){b.fillStyle=`#0284c7`,b.beginPath(),b.ellipse(_,v-6,25,6.5,0,0,Math.PI*2),b.fill(),b.strokeStyle=`#7dd3fc`,b.lineWidth=1.6;let t=7+Math.sin(e*3.5)*3.5;b.beginPath(),b.ellipse(_,v-6,t,t*.28,0,0,Math.PI*2),b.stroke()}else b.fillStyle=`#78350f`,b.fillRect(_-24,v-10,48,8);b.fillStyle=`#78350f`,b.fillRect(_-27,v-44,7,38),b.fillRect(_+20,v-44,7,38),b.fillRect(_-27,v-40,54,5);let C=S?18:x?8+Math.sin(e*3)*2.5:10;if(b.strokeStyle=`#a16207`,b.lineWidth=2,b.beginPath(),b.moveTo(_,v-36),b.lineTo(_,v-36+C),b.stroke(),b.fillStyle=`#b45309`,b.strokeStyle=`#451a03`,b.lineWidth=1.5,zf(b,_-7,v-36+C,14,11,2),b.fill(),b.stroke(),b.fillStyle=`#b91c1c`,b.strokeStyle=`#7f1d1d`,b.lineWidth=3,b.beginPath(),b.moveTo(_-42,v-38),b.lineTo(_,v-66),b.lineTo(_+42,v-38),b.closePath(),b.fill(),b.stroke(),x){let t=v-76+Math.sin(e*4)*3.5;b.fillStyle=`#38bdf8`,b.strokeStyle=`#0369a1`,b.lineWidth=1.8,b.beginPath(),b.moveTo(_,t-12),b.bezierCurveTo(_+9,t-1,_+9,t+8,_,t+8),b.bezierCurveTo(_-9,t+8,_-9,t-1,_,t-12),b.fill(),b.stroke()}if(b.fillStyle=x?`#e0f2fe`:`rgba(255, 251, 235, 0.96)`,zf(b,xf.x+2,xf.y+xf.h-28,xf.w-4,24,12),b.fill(),b.fillStyle=y?`#0369a1`:`#78350f`,b.font=`bold 12px system-ui`,b.textAlign=`center`,b.textBaseline=`middle`,!y)b.fillText(m(`Su Kuyusu · ${Df} Altın`,`Water Well · ${Df} Coins`,`Bush Well · ${Df} Gold`),_,xf.y+xf.h-16);else if(x)b.fillText(m(`Su Kuyusu: Bas → +${kf} ${h(`water`)}`,`Water Well: Tap → +${kf} ${h(`water`)}`,`Bush Well: Tap → +${kf} ${h(`water`)}`),_,xf.y+xf.h-16);else{let e=Math.max(1,Math.ceil((n.well.readyAt-t)/1e3));b.fillText(m(`Su Kuyusu: Doluyor (${e} sn)`,`Water Well: Refilling (${e}s)`,`Bush Well: Refilling (${e}s)`),_,xf.y+xf.h-16)}b.restore()},pt=()=>{if(f.length>1){b.save(),b.lineCap=`round`,b.lineJoin=`round`;for(let e=1;e<f.length;e++){let t=f[e-1],n=f[e];b.strokeStyle=`rgba(254, 240, 138, ${Math.max(0,n.life*2.5)})`,b.lineWidth=12*n.life*2.4,b.beginPath(),b.moveTo(t.x,t.y),b.lineTo(n.x,n.y),b.stroke()}let e=f[f.length-1];n.activeTool===`sickle`?Hf(b,e.x,e.y):Vf(b,n.activeTool,e.x,e.y,0),b.restore()}for(let e of d){let t=Math.max(0,Math.min(1,e.life/e.maxLife));b.save(),b.globalAlpha=t,e.text?(b.font=`900 ${e.size}px system-ui`,b.textAlign=`center`,b.strokeStyle=`#451a03`,b.lineWidth=4,b.strokeText(e.text,e.x,e.y),b.fillStyle=`#fef08a`,b.fillText(e.text,e.x,e.y)):(b.fillStyle=e.color,b.beginPath(),b.arc(e.x,e.y,e.size,0,Math.PI*2),b.fill()),b.restore()}},W=0,mt=performance.now(),ht=0,gt=e=>{let t=Math.min(.05,(e-mt)/1e3);mt=e;let a=e/1e3,m=Date.now();if(r||(Le=1100+Math.sin(a*.2)*180,I=580+Math.cos(a*.16)*45,Ve()),s&&(o+=t*.48,o>=1&&(s=!1,o=0)),l){if(c+=t*.55,u-=t,u<=0){u=.08;let e=c<.5?c*2*1120:(1-(c-.5)*2)*1120;Ge(bf.x+e+56,bf.y+74,`#fde047`,2)}c>=1&&(l=!1,c=0)}for(let e=d.length-1;e>=0;e--){let n=d[e];n.life-=t,n.x+=n.vx*t,n.y+=n.vy*t,n.text||(n.vy+=120*t),n.life<=0&&d.splice(e,1)}for(let e=f.length-1;e>=0;e--)f[e].life-=t,f[e].life<=0&&f.splice(e,1);Hd(p,Cf,t,m,{chicken:n.animals.chicken.unlocked,cow:n.animals.cow.unlocked,pig:n.animals.pig.unlocked,lamb:n.animals.lamb.unlocked,sheep:n.animals.sheep.unlocked,goat:n.animals.goat.unlocked}),i===`bakery`&&e-ht>450&&(ht=e,$e()),b.setTransform(F,0,0,F,0,0),lt(Fe,Ie);let h=Fe/2-Le*Re,g=Ie/2-I*Re;b.setTransform(F*Re,0,0,F*Re,F*h,F*g),ut(a,m),H(a,m),dt(a,m),U(a,m),ft(a,m),pt(),W=requestAnimationFrame(gt)};return qe(),W=requestAnimationFrame(gt),()=>{cancelAnimationFrame(W),window.removeEventListener(`resize`,He),Rf(n)}}var Wf=[{id:`funcraft`,title:`Fun-Craft`,desc:`3D Blok İnşa & Macera`,icon:`🎮`,iconImg:`./icon.svg`,accent:`linear-gradient(135deg, #16a34a, #0f766e)`},{id:`funhay`,title:`Fun-Hay`,desc:`Çiftlik, Tarla & Hayvan Oyunu`,icon:`🌾`,iconImg:`./fun-hay-icon.svg`,accent:`linear-gradient(135deg, #d97706, #b91c1c)`},{id:`paint`,title:`Çizim Defteri`,desc:`Resim Çiz & Boya`,icon:`🎨`,accent:`linear-gradient(135deg, #ec4899, #f59e0b)`},{id:`piano`,title:`Mini Piyano`,desc:`Müzik Çal & Dinle`,icon:`🎹`,accent:`linear-gradient(135deg, #6366f1, #06b6d4)`},{id:`snake`,title:`Yılan Oyunu`,desc:`Elma Ye & Rekor Kır`,icon:`🐍`,accent:`linear-gradient(135deg, #22c55e, #65a30d)`},{id:`notes`,title:`Not Defteri`,desc:`Notlar & Gizli Kodlar`,icon:`📝`,accent:`linear-gradient(135deg, #eab308, #f97316)`}],Gf=`funcraft_snake_high`,Kf=`funcraft_notes_v1`,qf=[{id:`n1`,text:`👑 Gizli Dünya Kodu: 1223
Uçuş modu + tek vuruşta avlanma + sınırsız blok!`,color:`#fef08a`},{id:`n2`,text:`🧭 Hızlı Tuşlar: T Sohbet · C Çalışma Masası · M Harita · G Yemek Ye`,color:`#bae6fd`}],Jf=class{onPauseGame;btnQuickFunCraft=document.getElementById(`btn-quick-funcraft`);btnQuickFunHay=document.getElementById(`btn-quick-funhay`);btnOpenHub=document.getElementById(`btn-open-hub`);btnHubClose=document.getElementById(`btn-hub-close`);hubOverlay=document.getElementById(`app-hub-overlay`);hubGrid=document.getElementById(`app-hub-grid`);miniStage=document.getElementById(`mini-app-stage`);miniHeaderTitle=document.getElementById(`mini-app-header-title`);miniBody=document.getElementById(`mini-app-body`);activeApp=`funcraft`;hubOpen=!1;audioCtx=null;miniCleanup=null;constructor(e){this.onPauseGame=e.onPauseGame,this.renderHubGrid(),this.bindGlobalEvents(),this.syncPauseState()}bindGlobalEvents(){this.btnOpenHub.addEventListener(`click`,e=>{e.currentTarget.blur(),this.setHubOpen(!this.hubOpen)}),this.btnHubClose.addEventListener(`click`,()=>this.setHubOpen(!1)),this.btnQuickFunCraft.addEventListener(`click`,e=>{e.currentTarget.blur(),this.switchToApp(`funcraft`)}),this.btnQuickFunHay.addEventListener(`click`,e=>{e.currentTarget.blur(),this.switchToApp(`funhay`)}),this.hubOverlay.addEventListener(`pointerdown`,e=>{e.target===this.hubOverlay&&this.setHubOpen(!1)}),window.addEventListener(`keydown`,this.onWindowKeyDown)}onWindowKeyDown=e=>{e.code===`Escape`&&this.hubOpen&&(e.preventDefault(),this.setHubOpen(!1))};setHubOpen(e){this.hubOpen=e,this.hubOverlay.classList.toggle(`hidden`,!e),e&&this.renderHubGrid(),this.syncPauseState()}syncPauseState(){let e=this.hubOpen||this.activeApp!==`funcraft`;this.onPauseGame(e),this.btnQuickFunCraft.classList.toggle(`hidden`,this.activeApp===`funcraft`),this.btnQuickFunHay.classList.toggle(`hidden`,this.activeApp===`funhay`)}renderHubGrid(){this.hubGrid.innerHTML=``;for(let e of Wf){let t=document.createElement(`button`);if(t.type=`button`,t.className=`hub-tile${this.activeApp===e.id?` active`:``}`,this.activeApp===e.id){let e=document.createElement(`span`);e.className=`hub-tile-badge`,e.textContent=`Açık`,t.appendChild(e)}let n=document.createElement(`div`);if(n.className=`hub-tile-icon`,n.style.background=e.accent,e.iconImg){let t=document.createElement(`img`);t.src=e.iconImg,t.alt=e.title,n.appendChild(t)}else n.textContent=e.icon;let r=document.createElement(`div`);r.className=`hub-tile-title`,r.textContent=e.title;let i=document.createElement(`div`);i.className=`hub-tile-desc`,i.textContent=e.desc,t.append(n,r,i),t.addEventListener(`click`,()=>this.switchToApp(e.id)),this.hubGrid.appendChild(t)}}switchToApp(e){if(this.miniCleanup&&=(this.miniCleanup(),null),this.activeApp=e,this.hubOpen=!1,this.hubOverlay.classList.add(`hidden`),e===`funcraft`){this.miniBody.innerHTML=``,this.miniStage.classList.remove(`funhay-fullscreen`),this.miniStage.classList.add(`hidden`),this.syncPauseState();return}let t=Wf.find(t=>t.id===e);switch(e===`funhay`?this.miniHeaderTitle.innerHTML=`<img class="mini-header-icon" src="./fun-hay-icon.svg" alt="Fun-Hay" /><span>Fun-Hay — Çiftlik Oyunu</span>`:this.miniHeaderTitle.textContent=`${t.icon} ${t.title}`,this.miniBody.innerHTML=``,this.miniStage.classList.toggle(`funhay-fullscreen`,e===`funhay`),this.miniStage.classList.remove(`hidden`),e){case`funhay`:this.miniCleanup=Uf(this.miniBody,(e,t)=>this.playSimpleChime(e,t));break;case`paint`:this.mountPaint();break;case`piano`:this.mountPiano();break;case`snake`:this.mountSnake();break;case`notes`:this.mountNotes()}this.syncPauseState()}mountPaint(){let e=[`#0f172a`,`#ef4444`,`#f97316`,`#eab308`,`#22c55e`,`#06b6d4`,`#3b82f6`,`#a855f7`,`#ec4899`,`#ffffff`],t=[3,8,16,28],n=`#0f172a`,r=8,i=!1,a=document.createElement(`div`);a.className=`mini-panel paint-app`;let o=document.createElement(`div`);o.className=`paint-toolbar`;let s=document.createElement(`div`);s.className=`paint-swatches`;let c=[];for(let t of e){let e=document.createElement(`button`);e.type=`button`,e.className=`paint-swatch${t===n?` active`:``}`,e.style.background=t,e.title=t,e.addEventListener(`click`,()=>{n=t,i=!1,f.classList.remove(`active`),c.forEach(t=>t.classList.toggle(`active`,t===e))}),c.push(e),s.appendChild(e)}let l=document.createElement(`div`);l.className=`paint-sizes`;let u=[];for(let e of t){let t=document.createElement(`button`);t.type=`button`,t.className=`paint-size-btn${e===r?` active`:``}`,t.textContent=`${e}px`,t.addEventListener(`click`,()=>{r=e,u.forEach(e=>e.classList.toggle(`active`,e===t))}),u.push(t),l.appendChild(t)}let d=document.createElement(`div`);d.className=`paint-tools`;let f=document.createElement(`button`);f.type=`button`,f.className=`mini-btn`,f.textContent=`🧽 Silgi`,f.addEventListener(`click`,()=>{i=!i,f.classList.toggle(`active`,i)});let p=document.createElement(`button`);p.type=`button`,p.className=`mini-btn danger`,p.textContent=`🗑️ Temizle`;let m=document.createElement(`button`);m.type=`button`,m.className=`mini-btn primary`,m.textContent=`💾 PNG İndir`,d.append(f,p,m),o.append(s,l,d);let h=document.createElement(`div`);h.className=`paint-canvas-wrap`;let g=document.createElement(`canvas`);g.id=`paint-canvas`,g.width=760,g.height=440;let _=g.getContext(`2d`),v=()=>{_.fillStyle=`#ffffff`,_.fillRect(0,0,g.width,g.height)};v();let y=!1,b=0,x=0,S=e=>{let t=g.getBoundingClientRect();return[(e.clientX-t.left)/t.width*g.width,(e.clientY-t.top)/t.height*g.height]},C=(e,t,a,o)=>{_.strokeStyle=i?`#ffffff`:n,_.lineWidth=r,_.lineCap=`round`,_.lineJoin=`round`,_.beginPath(),_.moveTo(e,t),_.lineTo(a,o),_.stroke()},w=e=>{y=!0,g.setPointerCapture(e.pointerId);let[t,n]=S(e);b=t,x=n,C(t,n,t+.01,n+.01)},T=e=>{if(!y)return;let[t,n]=S(e);C(b,x,t,n),b=t,x=n},E=()=>{y=!1};g.addEventListener(`pointerdown`,w),g.addEventListener(`pointermove`,T),g.addEventListener(`pointerup`,E),g.addEventListener(`pointercancel`,E),p.addEventListener(`click`,v),m.addEventListener(`click`,()=>{let e=document.createElement(`a`);e.download=`fun-craft-resim.png`,e.href=g.toDataURL(`image/png`),e.click()}),h.appendChild(g),a.append(o,h),this.miniBody.appendChild(a)}playSimpleChime(e,t=.25){let n=this.getAudioContext();if(!n)return;let r=n.createOscillator(),i=n.createGain();r.type=`triangle`,r.frequency.value=e;let a=n.currentTime;i.gain.setValueAtTime(.18,a),i.gain.exponentialRampToValueAtTime(.001,a+t),r.connect(i),i.connect(n.destination),r.start(a),r.stop(a+t+.03)}getAudioContext(){let e=window.AudioContext||window.webkitAudioContext;return e?(this.audioCtx||=new e,this.audioCtx.state===`suspended`&&this.audioCtx.resume(),this.audioCtx):null}mountPiano(){let e=[{note:`Do`,freq:261.63,code:`KeyA`,keyLabel:`A`},{note:`Re`,freq:293.66,code:`KeyS`,keyLabel:`S`},{note:`Mi`,freq:329.63,code:`KeyD`,keyLabel:`D`},{note:`Fa`,freq:349.23,code:`KeyF`,keyLabel:`F`},{note:`Sol`,freq:392,code:`KeyG`,keyLabel:`G`},{note:`La`,freq:440,code:`KeyH`,keyLabel:`H`},{note:`Si`,freq:493.88,code:`KeyJ`,keyLabel:`J`},{note:`Do+`,freq:523.25,code:`KeyK`,keyLabel:`K`}],t=[{note:`Do#`,freq:277.18,code:`KeyW`,keyLabel:`W`,leftPct:9.2},{note:`Re#`,freq:311.13,code:`KeyE`,keyLabel:`E`,leftPct:21.5},{note:`Fa#`,freq:369.99,code:`KeyT`,keyLabel:`T`,leftPct:45.8},{note:`Sol#`,freq:415.3,code:`KeyY`,keyLabel:`Y`,leftPct:58},{note:`La#`,freq:466.16,code:`KeyU`,keyLabel:`U`,leftPct:70.2}],n=`triangle`,r=[],i=new Map,a=document.createElement(`div`);a.className=`mini-panel piano-app`;let o=document.createElement(`div`);o.className=`piano-controls`;let s=document.createElement(`div`);s.className=`piano-group`;let c=[{id:`triangle`,label:`🎹 Piyano`},{id:`square`,label:`👾 8-Bit`},{id:`sine`,label:`🎺 Org`}],l=[];for(let e of c){let t=document.createElement(`button`);t.type=`button`,t.className=`mini-btn${e.id===n?` active`:``}`,t.textContent=e.label,t.addEventListener(`click`,()=>{n=e.id,l.forEach(e=>e.classList.toggle(`active`,e===t))}),l.push(t),s.appendChild(t)}let u=document.createElement(`div`);u.className=`piano-group`;let d=()=>{for(;r.length>0;)window.clearTimeout(r.pop())},f=(e,t)=>{let r=this.getAudioContext();if(r){let t=r.createOscillator(),i=r.createGain();t.type=n,t.frequency.value=e;let a=r.currentTime;i.gain.setValueAtTime(.24,a),i.gain.exponentialRampToValueAtTime(.001,a+.45),t.connect(i),i.connect(r.destination),t.start(a),t.stop(a+.48)}if(t){let e=i.get(t);e&&(e.classList.add(`pressed`),window.setTimeout(()=>e.classList.remove(`pressed`),160))}},p=e=>{d();let t=0;for(let[n,i,a]of e){let e=window.setTimeout(()=>f(n,i),t);r.push(e),t+=a}},m=document.createElement(`button`);m.type=`button`,m.className=`mini-btn primary`,m.textContent=`⭐ Mini Yıldız`,m.addEventListener(`click`,()=>p([[261.63,`KeyA`,300],[261.63,`KeyA`,300],[392,`KeyG`,300],[392,`KeyG`,300],[440,`KeyH`,300],[440,`KeyH`,300],[392,`KeyG`,520],[349.23,`KeyF`,300],[349.23,`KeyF`,300],[329.63,`KeyD`,300],[329.63,`KeyD`,300],[293.66,`KeyS`,300],[293.66,`KeyS`,300],[261.63,`KeyA`,520]]));let h=document.createElement(`button`);h.type=`button`,h.className=`mini-btn primary`,h.textContent=`🎵 Neşeli Melodi`,h.addEventListener(`click`,()=>p([[261.63,`KeyA`,220],[329.63,`KeyD`,220],[392,`KeyG`,220],[523.25,`KeyK`,360],[392,`KeyG`,220],[523.25,`KeyK`,480]])),u.append(m,h),o.append(s,u);let g=document.createElement(`div`);g.className=`piano-board`;for(let t of e){let e=document.createElement(`button`);e.type=`button`,e.className=`piano-white-key`,e.innerHTML=`<span>${t.note}</span><small>${t.keyLabel}</small>`,e.addEventListener(`pointerdown`,e=>{e.preventDefault(),f(t.freq,t.code)}),i.set(t.code,e),g.appendChild(e)}for(let e of t){let t=document.createElement(`button`);t.type=`button`,t.className=`piano-black-key`,t.style.left=`${e.leftPct}%`,t.innerHTML=`<span>${e.note}</span><small>${e.keyLabel}</small>`,t.addEventListener(`pointerdown`,t=>{t.preventDefault(),t.stopPropagation(),f(e.freq,e.code)}),i.set(e.code,t),g.appendChild(t)}let _=document.createElement(`div`);_.className=`piano-hint`,_.textContent=`Klavye ile de çalabilirsin: A S D F G H J K (beyaz) · W E T Y U (siyah)`;let v=new Map([...e.map(e=>[e.code,e.freq]),...t.map(e=>[e.code,e.freq])]),y=e=>{if(this.hubOpen||e.repeat)return;let t=v.get(e.code);t!==void 0&&f(t,e.code)};window.addEventListener(`keydown`,y),a.append(o,g,_),this.miniBody.appendChild(a),this.miniCleanup=()=>{d(),window.removeEventListener(`keydown`,y)}}mountSnake(){let e=[],t={x:1,y:0},n={x:1,y:0},r={x:14,y:10},i=0,a=!1,o=(()=>{try{return Number(localStorage.getItem(Gf)||`0`)||0}catch{return 0}})(),s=document.createElement(`div`);s.className=`mini-panel snake-app`;let c=document.createElement(`div`);c.className=`snake-top`;let l=document.createElement(`span`),u=document.createElement(`span`),d=document.createElement(`button`);d.type=`button`,d.className=`mini-btn primary`,d.textContent=`🔄 Yeniden Başlat`,c.append(l,u,d);let f=document.createElement(`canvas`);f.id=`snake-canvas`,f.width=400,f.height=400;let p=f.getContext(`2d`),m=()=>{for(let t=0;t<200;t++){let t=Math.floor(Math.random()*20),n=Math.floor(Math.random()*20);if(!e.some(e=>e.x===t&&e.y===n)){r={x:t,y:n};return}}},h=()=>{l.textContent=`🍎 Skor: ${i}`,u.textContent=`🏆 Rekor: ${o}`},g=()=>{e=[{x:10,y:10},{x:9,y:10},{x:8,y:10}],t={x:1,y:0},n={x:1,y:0},i=0,a=!1,m(),h(),_()},_=()=>{p.fillStyle=`#020617`,p.fillRect(0,0,f.width,f.height),p.strokeStyle=`rgba(148, 163, 184, 0.08)`,p.lineWidth=1;for(let e=1;e<20;e++)p.beginPath(),p.moveTo(e*20,0),p.lineTo(e*20,f.height),p.stroke(),p.beginPath(),p.moveTo(0,e*20),p.lineTo(f.width,e*20),p.stroke();p.fillStyle=`#ef4444`,p.beginPath(),p.arc(r.x*20+10,r.y*20+10,8,0,Math.PI*2),p.fill(),e.forEach((e,t)=>{p.fillStyle=t===0?`#4ade80`:`#16a34a`,p.fillRect(e.x*20+2,e.y*20+2,16,16)}),a&&(p.fillStyle=`rgba(2, 6, 23, 0.72)`,p.fillRect(0,0,f.width,f.height),p.fillStyle=`#fef08a`,p.font=`bold 24px system-ui, sans-serif`,p.textAlign=`center`,p.fillText(`Oyun Bitti!`,f.width/2,f.height/2-8),p.fillStyle=`#cbd5e1`,p.font=`bold 14px system-ui, sans-serif`,p.fillText(`Yeniden Başlat butonuna bas`,f.width/2,f.height/2+20))},v=()=>{if(this.hubOpen||a)return;t=n;let s={x:e[0].x+t.x,y:e[0].y+t.y},c=s.x<0||s.x>=20||s.y<0||s.y>=20,l=e.some(e=>e.x===s.x&&e.y===s.y);if(c||l)a=!0,_();else{if(e.unshift(s),s.x===r.x&&s.y===r.y){if(i+=1,i>o){o=i;try{localStorage.setItem(Gf,String(o))}catch{}}m(),h()}else e.pop();_()}},y=(e,r)=>{(e!==-t.x||r!==-t.y)&&(n={x:e,y:r})},b=e=>{this.hubOpen||(e.code===`ArrowUp`||e.code===`KeyW`?(e.preventDefault(),y(0,-1)):e.code===`ArrowDown`||e.code===`KeyS`?(e.preventDefault(),y(0,1)):e.code===`ArrowLeft`||e.code===`KeyA`?(e.preventDefault(),y(-1,0)):(e.code===`ArrowRight`||e.code===`KeyD`)&&(e.preventDefault(),y(1,0)))},x=document.createElement(`div`);x.className=`snake-dpad`;let S=(e,t,n)=>{let r=document.createElement(`button`);return r.type=`button`,r.className=`mini-btn`,r.textContent=e,r.addEventListener(`click`,()=>y(t,n)),r},C=document.createElement(`div`);C.className=`snake-dpad-row`,C.appendChild(S(`⬆️`,0,-1));let w=document.createElement(`div`);w.className=`snake-dpad-row`,w.append(S(`⬅️`,-1,0),S(`⬇️`,0,1),S(`➡️`,1,0)),x.append(C,w),d.addEventListener(`click`,g),window.addEventListener(`keydown`,b);let T=window.setInterval(v,120);g(),s.append(c,f,x),this.miniBody.appendChild(s),this.miniCleanup=()=>{window.clearInterval(T),window.removeEventListener(`keydown`,b)}}mountNotes(){let e=[`#fef08a`,`#bae6fd`,`#bbf7d0`,`#fbcfe8`],t=e[0],n=()=>{try{let e=localStorage.getItem(Kf);if(!e)return[...qf];let t=JSON.parse(e);return Array.isArray(t)?t:[...qf]}catch{return[...qf]}},r=e=>{try{localStorage.setItem(Kf,JSON.stringify(e))}catch{}},i=n(),a=document.createElement(`div`);a.className=`mini-panel notes-app`;let o=document.createElement(`form`);o.className=`notes-form`;let s=document.createElement(`textarea`);s.placeholder=`Yeni bir not yaz (örneğin gizli dünya kodları, yapılacaklar)...`,s.maxLength=240;let c=document.createElement(`div`);c.className=`notes-form-bottom`;let l=document.createElement(`div`);l.className=`notes-colors`;let u=[];for(let n of e){let e=document.createElement(`button`);e.type=`button`,e.className=`notes-color-dot${n===t?` active`:``}`,e.style.background=n,e.addEventListener(`click`,()=>{t=n,u.forEach(t=>t.classList.toggle(`active`,t===e))}),u.push(e),l.appendChild(e)}let d=document.createElement(`button`);d.type=`submit`,d.className=`mini-btn primary`,d.textContent=`➕ Not Ekle`,c.append(l,d),o.append(s,c);let f=document.createElement(`div`);f.className=`notes-list`;let p=()=>{f.innerHTML=``;for(let e of i){let t=document.createElement(`div`);t.className=`note-card`,t.style.background=e.color;let n=document.createElement(`div`);n.textContent=e.text;let a=document.createElement(`button`);a.type=`button`,a.className=`note-del-btn`,a.textContent=`✖`,a.title=`Notu Sil`,a.addEventListener(`click`,()=>{i=i.filter(t=>t.id!==e.id),r(i),p()}),t.append(n,a),f.appendChild(t)}};o.addEventListener(`submit`,e=>{e.preventDefault();let n=s.value.trim();n&&(i.unshift({id:String(Date.now()),text:n,color:t}),r(i),s.value=``,p())}),p(),a.append(o,f),this.miniBody.appendChild(a)}dispose(){this.miniCleanup&&=(this.miniCleanup(),null),window.removeEventListener(`keydown`,this.onWindowKeyDown),this.audioCtx&&=(this.audioCtx.close(),null)}},Yf=document.getElementById(`canvas-wrap`);if(!Yf)throw Error(`canvas-wrap bulunamadı`);var Xf=new Rd(Yf);new Jf({onPauseGame:e=>Xf.setExternalPaused(e)});