var _f=0,nh=1,vf=2;var ea=1,yf=2,Qs=3,Hi=0,Ke=1,ke=2,oi=0,tr=1,na=2,ih=3,sh=4,Mf=5;var as=100,Sf=101,bf=102,wf=103,Tf=104,Af=200,Ef=201,Cf=202,Rf=203,rh=204,ah=205,Pf=206,If=207,Lf=208,Df=209,Nf=210,Uf=211,Ff=212,Of=213,Bf=214,po=0,mo=1,go=2,zs=3,xo=4,_o=5,vo=6,yo=7,oh=0,zf=1,kf=2,zn=0,lh=1,ch=2,hh=3,uh=4,fh=5,dh=6,ph=7;var mh=300,Wi=301,os=302,Yo=303,Zo=304,ia=306,ks=1e3,jn=1001,Vs=1002,qe=1003,Vf=1004;var sa=1005;var Je=1006,$o=1007;var Xi=1008;var bn=1009,gh=1010,xh=1011,er=1012,Jo=1013,kn=1014,Cn=1015,Vn=1016,Ko=1017,jo=1018,nr=1020,_h=35902,vh=35899,yh=1021,Mh=1022,Rn=1023,Qn=1026,qi=1027,Qo=1028,tl=1029,Yi=1030,el=1031;var nl=1033,ra=33776,aa=33777,oa=33778,la=33779,il=35840,sl=35841,rl=35842,al=35843,ol=36196,ll=37492,cl=37496,hl=37488,ul=37489,ca=37490,fl=37491,dl=37808,pl=37809,ml=37810,gl=37811,xl=37812,_l=37813,vl=37814,yl=37815,Ml=37816,Sl=37817,bl=37818,wl=37819,Tl=37820,Al=37821,El=36492,Cl=36494,Rl=36495,Pl=36283,Il=36284,ha=36285,Ll=36286;var Cr=2300,Mo=2301,ho=2302,$c=2303,Jc=2400,Kc=2401,jc=2402;var Gf=3200;var Sh=0,Hf=1,bi="",ze="srgb",Rr="srgb-linear",Pr="linear",ae="srgb";var uo=7680;var Wf=519,Xf=512,qf=513,Yf=514,Dl=515,Zf=516,$f=517,Nl=518,Jf=519,bh=35044;var wh="300 es",On=2e3,Ir=2001;function fm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function dm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Gs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kf(){let i=Gs("canvas");return i.style.display="block",i}var Vu={},Hs=null;function Lr(...i){let t="THREE."+i.shift();Hs?Hs("log",t,...i):console.log(t,...i)}function jf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Lt(...i){i=jf(i);let t="THREE."+i.shift();if(Hs)Hs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Dt(...i){i=jf(i);let t="THREE."+i.shift();if(Hs)Hs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ss(...i){let t=i.join(" ");t in Vu||(Vu[t]=!0,Lt(...i))}function Qf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var td={[po]:mo,[go]:vo,[xo]:yo,[zs]:_o,[mo]:po,[vo]:go,[yo]:xo,[_o]:zs},ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Tc=Math.PI/180,So=180/Math.PI;function Bi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function pm(i,t){return(i%t+t)%t}function Ac(i,t,e){return(1-e)*i+e*t}function Kn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Nt=class i{static{i.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ei=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let o=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],y=r[a+3];if(u!==y||o!==f||c!==d||h!==g){let m=o*f+c*d+h*g+u*y;m<0&&(f=-f,d=-d,g=-g,y=-y,m=-m);let p=1-l;if(m<.9995){let M=Math.acos(m),b=Math.sin(M);p=Math.sin(p*M)/b,l=Math.sin(l*M)/b,o=o*p+f*l,c=c*p+d*l,h=h*p+g*l,u=u*p+y*l}else{o=o*p+f*l,c=c*p+d*l,h=h*p+g*l,u=u*p+y*l;let M=1/Math.sqrt(o*o+c*c+h*h+u*u);o*=M,c*=M,h*=M,u*=M}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=l*g+h*u+o*d-c*f,t[e+1]=o*g+h*f+c*u-l*d,t[e+2]=c*g+h*d+l*f-o*u,t[e+3]=h*g-l*u-o*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),u=l(r/2),f=o(n/2),d=o(s/2),g=o(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:Lt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],u=e[10],f=n+l+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-o)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>l&&n>u){let d=2*Math.sqrt(1+n-l-u);this._w=(h-o)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(l>u){let d=2*Math.sqrt(1+l-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+u-n-l);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=n*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-s*l,this._w=a*h-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{static{i.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*n),h=2*(l*e-r*s),u=2*(r*n-a*e);return this.x=e+o*c+a*u-l*h,this.y=n+o*h+l*c-r*u,this.z=s+o*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ec.copy(this).projectOnVector(t),this.sub(Ec)}reflect(t){return this.sub(Ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ec=new F,Gu=new ei,Ut=class i{static{i.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c)}set(t,e,n,s,r,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],y=s[0],m=s[3],p=s[6],M=s[1],b=s[4],v=s[7],w=s[2],T=s[5],C=s[8];return r[0]=a*y+l*M+o*w,r[3]=a*m+l*b+o*T,r[6]=a*p+l*v+o*C,r[1]=c*y+h*M+u*w,r[4]=c*m+h*b+u*T,r[7]=c*p+h*v+u*C,r[2]=f*y+d*M+g*w,r[5]=f*m+d*b+g*T,r[8]=f*p+d*v+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-n*r*h+n*l*o+s*r*c-s*a*o}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],u=h*a-l*c,f=l*o-h*r,d=c*r-a*o,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(l*n-s*a)*y,t[3]=f*y,t[4]=(h*e-s*o)*y,t[5]=(s*r-l*e)*y,t[6]=d*y,t[7]=(n*o-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return ss("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cc.makeScale(t,e)),this}rotate(t){return ss("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cc.makeRotation(-t)),this}translate(t,e){return ss("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Cc=new Ut,Hu=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wu=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mm(){let i={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ae&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ae&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ss("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ss("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Rr]:{primaries:t,whitePoint:n,transfer:Pr,toXYZ:Hu,fromXYZ:Wu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:Hu,fromXYZ:Wu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}var Jt=mm();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,bo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vs===void 0&&(vs=Gs("canvas")),vs.width=t.width,vs.height=t.height;let s=vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return Lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gm=0,Ws=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Bi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Rc(s[a].image)):r.push(Rc(s[a]))}else r=Rc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Lt("Texture: Unable to serialize Texture."),{})}var xm=0,Pc=new F,an=class i extends ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=jn,s=jn,r=Je,a=Xi,l=Rn,o=bn,c=i.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Bi(),this.name="",this.source=new Ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Pc).x}get height(){return this.source.getSize(Pc).y}get depth(){return this.source.getSize(Pc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Lt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Lt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ks:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case Vs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ks:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case Vs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=mh;an.DEFAULT_ANISOTROPY=1;var Ae=class i{static{i.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,o=t.elements,c=o[0],h=o[4],u=o[8],f=o[1],d=o[5],g=o[9],y=o[2],m=o[6],p=o[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(d+1)/2,w=(p+1)/2,T=(h+f)/4,C=(u+y)/4,_=(g+m)/4;return b>v&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=C/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=_/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=C/r,s=_/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-y)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wo=class extends ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new an(s),a=n.count;for(let l=0;l<a;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ws(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends wo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Dr=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var To=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ie=class i{static{i.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,o,c,h,u,f,d,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c,h,u,f,d,g,y,m)}set(t,e,n,s,r,a,l,o,c,h,u,f,d,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=l,p[13]=o,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),a=1/ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=l*h,y=l*u;e[0]=o*h,e[4]=-o*u,e[8]=c,e[1]=d+g*c,e[5]=f-y*c,e[9]=-l*o,e[2]=y-f*c,e[6]=g+d*c,e[10]=a*o}else if(t.order==="YXZ"){let f=o*h,d=o*u,g=c*h,y=c*u;e[0]=f+y*l,e[4]=g*l-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-l,e[2]=d*l-g,e[6]=y+f*l,e[10]=a*o}else if(t.order==="ZXY"){let f=o*h,d=o*u,g=c*h,y=c*u;e[0]=f-y*l,e[4]=-a*u,e[8]=g+d*l,e[1]=d+g*l,e[5]=a*h,e[9]=y-f*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=l*h,y=l*u;e[0]=o*h,e[4]=g*c-d,e[8]=f*c+y,e[1]=o*u,e[5]=y*c+f,e[9]=d*c-g,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let f=a*o,d=a*c,g=l*o,y=l*c;e[0]=o*h,e[4]=y-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-y*u}else if(t.order==="XZY"){let f=a*o,d=a*c,g=l*o,y=l*c;e[0]=o*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=l*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_m,t,vm)}lookAt(t,e,n){let s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Di.crossVectors(n,vn),Di.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Di.crossVectors(n,vn)),Di.normalize(),Oa.crossVectors(vn,Di),s[0]=Di.x,s[4]=Oa.x,s[8]=vn.x,s[1]=Di.y,s[5]=Oa.y,s[9]=vn.y,s[2]=Di.z,s[6]=Oa.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],y=n[6],m=n[10],p=n[14],M=n[3],b=n[7],v=n[11],w=n[15],T=s[0],C=s[4],_=s[8],A=s[12],R=s[1],I=s[5],L=s[9],O=s[13],P=s[2],z=s[6],Y=s[10],W=s[14],nt=s[3],X=s[7],Q=s[11],et=s[15];return r[0]=a*T+l*R+o*P+c*nt,r[4]=a*C+l*I+o*z+c*X,r[8]=a*_+l*L+o*Y+c*Q,r[12]=a*A+l*O+o*W+c*et,r[1]=h*T+u*R+f*P+d*nt,r[5]=h*C+u*I+f*z+d*X,r[9]=h*_+u*L+f*Y+d*Q,r[13]=h*A+u*O+f*W+d*et,r[2]=g*T+y*R+m*P+p*nt,r[6]=g*C+y*I+m*z+p*X,r[10]=g*_+y*L+m*Y+p*Q,r[14]=g*A+y*O+m*W+p*et,r[3]=M*T+b*R+v*P+w*nt,r[7]=M*C+b*I+v*z+w*X,r[11]=M*_+b*L+v*Y+w*Q,r[15]=M*A+b*O+v*W+w*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],y=t[7],m=t[11],p=t[15],M=o*d-c*f,b=l*d-c*u,v=l*f-o*u,w=a*d-c*h,T=a*f-o*h,C=a*u-l*h;return e*(y*M-m*b+p*v)-n*(g*M-m*w+p*T)+s*(g*b-y*w+p*C)-r*(g*v-y*T+m*C)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-n*(r*h-l*o)+s*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],y=t[13],m=t[14],p=t[15],M=e*l-n*a,b=e*o-s*a,v=e*c-r*a,w=n*o-s*l,T=n*c-r*l,C=s*c-r*o,_=h*y-u*g,A=h*m-f*g,R=h*p-d*g,I=u*m-f*y,L=u*p-d*y,O=f*p-d*m,P=M*O-b*L+v*I+w*R-T*A+C*_;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/P;return t[0]=(l*O-o*L+c*I)*z,t[1]=(s*L-n*O-r*I)*z,t[2]=(y*C-m*T+p*w)*z,t[3]=(f*T-u*C-d*w)*z,t[4]=(o*R-a*O-c*A)*z,t[5]=(e*O-s*R+r*A)*z,t[6]=(m*v-g*C-p*b)*z,t[7]=(h*C-f*v+d*b)*z,t[8]=(a*L-l*R+c*_)*z,t[9]=(n*R-e*L-r*_)*z,t[10]=(g*T-y*v+p*M)*z,t[11]=(u*v-h*T-d*M)*z,t[12]=(l*A-a*I-o*_)*z,t[13]=(e*I-n*A+s*_)*z,t[14]=(y*b-g*w-m*M)*z,t[15]=(h*w-u*b+f*M)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,u=l+l,f=r*c,d=r*h,g=r*u,y=a*h,m=a*u,p=l*u,M=o*c,b=o*h,v=o*u,w=n.x,T=n.y,C=n.z;return s[0]=(1-(y+p))*w,s[1]=(d+v)*w,s[2]=(g-b)*w,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(f+p))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(g+b)*C,s[9]=(m-M)*C,s[10]=(1-(f+y))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ys.set(s[0],s[1],s[2]).length(),l=ys.set(s[4],s[5],s[6]).length(),o=ys.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Dn.copy(this);let c=1/a,h=1/l,u=1/o;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=u,Dn.elements[9]*=u,Dn.elements[10]*=u,e.setFromRotationMatrix(Dn),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,s,r,a,l=On,o=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,y;if(o)g=r/(a-r),y=a*r/(a-r);else if(l===On)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(l===Ir)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=On,o=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,y;if(o)g=1/(a-r),y=a/(a-r);else if(l===On)g=-2/(a-r),y=-(a+r)/(a-r);else if(l===Ir)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ys=new F,Dn=new ie,_m=new F(0,0,0),vm=new F(1,1,1),Di=new F,Oa=new F,vn=new F,Xu=new ie,qu=new ei,ni=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qu.setFromEuler(this),this.setFromQuaternion(qu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ym=0,Yu=new F,Ms=new ei,gi=new ie,Ba=new F,_r=new F,Mm=new F,Sm=new ei,Zu=new F(1,0,0),$u=new F(0,1,0),Ju=new F(0,0,1),Ku={type:"added"},bm={type:"removed"},Ss={type:"childadded",child:null},Ic={type:"childremoved",child:null},dn=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new ni,n=new ei,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new Ut}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(Zu,t)}rotateY(t){return this.rotateOnAxis($u,t)}rotateZ(t){return this.rotateOnAxis(Ju,t)}translateOnAxis(t,e){return Yu.copy(t).applyQuaternion(this.quaternion),this.position.add(Yu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zu,t)}translateY(t){return this.translateOnAxis($u,t)}translateZ(t){return this.translateOnAxis(Ju,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ba.copy(t):Ba.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(_r,Ba,this.up):gi.lookAt(Ba,_r,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(gi),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ku),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bm),Ic.child=t,this.dispatchEvent(Ic),Ic.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ku),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,Mm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Sm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let u=o[c];r(t.shapes,u)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};dn.DEFAULT_UP=new F(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fe=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},wm={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(wm)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},za={h:0,s:0,l:0};function Lc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=pm(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Lc(a,r,t+1/3),this.g=Lc(a,r,t),this.b=Lc(a,r,t-1/3)}return Jt.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&Lt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Lt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Lt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=ed[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Lt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return Jt.workingToColorSpace(rn.copy(this),t),Math.round(Kt(rn.r*255,0,255))*65536+Math.round(Kt(rn.g*255,0,255))*256+Math.round(Kt(rn.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(rn.copy(this),e);let n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let u=a-l;switch(c=h<=.5?u/(a+l):u/(2-a-l),a){case n:o=(s-r)/u+(s<r?6:0);break;case s:o=(r-n)/u+2;break;case r:o=(n-s)/u+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=ze){Jt.workingToColorSpace(rn.copy(this),t);let e=rn.r,n=rn.g,s=rn.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(za);let n=Ac(Ni.h,za.h,e),s=Ac(Ni.s,za.s,e),r=Ac(Ni.l,za.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Vt;Vt.NAMES=ed;var Ur=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ii=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Nn=new F,xi=new F,Dc=new F,_i=new F,bs=new F,ws=new F,ju=new F,Nc=new F,Uc=new F,Fc=new F,Oc=new Ae,Bc=new Ae,zc=new Ae,Mi=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Nn.subVectors(t,e),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Nn.subVectors(s,e),xi.subVectors(n,e),Dc.subVectors(t,e);let a=Nn.dot(Nn),l=Nn.dot(xi),o=Nn.dot(Dc),c=xi.dot(xi),h=xi.dot(Dc),u=a*c-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*o-l*h)*f,g=(a*h-l*o)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,n,s,r,a,l,o){return this.getBarycoord(t,e,n,s,_i)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,_i.x),o.addScaledVector(a,_i.y),o.addScaledVector(l,_i.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return Oc.setScalar(0),Bc.setScalar(0),zc.setScalar(0),Oc.fromBufferAttribute(t,e),Bc.fromBufferAttribute(t,n),zc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Oc,r.x),a.addScaledVector(Bc,r.y),a.addScaledVector(zc,r.z),a}static isFrontFacing(t,e,n,s){return Nn.subVectors(n,e),xi.subVectors(t,e),Nn.cross(xi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Nn.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;bs.subVectors(s,n),ws.subVectors(r,n),Nc.subVectors(t,n);let o=bs.dot(Nc),c=ws.dot(Nc);if(o<=0&&c<=0)return e.copy(n);Uc.subVectors(t,s);let h=bs.dot(Uc),u=ws.dot(Uc);if(h>=0&&u<=h)return e.copy(s);let f=o*u-h*c;if(f<=0&&o>=0&&h<=0)return a=o/(o-h),e.copy(n).addScaledVector(bs,a);Fc.subVectors(t,r);let d=bs.dot(Fc),g=ws.dot(Fc);if(g>=0&&d<=g)return e.copy(r);let y=d*c-o*g;if(y<=0&&c>=0&&g<=0)return l=c/(c-g),e.copy(n).addScaledVector(ws,l);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return ju.subVectors(r,s),l=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(ju,l);let p=1/(m+y+f);return a=y*p,l=f*p,e.copy(n).addScaledVector(bs,a).addScaledVector(ws,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},si=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ka.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ka.copy(n.boundingBox)),ka.applyMatrix4(t.matrixWorld),this.union(ka)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vr),Va.subVectors(this.max,vr),Ts.subVectors(t.a,vr),As.subVectors(t.b,vr),Es.subVectors(t.c,vr),Ui.subVectors(As,Ts),Fi.subVectors(Es,As),ts.subVectors(Ts,Es);let e=[0,-Ui.z,Ui.y,0,-Fi.z,Fi.y,0,-ts.z,ts.y,Ui.z,0,-Ui.x,Fi.z,0,-Fi.x,ts.z,0,-ts.x,-Ui.y,Ui.x,0,-Fi.y,Fi.x,0,-ts.y,ts.x,0];return!kc(e,Ts,As,Es,Va)||(e=[1,0,0,0,1,0,0,0,1],!kc(e,Ts,As,Es,Va))?!1:(Ga.crossVectors(Ui,Fi),e=[Ga.x,Ga.y,Ga.z],kc(e,Ts,As,Es,Va))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},vi=[new F,new F,new F,new F,new F,new F,new F,new F],Un=new F,ka=new si,Ts=new F,As=new F,Es=new F,Ui=new F,Fi=new F,ts=new F,vr=new F,Va=new F,Ga=new F,es=new F;function kc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){es.fromArray(i,r);let l=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),o=t.dot(es),c=e.dot(es),h=n.dot(es);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var Ne=new F,Ha=new Nt,Tm=0,xn=class extends ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bh,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ha.fromBufferAttribute(this,e),Ha.applyMatrix3(t),this.setXY(e,Ha.x,Ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Fr=class extends xn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Or=class extends xn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends xn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Am=new si,yr=new F,Vc=new F,ri=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Am.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(Vc)),this.expandByPoint(yr.copy(t.center).sub(Vc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Em=0,En=new ie,Gc=new dn,Cs=new F,yn=new si,Mr=new si,Xe=new F,we=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fm(t)?Or:Fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ut().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return Gc.lookAt(t),Gc.updateMatrix(),this.applyMatrix4(Gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Mr.setFromBufferAttribute(l),this.morphTargetsRelative?(Xe.addVectors(yn.min,Mr.min),yn.expandByPoint(Xe),Xe.addVectors(yn.max,Mr.max),yn.expandByPoint(Xe)):(yn.expandByPoint(Mr.min),yn.expandByPoint(Mr.max))}yn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xe));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Xe.fromBufferAttribute(l,c),o&&(Cs.fromBufferAttribute(t,c),Xe.add(Cs)),s=Math.max(s,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[];for(let _=0;_<n.count;_++)l[_]=new F,o[_]=new F;let c=new F,h=new F,u=new F,f=new Nt,d=new Nt,g=new Nt,y=new F,m=new F;function p(_,A,R){c.fromBufferAttribute(n,_),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,R),f.fromBufferAttribute(r,_),d.fromBufferAttribute(r,A),g.fromBufferAttribute(r,R),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),l[_].add(y),l[A].add(y),l[R].add(y),o[_].add(m),o[A].add(m),o[R].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let _=0,A=M.length;_<A;++_){let R=M[_],I=R.start,L=R.count;for(let O=I,P=I+L;O<P;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let b=new F,v=new F,w=new F,T=new F;function C(_){w.fromBufferAttribute(s,_),T.copy(w);let A=l[_];b.copy(A),b.sub(w.multiplyScalar(w.dot(A))).normalize(),v.crossVectors(T,A);let I=v.dot(o[_])<0?-1:1;a.setXYZW(_,b.x,b.y,b.z,I)}for(let _=0,A=M.length;_<A;++_){let R=M[_],I=R.start,L=R.count;for(let O=I,P=I+L;O<P;O+=3)C(t.getX(O+0)),C(t.getX(O+1)),C(t.getX(O+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,l=new F,o=new F,c=new F,h=new F,u=new F;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,g),o.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),l.add(h),o.add(h),c.add(h),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,u=l.normalized,f=new c.constructor(o.length*h),d=0,g=0;for(let y=0,m=o.length;y<m;y++){l.isInterleavedBufferAttribute?d=o[y]*l.data.stride+l.offset:d=o[y]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new xn(f,h,u)}if(this.index===null)return Lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=t(o,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);o.push(d)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let c=n[o];t.data.attributes[o]=c.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ao=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=bh,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},fn=new F,Br=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Kn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Kn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Kn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Kn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Lr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new xn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Lr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Hc=new F,Cm=new F,Rm=new Ut,Fn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Hc.subVectors(n,e).cross(Cm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Hc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rm.getNormalMatrix(t),s=this.coplanarPoint(Hc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Pm=0,ai=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=tr,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rh,this.blendDst=ah,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Lt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Lt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},qs=class extends ai{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rs,Sr=new F,Ps=new F,Is=new F,Ls=new Nt,br=new Nt,nd=new ie,Wa=new F,wr=new F,Xa=new F,Qu=new Nt,Wc=new Nt,tf=new Nt,zr=class extends dn{constructor(t=new qs){if(super(),this.isSprite=!0,this.type="Sprite",Rs===void 0){Rs=new we;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ao(e,5);Rs.setIndex([0,1,2,0,2,3]),Rs.setAttribute("position",new Br(n,3,0,!1)),Rs.setAttribute("uv",new Br(n,2,3,!1))}this.geometry=Rs,this.material=t,this.center=new Nt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Dt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ps.setFromMatrixScale(this.matrixWorld),nd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Is.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ps.multiplyScalar(-Is.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;qa(Wa.set(-.5,-.5,0),Is,a,Ps,s,r),qa(wr.set(.5,-.5,0),Is,a,Ps,s,r),qa(Xa.set(.5,.5,0),Is,a,Ps,s,r),Qu.set(0,0),Wc.set(1,0),tf.set(1,1);let l=t.ray.intersectTriangle(Wa,wr,Xa,!1,Sr);if(l===null&&(qa(wr.set(-.5,.5,0),Is,a,Ps,s,r),Wc.set(0,1),l=t.ray.intersectTriangle(Wa,Xa,wr,!1,Sr),l===null))return;let o=t.ray.origin.distanceTo(Sr);o<t.near||o>t.far||e.push({distance:o,point:Sr.clone(),uv:Mi.getInterpolation(Sr,Wa,wr,Xa,Qu,Wc,tf,new Nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function qa(i,t,e,n,s,r){Ls.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(br.x=r*Ls.x-s*Ls.y,br.y=s*Ls.x+r*Ls.y):br.copy(Ls),i.copy(t),i.x+=br.x,i.y+=br.y,i.applyMatrix4(nd)}var yi=new F,Xc=new F,Ya=new F,Za=new F,Ys=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xc.copy(t).add(e).multiplyScalar(.5),Ya.copy(e).sub(t).normalize(),Za.copy(this.origin).sub(Xc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ya),l=Za.dot(this.direction),o=-Za.dot(Ya),c=Za.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*o-l,f=a*l-o,g=r*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,d=u*(u+a*f+2*l)+f*(a*u+f+2*o)+c}else f=r,u=Math.max(0,-(a*f+l)),d=-u*u+f*(f+2*o)+c;else f=-r,u=Math.max(0,-(a*f+l)),d=-u*u+f*(f+2*o)+c;else f<=-g?(u=Math.max(0,-(-a*r+l)),f=u>0?-r:Math.min(Math.max(-r,-o),r),d=-u*u+f*(f+2*o)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-o),r),d=f*(f+2*o)+c):(u=Math.max(0,-(a*r+l)),f=u>0?r:Math.min(Math.max(-r,-o),r),d=-u*u+f*(f+2*o)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+l)),d=-u*u+f*(f+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xc).addScaledVector(Ya,f),d}intersectSphere(t,e){if(t.radius<0)return null;yi.subVectors(t.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(t.min.z-f.z)*u,o=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,o=(t.min.z-f.z)*u),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,g=e.x-a.x,y=e.y-a.y,m=e.z-a.z,p=n.x-a.x,M=n.y-a.y,b=n.z-a.z,v=Math.abs(o),w=Math.abs(c),T=Math.abs(h),C,_,A,R,I,L,O,P,z,Y,W,nt;if(v>=w&&v>=T?(A=o,L=u,z=g,nt=p,o>=0?(C=c,_=h,R=f,I=d,O=y,P=m,Y=M,W=b):(C=h,_=c,R=d,I=f,O=m,P=y,Y=b,W=M)):w>=T?(A=c,L=f,z=y,nt=M,c>=0?(C=h,_=o,R=d,I=u,O=m,P=g,Y=b,W=p):(C=o,_=h,R=u,I=d,O=g,P=m,Y=p,W=b)):(A=h,L=d,z=m,nt=b,h>=0?(C=o,_=c,R=u,I=f,O=g,P=y,Y=p,W=M):(C=c,_=o,R=f,I=u,O=y,P=g,Y=M,W=p)),A===0)return null;let X=C/A,Q=_/A,et=1/A,Pt=R-X*L,Ct=I-Q*L,ge=O-X*z,jt=P-Q*z,ne=Y-X*nt,Z=W-Q*nt,j=ne*jt-Z*ge,vt=Pt*Z-Ct*ne,Ot=ge*Ct-jt*Pt;if(s){if(j<0||vt<0||Ot<0)return null}else if((j<0||vt<0||Ot<0)&&(j>0||vt>0||Ot>0))return null;let xt=j+vt+Ot;if(xt===0)return null;let Xt=et*(j*L+vt*z+Ot*nt);return(xt>0?Xt<0:Xt>0)?null:this.at(Xt/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class extends ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ef=new ie,ns=new Ys,$a=new ri,nf=new F,Ja=new F,Ka=new F,ja=new F,qc=new F,Qa=new F,sf=new F,to=new F,fe=class extends dn{constructor(t=new we,e=new Ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){Qa.set(0,0,0);for(let o=0,c=r.length;o<c;o++){let h=l[o],u=r[o];h!==0&&(qc.fromBufferAttribute(u,t),a?Qa.addScaledVector(qc,h):Qa.addScaledVector(qc.sub(e),h))}e.add(Qa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!($a.containsPoint(ns.origin)===!1&&(ns.intersectSphere($a,nf)===null||ns.origin.distanceToSquared(nf)>(t.far-t.near)**2))&&(ef.copy(r).invert(),ns.copy(t.ray).applyMatrix4(ef),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,w=b;v<w;v+=3){let T=l.getX(v),C=l.getX(v+1),_=l.getX(v+2);s=eo(this,p,t,n,c,h,u,T,C,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let M=l.getX(m),b=l.getX(m+1),v=l.getX(m+2);s=eo(this,a,t,n,c,h,u,M,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,w=b;v<w;v+=3){let T=v,C=v+1,_=v+2;s=eo(this,p,t,n,c,h,u,T,C,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let M=m,b=m+1,v=m+2;s=eo(this,a,t,n,c,h,u,M,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Im(i,t,e,n,s,r,a,l){let o;if(t.side===Ke?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,t.side===Hi,l),o===null)return null;to.copy(l),to.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(to);return c<e.near||c>e.far?null:{distance:c,point:to.clone(),object:i}}function eo(i,t,e,n,s,r,a,l,o,c){i.getVertexPosition(l,Ja),i.getVertexPosition(o,Ka),i.getVertexPosition(c,ja);let h=Im(i,t,e,n,Ja,Ka,ja,sf);if(h){let u=new F;Mi.getBarycoord(sf,Ja,Ka,ja,u),s&&(h.uv=Mi.getInterpolatedAttribute(s,l,o,c,u,new Nt)),r&&(h.uv1=Mi.getInterpolatedAttribute(r,l,o,c,u,new Nt)),a&&(h.normal=Mi.getInterpolatedAttribute(a,l,o,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:o,c,normal:new F,materialIndex:0};Mi.getNormal(Ja,Ka,ja,f.normal),h.face=f,h.barycoord=u}return h}var kr=class extends an{constructor(t=null,e=1,n=1,s,r,a,l,o,c=qe,h=qe,u,f){super(null,a,l,o,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vr=class extends xn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ds=new ie,rf=new ie,no=[],af=new si,Lm=new ie,Tr=new fe,Ar=new ri,Gr=class extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),af.copy(t.boundingBox).applyMatrix4(Ds),this.boundingBox.union(af)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),Ar.copy(t.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(Ar)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ar.copy(this.boundingSphere),Ar.applyMatrix4(n),t.ray.intersectsSphere(Ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),rf.multiplyMatrices(n,Ds),Tr.matrixWorld=rf,Tr.raycast(t,no);for(let a=0,l=no.length;a<l;a++){let o=no[a];o.instanceId=r,o.object=this,e.push(o)}no.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new kr(new Float32Array(s*this.count),s,this.count,Qo,Cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*t;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},is=new ri,Dm=new Nt(.5,.5),io=new F,Hr=class{constructor(t=new Fn,e=new Fn,n=new Fn,s=new Fn,r=new Fn,a=new Fn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],y=r[9],m=r[10],p=r[11],M=r[12],b=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-a,d-h,p-g,w-M).normalize(),s[1].setComponents(c+a,d+h,p+g,w+M).normalize(),s[2].setComponents(c+l,d+u,p+y,w+b).normalize(),s[3].setComponents(c-l,d-u,p-y,w-b).normalize(),n)s[4].setComponents(o,f,m,v).normalize(),s[5].setComponents(c-o,d-f,p-m,w-v).normalize();else if(s[4].setComponents(c-o,d-f,p-m,w-v).normalize(),e===On)s[5].setComponents(c+o,d+f,p+m,w+v).normalize();else if(e===Ir)s[5].setComponents(o,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);let e=Dm.distanceTo(t.center);return is.radius=.7071067811865476+e,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(io.x=s.normal.x>0?t.max.x:t.min.x,io.y=s.normal.y>0?t.max.y:t.min.y,io.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Zs=class extends ai{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Eo=new F,Co=new F,of=new ie,Er=new Ys,so=new ri,Yc=new F,lf=new F,Ro=class extends dn{constructor(t=new we,e=new Zs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Eo.fromBufferAttribute(e,s-1),Co.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Eo.distanceTo(Co);t.setAttribute("lineDistance",new Qt(n,1))}else Lt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(s),so.radius+=r,t.ray.intersectsSphere(so)===!1)return;of.copy(s).invert(),Er.copy(t.ray).applyMatrix4(of);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=d,m=g-1;y<m;y+=c){let p=h.getX(y),M=h.getX(y+1),b=ro(this,t,Er,o,p,M,y);b&&e.push(b)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(d),p=ro(this,t,Er,o,y,m,g-1);p&&e.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let y=d,m=g-1;y<m;y+=c){let p=ro(this,t,Er,o,y,y+1,y);p&&e.push(p)}if(this.isLineLoop){let y=ro(this,t,Er,o,g-1,d,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function ro(i,t,e,n,s,r,a){let l=i.geometry.attributes.position;if(Eo.fromBufferAttribute(l,s),Co.fromBufferAttribute(l,r),e.distanceSqToSegment(Eo,Co,Yc,lf)>n)return;Yc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Yc);if(!(c<t.near||c>t.far))return{distance:c,point:lf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var cf=new F,hf=new F,Wr=class extends Ro{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)cf.fromBufferAttribute(e,s),hf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cf.distanceTo(hf);t.setAttribute("lineDistance",new Qt(n,1))}else Lt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var $s=class extends ai{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},uf=new ie,Qc=new Ys,ao=new ri,oo=new F,Xr=class extends dn{constructor(t=new we,e=new $s){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,t.ray.intersectsSphere(ao)===!1)return;uf.copy(s).invert(),Qc.copy(t.ray).applyMatrix4(uf);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,y=d;g<y;g++){let m=c.getX(g);oo.fromBufferAttribute(u,m),ff(oo,m,o,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,y=d;g<y;g++)oo.fromBufferAttribute(u,g),ff(oo,g,o,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function ff(i,t,e,n,s,r,a){let l=Qc.distanceSqToPoint(i);if(l<e){let o=new F;Qc.closestPointToPoint(i,o),o.applyMatrix4(n);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var qr=class extends an{constructor(t=[],e=Wi,n,s,r,a,l,o,c,h){super(t,e,n,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yr=class extends an{constructor(t,e,n,s,r,a,l,o,c){super(t,e,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends an{constructor(t,e,n=kn,s,r,a,l=qe,o=qe,c,h=Qn,u=1){if(h!==Qn&&h!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Po=class extends zi{constructor(t,e=kn,n=Wi,s,r,a=qe,l=qe,o,c=Qn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,l,o,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Zr=class extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Js=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function g(y,m,p,M,b,v,w,T,C,_,A){let R=v/C,I=w/_,L=v/2,O=w/2,P=T/2,z=C+1,Y=_+1,W=0,nt=0,X=new F;for(let Q=0;Q<Y;Q++){let et=Q*I-O;for(let Pt=0;Pt<z;Pt++){let Ct=Pt*R-L;X[y]=Ct*M,X[m]=et*b,X[p]=P,c.push(X.x,X.y,X.z),X[y]=0,X[m]=0,X[p]=T>0?1:-1,h.push(X.x,X.y,X.z),u.push(Pt/C),u.push(1-Q/_),W+=1}}for(let Q=0;Q<_;Q++)for(let et=0;et<C;et++){let Pt=f+et+z*Q,Ct=f+et+z*(Q+1),ge=f+(et+1)+z*(Q+1),jt=f+(et+1)+z*Q;o.push(Pt,Ct,jt),o.push(Ct,ge,jt),nt+=6}l.addGroup(d,nt,A),d+=nt,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var $r=class i extends we{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],l=[],o=[],c=new F,h=new Nt;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,o.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Jr=class i extends we{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,y=[],m=n/2,p=0;M(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function M(){let v=new F,w=new F,T=0,C=(e-t)/n;for(let _=0;_<=r;_++){let A=[],R=_/r,I=R*(e-t)+t;for(let L=0;L<=s;L++){let O=L/s,P=O*o+l,z=Math.sin(P),Y=Math.cos(P);w.x=I*z,w.y=-R*n+m,w.z=I*Y,u.push(w.x,w.y,w.z),v.set(z,C,Y).normalize(),f.push(v.x,v.y,v.z),d.push(O,1-R),A.push(g++)}y.push(A)}for(let _=0;_<s;_++)for(let A=0;A<r;A++){let R=y[A][_],I=y[A+1][_],L=y[A+1][_+1],O=y[A][_+1];(t>0||A!==0)&&(h.push(R,I,O),T+=3),(e>0||A!==r-1)&&(h.push(I,L,O),T+=3)}c.addGroup(p,T,0),p+=T}function b(v){let w=g,T=new Nt,C=new F,_=0,A=v===!0?t:e,R=v===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),g++;let I=g;for(let L=0;L<=s;L++){let P=L/s*o+l,z=Math.cos(P),Y=Math.sin(P);C.x=A*Y,C.y=m*R,C.z=A*z,u.push(C.x,C.y,C.z),f.push(0,R,0),T.x=z*.5+.5,T.y=Y*.5*R+.5,d.push(T.x,T.y),g++}for(let L=0;L<s;L++){let O=w+L,P=I+L;v===!0?h.push(P,P+1,O):h.push(P+1,P,O),_+=3}c.addGroup(p,_,v===!0?1:2),p+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Io=class i extends we{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];l(s),c(n),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(M){let b=new F,v=new F,w=new F;for(let T=0;T<e.length;T+=3)d(e[T+0],b),d(e[T+1],v),d(e[T+2],w),o(b,v,w,M)}function o(M,b,v,w){let T=w+1,C=[];for(let _=0;_<=T;_++){C[_]=[];let A=M.clone().lerp(v,_/T),R=b.clone().lerp(v,_/T),I=T-_;for(let L=0;L<=I;L++)L===0&&_===T?C[_][L]=A:C[_][L]=A.clone().lerp(R,L/I)}for(let _=0;_<T;_++)for(let A=0;A<2*(T-_)-1;A++){let R=Math.floor(A/2);A%2===0?(f(C[_][R+1]),f(C[_+1][R]),f(C[_][R])):(f(C[_][R+1]),f(C[_+1][R+1]),f(C[_+1][R]))}}function c(M){let b=new F;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(M),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){let M=new F;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let v=m(M)/2/Math.PI+.5,w=p(M)/Math.PI+.5;a.push(v,1-w)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){let b=a[M+0],v=a[M+2],w=a[M+4],T=Math.max(b,v,w),C=Math.min(b,v,w);T>.9&&C<.1&&(b<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),w<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,b){let v=M*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function g(){let M=new F,b=new F,v=new F,w=new F,T=new Nt,C=new Nt,_=new Nt;for(let A=0,R=0;A<r.length;A+=9,R+=6){M.set(r[A+0],r[A+1],r[A+2]),b.set(r[A+3],r[A+4],r[A+5]),v.set(r[A+6],r[A+7],r[A+8]),T.set(a[R+0],a[R+1]),C.set(a[R+2],a[R+3]),_.set(a[R+4],a[R+5]),w.copy(M).add(b).add(v).divideScalar(3);let I=m(w);y(T,R+0,M,I),y(C,R+2,b,I),y(_,R+4,v,I)}}function y(M,b,v,w){w<0&&M.x===1&&(a[b]=M.x-1),v.x===0&&v.z===0&&(a[b]=w/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Ks=class i extends Io{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Bn=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,u=t/l,f=e/o,d=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let M=p*f-a;for(let b=0;b<c;b++){let v=b*u-r;g.push(v,-M,0),y.push(0,0,1),m.push(b/l),m.push(1-p/o)}}for(let p=0;p<o;p++)for(let M=0;M<l;M++){let b=M+c*p,v=M+c*(p+1),w=M+1+c*(p+1),T=M+1+c*p;d.push(b,v,T),d.push(v,w,T)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(y,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},rs=class i extends we{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let l=[],o=[],c=[],h=[],u=t,f=(e-t)/s,d=new F,g=new Nt;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let p=r+m/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),o.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let y=0;y<s;y++){let m=y*(n+1);for(let p=0;p<n;p++){let M=p+m,b=M,v=M+n+1,w=M+n+2,T=M+1;l.push(b,v,T),l.push(v,w,T)}}this.setIndex(l),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};function ls(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(df(s))s.isRenderTargetTexture?(Lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(df(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ln(i){let t={};for(let e=0;e<i.length;e++){let n=ls(i[e]);for(let s in n)t[s]=n[s]}return t}function df(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Nm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Th(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var id={clone:ls,merge:ln},Um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Um,this.fragmentShader=Fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=Nm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ie().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Lo=class extends Mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Do=class extends ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},No=class extends ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ns(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Zc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uo=class extends ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jc,endingEnd:Jc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Kc:r=t,l=2*e-n;break;case jc:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Kc:a=t,o=2*n-e;break;case jc:a=1,o=n+s[1]-s[0];break;default:a=t-1,o=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,M=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,b=(-1-d)*m+(1.5+d)*y+.5*g,v=d*m-d*y;for(let w=0;w!==l;++w)r[w]=p*a[h+w]+M*a[c+w]+b*a[o+w]+v*a[u+w];return r}},Fo=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==l;++f)r[f]=a[c+f]*u+a[o+f]*h;return r}},Oo=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bo=class extends ki{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),y=1-g;for(let m=0;m!==l;++m)r[m]=a[c+m]*y+a[o+m]*g;return r}let f=l*2,d=t-1;for(let g=0;g!==l;++g){let y=a[c+g],m=a[o+g],p=d*f+g*2,M=u[p],b=u[p+1],v=t*f+g*2,w=h[v],T=h[v+1],C=Bm(n,e,M,w,s);r[g]=sd(C,y,b,T,m)}return r}};function sd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Om(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Bm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=sd(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let o=Om(r,t,e,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Sn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ns(e,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ns(t.times,Array),values:Ns(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Zc(t.settings)&&(n.settings={inTangents:Ns(t.settings.inTangents,Array),outTangents:Ns(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Bo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Cr:e=this.InterpolantFactoryMethodDiscrete;break;case Mo:e=this.InterpolantFactoryMethodLinear;break;case ho:e=this.InterpolantFactoryMethodSmooth;break;case $c:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Lt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return Mo;case this.InterpolantFactoryMethodSmooth:return ho;case this.InterpolantFactoryMethodBezier:return $c}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Zc(this.settings)&&(pf(this.settings.inTangents,t),pf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Dt("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){Dt("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&dm(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){Dt("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ho,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)o=!0;else{let u=l*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let y=e[u+g];if(y!==e[f+g]||y!==e[d+g]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let u=l*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Zc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Mo;var Vi=class extends Sn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Cr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};zo.prototype.ValueTypeName="color";var ko=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};ko.prototype.ValueTypeName="number";var Vo=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)ei.slerpFlat(r,0,a,c-l,a,c,o);return r}},Kr=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Vo(this.times,this.values,this.getValueSize(),t)}};Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Sn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Cr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};Go.prototype.ValueTypeName="vector";var fo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(mf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!mf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function mf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ho=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rd=new Ho,js=class{constructor(t){this.manager=t!==void 0?t:rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};js.DEFAULT_MATERIAL_NAME="__DEFAULT";var Us=new WeakMap,Wo=class extends js{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=fo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Us.get(a);u===void 0&&(u=[],Us.set(a,u)),u.push({onLoad:e,onError:s})}return a}let l=Gs("img");function o(){h(),e&&e(this);let u=Us.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Us.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),fo.remove(`image:${t}`);let f=Us.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}Us.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){l.removeEventListener("load",o,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),fo.add(`image:${t}`,l),r.manager.itemStart(t),l.src=t,l}};var jr=class extends js{constructor(t){super(t)}load(t,e,n,s){let r=new an,a=new Wo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var lo=new F,co=new ei,Jn=new F,Qr=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(lo,co,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,Jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(lo,co,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,Jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Oi=new F,gf=new Nt,xf=new Nt,Ue=class extends Qr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=So*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Tc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return So*2*Math.atan(Math.tan(Tc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,gf,xf),e.subVectors(xf,gf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Tc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ta=class extends Qr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Fs=-90,Os=1,Xo=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ue(Fs,Os,t,e);s.layers=this.layers,this.add(s);let r=new Ue(Fs,Os,t,e);r.layers=this.layers,this.add(r);let a=new Ue(Fs,Os,t,e);a.layers=this.layers,this.add(a);let l=new Ue(Fs,Os,t,e);l.layers=this.layers,this.add(l);let o=new Ue(Fs,Os,t,e);o.layers=this.layers,this.add(o);let c=new Ue(Fs,Os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},qo=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ah="\\[\\]\\.:\\/",zm=new RegExp("["+Ah+"]","g"),Eh="[^"+Ah+"]",km="[^"+Ah.replace("\\.","")+"]",Vm=/((?:WC+[\/:])*)/.source.replace("WC",Eh),Gm=/(WCOD+)?/.source.replace("WCOD",km),Hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),Wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),Xm=new RegExp("^"+Vm+Gm+Hm+Wm+"$"),qm=["material","materials","bones","map"],th=class{constructor(t,e,n){let s=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zm,"")}static parseTrackName(t){let e=Xm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=th;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cy=new Float32Array(1);var eh=class i{static{i.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ch(i,t,e,n){let s=Ym(n);switch(e){case yh:return i*t;case Qo:return i*t/s.components*s.byteLength;case tl:return i*t/s.components*s.byteLength;case Yi:return i*t*2/s.components*s.byteLength;case el:return i*t*2/s.components*s.byteLength;case Mh:return i*t*3/s.components*s.byteLength;case Rn:return i*t*4/s.components*s.byteLength;case nl:return i*t*4/s.components*s.byteLength;case ra:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oa:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sl:case al:return Math.max(i,16)*Math.max(t,8)/4;case il:case rl:return Math.max(i,8)*Math.max(t,8)/2;case ol:case ll:case hl:case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cl:case ca:case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case El:case Cl:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Pl:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ha:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ym(i){switch(i){case bn:case gh:return{byteLength:1,components:1};case er:case xh:case Vn:return{byteLength:2,components:1};case Ko:case jo:return{byteLength:2,components:4};case kn:case Jo:case Cn:return{byteLength:4,components:1};case _h:case vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Ed(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $m(i){let t=new WeakMap;function e(l,o){let c=l.array,h=l.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(o,f),i.bufferData(o,c,h),l.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,o,c){let h=o.array,u=o.updateRanges;if(i.bindBuffer(c,l),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],y=u[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let y=u[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let o=t.get(l);o&&(i.deleteBuffer(o.buffer),t.delete(l))}function a(l,o){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,o));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,o),c.version=l.version}}return{get:s,remove:r,update:a}}var Jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Km=`#ifdef USE_ALPHAHASH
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
#endif`,jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n0=`#ifdef USE_AOMAP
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
#endif`,i0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s0=`#ifdef USE_BATCHING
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
#endif`,r0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c0=`#ifdef USE_IRIDESCENCE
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
#endif`,h0=`#ifdef USE_BUMPMAP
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,v0=`#define PI 3.141592653589793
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
} // validated`,y0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,M0=`vec3 transformedNormal = objectNormal;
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
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A0="gl_FragColor = linearToOutputTexel( gl_FragColor );",E0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,F0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O0=`#ifdef USE_GRADIENTMAP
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
}`,B0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,G0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,H0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,Z0=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,$0=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,J0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,K0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j0=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ag=`#if defined( USE_POINTS_UV )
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
#endif`,og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`#ifdef USE_MORPHTARGETS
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
#endif`,dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vg=`#ifdef USE_NORMALMAP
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
#endif`,yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ng=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ug=`float getShadowMask() {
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
}`,Fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,Bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kg=`uniform sampler2D t2D;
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`#include <common>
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
}`,ix=`#if DEPTH_PACKING == 3200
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
}`,sx=`#define DISTANCE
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
}`,rx=`#define DISTANCE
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ox=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`uniform float scale;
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
}`,cx=`uniform vec3 diffuse;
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
}`,hx=`#include <common>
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
}`,ux=`uniform vec3 diffuse;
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
}`,fx=`#define LAMBERT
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
}`,dx=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,px=`#define MATCAP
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
}`,mx=`#define MATCAP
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
}`,gx=`#define NORMAL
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
}`,xx=`#define NORMAL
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
}`,_x=`#define PHONG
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
}`,vx=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,yx=`#define STANDARD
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
}`,Mx=`#define STANDARD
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
}`,Sx=`#define TOON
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
}`,bx=`#define TOON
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
}`,wx=`uniform float size;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,Ax=`#include <common>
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
}`,Ex=`uniform vec3 color;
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
}`,Cx=`uniform float rotation;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Jm,alphahash_pars_fragment:Km,alphamap_fragment:jm,alphamap_pars_fragment:Qm,alphatest_fragment:t0,alphatest_pars_fragment:e0,aomap_fragment:n0,aomap_pars_fragment:i0,batching_pars_vertex:s0,batching_vertex:r0,begin_vertex:a0,beginnormal_vertex:o0,bsdfs:l0,iridescence_fragment:c0,bumpmap_pars_fragment:h0,clipping_planes_fragment:u0,clipping_planes_pars_fragment:f0,clipping_planes_pars_vertex:d0,clipping_planes_vertex:p0,color_fragment:m0,color_pars_fragment:g0,color_pars_vertex:x0,color_vertex:_0,common:v0,cube_uv_reflection_fragment:y0,defaultnormal_vertex:M0,displacementmap_pars_vertex:S0,displacementmap_vertex:b0,emissivemap_fragment:w0,emissivemap_pars_fragment:T0,colorspace_fragment:A0,colorspace_pars_fragment:E0,envmap_fragment:C0,envmap_common_pars_fragment:R0,envmap_pars_fragment:P0,envmap_pars_vertex:I0,envmap_physical_pars_fragment:G0,envmap_vertex:L0,fog_vertex:D0,fog_pars_vertex:N0,fog_fragment:U0,fog_pars_fragment:F0,gradientmap_pars_fragment:O0,lightmap_pars_fragment:B0,lights_lambert_fragment:z0,lights_lambert_pars_fragment:k0,lights_pars_begin:V0,lights_toon_fragment:H0,lights_toon_pars_fragment:W0,lights_phong_fragment:X0,lights_phong_pars_fragment:q0,lights_physical_fragment:Y0,lights_physical_pars_fragment:Z0,lights_fragment_begin:$0,lights_fragment_maps:J0,lights_fragment_end:K0,lightprobes_pars_fragment:j0,logdepthbuf_fragment:Q0,logdepthbuf_pars_fragment:tg,logdepthbuf_pars_vertex:eg,logdepthbuf_vertex:ng,map_fragment:ig,map_pars_fragment:sg,map_particle_fragment:rg,map_particle_pars_fragment:ag,metalnessmap_fragment:og,metalnessmap_pars_fragment:lg,morphinstance_vertex:cg,morphcolor_vertex:hg,morphnormal_vertex:ug,morphtarget_pars_vertex:fg,morphtarget_vertex:dg,normal_fragment_begin:pg,normal_fragment_maps:mg,normal_pars_fragment:gg,normal_pars_vertex:xg,normal_vertex:_g,normalmap_pars_fragment:vg,clearcoat_normal_fragment_begin:yg,clearcoat_normal_fragment_maps:Mg,clearcoat_pars_fragment:Sg,iridescence_pars_fragment:bg,opaque_fragment:wg,packing:Tg,premultiplied_alpha_fragment:Ag,project_vertex:Eg,dithering_fragment:Cg,dithering_pars_fragment:Rg,roughnessmap_fragment:Pg,roughnessmap_pars_fragment:Ig,shadowmap_pars_fragment:Lg,shadowmap_pars_vertex:Dg,shadowmap_vertex:Ng,shadowmask_pars_fragment:Ug,skinbase_vertex:Fg,skinning_pars_vertex:Og,skinning_vertex:Bg,skinnormal_vertex:zg,specularmap_fragment:kg,specularmap_pars_fragment:Vg,tonemapping_fragment:Gg,tonemapping_pars_fragment:Hg,transmission_fragment:Wg,transmission_pars_fragment:Xg,uv_pars_fragment:qg,uv_pars_vertex:Yg,uv_vertex:Zg,worldpos_vertex:$g,background_vert:Jg,background_frag:Kg,backgroundCube_vert:jg,backgroundCube_frag:Qg,cube_vert:tx,cube_frag:ex,depth_vert:nx,depth_frag:ix,distance_vert:sx,distance_frag:rx,equirect_vert:ax,equirect_frag:ox,linedashed_vert:lx,linedashed_frag:cx,meshbasic_vert:hx,meshbasic_frag:ux,meshlambert_vert:fx,meshlambert_frag:dx,meshmatcap_vert:px,meshmatcap_frag:mx,meshnormal_vert:gx,meshnormal_frag:xx,meshphong_vert:_x,meshphong_frag:vx,meshphysical_vert:yx,meshphysical_frag:Mx,meshtoon_vert:Sx,meshtoon_frag:bx,points_vert:wx,points_frag:Tx,shadow_vert:Ax,shadow_frag:Ex,sprite_vert:Cx,sprite_frag:Rx},ut={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},ci={basic:{uniforms:ln([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:ln([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:ln([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:ln([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:ln([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:ln([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:ln([ut.points,ut.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:ln([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:ln([ut.common,ut.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:ln([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:ln([ut.sprite,ut.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distance:{uniforms:ln([ut.common,ut.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distance_vert,fragmentShader:Ht.distance_frag},shadow:{uniforms:ln([ut.lights,ut.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};ci.physical={uniforms:ln([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var Ul={r:0,b:0,g:0},Px=new ie,Cd=new Ut;Cd.set(-1,0,0,0,1,0,0,0,1);function Ix(i,t,e,n,s,r){let a=new Vt(0),l=s===!0?0:1,o,c,h=null,u=0,f=null;function d(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let v=M.backgroundBlurriness>0;b=t.get(b,v)}return b}function g(M){let b=!1,v=d(M);v===null?m(a,l):v&&v.isColor&&(m(v,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(M,b){let v=d(b);v&&(v.isCubeTexture||v.mapping===ia)?(c===void 0&&(c=new fe(new Js(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:ls(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Px.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cd),c.material.toneMapped=Jt.getTransfer(v.colorSpace)!==ae,(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(o===void 0&&(o=new fe(new Bn(2,2),new Mn({name:"BackgroundMaterial",uniforms:ls(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=v,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.toneMapped=Jt.getTransfer(v.colorSpace)!==ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),o.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(o.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),o.layers.enableAll(),M.unshift(o,o.geometry,o.material,0,0,null))}function m(M,b){M.getRGB(Ul,Th(i)),e.buffers.color.setClear(Ul.r,Ul.g,Ul.b,b,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),l=b,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(a,l)},render:g,addToRenderList:y,dispose:p}}function Lx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function l(I,L,O,P,z){let Y=!1,W=u(I,P,O,L);r!==W&&(r=W,c(r.object)),Y=d(I,P,O,z),Y&&g(I,P,O,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,v(I,L,O,P),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function o(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,L,O,P){let z=P.wireframe===!0,Y=n[L.id];Y===void 0&&(Y={},n[L.id]=Y);let W=I.isInstancedMesh===!0?I.id:0,nt=Y[W];nt===void 0&&(nt={},Y[W]=nt);let X=nt[O.id];X===void 0&&(X={},nt[O.id]=X);let Q=X[z];return Q===void 0&&(Q=f(o()),X[z]=Q),Q}function f(I){let L=[],O=[],P=[];for(let z=0;z<e;z++)L[z]=0,O[z]=0,P[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:P,object:I,attributes:{},index:null}}function d(I,L,O,P){let z=r.attributes,Y=L.attributes,W=0,nt=O.getAttributes();for(let X in nt)if(nt[X].location>=0){let et=z[X],Pt=Y[X];if(Pt===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(Pt=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(Pt=I.instanceColor)),et===void 0||et.attribute!==Pt||Pt&&et.data!==Pt.data)return!0;W++}return r.attributesNum!==W||r.index!==P}function g(I,L,O,P){let z={},Y=L.attributes,W=0,nt=O.getAttributes();for(let X in nt)if(nt[X].location>=0){let et=Y[X];et===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(et=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(et=I.instanceColor));let Pt={};Pt.attribute=et,et&&et.data&&(Pt.data=et.data),z[X]=Pt,W++}r.attributes=z,r.attributesNum=W,r.index=P}function y(){let I=r.newAttributes;for(let L=0,O=I.length;L<O;L++)I[L]=0}function m(I){p(I,0)}function p(I,L){let O=r.newAttributes,P=r.enabledAttributes,z=r.attributeDivisors;O[I]=1,P[I]===0&&(i.enableVertexAttribArray(I),P[I]=1),z[I]!==L&&(i.vertexAttribDivisor(I,L),z[I]=L)}function M(){let I=r.newAttributes,L=r.enabledAttributes;for(let O=0,P=L.length;O<P;O++)L[O]!==I[O]&&(i.disableVertexAttribArray(O),L[O]=0)}function b(I,L,O,P,z,Y,W){W===!0?i.vertexAttribIPointer(I,L,O,z,Y):i.vertexAttribPointer(I,L,O,P,z,Y)}function v(I,L,O,P){y();let z=P.attributes,Y=O.getAttributes(),W=L.defaultAttributeValues;for(let nt in Y){let X=Y[nt];if(X.location>=0){let Q=z[nt];if(Q===void 0&&(nt==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),nt==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),Q!==void 0){let et=Q.normalized,Pt=Q.itemSize,Ct=t.get(Q);if(Ct===void 0)continue;let ge=Ct.buffer,jt=Ct.type,ne=Ct.bytesPerElement,Z=jt===i.INT||jt===i.UNSIGNED_INT||Q.gpuType===Jo;if(Q.isInterleavedBufferAttribute){let j=Q.data,vt=j.stride,Ot=Q.offset;if(j.isInstancedInterleavedBuffer){for(let xt=0;xt<X.locationSize;xt++)p(X.location+xt,j.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let xt=0;xt<X.locationSize;xt++)m(X.location+xt);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let xt=0;xt<X.locationSize;xt++)b(X.location+xt,Pt/X.locationSize,jt,et,vt*ne,(Ot+Pt/X.locationSize*xt)*ne,Z)}else{if(Q.isInstancedBufferAttribute){for(let j=0;j<X.locationSize;j++)p(X.location+j,Q.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let j=0;j<X.locationSize;j++)m(X.location+j);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let j=0;j<X.locationSize;j++)b(X.location+j,Pt/X.locationSize,jt,et,Pt*ne,Pt/X.locationSize*j*ne,Z)}}else if(W!==void 0){let et=W[nt];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(X.location,et);break;case 3:i.vertexAttrib3fv(X.location,et);break;case 4:i.vertexAttrib4fv(X.location,et);break;default:i.vertexAttrib1fv(X.location,et)}}}}M()}function w(){A();for(let I in n){let L=n[I];for(let O in L){let P=L[O];for(let z in P){let Y=P[z];for(let W in Y)h(Y[W].object),delete Y[W];delete P[z]}}delete n[I]}}function T(I){if(n[I.id]===void 0)return;let L=n[I.id];for(let O in L){let P=L[O];for(let z in P){let Y=P[z];for(let W in Y)h(Y[W].object),delete Y[W];delete P[z]}}delete n[I.id]}function C(I){for(let L in n){let O=n[L];for(let P in O){let z=O[P];if(z[I.id]===void 0)continue;let Y=z[I.id];for(let W in Y)h(Y[W].object),delete Y[W];delete z[I.id]}}}function _(I){for(let L in n){let O=n[L],P=I.isInstancedMesh===!0?I.id:0,z=O[P];if(z!==void 0){for(let Y in z){let W=z[Y];for(let nt in W)h(W[nt].object),delete W[nt];delete z[Y]}delete O[P],Object.keys(O).length===0&&delete n[L]}}}function A(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:A,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:_,releaseStatesOfProgram:C,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function Dx(i,t,e){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),e.update(c,n,1)}function a(o,c,h){h!==0&&(i.drawArraysInstanced(n,o,c,h),e.update(c,n,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Nx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Rn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(C){let _=C===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==bn&&C!==Cn&&!_&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(Lt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&f===!1&&Lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:v,maxSamples:w,samples:T}}function Ux(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Fn,l=new Ut,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,b=M*4,v=p.clippingState||null;o.value=v,v=h(g,f,b,d);for(let w=0;w!==b;++w)v[w]=e[w];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=o.value,g!==!0||m===null){let p=d+y*4,M=f.matrixWorldInverse;l.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,v=d;b!==y;++b,v+=4)a.copy(u[b]).applyMatrix4(M,l),a.normal.toArray(m,v),m[v+3]=a.constant}o.value=m,o.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var sr=4,Fx=6,Ox=20,Bx=256,ua=new ta,ad=new Vt,Rh=null,Ph=0,Ih=0,Lh=!1,zx=new F,cs=new F,Ol=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=zx}=r;Rh=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Ih=this._renderer.getActiveMipmapLevel(),Lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o,l),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Rh,Ph,Ih),this._renderer.xr.enabled=Lh,t.scissorTest=!1,ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Wi||t.mapping===os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Rh=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Ih=this._renderer.getActiveMipmapLevel(),Lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Je,minFilter:Je,generateMipmaps:!1,type:Vn,format:Rn,colorSpace:Rr,depthBuffer:!1},s=od(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=od(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=kx(r)),this._blurMaterial=Gx(r,t,e),this._ggxMaterial=Vx(r,t,e)}return s}_compileMaterial(t){let e=new fe(new we,t);this._renderer.compile(e,ua)}_sceneToCubeUV(t,e,n,s,r){let o=new Ue(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(ad),u.toneMapping=zn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new fe(new Js,new Ee({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,m=y.material,p=!1,M=t.background;M?M.isColor&&(m.color.copy(M),t.background=null,p=!0):(m.color.copy(ad),p=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(o.up.set(0,c[b],0),o.position.set(r.x,r.y,r.z),o.lookAt(r.x+h[b],r.y,r.z)):v===1?(o.up.set(0,0,c[b]),o.position.set(r.x,r.y,r.z),o.lookAt(r.x,r.y+h[b],r.z)):(o.up.set(0,c[b],0),o.position.set(r.x,r.y,r.z),o.lookAt(r.x,r.y,r.z+h[b]));let w=this._cubeSize;ir(s,v*w,b>2?w:0,w,w),u.setRenderTarget(s),p&&u.render(y,o),u.render(t,o)}u.toneMapping=d,u.autoClear=f,t.background=M}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Wi||t.mapping===os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ld());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let l=r.uniforms;l.envMap.value=t;let o=this._cubeSize;ir(e,0,0,3*o,2*o),n.setRenderTarget(e),n.render(a,ua)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,l=this._lodMeshes[n];l.material=a;let o=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),f=c*1.25,d=u*f,{_lodMax:g}=this,y=this._sizeLods[n],m=3*y*(n>g-sr?n-g+sr:0),p=4*(this._cubeSize-y);o.envMap.value=t.texture,o.roughness.value=d,o.mipInt.value=g-e,ir(r,m,p,3*y,2*y),s.setRenderTarget(r),s.render(l,ua),o.envMap.value=r.texture,o.roughness.value=0,o.mipInt.value=g-n,ir(t,m,p,3*y,2*y),s.setRenderTarget(t),s.render(l,ua)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,a),this._blurPass(r,t,n,n,a)}_blurPass(t,e,n,s,r){let a=this._renderer,l=this._blurMaterial,o=this._lodMeshes[s];o.material=l;let c=l.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],u=3*h*(s>this._lodMax-sr?s-this._lodMax+sr:0),f=4*(this._cubeSize-h);ir(e,u,f,3*h,2*h),a.setRenderTarget(e),a.render(o,ua)}};function kx(i){let t=[],e=[],n=i,s=i-sr+1+Fx;for(let r=0;r<s;r++){let a=Math.pow(2,n);t.push(a);let l=1/(a-2),o=-l,c=1+l,h=[o,o,c,o,c,c,o,o,c,c,o,c],u=6,f=6,d=3,g=new Float32Array(d*f*u),y=new Float32Array(d*f*u);for(let p=0;p<u;p++){let M=p%3*2/3-1,b=p>2?0:-1,v=[M,b,0,M+2/3,b,0,M+2/3,b+1,0,M,b,0,M+2/3,b+1,0,M,b+1,0];g.set(v,d*f*p);for(let w=0;w<f;w++){let T=h[w*2]*2-1,C=h[w*2+1]*2-1;p===0?cs.set(1,C,T):p===1?cs.set(-T,1,-C):p===2?cs.set(-T,C,1):p===3?cs.set(-1,C,-T):p===4?cs.set(-T,-1,C):cs.set(T,C,-1),cs.toArray(y,(p*f+w)*d)}}let m=new we;m.setAttribute("position",new xn(g,d)),m.setAttribute("outputDirection",new xn(y,d)),e.push(new fe(m,null)),n>sr&&n--}return{lodMeshes:e,sizeLods:t}}function od(i,t,e){let n=new on(i,t,e);return n.texture.mapping=ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ir(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Vx(i,t,e){return new Mn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Bx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:kl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Gx(i,t,e){return new Mn({name:"SphericalGaussianBlur",defines:{SAMPLES:Ox,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:kl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function ld(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kl(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function cd(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function kl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Bl=class extends on{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Js(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:oi});r.uniforms.tEquirect.value=e;let a=new fe(s,r),l=e.minFilter;return e.minFilter===Xi&&(e.minFilter=Je),new Xo(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function Hx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Yo||d===Zo)if(t.has(f)){let g=t.get(f).texture;return l(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let y=new Bl(g.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",c),l(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture){let d=f.mapping,g=d===Yo||d===Zo,y=d===Wi||d===os;if(g||y){let m=e.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Ol(i)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let M=f.image;return g&&M&&M.height>0||y&&M&&o(M)?(n===null&&(n=new Ol(i)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function l(f,d){return d===Yo?f.mapping=Wi:d===Zo&&(f.mapping=os),f}function o(f){let d=0,g=6;for(let y=0;y<g;y++)f[y]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Wx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ss("WebGLRenderer: "+n+" extension not supported."),s}}}function Xx(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function l(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function o(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,y=0;if(g===void 0)return;if(d!==null){let M=d.array;y=d.version;for(let b=0,v=M.length;b<v;b+=3){let w=M[b+0],T=M[b+1],C=M[b+2];f.push(w,T,T,C,C,w)}}else{let M=g.array;y=g.version;for(let b=0,v=M.length/3-1;b<v;b+=3){let w=b+0,T=b+1,C=b+2;f.push(w,T,T,C,C,w)}}let m=new(g.count>=65535?Or:Fr)(f,1);m.version=y;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:l,update:o,getWireframeAttribute:h}}function qx(i,t,e){let n;function s(u){n=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function o(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let y=0;for(let m=0;m<d;m++)y+=f[m];e.update(y,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function Yx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Zx(i,t,e){let n=new WeakMap,s=new Ae;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==u){let A=function(){C.dispose(),n.delete(l),l.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),y===!0&&(b=3);let v=l.attributes.position.count*b,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*w*4*u),C=new Dr(T,v,w,u);C.type=Cn,C.needsUpdate=!0;let _=b*4;for(let R=0;R<u;R++){let I=m[R],L=p[R],O=M[R],P=v*w*4*R;for(let z=0;z<I.count;z++){let Y=z*_;d===!0&&(s.fromBufferAttribute(I,z),T[P+Y+0]=s.x,T[P+Y+1]=s.y,T[P+Y+2]=s.z,T[P+Y+3]=0),g===!0&&(s.fromBufferAttribute(L,z),T[P+Y+4]=s.x,T[P+Y+5]=s.y,T[P+Y+6]=s.z,T[P+Y+7]=0),y===!0&&(s.fromBufferAttribute(O,z),T[P+Y+8]=s.x,T[P+Y+9]=s.y,T[P+Y+10]=s.z,T[P+Y+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new Nt(v,w)},n.set(l,f),l.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=l.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",g),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function $x(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var Jx={[lh]:"LINEAR_TONE_MAPPING",[ch]:"REINHARD_TONE_MAPPING",[hh]:"CINEON_TONE_MAPPING",[uh]:"ACES_FILMIC_TONE_MAPPING",[dh]:"AGX_TONE_MAPPING",[ph]:"NEUTRAL_TONE_MAPPING",[fh]:"CUSTOM_TONE_MAPPING"};function Kx(i,t,e,n,s,r){let a=new on(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=new we;c.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let h=new Lo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new fe(c,h),f=new ta(-1,1,1,-1,0,1),d=null,g=null,y=!1,m,p=null,M=[],b=!1;this.setSize=function(v,w){a.setSize(v,w),l!==null&&l.setSize(v,w),o!==null&&o.setSize(v,w);for(let T=0;T<M.length;T++){let C=M[T];C.setSize&&C.setSize(v,w)}},this.setEffects=function(v){M=v,b=M.length>0&&M[0].isRenderPass===!0;let w=a.width,T=a.height;M.length>0&&l===null&&(l=new on(w,T,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),o=new on(w,T,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<M.length;C++){let _=M[C];_.setSize&&_.setSize(w,T)}},this.begin=function(v,w){if(y||v.toneMapping===zn&&M.length===0)return!1;if(p=w,w!==null){let T=w.width,C=w.height;(a.width!==T||a.height!==C)&&this.setSize(T,C)}return b===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=zn,!0},this.hasRenderPass=function(){return b},this.end=function(v,w){v.toneMapping=m,y=!0;let T=a,C=l;for(let _=0;_<M.length;_++){let A=M[_];A.enabled!==!1&&(A.render(v,C,T,w),A.needsSwap!==!1&&(T=C,C=C===l?o:l))}if(d!==v.outputColorSpace||g!==v.toneMapping){d=v.outputColorSpace,g=v.toneMapping,h.defines={},Jt.getTransfer(d)===ae&&(h.defines.SRGB_TRANSFER="");let _=Jx[g];_&&(h.defines[_]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=T.texture,v.setRenderTarget(p),v.render(u,f),p=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c.dispose(),h.dispose()}}var Rd=new an,Uh=new zi(1,1),Pd=new Dr,Id=new To,Ld=new qr,hd=[],ud=[],fd=new Float32Array(16),dd=new Float32Array(9),pd=new Float32Array(4);function ar(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=hd[s];if(r===void 0&&(r=new Float32Array(s),hd[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Vl(i,t){let e=ud[t];e===void 0&&(e=new Int32Array(t),ud[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function jx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function n_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;pd.set(n),i.uniformMatrix2fv(this.addr,!1,pd),Ge(e,n)}}function i_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;dd.set(n),i.uniformMatrix3fv(this.addr,!1,dd),Ge(e,n)}}function s_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;fd.set(n),i.uniformMatrix4fv(this.addr,!1,fd),Ge(e,n)}}function r_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function c_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function d_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Uh.compareFunction=e.isReversedDepthBuffer()?Nl:Dl,r=Uh):r=Rd,e.setTexture2D(t||r,s)}function p_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Id,s)}function m_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ld,s)}function g_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Pd,s)}function x_(i){switch(i){case 5126:return jx;case 35664:return Qx;case 35665:return t_;case 35666:return e_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return a_;case 35668:case 35672:return o_;case 35669:case 35673:return l_;case 5125:return c_;case 36294:return h_;case 36295:return u_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}function __(i,t){i.uniform1fv(this.addr,t)}function v_(i,t){let e=ar(t,this.size,2);i.uniform2fv(this.addr,e)}function y_(i,t){let e=ar(t,this.size,3);i.uniform3fv(this.addr,e)}function M_(i,t){let e=ar(t,this.size,4);i.uniform4fv(this.addr,e)}function S_(i,t){let e=ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function b_(i,t){let e=ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function w_(i,t){let e=ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function T_(i,t){i.uniform1iv(this.addr,t)}function A_(i,t){i.uniform2iv(this.addr,t)}function E_(i,t){i.uniform3iv(this.addr,t)}function C_(i,t){i.uniform4iv(this.addr,t)}function R_(i,t){i.uniform1uiv(this.addr,t)}function P_(i,t){i.uniform2uiv(this.addr,t)}function I_(i,t){i.uniform3uiv(this.addr,t)}function L_(i,t){i.uniform4uiv(this.addr,t)}function D_(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Uh:a=Rd;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function N_(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Id,r[a])}function U_(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ld,r[a])}function F_(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Pd,r[a])}function O_(i){switch(i){case 5126:return __;case 35664:return v_;case 35665:return y_;case 35666:return M_;case 35674:return S_;case 35675:return b_;case 35676:return w_;case 5124:case 35670:return T_;case 35667:case 35671:return A_;case 35668:case 35672:return E_;case 35669:case 35673:return C_;case 5125:return R_;case 36294:return P_;case 36295:return I_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return F_}}var Fh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=x_(e.type)}},Oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=O_(e.type)}},Bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function md(i,t){i.seq.push(t),i.map[t.id]=t}function B_(i,t,e){let n=i.name,s=n.length;for(Dh.lastIndex=0;;){let r=Dh.exec(n),a=Dh.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){md(e,c===void 0?new Fh(l,i,t):new Oh(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new Bh(l),md(e,u)),e=u}}}var rr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);B_(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function gd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var z_=37297,k_=0;function V_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var xd=new Ut;function G_(i){Jt._getMatrix(xd,Jt.workingColorSpace,i);let t=`mat3( ${xd.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case Pr:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return Lt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _d(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+V_(i.getShaderSource(t),l)}else return r}function H_(i,t){let e=G_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var W_={[lh]:"Linear",[ch]:"Reinhard",[hh]:"Cineon",[uh]:"ACESFilmic",[dh]:"AgX",[ph]:"Neutral",[fh]:"Custom"};function X_(i,t){let e=W_[t];return e===void 0?(Lt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fl=new F;function q_(){Jt.getLuminanceCoefficients(Fl);let i=Fl.x.toFixed(4),t=Fl.y.toFixed(4),e=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function Z_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function da(i){return i!==""}function vd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var J_=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(i){return i.replace(J_,j_)}var K_=new Map;function j_(i,t){let e=Ht[t];if(e===void 0){let n=K_.get(t);if(n!==void 0)e=Ht[n],Lt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return zh(e)}var Q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Md(i){return i.replace(Q_,tv)}function tv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var ev={[ea]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function nv(i){return ev[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var iv={[Wi]:"ENVMAP_TYPE_CUBE",[os]:"ENVMAP_TYPE_CUBE",[ia]:"ENVMAP_TYPE_CUBE_UV"};function sv(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":iv[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var rv={[os]:"ENVMAP_MODE_REFRACTION"};function av(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":rv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ov={[oh]:"ENVMAP_BLENDING_MULTIPLY",[zf]:"ENVMAP_BLENDING_MIX",[kf]:"ENVMAP_BLENDING_ADD"};function lv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ov[i.combine]||"ENVMAP_BLENDING_NONE"}function cv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function hv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=nv(e),c=sv(e),h=av(e),u=lv(e),f=cv(e),d=Y_(e),g=Z_(r),y=s.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(da).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(da).join(`
`),p.length>0&&(p+=`
`)):(m=[Sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),p=[Sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zn?"#define TONE_MAPPING":"",e.toneMapping!==zn?Ht.tonemapping_pars_fragment:"",e.toneMapping!==zn?X_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,H_("linearToOutputTexel",e.outputColorSpace),q_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(da).join(`
`)),a=zh(a),a=vd(a,e),a=yd(a,e),l=zh(l),l=vd(l,e),l=yd(l,e),a=Md(a),l=Md(l),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=M+m+a,v=M+p+l,w=gd(s,s.VERTEX_SHADER,b),T=gd(s,s.FRAGMENT_SHADER,v);s.attachShader(y,w),s.attachShader(y,T),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function C(I){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(y)||"",O=s.getShaderInfoLog(w)||"",P=s.getShaderInfoLog(T)||"",z=L.trim(),Y=O.trim(),W=P.trim(),nt=!0,X=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(nt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,w,T);else{let Q=_d(s,w,"vertex"),et=_d(s,T,"fragment");Dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+z+`
`+Q+`
`+et)}else z!==""?Lt("WebGLProgram: Program Info Log:",z):(Y===""||W==="")&&(X=!1);X&&(I.diagnostics={runnable:nt,programLog:z,vertexShader:{log:Y,prefix:m},fragmentShader:{log:W,prefix:p}})}s.deleteShader(w),s.deleteShader(T),_=new rr(s,y),A=$_(s,y)}let _;this.getUniforms=function(){return _===void 0&&C(this),_};let A;this.getAttributes=function(){return A===void 0&&C(this),A};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(y,z_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=k_++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=w,this.fragmentShader=T,this}var uv=0,kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vh(t),e.set(t,n)),n}},Vh=class{constructor(t){this.id=uv++,this.code=t,this.usedTimes=0}};function fv(i){return i===Yi||i===ca||i===ha}function dv(i,t,e,n,s,r){let a=new Nr,l=new kh,o=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return o.add(_),_===0?"uv":`uv${_}`}function y(_,A,R,I,L,O){let P=I.fog,z=L.geometry,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,nt=t.get(_.envMap||Y,W),X=nt&&nt.mapping===ia?nt.image.height:null,Q=d[_.type];_.precision!==null&&(f=n.getMaxPrecision(_.precision),f!==_.precision&&Lt("WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let et=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Pt=et!==void 0?et.length:0,Ct=0;z.morphAttributes.position!==void 0&&(Ct=1),z.morphAttributes.normal!==void 0&&(Ct=2),z.morphAttributes.color!==void 0&&(Ct=3);let ge,jt,ne,Z;if(Q){let _e=ci[Q];ge=_e.vertexShader,jt=_e.fragmentShader}else{ge=_.vertexShader,jt=_.fragmentShader;let _e=l.getVertexShaderStage(_),se=l.getFragmentShaderStage(_);l.update(_,_e,se),ne=_e.id,Z=se.id}let j=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Ot=L.isInstancedMesh===!0,xt=L.isBatchedMesh===!0,Xt=!!_.map,Be=!!_.matcap,Yt=!!nt,ee=!!_.aoMap,xe=!!_.lightMap,$t=!!_.bumpMap&&_.wireframe===!1,be=!!_.normalMap,We=!!_.displacementMap,gn=!!_.emissiveMap,Te=!!_.metalnessMap,Le=!!_.roughnessMap,U=_.anisotropy>0,en=_.clearcoat>0,le=_.dispersion>0,E=_.retroreflectivity>0,x=_.iridescence>0,B=_.sheen>0,G=_.transmission>0,q=U&&!!_.anisotropyMap,it=en&&!!_.clearcoatMap,st=en&&!!_.clearcoatNormalMap,$=en&&!!_.clearcoatRoughnessMap,K=x&&!!_.iridescenceMap,rt=x&&!!_.iridescenceThicknessMap,At=B&&!!_.sheenColorMap,ht=B&&!!_.sheenRoughnessMap,at=!!_.specularMap,Et=!!_.specularColorMap,It=!!_.specularIntensityMap,kt=G&&!!_.transmissionMap,N=G&&!!_.thicknessMap,ot=!!_.gradientMap,J=!!_.alphaMap,lt=_.alphaTest>0,pt=!!_.alphaHash,tt=!!_.extensions,Rt=zn;_.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Rt=i.toneMapping);let wt={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:ge,fragmentShader:jt,defines:_.defines,customVertexShaderID:ne,customFragmentShaderID:Z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:xt,batchingColor:xt&&L._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&L.instanceColor!==null,instancingMorph:Ot&&L.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Jt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Xt,matcap:Be,envMap:Yt,envMapMode:Yt&&nt.mapping,envMapCubeUVHeight:X,aoMap:ee,lightMap:xe,bumpMap:$t,normalMap:be,displacementMap:We,emissiveMap:gn,normalMapObjectSpace:be&&_.normalMapType===Hf,normalMapTangentSpace:be&&_.normalMapType===Sh,packedNormalMap:be&&_.normalMapType===Sh&&fv(_.normalMap.format),metalnessMap:Te,roughnessMap:Le,anisotropy:U,anisotropyMap:q,clearcoat:en,clearcoatMap:it,clearcoatNormalMap:st,clearcoatRoughnessMap:$,dispersion:le,retroreflection:E,iridescence:x,iridescenceMap:K,iridescenceThicknessMap:rt,sheen:B,sheenColorMap:At,sheenRoughnessMap:ht,specularMap:at,specularColorMap:Et,specularIntensityMap:It,transmission:G,transmissionMap:kt,thicknessMap:N,gradientMap:ot,opaque:_.transparent===!1&&_.blending===tr&&_.alphaToCoverage===!1,alphaMap:J,alphaTest:lt,alphaHash:pt,combine:_.combine,mapUv:Xt&&g(_.map.channel),aoMapUv:ee&&g(_.aoMap.channel),lightMapUv:xe&&g(_.lightMap.channel),bumpMapUv:$t&&g(_.bumpMap.channel),normalMapUv:be&&g(_.normalMap.channel),displacementMapUv:We&&g(_.displacementMap.channel),emissiveMapUv:gn&&g(_.emissiveMap.channel),metalnessMapUv:Te&&g(_.metalnessMap.channel),roughnessMapUv:Le&&g(_.roughnessMap.channel),anisotropyMapUv:q&&g(_.anisotropyMap.channel),clearcoatMapUv:it&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:st&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:At&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:ht&&g(_.sheenRoughnessMap.channel),specularMapUv:at&&g(_.specularMap.channel),specularColorMapUv:Et&&g(_.specularColorMap.channel),specularIntensityMapUv:It&&g(_.specularIntensityMap.channel),transmissionMapUv:kt&&g(_.transmissionMap.channel),thicknessMapUv:N&&g(_.thicknessMap.channel),alphaMapUv:J&&g(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(be||U),vertexNormals:!!z.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(Xt||J),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||z.attributes.normal===void 0&&be===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:Ct,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:O.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Rt,decodeVideoTexture:Xt&&_.map.isVideoTexture===!0&&Jt.getTransfer(_.map.colorSpace)===ae,decodeVideoTextureEmissive:gn&&_.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(_.emissiveMap.colorSpace)===ae,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ke,flipSided:_.side===Ke,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:tt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&_.extensions.multiDraw===!0||xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return wt.vertexUv1s=o.has(1),wt.vertexUv2s=o.has(2),wt.vertexUv3s=o.has(3),o.clear(),wt}function m(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)A.push(R),A.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(p(A,_),M(A,_),A.push(i.outputColorSpace)),A.push(_.customProgramCacheKey),A.join()}function p(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapCubeUVHeight),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.morphAttributeCount),_.push(A.numSunLights),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numSunLightShadows),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbes),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function M(_,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){let A=d[_.type],R;if(A){let I=ci[A];R=id.clone(I.uniforms)}else R=_.uniforms;return R}function v(_,A){let R=h.get(A);return R!==void 0?++R.usedTimes:(R=new hv(i,A,_,s),c.push(R),h.set(A,R)),R}function w(_){if(--_.usedTimes===0){let A=c.indexOf(_);c[A]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){l.remove(_)}function C(){l.dispose()}return{getParameters:y,getProgramCacheKey:m,getUniforms:b,acquireProgram:v,releaseProgram:w,releaseShaderCache:T,programs:c,dispose:C}}function pv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function mv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function bd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function wd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function l(f,d,g,y,m,p){let M=i[t];return M===void 0?(M={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:p},i[t]=M):(M.id=f.id,M.object=f,M.geometry=d,M.material=g,M.materialVariant=a(f),M.groupOrder=y,M.renderOrder=f.renderOrder,M.z=m,M.group=p),t++,M}function o(f,d,g,y,m,p,M){M.reversedDepth===!0&&(m=-m);let b=l(f,d,g,y,m,p);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):e.push(b)}function c(f,d,g,y,m,p){let M=l(f,d,g,y,m,p);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(f,d){e.length>1&&e.sort(f||mv),n.length>1&&n.sort(d||bd),s.length>1&&s.sort(d||bd)}function u(){for(let f=t,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:h}}function gv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new wd,i.set(n,[a])):s>=r.length?(a=new wd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function xv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Vt};break;case"SpotLight":e={position:new F,direction:new F,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function _v(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var vv=0;function yv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Mv(i){let t=new xv,e=_v(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new ie,a=new ie;function l(c){let h=0,u=0,f=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,M=0,b=0,v=0,w=0,T=0,C=0,_=0,A=0,R=0;c.sort(yv);for(let L=0,O=c.length;L<O;L++){let P=c[L],z=P.color,Y=P.intensity,W=P.distance,nt=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Yi?nt=P.shadow.map.texture:nt=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=z.r*Y,u+=z.g*Y,f+=z.b*Y;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],Y);R++}else if(P.isSunLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q=P.shadow,et=e.get(P);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[g]=et,n.sunShadowMap[g]=nt;let Pt=Q.getViewportCount();for(let Ct=0;Ct<Pt;Ct++)n.sunShadowMatrix[y+Ct]=Q.getMatrix(Ct),n.sunShadowCascade[y+Ct]=Q._cascadeData[Ct];y+=Pt,g++}n.sun[d]=X,d++}else if(P.isDirectionalLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q=P.shadow,et=e.get(P);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize=Q.mapSize,n.directionalShadow[m]=et,n.directionalShadowMap[m]=nt,n.directionalShadowMatrix[m]=P.shadow.matrix,w++}n.directional[m]=X,m++}else if(P.isSpotLight){let X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(z).multiplyScalar(Y),X.distance=W,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[M]=X;let Q=P.shadow;if(P.map&&(n.spotLightMap[_]=P.map,_++,Q.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[M]=Q.matrix,P.castShadow){let et=e.get(P);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize=Q.mapSize,n.spotShadow[M]=et,n.spotShadowMap[M]=nt,C++}M++}else if(P.isRectAreaLight){let X=t.get(P);X.color.copy(z).multiplyScalar(Y),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=X,b++}else if(P.isPointLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let Q=P.shadow,et=e.get(P);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize=Q.mapSize,et.shadowCameraNear=Q.camera.near,et.shadowCameraFar=Q.camera.far,n.pointShadow[p]=et,n.pointShadowMap[p]=nt,n.pointShadowMatrix[p]=P.shadow.matrix,T++}n.point[p]=X,p++}else if(P.isHemisphereLight){let X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(Y),X.groundColor.copy(P.groundColor).multiplyScalar(Y),n.hemi[v]=X,v++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==p||I.spotLength!==M||I.rectAreaLength!==b||I.hemiLength!==v||I.numSunShadows!==g||I.numDirectionalShadows!==w||I.numPointShadows!==T||I.numSpotShadows!==C||I.numSpotMaps!==_||I.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=m,n.spot.length=M,n.rectArea.length=b,n.point.length=p,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=C,n.spotShadowMap.length=C,n.spotLightMatrix.length=C+_-A,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,I.sunLength=d,I.directionalLength=m,I.pointLength=p,I.spotLength=M,I.rectAreaLength=b,I.hemiLength=v,I.numSunShadows=g,I.numDirectionalShadows=w,I.numPointShadows=T,I.numSpotShadows=C,I.numSpotMaps=_,I.numLightProbes=R,n.version=vv++)}function o(c,h){let u=0,f=0,d=0,g=0,y=0,m=0,p=h.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){let v=c[M];if(v.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),u++}else if(v.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),f++}else if(v.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let w=n.rectArea[y];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:l,setupView:o,state:n}}function Td(i){let t=new Mv(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function a(f){e.push(f)}function l(f){n.push(f)}function o(f){s.push(f)}function c(){t.setup(e)}function h(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:l,pushLightProbeGrid:o}}function Sv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new Td(i),t.set(s,[l])):r>=a.length?(l=new Td(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wv=`uniform sampler2D shadow_pass;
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
}`,Tv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Av=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Ad=new ie,fa=new F,Nh=new F;function Ev(i,t,e){let n=new Hr,s=new Nt,r=new Nt,a=new Ae,l=new Do,o=new No,c={},h=e.maxTextureSize,u={[Hi]:Ke,[Ke]:Hi,[ke]:ke},f=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:bv,fragmentShader:wv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new we;g.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new fe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ea;let p=this.type;this.render=function(T,C,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===yf&&(Lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ea);let A=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),L=i.state;L.setBlending(oi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let O=p!==this.type;O&&C.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(z=>z.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,z=T.length;P<z;P++){let Y=T[P],W=Y.shadow;if(W===void 0){Lt("WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let nt=W.getFrameExtents();s.multiply(nt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,W.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=X,W.map===null||O===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Qs){if(Y.isPointLight){Lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new on(s.x,s.y,{format:Yi,type:Vn,minFilter:Je,magFilter:Je,generateMipmaps:!1}),W.map.texture.name=Y.name+".shadowMap",W.map.depthTexture=new zi(s.x,s.y,Cn),W.map.depthTexture.name=Y.name+".shadowMapDepth",W.map.depthTexture.format=Qn,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=qe,W.map.depthTexture.magFilter=qe}else Y.isPointLight?(W.map=new Bl(s.x),W.map.depthTexture=new Po(s.x,kn)):(W.map=new on(s.x,s.y),W.map.depthTexture=new zi(s.x,s.y,kn)),W.map.depthTexture.name=Y.name+".shadowMap",W.map.depthTexture.format=Qn,this.type===ea?(W.map.depthTexture.compareFunction=X?Nl:Dl,W.map.depthTexture.minFilter=Je,W.map.depthTexture.magFilter=Je):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=qe,W.map.depthTexture.magFilter=qe);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let Q=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Y.isPointLight!==!0&&W.updateMatrices(Y,_);for(let et=0;et<Q;et++){let Pt=W.getCamera(et);if(Y.isPointLight){let Ct=W.camera,ge=W.matrix,jt=Y.distance||Ct.far;jt!==Ct.far&&(Ct.far=jt,Ct.updateProjectionMatrix()),fa.setFromMatrixPosition(Y.matrixWorld),Ct.position.copy(fa),Nh.copy(Ct.position),Nh.add(Tv[et]),Ct.up.copy(Av[et]),Ct.lookAt(Nh),Ct.updateMatrixWorld(),ge.makeTranslation(-fa.x,-fa.y,-fa.z),Ad.multiplyMatrices(Ct.projectionMatrix,Ct.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Ad,Ct.coordinateSystem,Ct.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,et),i.clear();else{et===0&&(i.setRenderTarget(W.map),i.clear());let Ct=W.getViewport(et);a.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),L.viewport(a)}n=W.getFrustum(et),v(C,_,Pt,Y,this.type)}W.isPointLightShadow!==!0&&this.type===Qs&&M(W,_),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(A,R,I)};function M(T,C){let _=t.update(y);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new on(s.x,s.y,{format:Yi,type:Vn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,_,f,y,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,_,d,y,null)}function b(T,C,_,A){let R=null,I=_.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)R=I;else if(R=_.isPointLight===!0?o:l,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let L=R.uuid,O=C.uuid,P=c[L];P===void 0&&(P={},c[L]=P);let z=P[O];z===void 0&&(z=R.clone(),P[O]=z,C.addEventListener("dispose",w)),R=z}if(R.visible=C.visible,R.wireframe=C.wireframe,A===Qs?R.side=C.shadowSide!==null?C.shadowSide:C.side:R.side=C.shadowSide!==null?C.shadowSide:u[C.side],R.alphaMap=C.alphaMap,R.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,R.map=C.map,R.clipShadows=C.clipShadows,R.clippingPlanes=C.clippingPlanes,R.clipIntersection=C.clipIntersection,R.displacementMap=C.displacementMap,R.displacementScale=C.displacementScale,R.displacementBias=C.displacementBias,R.wireframeLinewidth=C.wireframeLinewidth,R.linewidth=C.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=i.properties.get(R);L.light=_}return R}function v(T,C,_,A,R){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&R===Qs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,T.matrixWorld);let O=t.update(T),P=T.material;if(Array.isArray(P)){let z=O.groups;for(let Y=0,W=z.length;Y<W;Y++){let nt=z[Y],X=P[nt.materialIndex];if(X&&X.visible){let Q=b(T,X,A,R);T.onBeforeShadow(i,T,C,_,O,Q,nt),i.renderBufferDirect(_,null,O,Q,T,nt),T.onAfterShadow(i,T,C,_,O,Q,nt)}}}else if(P.visible){let z=b(T,P,A,R);T.onBeforeShadow(i,T,C,_,O,z,null),i.renderBufferDirect(_,null,O,z,T,null),T.onAfterShadow(i,T,C,_,O,z,null)}}let L=T.children;for(let O=0,P=L.length;O<P;O++)v(L[O],C,_,A,R)}function w(T){T.target.removeEventListener("dispose",w);for(let _ in c){let A=c[_],R=T.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function Cv(i,t){function e(){let N=!1,ot=new Ae,J=null,lt=new Ae(0,0,0,0);return{setMask:function(pt){J!==pt&&!N&&(i.colorMask(pt,pt,pt,pt),J=pt)},setLocked:function(pt){N=pt},setClear:function(pt,tt,Rt,wt,_e){_e===!0&&(pt*=wt,tt*=wt,Rt*=wt),ot.set(pt,tt,Rt,wt),lt.equals(ot)===!1&&(i.clearColor(pt,tt,Rt,wt),lt.copy(ot))},reset:function(){N=!1,J=null,lt.set(-1,0,0,0)}}}function n(){let N=!1,ot=!1,J=null,lt=null,pt=null;return{setReversed:function(tt){if(ot!==tt){let Rt=t.get("EXT_clip_control");tt?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),ot=tt;let wt=pt;pt=null,this.setClear(wt)}},getReversed:function(){return ot},setTest:function(tt){tt?j(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(tt){J!==tt&&!N&&(i.depthMask(tt),J=tt)},setFunc:function(tt){if(ot&&(tt=td[tt]),lt!==tt){switch(tt){case po:i.depthFunc(i.NEVER);break;case mo:i.depthFunc(i.ALWAYS);break;case go:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case xo:i.depthFunc(i.EQUAL);break;case _o:i.depthFunc(i.GEQUAL);break;case vo:i.depthFunc(i.GREATER);break;case yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=tt}},setLocked:function(tt){N=tt},setClear:function(tt){pt!==tt&&(pt=tt,ot&&(tt=1-tt),i.clearDepth(tt))},reset:function(){N=!1,J=null,lt=null,pt=null,ot=!1}}}function s(){let N=!1,ot=null,J=null,lt=null,pt=null,tt=null,Rt=null,wt=null,_e=null;return{setTest:function(se){N||(se?j(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(se){ot!==se&&!N&&(i.stencilMask(se),ot=se)},setFunc:function(se,Ln,Zn){(J!==se||lt!==Ln||pt!==Zn)&&(i.stencilFunc(se,Ln,Zn),J=se,lt=Ln,pt=Zn)},setOp:function(se,Ln,Zn){(tt!==se||Rt!==Ln||wt!==Zn)&&(i.stencilOp(se,Ln,Zn),tt=se,Rt=Ln,wt=Zn)},setLocked:function(se){N=se},setClear:function(se){_e!==se&&(i.clearStencil(se),_e=se)},reset:function(){N=!1,ot=null,J=null,lt=null,pt=null,tt=null,Rt=null,wt=null,_e=null}}}let r=new e,a=new n,l=new s,o=new WeakMap,c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],y=null,m=!1,p=null,M=null,b=null,v=null,w=null,T=null,C=null,_=new Vt(0,0,0),A=0,R=!1,I=null,L=null,O=null,P=null,z=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,nt=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=nt>=1):X.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=nt>=2);let Q=null,et={},Pt=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),ge=new Ae().fromArray(Pt),jt=new Ae().fromArray(Ct);function ne(N,ot,J,lt){let pt=new Uint8Array(4),tt=i.createTexture();i.bindTexture(N,tt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<J;Rt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(ot+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return tt}let Z={};Z[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),j(i.DEPTH_TEST),a.setFunc(zs),$t(!1),be(nh),j(i.CULL_FACE),ee(oi);function j(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function vt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ot(N,ot){return f[N]!==ot?(i.bindFramebuffer(N,ot),f[N]=ot,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ot),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function xt(N,ot){let J=g,lt=!1;if(N){J=d.get(ot),J===void 0&&(J=[],d.set(ot,J));let pt=N.textures;if(J.length!==pt.length||J[0]!==i.COLOR_ATTACHMENT0){for(let tt=0,Rt=pt.length;tt<Rt;tt++)J[tt]=i.COLOR_ATTACHMENT0+tt;J.length=pt.length,lt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,lt=!0);lt&&i.drawBuffers(J)}function Xt(N){return y!==N?(i.useProgram(N),y=N,!0):!1}let Be={[as]:i.FUNC_ADD,[Sf]:i.FUNC_SUBTRACT,[bf]:i.FUNC_REVERSE_SUBTRACT};Be[wf]=i.MIN,Be[Tf]=i.MAX;let Yt={[Af]:i.ZERO,[Ef]:i.ONE,[Cf]:i.SRC_COLOR,[rh]:i.SRC_ALPHA,[Nf]:i.SRC_ALPHA_SATURATE,[Lf]:i.DST_COLOR,[Pf]:i.DST_ALPHA,[Rf]:i.ONE_MINUS_SRC_COLOR,[ah]:i.ONE_MINUS_SRC_ALPHA,[Df]:i.ONE_MINUS_DST_COLOR,[If]:i.ONE_MINUS_DST_ALPHA,[Uf]:i.CONSTANT_COLOR,[Ff]:i.ONE_MINUS_CONSTANT_COLOR,[Of]:i.CONSTANT_ALPHA,[Bf]:i.ONE_MINUS_CONSTANT_ALPHA};function ee(N,ot,J,lt,pt,tt,Rt,wt,_e,se){if(N===oi){m===!0&&(vt(i.BLEND),m=!1);return}if(m===!1&&(j(i.BLEND),m=!0),N!==Mf){if(N!==p||se!==R){if((M!==as||w!==as)&&(i.blendEquation(i.FUNC_ADD),M=as,w=as),se)switch(N){case tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case na:i.blendFunc(i.ONE,i.ONE);break;case ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Dt("WebGLState: Invalid blending: ",N);break}else switch(N){case tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case na:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ih:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sh:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",N);break}b=null,v=null,T=null,C=null,_.set(0,0,0),A=0,p=N,R=se}return}pt=pt||ot,tt=tt||J,Rt=Rt||lt,(ot!==M||pt!==w)&&(i.blendEquationSeparate(Be[ot],Be[pt]),M=ot,w=pt),(J!==b||lt!==v||tt!==T||Rt!==C)&&(i.blendFuncSeparate(Yt[J],Yt[lt],Yt[tt],Yt[Rt]),b=J,v=lt,T=tt,C=Rt),(wt.equals(_)===!1||_e!==A)&&(i.blendColor(wt.r,wt.g,wt.b,_e),_.copy(wt),A=_e),p=N,R=!1}function xe(N,ot){N.side===ke?vt(i.CULL_FACE):j(i.CULL_FACE);let J=N.side===Ke;ot&&(J=!J),$t(J),N.blending===tr&&N.transparent===!1?ee(oi):ee(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let lt=N.stencilWrite;l.setTest(lt),lt&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),gn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function $t(N){I!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),I=N)}function be(N){N!==_f?(j(i.CULL_FACE),N!==L&&(N===nh?i.cullFace(i.BACK):N===vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),L=N}function We(N){N!==O&&(W&&i.lineWidth(N),O=N)}function gn(N,ot,J){N?(j(i.POLYGON_OFFSET_FILL),(P!==ot||z!==J)&&(P=ot,z=J,a.getReversed()&&(ot=-ot),i.polygonOffset(ot,J))):vt(i.POLYGON_OFFSET_FILL)}function Te(N){N?j(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function Le(N){N===void 0&&(N=i.TEXTURE0+Y-1),Q!==N&&(i.activeTexture(N),Q=N)}function U(N,ot,J){J===void 0&&(Q===null?J=i.TEXTURE0+Y-1:J=Q);let lt=et[J];lt===void 0&&(lt={type:void 0,texture:void 0},et[J]=lt),(lt.type!==N||lt.texture!==ot)&&(Q!==J&&(i.activeTexture(J),Q=J),i.bindTexture(N,ot||Z[N]),lt.type=N,lt.texture=ot)}function en(){let N=et[Q];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function le(){try{i.compressedTexImage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function E(){try{i.compressedTexImage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function x(){try{i.texSubImage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function B(){try{i.texSubImage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function G(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function q(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function it(){try{i.texStorage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function st(){try{i.texStorage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function $(){try{i.texImage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function K(){try{i.texImage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function rt(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function At(N,ot){u[N]!==ot&&(i.pixelStorei(N,ot),u[N]=ot)}function ht(N){ge.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ge.copy(N))}function at(N){jt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),jt.copy(N))}function Et(N,ot){let J=c.get(ot);J===void 0&&(J=new WeakMap,c.set(ot,J));let lt=J.get(N);lt===void 0&&(lt=i.getUniformBlockIndex(ot,N.name),J.set(N,lt))}function It(N,ot){let lt=c.get(ot).get(N);o.get(ot)!==lt&&(i.uniformBlockBinding(ot,lt,N.__bindingPointIndex),o.set(ot,lt))}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,et={},f={},d=new WeakMap,g=[],y=null,m=!1,p=null,M=null,b=null,v=null,w=null,T=null,C=null,_=new Vt(0,0,0),A=0,R=!1,I=null,L=null,O=null,P=null,z=null,ge.set(0,0,i.canvas.width,i.canvas.height),jt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:j,disable:vt,bindFramebuffer:Ot,drawBuffers:xt,useProgram:Xt,setBlending:ee,setMaterial:xe,setFlipSided:$t,setCullFace:be,setLineWidth:We,setPolygonOffset:gn,setScissorTest:Te,activeTexture:Le,bindTexture:U,unbindTexture:en,compressedTexImage2D:le,compressedTexImage3D:E,texImage2D:$,texImage3D:K,pixelStorei:At,getParameter:rt,updateUBOMapping:Et,uniformBlockBinding:It,texStorage2D:it,texStorage3D:st,texSubImage2D:x,texSubImage3D:B,compressedTexSubImage2D:G,compressedTexSubImage3D:q,scissor:ht,viewport:at,reset:kt}}function Rv(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,h=new WeakMap,u=new Set,f,d=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(E,x){return g?new OffscreenCanvas(E,x):Gs("canvas")}function m(E,x,B){let G=1,q=le(E);if((q.width>B||q.height>B)&&(G=B/Math.max(q.width,q.height)),G<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let it=Math.floor(G*q.width),st=Math.floor(G*q.height);f===void 0&&(f=y(it,st));let $=x?y(it,st):f;return $.width=it,$.height=st,$.getContext("2d").drawImage(E,0,0,it,st),Lt("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+it+"x"+st+")."),$}else return"data"in E&&Lt("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),E;return E}function p(E){return E.generateMipmaps}function M(E){i.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(E,x,B,G,q,it=!1){if(E!==null){if(i[E]!==void 0)return i[E];Lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let st;G&&(st=t.get("EXT_texture_norm16"),st||Lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=x;if(x===i.RED&&(B===i.FLOAT&&($=i.R32F),B===i.HALF_FLOAT&&($=i.R16F),B===i.UNSIGNED_BYTE&&($=i.R8),B===i.UNSIGNED_SHORT&&st&&($=st.R16_EXT),B===i.SHORT&&st&&($=st.R16_SNORM_EXT)),x===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.R8UI),B===i.UNSIGNED_SHORT&&($=i.R16UI),B===i.UNSIGNED_INT&&($=i.R32UI),B===i.BYTE&&($=i.R8I),B===i.SHORT&&($=i.R16I),B===i.INT&&($=i.R32I)),x===i.RG&&(B===i.FLOAT&&($=i.RG32F),B===i.HALF_FLOAT&&($=i.RG16F),B===i.UNSIGNED_BYTE&&($=i.RG8),B===i.UNSIGNED_SHORT&&st&&($=st.RG16_EXT),B===i.SHORT&&st&&($=st.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RG8UI),B===i.UNSIGNED_SHORT&&($=i.RG16UI),B===i.UNSIGNED_INT&&($=i.RG32UI),B===i.BYTE&&($=i.RG8I),B===i.SHORT&&($=i.RG16I),B===i.INT&&($=i.RG32I)),x===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RGB8UI),B===i.UNSIGNED_SHORT&&($=i.RGB16UI),B===i.UNSIGNED_INT&&($=i.RGB32UI),B===i.BYTE&&($=i.RGB8I),B===i.SHORT&&($=i.RGB16I),B===i.INT&&($=i.RGB32I)),x===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RGBA8UI),B===i.UNSIGNED_SHORT&&($=i.RGBA16UI),B===i.UNSIGNED_INT&&($=i.RGBA32UI),B===i.BYTE&&($=i.RGBA8I),B===i.SHORT&&($=i.RGBA16I),B===i.INT&&($=i.RGBA32I)),x===i.RGB&&(B===i.UNSIGNED_SHORT&&st&&($=st.RGB16_EXT),B===i.SHORT&&st&&($=st.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),x===i.RGBA){let K=it?Pr:Jt.getTransfer(q);B===i.FLOAT&&($=i.RGBA32F),B===i.HALF_FLOAT&&($=i.RGBA16F),B===i.UNSIGNED_BYTE&&($=K===ae?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&st&&($=st.RGBA16_EXT),B===i.SHORT&&st&&($=st.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function w(E,x){let B;return E?x===null||x===kn||x===nr?B=i.DEPTH24_STENCIL8:x===Cn?B=i.DEPTH32F_STENCIL8:x===er&&(B=i.DEPTH24_STENCIL8,Lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===kn||x===nr?B=i.DEPTH_COMPONENT24:x===Cn?B=i.DEPTH_COMPONENT32F:x===er&&(B=i.DEPTH_COMPONENT16),B}function T(E,x){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==qe&&E.minFilter!==Je?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function C(E){let x=E.target;x.removeEventListener("dispose",C),A(x),x.isVideoTexture&&h.delete(x),x.isHTMLTexture&&u.delete(x)}function _(E){let x=E.target;x.removeEventListener("dispose",_),I(x)}function A(E){let x=n.get(E);if(x.__webglInit===void 0)return;let B=E.source,G=d.get(B);if(G){let q=G[x.__cacheKey];q.usedTimes--,q.usedTimes===0&&R(E),Object.keys(G).length===0&&d.delete(B)}n.remove(E)}function R(E){let x=n.get(E);i.deleteTexture(x.__webglTexture);let B=E.source,G=d.get(B);delete G[x.__cacheKey],a.memory.textures--}function I(E){let x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(x.__webglFramebuffer[G]))for(let q=0;q<x.__webglFramebuffer[G].length;q++)i.deleteFramebuffer(x.__webglFramebuffer[G][q]);else i.deleteFramebuffer(x.__webglFramebuffer[G]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[G])}else{if(Array.isArray(x.__webglFramebuffer))for(let G=0;G<x.__webglFramebuffer.length;G++)i.deleteFramebuffer(x.__webglFramebuffer[G]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let G=0;G<x.__webglColorRenderbuffer.length;G++)x.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[G]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let B=E.textures;for(let G=0,q=B.length;G<q;G++){let it=n.get(B[G]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),a.memory.textures--),n.remove(B[G])}n.remove(E)}let L=0;function O(){L=0}function P(){return L}function z(E){L=E}function Y(){let E=L;return E>=s.maxTextures&&Lt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,E}function W(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function nt(E,x){let B=n.get(E);if(E.isVideoTexture&&U(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&B.__version!==E.version){let G=E.image;if(G===null)Lt("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)Lt("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(B,E,x);return}}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+x)}function X(E,x){let B=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){vt(B,E,x);return}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+x)}function Q(E,x){let B=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){vt(B,E,x);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+x)}function et(E,x){let B=n.get(E);if(E.isCubeDepthTexture!==!0&&E.version>0&&B.__version!==E.version){Ot(B,E,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+x)}let Pt={[ks]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[Vs]:i.MIRRORED_REPEAT},Ct={[qe]:i.NEAREST,[Vf]:i.NEAREST_MIPMAP_NEAREST,[sa]:i.NEAREST_MIPMAP_LINEAR,[Je]:i.LINEAR,[$o]:i.LINEAR_MIPMAP_NEAREST,[Xi]:i.LINEAR_MIPMAP_LINEAR},ge={[Xf]:i.NEVER,[Jf]:i.ALWAYS,[qf]:i.LESS,[Dl]:i.LEQUAL,[Yf]:i.EQUAL,[Nl]:i.GEQUAL,[Zf]:i.GREATER,[$f]:i.NOTEQUAL};function jt(E,x){if(x.type===Cn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Je||x.magFilter===$o||x.magFilter===sa||x.magFilter===Xi||x.minFilter===Je||x.minFilter===$o||x.minFilter===sa||x.minFilter===Xi)&&Lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Pt[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Pt[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Pt[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Ct[x.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Ct[x.minFilter]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,ge[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===qe||x.minFilter!==sa&&x.minFilter!==Xi||x.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ne(E,x){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",C));let G=x.source,q=d.get(G);q===void 0&&(q={},d.set(G,q));let it=W(x);if(it!==E.__cacheKey){q[it]===void 0&&(q[it]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),q[it].usedTimes++;let st=q[E.__cacheKey];st!==void 0&&(q[E.__cacheKey].usedTimes--,st.usedTimes===0&&R(x)),E.__cacheKey=it,E.__webglTexture=q[it].texture}return B}function Z(E,x,B){return Math.floor(Math.floor(E/B)/x)}function j(E,x,B,G){let it=E.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,B,G,x.data);else{it.sort((At,ht)=>At.start-ht.start);let st=0;for(let At=1;At<it.length;At++){let ht=it[st],at=it[At],Et=ht.start+ht.count,It=Z(at.start,x.width,4),kt=Z(ht.start,x.width,4);at.start<=Et+1&&It===kt&&Z(at.start+at.count-1,x.width,4)===It?ht.count=Math.max(ht.count,at.start+at.count-ht.start):(++st,it[st]=at)}it.length=st+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let At=0,ht=it.length;At<ht;At++){let at=it[At],Et=Math.floor(at.start/4),It=Math.ceil(at.count/4),kt=Et%x.width,N=Math.floor(Et/x.width),ot=It,J=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),e.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,kt,N,ot,J,B,G,x.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,rt)}}function vt(E,x,B){let G=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(G=i.TEXTURE_3D);let q=ne(E,x),it=x.source;e.bindTexture(G,E.__webglTexture,i.TEXTURE0+B);let st=n.get(it);if(it.version!==st.__version||q===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let J=Jt.getPrimaries(Jt.workingColorSpace),lt=x.colorSpace===bi?null:Jt.getPrimaries(x.colorSpace),pt=x.colorSpace===bi||J===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let K=m(x.image,!1,s.maxTextureSize);K=en(x,K);let rt=r.convert(x.format,x.colorSpace),At=r.convert(x.type),ht=v(x.internalFormat,rt,At,x.normalized,x.colorSpace,x.isVideoTexture);jt(G,x);let at,Et=x.mipmaps,It=x.isVideoTexture!==!0,kt=st.__version===void 0||q===!0,N=it.dataReady,ot=T(x,K);if(x.isDepthTexture)ht=w(x.format===qi,x.type),kt&&(It?e.texStorage2D(i.TEXTURE_2D,1,ht,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,ht,K.width,K.height,0,rt,At,null));else if(x.isDataTexture)if(Et.length>0){It&&kt&&e.texStorage2D(i.TEXTURE_2D,ot,ht,Et[0].width,Et[0].height);for(let J=0,lt=Et.length;J<lt;J++)at=Et[J],It?N&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,at.width,at.height,rt,At,at.data):e.texImage2D(i.TEXTURE_2D,J,ht,at.width,at.height,0,rt,At,at.data);x.generateMipmaps=!1}else It?(kt&&e.texStorage2D(i.TEXTURE_2D,ot,ht,K.width,K.height),N&&j(x,K,rt,At)):e.texImage2D(i.TEXTURE_2D,0,ht,K.width,K.height,0,rt,At,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){It&&kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,ht,Et[0].width,Et[0].height,K.depth);for(let J=0,lt=Et.length;J<lt;J++)if(at=Et[J],x.format!==Rn)if(rt!==null)if(It){if(N)if(x.layerUpdates.size>0){let pt=Ch(at.width,at.height,x.format,x.type);for(let tt of x.layerUpdates){let Rt=at.data.subarray(tt*pt/at.data.BYTES_PER_ELEMENT,(tt+1)*pt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,tt,at.width,at.height,1,rt,Rt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,at.width,at.height,K.depth,rt,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,ht,at.width,at.height,K.depth,0,at.data,0,0);else Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,at.width,at.height,K.depth,rt,At,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,ht,at.width,at.height,K.depth,0,rt,At,at.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{It&&kt&&e.texStorage2D(i.TEXTURE_2D,ot,ht,Et[0].width,Et[0].height);for(let J=0,lt=Et.length;J<lt;J++)at=Et[J],x.format!==Rn?rt!==null?It?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,at.width,at.height,rt,at.data):e.compressedTexImage2D(i.TEXTURE_2D,J,ht,at.width,at.height,0,at.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?N&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,at.width,at.height,rt,At,at.data):e.texImage2D(i.TEXTURE_2D,J,ht,at.width,at.height,0,rt,At,at.data)}else if(x.isDataArrayTexture)if(It){if(kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,ht,K.width,K.height,K.depth),N)if(x.layerUpdates.size>0){let J=Ch(K.width,K.height,x.format,x.type);for(let lt of x.layerUpdates){let pt=K.data.subarray(lt*J/K.data.BYTES_PER_ELEMENT,(lt+1)*J/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,K.width,K.height,1,rt,At,pt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,rt,At,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ht,K.width,K.height,K.depth,0,rt,At,K.data);else if(x.isData3DTexture)It?(kt&&e.texStorage3D(i.TEXTURE_3D,ot,ht,K.width,K.height,K.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,rt,At,K.data)):e.texImage3D(i.TEXTURE_3D,0,ht,K.width,K.height,K.depth,0,rt,At,K.data);else if(x.isFramebufferTexture){if(kt)if(It)e.texStorage2D(i.TEXTURE_2D,ot,ht,K.width,K.height);else{let J=K.width,lt=K.height;for(let pt=0;pt<ot;pt++)e.texImage2D(i.TEXTURE_2D,pt,ht,J,lt,0,rt,At,null),J>>=1,lt>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let J=i.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),K.parentNode!==J){J.appendChild(K),u.add(x),J.onpaint=lt=>{let pt=lt.changedElements;for(let tt of u)pt.includes(tt.image)&&(tt.needsUpdate=!0)},J.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{let pt=i.RGBA,tt=i.RGBA,Rt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,pt,tt,Rt,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Et.length>0){if(It&&kt){let J=le(Et[0]);e.texStorage2D(i.TEXTURE_2D,ot,ht,J.width,J.height)}for(let J=0,lt=Et.length;J<lt;J++)at=Et[J],It?N&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,rt,At,at):e.texImage2D(i.TEXTURE_2D,J,ht,rt,At,at);x.generateMipmaps=!1}else if(It){if(kt){let J=le(K);e.texStorage2D(i.TEXTURE_2D,ot,ht,J.width,J.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt,At,K)}else e.texImage2D(i.TEXTURE_2D,0,ht,rt,At,K);p(x)&&M(G),st.__version=it.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Ot(E,x,B){if(x.image.length!==6)return;let G=ne(E,x),q=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+B);let it=n.get(q);if(q.version!==it.__version||G===!0){e.activeTexture(i.TEXTURE0+B);let st=Jt.getPrimaries(Jt.workingColorSpace),$=x.colorSpace===bi?null:Jt.getPrimaries(x.colorSpace),K=x.colorSpace===bi||st===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let rt=x.isCompressedTexture||x.image[0].isCompressedTexture,At=x.image[0]&&x.image[0].isDataTexture,ht=[];for(let tt=0;tt<6;tt++)!rt&&!At?ht[tt]=m(x.image[tt],!0,s.maxCubemapSize):ht[tt]=At?x.image[tt].image:x.image[tt],ht[tt]=en(x,ht[tt]);let at=ht[0],Et=r.convert(x.format,x.colorSpace),It=r.convert(x.type),kt=v(x.internalFormat,Et,It,x.normalized,x.colorSpace),N=x.isVideoTexture!==!0,ot=it.__version===void 0||G===!0,J=q.dataReady,lt=T(x,at);jt(i.TEXTURE_CUBE_MAP,x);let pt;if(rt){N&&ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,kt,at.width,at.height);for(let tt=0;tt<6;tt++){pt=ht[tt].mipmaps;for(let Rt=0;Rt<pt.length;Rt++){let wt=pt[Rt];x.format!==Rn?Et!==null?N?J&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt,0,0,wt.width,wt.height,Et,wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt,kt,wt.width,wt.height,0,wt.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt,0,0,wt.width,wt.height,Et,It,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt,kt,wt.width,wt.height,0,Et,It,wt.data)}}}else{if(pt=x.mipmaps,N&&ot){pt.length>0&&lt++;let tt=le(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,kt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(At){N?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,ht[tt].width,ht[tt].height,Et,It,ht[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,kt,ht[tt].width,ht[tt].height,0,Et,It,ht[tt].data);for(let Rt=0;Rt<pt.length;Rt++){let _e=pt[Rt].image[tt].image;N?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt+1,0,0,_e.width,_e.height,Et,It,_e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt+1,kt,_e.width,_e.height,0,Et,It,_e.data)}}else{N?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Et,It,ht[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,kt,Et,It,ht[tt]);for(let Rt=0;Rt<pt.length;Rt++){let wt=pt[Rt];N?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt+1,0,0,Et,It,wt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt+1,kt,Et,It,wt.image[tt])}}}p(x)&&M(i.TEXTURE_CUBE_MAP),it.__version=q.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function xt(E,x,B,G,q,it){let st=r.convert(B.format,B.colorSpace),$=r.convert(B.type),K=v(B.internalFormat,st,$,B.normalized,B.colorSpace),rt=n.get(x),At=n.get(B);if(At.__renderTarget=x,!rt.__hasExternalTextures){let ht=Math.max(1,x.width>>it),at=Math.max(1,x.height>>it);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?e.texImage3D(q,it,K,ht,at,x.depth,0,st,$,null):e.texImage2D(q,it,K,ht,at,0,st,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),Le(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,q,At.__webglTexture,0,Te(x)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,q,At.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(E,x,B){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){let G=x.depthTexture,q=G&&G.isDepthTexture?G.type:null,it=w(x.stencilBuffer,q),st=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Le(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(x),it,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(x),it,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,it,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,E)}else{let G=x.textures;for(let q=0;q<G.length;q++){let it=G[q],st=r.convert(it.format,it.colorSpace),$=r.convert(it.type),K=v(it.internalFormat,st,$,it.normalized,it.colorSpace);Le(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(x),K,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(x),K,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,K,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(E,x,B){let G=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let q=n.get(x.depthTexture);if(q.__renderTarget=x,(!q.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),G){if(q.__webglInit===void 0&&(q.__webglInit=!0,x.depthTexture.addEventListener("dispose",C)),q.__webglTexture===void 0){q.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),jt(i.TEXTURE_CUBE_MAP,x.depthTexture);let rt=r.convert(x.depthTexture.format),At=r.convert(x.depthTexture.type),ht;x.depthTexture.format===Qn?ht=i.DEPTH_COMPONENT24:x.depthTexture.format===qi&&(ht=i.DEPTH24_STENCIL8);for(let at=0;at<6;at++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ht,x.width,x.height,0,rt,At,null)}}else nt(x.depthTexture,0);let it=q.__webglTexture,st=Te(x),$=G?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,K=x.depthTexture.format===qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Qn)Le(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,$,it,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,K,$,it,0);else if(x.depthTexture.format===qi)Le(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,$,it,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,K,$,it,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(E){let x=n.get(E),B=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let G=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),G){let q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,G.removeEventListener("dispose",q)};G.addEventListener("dispose",q),x.__depthDisposeCallback=q}x.__boundDepthTexture=G}if(E.depthTexture&&!x.__autoAllocateDepthBuffer)if(B)for(let G=0;G<6;G++)Be(x.__webglFramebuffer[G],E,G);else{let G=E.texture.mipmaps;G&&G.length>0?Be(x.__webglFramebuffer[0],E,0):Be(x.__webglFramebuffer,E,0)}else if(B){x.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[G]),x.__webglDepthbuffer[G]===void 0)x.__webglDepthbuffer[G]=i.createRenderbuffer(),Xt(x.__webglDepthbuffer[G],E,!1);else{let q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,it)}}else{let G=E.texture.mipmaps;if(G&&G.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Xt(x.__webglDepthbuffer,E,!1);else{let q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,it)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(E,x,B){let G=n.get(E);x!==void 0&&xt(G.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Yt(E)}function xe(E){let x=E.texture,B=n.get(E),G=n.get(x);E.addEventListener("dispose",_);let q=E.textures,it=E.isWebGLCubeRenderTarget===!0,st=q.length>1;if(st||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=x.version,a.memory.textures++),it){B.__webglFramebuffer=[];for(let $=0;$<6;$++)if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[$]=[];for(let K=0;K<x.mipmaps.length;K++)B.__webglFramebuffer[$][K]=i.createFramebuffer()}else B.__webglFramebuffer[$]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let $=0;$<x.mipmaps.length;$++)B.__webglFramebuffer[$]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(st)for(let $=0,K=q.length;$<K;$++){let rt=n.get(q[$]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&Le(E)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let $=0;$<q.length;$++){let K=q[$];B.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[$]);let rt=r.convert(K.format,K.colorSpace),At=r.convert(K.type),ht=v(K.internalFormat,rt,At,K.normalized,K.colorSpace,E.isXRRenderTarget===!0),at=Te(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,ht,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,B.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Xt(B.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),jt(i.TEXTURE_CUBE_MAP,x);for(let $=0;$<6;$++)if(x.mipmaps&&x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)xt(B.__webglFramebuffer[$][K],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else xt(B.__webglFramebuffer[$],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);p(x)&&M(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st){for(let $=0,K=q.length;$<K;$++){let rt=q[$],At=n.get(rt),ht=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ht=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,At.__webglTexture),jt(ht,rt),xt(B.__webglFramebuffer,E,rt,i.COLOR_ATTACHMENT0+$,ht,0),p(rt)&&M(ht)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&($=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,G.__webglTexture),jt($,x),x.mipmaps&&x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)xt(B.__webglFramebuffer[K],E,x,i.COLOR_ATTACHMENT0,$,K);else xt(B.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,$,0);p(x)&&M($),e.unbindTexture()}E.depthBuffer&&Yt(E)}function $t(E){let x=E.textures;for(let B=0,G=x.length;B<G;B++){let q=x[B];if(p(q)){let it=b(E),st=n.get(q).__webglTexture;e.bindTexture(it,st),M(it),e.unbindTexture()}}}let be=[],We=[];function gn(E){if(E.samples>0){if(Le(E)===!1){let x=E.textures,B=E.width,G=E.height,q=i.COLOR_BUFFER_BIT,it=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=n.get(E),$=x.length>1;if($)for(let rt=0;rt<x.length;rt++)e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer);let K=E.texture.mipmaps;K&&K.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let rt=0;rt<x.length;rt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,st.__webglColorRenderbuffer[rt]);let At=n.get(x[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,At,0)}i.blitFramebuffer(0,0,B,G,0,0,B,G,q,i.NEAREST),o===!0&&(be.length=0,We.length=0,be.push(i.COLOR_ATTACHMENT0+rt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&(be.push(it),We.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,We)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let rt=0;rt<x.length;rt++){e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,st.__webglColorRenderbuffer[rt]);let At=n.get(x[rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,At,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&o){let x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Te(E){return Math.min(s.maxSamples,E.samples)}function Le(E){let x=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function U(E){let x=a.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function en(E,x){let B=E.colorSpace,G=E.format,q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==Rr&&B!==bi&&(Jt.getTransfer(B)===ae?(G!==Rn||q!==bn)&&Lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",B)),x}function le(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=O,this.getTextureUnits=P,this.setTextureUnits=z,this.setTexture2D=nt,this.setTexture2DArray=X,this.setTexture3D=Q,this.setTextureCube=et,this.rebindTextures=ee,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=gn,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Le,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Pv(i,t){function e(n,s=bi){let r,a=Jt.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===Ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gh)return i.BYTE;if(n===xh)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===Jo)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===yh)return i.ALPHA;if(n===Mh)return i.RGB;if(n===Rn)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===qi)return i.DEPTH_STENCIL;if(n===Qo)return i.RED;if(n===tl)return i.RED_INTEGER;if(n===Yi)return i.RG;if(n===el)return i.RG_INTEGER;if(n===nl)return i.RGBA_INTEGER;if(n===ra||n===aa||n===oa||n===la)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===il||n===sl||n===rl||n===al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ol||n===ll||n===cl||n===hl||n===ul||n===ca||n===fl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ol||n===ll)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hl)return r.COMPRESSED_R11_EAC;if(n===ul)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ca)return r.COMPRESSED_RG11_EAC;if(n===fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dl||n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml||n===Sl||n===bl||n===wl||n===Tl||n===Al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ml)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_l)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ml)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Al)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===El||n===Cl||n===Rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===El)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pl||n===Il||n===ha||n===Ll)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lv=`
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

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Zr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Mn({vertexShader:Iv,fragmentShader:Lv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hh=class extends ti{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,u=null,f=null,d=null,g=null,y=typeof XRWebGLBinding<"u",m=new Gh,p={},M=e.getContextAttributes(),b=null,v=null,w=[],T=[],C=new Nt,_=null,A=null,R=new Ue;R.viewport=new Ae;let I=new Ue;I.viewport=new Ae;let L=[R,I],O=new qo,P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let j=w[Z];return j===void 0&&(j=new Xs,w[Z]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Z){let j=w[Z];return j===void 0&&(j=new Xs,w[Z]=j),j.getGripSpace()},this.getHand=function(Z){let j=w[Z];return j===void 0&&(j=new Xs,w[Z]=j),j.getHandSpace()};function Y(Z){let j=T.indexOf(Z.inputSource);if(j===-1)return;let vt=w[j];vt!==void 0&&(vt.update(Z.inputSource,Z.frame,c||a),vt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function W(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",nt);for(let Z=0;Z<w.length;Z++){let j=T[Z];j!==null&&(T[Z]=null,w[Z].disconnect(j))}P=null,z=null,m.reset();for(let Z in p)delete p[Z];if(t.setRenderTarget(b),d=null,f=null,u=null,s=null,v=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(C.width,C.height,!1),A!==null){let Z=A.camera;Z.fov=A.fov,Z.zoom=A.zoom,Z.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){l=Z,n.isPresenting===!0&&Lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",W),s.addEventListener("inputsourceschange",nt),M.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(C),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Ot=null,xt=null;M.depth&&(xt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=M.stencil?qi:Qn,Ot=M.stencil?nr:kn);let Xt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Xt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new on(f.textureWidth,f.textureHeight,{format:Rn,type:bn,depthTexture:new zi(f.textureWidth,f.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let vt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new on(d.framebufferWidth,d.framebufferHeight,{format:Rn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(Z){for(let j=0;j<Z.removed.length;j++){let vt=Z.removed[j],Ot=T.indexOf(vt);Ot>=0&&(T[Ot]=null,w[Ot].disconnect(vt))}for(let j=0;j<Z.added.length;j++){let vt=Z.added[j],Ot=T.indexOf(vt);if(Ot===-1){for(let Xt=0;Xt<w.length;Xt++)if(Xt>=T.length){T.push(vt),Ot=Xt;break}else if(T[Xt]===null){T[Xt]=vt,Ot=Xt;break}if(Ot===-1)break}let xt=w[Ot];xt&&xt.connect(vt)}}let X=new F,Q=new F;function et(Z,j,vt){X.setFromMatrixPosition(j.matrixWorld),Q.setFromMatrixPosition(vt.matrixWorld);let Ot=X.distanceTo(Q),xt=j.projectionMatrix.elements,Xt=vt.projectionMatrix.elements,Be=xt[14]/(xt[10]-1),Yt=xt[14]/(xt[10]+1),ee=(xt[9]+1)/xt[5],xe=(xt[9]-1)/xt[5],$t=(xt[8]-1)/xt[0],be=(Xt[8]+1)/Xt[0],We=Be*$t,gn=Be*be,Te=Ot/(-$t+be),Le=Te*-$t;if(j.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Le),Z.translateZ(Te),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),xt[10]===-1)Z.projectionMatrix.copy(j.projectionMatrix),Z.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let U=Be+Te,en=Yt+Te,le=We-Le,E=gn+(Ot-Le),x=ee*Yt/en*U,B=xe*Yt/en*U;Z.projectionMatrix.makePerspective(le,E,x,B,U,en),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Pt(Z,j){j===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(j.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let j=Z.near,vt=Z.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),O.near=I.near=R.near=j,O.far=I.far=R.far=vt,(P!==O.near||z!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),P=O.near,z=O.far),O.layers.mask=Z.layers.mask|6,R.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;let Ot=Z.parent,xt=O.cameras;Pt(O,Ot);for(let Xt=0;Xt<xt.length;Xt++)Pt(xt[Xt],Ot);xt.length===2?et(O,R,I):O.projectionMatrix.copy(R.projectionMatrix),A===null&&Z.isPerspectiveCamera&&(A={camera:Z,fov:Z.fov,zoom:Z.zoom}),Ct(Z,O,Ot)};function Ct(Z,j,vt){vt===null?Z.matrix.copy(j.matrixWorld):(Z.matrix.copy(vt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(j.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(j.projectionMatrix),Z.projectionMatrixInverse.copy(j.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=So*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return o},this.setFoveation=function(Z){o=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Z){return p[Z]};let ge=null;function jt(Z,j){if(h=j.getViewerPose(c||a),g=j,h!==null){let vt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Ot=!1;vt.length!==O.cameras.length&&(O.cameras.length=0,Ot=!0);for(let Yt=0;Yt<vt.length;Yt++){let ee=vt[Yt],xe=null;if(d!==null)xe=d.getViewport(ee);else{let be=u.getViewSubImage(f,ee);xe=be.viewport,Yt===0&&(t.setRenderTargetTextures(v,be.colorTexture,be.depthStencilTexture),t.setRenderTarget(v))}let $t=L[Yt];$t===void 0&&($t=new Ue,$t.layers.enable(Yt),$t.viewport=new Ae,L[Yt]=$t),$t.matrix.fromArray(ee.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(ee.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(xe.x,xe.y,xe.width,xe.height),Yt===0&&(O.matrix.copy($t.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ot===!0&&O.cameras.push($t)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Yt=u.getDepthInformation(vt[0]);Yt&&Yt.isValid&&Yt.texture&&m.init(Yt,s.renderState)}if(xt&&xt.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let Yt=0;Yt<vt.length;Yt++){let ee=vt[Yt].camera;if(ee){let xe=p[ee];xe||(xe=new Zr,p[ee]=xe);let $t=u.getCameraImage(ee);xe.sourceTexture=$t}}}}for(let vt=0;vt<w.length;vt++){let Ot=T[vt],xt=w[vt];Ot!==null&&xt!==void 0&&xt.update(Ot,j,c||a)}ge&&ge(Z,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let ne=new Ed;ne.setAnimationLoop(jt),this.setAnimationLoop=function(Z){ge=Z},this.dispose=function(){}}},Dv=new ie,Dd=new Ut;Dd.set(-1,0,0,0,1,0,0,0,1);function Nv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Th(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,b,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&l(m,p)):p.isPointsMaterial?o(m,p,M,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),b=M.envMap,v=M.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Dv.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Dd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function l(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function o(m,p,M,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Uv(i,t,e,n){let s={},r={},a=[],l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function o(v,w){let T=w.program;n.uniformBlockBinding(v,T)}function c(v,w){let T=s[v.id];T===void 0&&(m(v),T=h(v),s[v.id]=T,v.addEventListener("dispose",M));let C=w.program;n.updateUBOMapping(v,C);let _=t.render.frame;r[v.id]!==_&&(f(v),r[v.id]=_)}function h(v){let w=u();v.__bindingPointIndex=w;let T=i.createBuffer(),C=v.__size,_=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,C,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,T),T}function u(){for(let v=0;v<l;v++)if(a.indexOf(v)===-1)return a.push(v),v;return Dt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let w=s[v.id],T=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let _=0,A=T.length;_<A;_++){let R=T[_];if(Array.isArray(R))for(let I=0,L=R.length;I<L;I++)d(R[I],_,I,C);else d(R,_,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,w,T,C){if(y(v,w,T,C)===!0){let _=v.__offset,A=v.value;if(Array.isArray(A)){let R=0;for(let I=0;I<A.length;I++){let L=A[I],O=p(L);g(L,v.__data,R),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(R+=O.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(A,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,v.__data)}}function g(v,w,T){typeof v=="number"||typeof v=="boolean"?w[0]=v:v.isMatrix3?(w[0]=v.elements[0],w[1]=v.elements[1],w[2]=v.elements[2],w[3]=0,w[4]=v.elements[3],w[5]=v.elements[4],w[6]=v.elements[5],w[7]=0,w[8]=v.elements[6],w[9]=v.elements[7],w[10]=v.elements[8],w[11]=0):ArrayBuffer.isView(v)?w.set(new v.constructor(v.buffer,v.byteOffset,w.length)):v.toArray(w,T)}function y(v,w,T,C){let _=v.value,A=w+"_"+T;if(C[A]===void 0)return typeof _=="number"||typeof _=="boolean"?C[A]=_:ArrayBuffer.isView(_)?C[A]=_.slice():C[A]=_.clone(),!0;{let R=C[A];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return C[A]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function m(v){let w=v.uniforms,T=0,C=16;for(let A=0,R=w.length;A<R;A++){let I=Array.isArray(w[A])?w[A]:[w[A]];for(let L=0,O=I.length;L<O;L++){let P=I[L],z=Array.isArray(P.value)?P.value:[P.value];for(let Y=0,W=z.length;Y<W;Y++){let nt=z[Y],X=p(nt),Q=T%C,et=Q%X.boundary,Pt=Q+et;T+=et,Pt!==0&&C-Pt<X.storage&&(T+=C-Pt),P.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=T,T+=X.storage}}}let _=T%C;return _>0&&(T+=C-_),v.__size=T,v.__cache={},this}function p(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?Lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):Lt("WebGLRenderer: Unsupported uniform value type.",v),w}function M(v){let w=v.target;w.removeEventListener("dispose",M);let T=a.indexOf(w.__bindingPointIndex);a.splice(T,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function b(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:o,update:c,dispose:b}}var Fv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function Ov(){return li===null&&(li=new kr(Fv,16,16,Yi,Vn),li.name="DFG_LUT",li.minFilter=Je,li.magFilter=Je,li.wrapS=jn,li.wrapT=jn,li.generateMipmaps=!1,li.needsUpdate=!0),li}var zl=class{constructor(t={}){let{canvas:e=Kf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=bn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=d,m=new Set([nl,el,tl]),p=new Set([bn,kn,er,nr,Ko,jo]),M=new Uint32Array(4),b=new Int32Array(4),v=new F,w=null,T=null,C=[],_=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,L=null,O=null,P=null,z=null;this._outputColorSpace=ze;let Y=0,W=0,nt=null,X=-1,Q=null,et=new Ae,Pt=new Ae,Ct=null,ge=new Vt(0),jt=0,ne=e.width,Z=e.height,j=1,vt=null,Ot=null,xt=new Ae(0,0,ne,Z),Xt=new Ae(0,0,ne,Z),Be=!1,Yt=new Hr,ee=!1,xe=!1,$t=new ie,be=new F,We=new Ae,gn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Le(){return nt===null?j:1}let U=n;function en(S,D){return e.getContext(S,D)}let le,E,x,B,G,q,it,st,$,K,rt,At,ht,at,Et,It,kt,N,ot,J,lt,pt,tt;try{let S={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",_e,!1),e.addEventListener("webglcontextrestored",se,!1),e.addEventListener("webglcontextcreationerror",Ln,!1),U===null){let D="webgl2";if(U=en(D,S),U===null)throw en(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Rt()}catch(S){throw e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Ln,!1),Dt("WebGLRenderer: "+S.message),S}function Rt(){le=new Wx(U),le.init(),lt=new Pv(U,le),E=new Nx(U,le,t,lt),x=new Cv(U,le),E.reversedDepthBuffer&&f&&x.buffers.depth.setReversed(!0),O=U.createFramebuffer(),P=U.createFramebuffer(),z=U.createFramebuffer(),B=new Yx(U),G=new pv,q=new Rv(U,le,x,G,E,lt,B),it=new Hx(R),st=new $m(U),pt=new Lx(U,st),$=new Xx(U,st,B,pt),K=new $x(U,$,st,pt,B),N=new Zx(U,E,q),Et=new Ux(G),rt=new dv(R,it,le,E,pt,Et),At=new Nv(R,G),ht=new gv,at=new Sv(le),kt=new Ix(R,it,x,K,g,o),It=new Ev(R,K,E),tt=new Uv(U,B,E,x),ot=new Dx(U,le,B),J=new qx(U,le,B),B.programs=rt.programs,R.capabilities=E,R.extensions=le,R.properties=G,R.renderLists=ht,R.shadowMap=It,R.state=x,R.info=B}y!==bn&&(A=new Kx(y,e.width,e.height,l,s,r));let wt=new Hh(R,U);this.xr=wt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=le.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=le.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(S){S!==void 0&&(j=S,this.setSize(ne,Z,!1))},this.getSize=function(S){return S.set(ne,Z)},this.setSize=function(S,D,H=!0){if(wt.isPresenting){Lt("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=S,Z=D,e.width=Math.floor(S*j),e.height=Math.floor(D*j),H===!0&&(e.style.width=S+"px",e.style.height=D+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(ne*j,Z*j).floor()},this.setDrawingBufferSize=function(S,D,H){ne=S,Z=D,j=H,e.width=Math.floor(S*H),e.height=Math.floor(D*H),this.setViewport(0,0,S,D)},this.setEffects=function(S){if(y===bn){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let D=0;D<S.length;D++)if(S[D].isOutputPass===!0){Lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(et)},this.getViewport=function(S){return S.copy(xt)},this.setViewport=function(S,D,H,k){S.isVector4?xt.set(S.x,S.y,S.z,S.w):xt.set(S,D,H,k),x.viewport(et.copy(xt).multiplyScalar(j).round())},this.getScissor=function(S){return S.copy(Xt)},this.setScissor=function(S,D,H,k){S.isVector4?Xt.set(S.x,S.y,S.z,S.w):Xt.set(S,D,H,k),x.scissor(Pt.copy(Xt).multiplyScalar(j).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(S){x.setScissorTest(Be=S)},this.setOpaqueSort=function(S){vt=S},this.setTransparentSort=function(S){Ot=S},this.getClearColor=function(S){return S.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(S=!0,D=!0,H=!0){let k=0;if(S){let V=!1;if(nt!==null){let dt=nt.texture.format;V=m.has(dt)}if(V){let dt=nt.texture.type,_t=p.has(dt),ft=kt.getClearColor(),St=kt.getClearAlpha(),Tt=ft.r,Gt=ft.g,Zt=ft.b;_t?(M[0]=Tt,M[1]=Gt,M[2]=Zt,M[3]=St,U.clearBufferuiv(U.COLOR,0,M)):(b[0]=Tt,b[1]=Gt,b[2]=Zt,b[3]=St,U.clearBufferiv(U.COLOR,0,b))}else k|=U.COLOR_BUFFER_BIT}D&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),L=S},this.dispose=function(){e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Ln,!1),kt.dispose(),ht.dispose(),at.dispose(),G.dispose(),it.dispose(),K.dispose(),pt.dispose(),tt.dispose(),rt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",Lu),wt.removeEventListener("sessionend",Du),Qi.stop()};function _e(S){S.preventDefault(),Lr("WebGLRenderer: Context Lost."),I=!0}function se(){Lr("WebGLRenderer: Context Restored."),I=!1;let S=B.autoReset,D=It.enabled,H=It.autoUpdate,k=It.needsUpdate,V=It.type;Rt(),B.autoReset=S,It.enabled=D,It.autoUpdate=H,It.needsUpdate=k,It.type=V}function Ln(S){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Zn(S){let D=S.target;D.removeEventListener("dispose",Zn),rm(D)}function rm(S){am(S),G.remove(S)}function am(S){let D=G.get(S).programs;D!==void 0&&(D.forEach(function(H){rt.releaseProgram(H)}),S.isShaderMaterial&&rt.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,H,k,V,dt){D===null&&(D=gn);let _t=V.isMesh&&V.matrixWorld.determinantAffine()<0,ft=cm(S,D,H,k,V);x.setMaterial(k,_t);let St=H.index,Tt=1;if(k.wireframe===!0){if(St=$.getWireframeAttribute(H),St===void 0)return;Tt=2}let Gt=H.drawRange,Zt=H.attributes.position,bt=Gt.start*Tt,re=(Gt.start+Gt.count)*Tt;dt!==null&&(bt=Math.max(bt,dt.start*Tt),re=Math.min(re,(dt.start+dt.count)*Tt)),St!==null?(bt=Math.max(bt,0),re=Math.min(re,St.count)):Zt!=null&&(bt=Math.max(bt,0),re=Math.min(re,Zt.count));let De=re-bt;if(De<0||De===1/0)return;pt.setup(V,k,ft,H,St);let ye,pe=ot;if(St!==null&&(ye=st.get(St),pe=J,pe.setIndex(ye)),V.isMesh)k.wireframe===!0?(x.setLineWidth(k.wireframeLinewidth*Le()),pe.setMode(U.LINES)):pe.setMode(U.TRIANGLES);else if(V.isLine){let nn=k.linewidth;nn===void 0&&(nn=1),x.setLineWidth(nn*Le()),V.isLineSegments?pe.setMode(U.LINES):V.isLineLoop?pe.setMode(U.LINE_LOOP):pe.setMode(U.LINE_STRIP)}else V.isPoints?pe.setMode(U.POINTS):V.isSprite&&pe.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(le.get("WEBGL_multi_draw"))pe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let nn=V._multiDrawStarts,gt=V._multiDrawCounts,un=V._multiDrawCount,te=St?st.get(St).bytesPerElement:1,An=G.get(k).currentProgram.getUniforms();for(let $n=0;$n<un;$n++)An.setValue(U,"_gl_DrawID",$n),pe.render(nn[$n]/te,gt[$n])}else if(V.isInstancedMesh)pe.renderInstances(bt,De,V.count);else if(H.isInstancedBufferGeometry){let nn=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,gt=Math.min(H.instanceCount,nn);pe.renderInstances(bt,De,gt)}else pe.render(bt,De)};function Iu(S,D,H,k){L!==null&&S.isNodeMaterial&&L.setObject(k,S),ee===!0&&Et.setState(S,H,!1),S.transparent===!0&&S.side===ke&&S.forceSinglePass===!1?(S.side=Ke,S.needsUpdate=!0,Fa(S,D,k),S.side=Hi,S.needsUpdate=!0,Fa(S,D,k),S.side=ke):Fa(S,D,k)}this.compile=function(S,D,H=null){H===null&&(H=S),L!==null&&L.renderStart(S,D,H),T=at.get(H),T.init(D),_.push(T),H.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),S!==H&&S.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),L!==null&&L.updateLights(T.state.lightsArray),xe=this.localClippingEnabled,ee=Et.init(this.clippingPlanes,xe),ee===!0&&Et.setGlobalState(this.clippingPlanes,D),L!==null&&It.render(T.state.shadowsArray,H,D);let k=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let dt=V.material;if(dt)if(Array.isArray(dt))for(let _t=0;_t<dt.length;_t++){let ft=dt[_t];Iu(ft,H,D,V),k.add(ft)}else Iu(dt,H,D,V),k.add(dt)}),T=_.pop(),L!==null&&L.renderEnd(),k},this.compileAsync=function(S,D,H=null){let k=this.compile(S,D,H);return new Promise(V=>{function dt(){if(k.forEach(function(_t){let St=G.get(_t).currentProgram;(St===void 0||St.isReady())&&k.delete(_t)}),k.size===0){V(S);return}setTimeout(dt,10)}le.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let bc=null;function om(S){bc&&bc(S)}function Lu(){Qi.stop()}function Du(){Qi.start()}let Qi=new Ed;Qi.setAnimationLoop(om),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(S){bc=S,wt.setAnimationLoop(S),S===null?Qi.stop():Qi.start()},wt.addEventListener("sessionstart",Lu),wt.addEventListener("sessionend",Du),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(S,D);let H=wt.enabled===!0&&wt.isPresenting===!0,k=A!==null&&(nt===null||H)&&A.begin(R,nt);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(D),D=wt.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,D,nt),T=at.get(S,_.length),T.init(D),T.state.textureUnits=q.getTextureUnits(),_.push(T),$t.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Yt.setFromProjectionMatrix($t,On,D.reversedDepth),xe=this.localClippingEnabled,ee=Et.init(this.clippingPlanes,xe),w=ht.get(S,C.length),w.init(),C.push(w),wt.enabled===!0&&wt.isPresenting===!0){let _t=R.xr.getDepthSensingMesh();_t!==null&&wc(_t,D,-1/0,R.sortObjects)}wc(S,D,0,R.sortObjects),w.finish(),L!==null&&L.updateLights(T.state.lightsArray),R.sortObjects===!0&&w.sort(vt,Ot),Te=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,Te&&kt.addToRenderList(w,S),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ee===!0&&Et.beginShadows();let V=T.state.shadowsArray;if(It.render(V,S,D),ee===!0&&Et.endShadows(),(k&&A.hasRenderPass())===!1){let _t=w.opaque,ft=w.transmissive;if(T.setupLights(),D.isArrayCamera){let St=D.cameras;if(ft.length>0)for(let Tt=0,Gt=St.length;Tt<Gt;Tt++){let Zt=St[Tt];Uu(_t,ft,S,Zt)}Te&&kt.render(S);for(let Tt=0,Gt=St.length;Tt<Gt;Tt++){let Zt=St[Tt];Nu(w,S,Zt,Zt.viewport)}}else ft.length>0&&Uu(_t,ft,S,D),Te&&kt.render(S),Nu(w,S,D)}nt!==null&&W===0&&(q.updateMultisampleRenderTarget(nt),q.updateRenderTargetMipmap(nt)),k&&A.end(R),S.isScene===!0&&S.onAfterRender(R,S,D),pt.resetDefaultState(),X=-1,Q=null,_.pop(),_.length>0?(T=_[_.length-1],q.setTextureUnits(T.state.textureUnits),ee===!0&&Et.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,C.pop(),C.length>0?w=C[C.length-1]:w=null,L!==null&&L.renderEnd()};function wc(S,D,H,k){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)H=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLightProbeGrid)T.pushLightProbeGrid(S);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||S.intersectsFrustum(Yt)){k&&We.setFromMatrixPosition(S.matrixWorld).applyMatrix4($t);let _t=K.update(S),ft=S.material;ft.visible&&w.push(S,_t,ft,H,We.z,null,D)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||S.intersectsFrustum(Yt))){let _t=K.update(S),ft=S.material;if(k&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),We.copy(S.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),We.copy(_t.boundingSphere.center)),We.applyMatrix4(S.matrixWorld).applyMatrix4($t)),Array.isArray(ft)){let St=_t.groups;for(let Tt=0,Gt=St.length;Tt<Gt;Tt++){let Zt=St[Tt],bt=ft[Zt.materialIndex];bt&&bt.visible&&w.push(S,_t,bt,H,We.z,Zt,D)}}else ft.visible&&w.push(S,_t,ft,H,We.z,null,D)}}let dt=S.children;for(let _t=0,ft=dt.length;_t<ft;_t++)wc(dt[_t],D,H,k)}function Nu(S,D,H,k){let{opaque:V,transmissive:dt,transparent:_t}=S;T.setupLightsView(H),ee===!0&&Et.setGlobalState(R.clippingPlanes,H),k&&x.viewport(et.copy(k)),V.length>0&&Ua(V,D,H),dt.length>0&&Ua(dt,D,H),_t.length>0&&Ua(_t,D,H),x.buffers.depth.setTest(!0),x.buffers.depth.setMask(!0),x.buffers.color.setMask(!0),x.setPolygonOffset(!1)}function Uu(S,D,H,k){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[k.id]===void 0){let bt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[k.id]=new on(1,1,{generateMipmaps:!0,type:bt?Vn:bn,minFilter:Xi,samples:Math.max(4,E.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}let dt=T.state.transmissionRenderTarget[k.id],_t=k.viewport||et;dt.setSize(_t.z*R.transmissionResolutionScale,_t.w*R.transmissionResolutionScale);let ft=R.getRenderTarget(),St=R.getActiveCubeFace(),Tt=R.getActiveMipmapLevel();R.setRenderTarget(dt),R.getClearColor(ge),jt=R.getClearAlpha(),jt<1&&R.setClearColor(16777215,.5),R.clear(),Te&&kt.render(H);let Gt=R.toneMapping;R.toneMapping=zn;let Zt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),T.setupLightsView(k),ee===!0&&Et.setGlobalState(R.clippingPlanes,k),Ua(S,H,k),q.updateMultisampleRenderTarget(dt),q.updateRenderTargetMipmap(dt),le.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let re=0,De=D.length;re<De;re++){let ye=D[re],{object:pe,geometry:nn,material:gt,group:un}=ye;if(gt.side===ke&&pe.layers.test(k.layers)){let te=gt.side;gt.side=Ke,gt.needsUpdate=!0,Fu(pe,H,k,nn,gt,un),gt.side=te,gt.needsUpdate=!0,bt=!0}}bt===!0&&(q.updateMultisampleRenderTarget(dt),q.updateRenderTargetMipmap(dt))}R.setRenderTarget(ft,St,Tt),R.setClearColor(ge,jt),Zt!==void 0&&(k.viewport=Zt),R.toneMapping=Gt}function Ua(S,D,H){let k=D.isScene===!0?D.overrideMaterial:null;for(let V=0,dt=S.length;V<dt;V++){let _t=S[V],{object:ft,geometry:St,group:Tt}=_t,Gt=_t.material;Gt.allowOverride===!0&&k!==null&&(Gt=k),ft.layers.test(H.layers)&&Fu(ft,D,H,St,Gt,Tt)}}function Fu(S,D,H,k,V,dt){L!==null&&V.isNodeMaterial&&L.setObject(S,V),S.onBeforeRender(R,D,H,k,V,dt),S.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(R,D,H,k,S,dt),V.transparent===!0&&V.side===ke&&V.forceSinglePass===!1?(V.side=Ke,V.needsUpdate=!0,R.renderBufferDirect(H,D,k,V,S,dt),V.side=Hi,V.needsUpdate=!0,R.renderBufferDirect(H,D,k,V,S,dt),V.side=ke):R.renderBufferDirect(H,D,k,V,S,dt),S.onAfterRender(R,D,H,k,V,dt)}function Fa(S,D,H){D.isScene!==!0&&(D=gn);let k=G.get(S),V=T.state.lights,dt=T.state.shadowsArray,_t=V.state.version,ft=rt.getParameters(S,V.state,dt,D,H,T.state.lightProbeGridArray),St=rt.getProgramCacheKey(ft),Tt=k.programs;k.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,k.fog=D.fog;let Gt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;k.envMap=it.get(S.envMap||k.environment,Gt),k.envMapRotation=k.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,Tt===void 0&&(S.addEventListener("dispose",Zn),Tt=new Map,k.programs=Tt);let Zt=Tt.get(St);if(Zt!==void 0){if(k.currentProgram===Zt&&k.lightsStateVersion===_t)return Bu(S,ft),Zt}else ft.uniforms=rt.getUniforms(S),L!==null&&S.isNodeMaterial&&L.build(S,H,ft),S.onBeforeCompile(ft,R),Zt=rt.acquireProgram(ft,St),Tt.set(St,Zt),k.uniforms=ft.uniforms;let bt=k.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(bt.clippingPlanes=Et.uniform),Bu(S,ft),k.needsLights=um(S),k.lightsStateVersion=_t,k.needsLights&&(bt.ambientLightColor.value=V.state.ambient,bt.lightProbe.value=V.state.probe,bt.sunLights.value=V.state.sun,bt.sunLightShadows.value=V.state.sunShadow,bt.directionalLights.value=V.state.directional,bt.directionalLightShadows.value=V.state.directionalShadow,bt.spotLights.value=V.state.spot,bt.spotLightShadows.value=V.state.spotShadow,bt.rectAreaLights.value=V.state.rectArea,bt.ltc_1.value=V.state.rectAreaLTC1,bt.ltc_2.value=V.state.rectAreaLTC2,bt.pointLights.value=V.state.point,bt.pointLightShadows.value=V.state.pointShadow,bt.hemisphereLights.value=V.state.hemi,bt.sunShadowMatrix.value=V.state.sunShadowMatrix,bt.sunShadowCascade.value=V.state.sunShadowCascade,bt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,bt.spotLightMatrix.value=V.state.spotLightMatrix,bt.spotLightMap.value=V.state.spotLightMap,bt.pointShadowMatrix.value=V.state.pointShadowMatrix),k.lightProbeGrid=T.state.lightProbeGridArray.length>0,k.currentProgram=Zt,k.uniformsList=null,Zt}function Ou(S){if(S.uniformsList===null){let D=S.currentProgram.getUniforms();S.uniformsList=rr.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function Bu(S,D){let H=G.get(S);H.outputColorSpace=D.outputColorSpace,H.batching=D.batching,H.batchingColor=D.batchingColor,H.instancing=D.instancing,H.instancingColor=D.instancingColor,H.instancingMorph=D.instancingMorph,H.skinning=D.skinning,H.morphTargets=D.morphTargets,H.morphNormals=D.morphNormals,H.morphColors=D.morphColors,H.morphTargetsCount=D.morphTargetsCount,H.numClippingPlanes=D.numClippingPlanes,H.numIntersection=D.numClipIntersection,H.vertexAlphas=D.vertexAlphas,H.vertexTangents=D.vertexTangents,H.toneMapping=D.toneMapping}function lm(S,D){if(S.length===0)return null;if(S.length===1)return S[0].texture!==null?S[0]:null;v.setFromMatrixPosition(D.matrixWorld);for(let H=0,k=S.length;H<k;H++){let V=S[H];if(V.texture!==null&&V.boundingBox.containsPoint(v))return V}return null}function cm(S,D,H,k,V){D.isScene!==!0&&(D=gn),q.resetTextureUnits();let dt=D.fog,_t=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?D.environment:null,ft=nt===null?R.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Jt.workingColorSpace,St=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Tt=it.get(k.envMap||_t,St),Gt=k.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Zt=!!H.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),bt=!!H.morphAttributes.position,re=!!H.morphAttributes.normal,De=!!H.morphAttributes.color,ye=zn;k.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ye=R.toneMapping);let pe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,nn=pe!==void 0?pe.length:0,gt=G.get(k),un=T.state.lights;if(ee===!0&&(xe===!0||S!==Q)){let ve=S===Q&&k.id===X;Et.setState(k,S,ve)}let te=!1;k.version===gt.__version?(gt.needsLights&&gt.lightsStateVersion!==un.state.version||gt.outputColorSpace!==ft||V.isBatchedMesh&&gt.batching===!1||!V.isBatchedMesh&&gt.batching===!0||V.isBatchedMesh&&gt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&gt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&gt.instancing===!1||!V.isInstancedMesh&&gt.instancing===!0||V.isSkinnedMesh&&gt.skinning===!1||!V.isSkinnedMesh&&gt.skinning===!0||V.isInstancedMesh&&gt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&gt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&gt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&gt.instancingMorph===!1&&V.morphTexture!==null||gt.envMap!==Tt||k.fog===!0&&gt.fog!==dt||gt.numClippingPlanes!==void 0&&(gt.numClippingPlanes!==Et.numPlanes||gt.numIntersection!==Et.numIntersection)||gt.vertexAlphas!==Gt||gt.vertexTangents!==Zt||gt.morphTargets!==bt||gt.morphNormals!==re||gt.morphColors!==De||gt.toneMapping!==ye||gt.morphTargetsCount!==nn||!!gt.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(te=!0):(te=!0,gt.__version=k.version);let An=gt.currentProgram;te===!0&&(An=Fa(k,D,V),L&&k.isNodeMaterial&&L.onUpdateProgram(k,An,gt));let $n=!1,Pi=!1,xs=!1,he=An.getUniforms(),Ie=gt.uniforms;if(x.useProgram(An.program)&&($n=!0,Pi=!0,xs=!0),k.id!==X&&(X=k.id,Pi=!0),gt.needsLights){let ve=lm(T.state.lightProbeGridArray,V);gt.lightProbeGrid!==ve&&(gt.lightProbeGrid=ve,Pi=!0)}if($n||Q!==S){x.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),he.setValue(U,"projectionMatrix",S.projectionMatrix),he.setValue(U,"viewMatrix",S.matrixWorldInverse);let Li=he.map.cameraPosition;Li!==void 0&&Li.setValue(U,be.setFromMatrixPosition(S.matrixWorld)),E.logarithmicDepthBuffer&&he.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&he.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),Q!==S&&(Q=S,Pi=!0,xs=!0)}if(gt.needsLights&&(un.state.sunShadowMap.length>0&&he.setValue(U,"sunShadowMap",un.state.sunShadowMap,q),un.state.directionalShadowMap.length>0&&he.setValue(U,"directionalShadowMap",un.state.directionalShadowMap,q),un.state.spotShadowMap.length>0&&he.setValue(U,"spotShadowMap",un.state.spotShadowMap,q),un.state.pointShadowMap.length>0&&he.setValue(U,"pointShadowMap",un.state.pointShadowMap,q)),V.isSkinnedMesh){he.setOptional(U,V,"bindMatrix"),he.setOptional(U,V,"bindMatrixInverse");let ve=V.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),he.setValue(U,"boneTexture",ve.boneTexture,q))}V.isBatchedMesh&&(he.setOptional(U,V,"batchingTexture"),he.setValue(U,"batchingTexture",V._matricesTexture,q),he.setOptional(U,V,"batchingIdTexture"),he.setValue(U,"batchingIdTexture",V._indirectTexture,q),he.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&he.setValue(U,"batchingColorTexture",V._colorsTexture,q));let Ii=H.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&N.update(V,H,An),(Pi||gt.receiveShadow!==V.receiveShadow)&&(gt.receiveShadow=V.receiveShadow,he.setValue(U,"receiveShadow",V.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&D.environment!==null&&(Ie.envMapIntensity.value=D.environmentIntensity),Ie.dfgLUT!==void 0&&(Ie.dfgLUT.value=Ov()),Pi){if(he.setValue(U,"toneMappingExposure",R.toneMappingExposure),gt.needsLights&&hm(Ie,xs),dt&&k.fog===!0&&At.refreshFogUniforms(Ie,dt),At.refreshMaterialUniforms(Ie,k,j,Z,T.state.transmissionRenderTarget[S.id]),gt.needsLights&&gt.lightProbeGrid){let ve=gt.lightProbeGrid;Ie.probesSH.value=ve.texture,Ie.probesMin.value.copy(ve.boundingBox.min),Ie.probesMax.value.copy(ve.boundingBox.max),Ie.probesResolution.value.copy(ve.resolution)}rr.upload(U,Ou(gt),Ie,q)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(rr.upload(U,Ou(gt),Ie,q),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&he.setValue(U,"center",V.center),he.setValue(U,"modelViewMatrix",V.modelViewMatrix),he.setValue(U,"normalMatrix",V.normalMatrix),he.setValue(U,"modelMatrix",V.matrixWorld),k.uniformsGroups!==void 0){let ve=k.uniformsGroups;for(let Li=0,_s=ve.length;Li<_s;Li++){let ku=ve[Li];tt.update(ku,An),tt.bind(ku,An)}}return An}function hm(S,D){S.ambientLightColor.needsUpdate=D,S.lightProbe.needsUpdate=D,S.sunLights.needsUpdate=D,S.sunLightShadows.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function um(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(S,D,H){let k=G.get(S);k.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),G.get(S.texture).__webglTexture=D,G.get(S.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:H,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,D){let H=G.get(S);H.__webglFramebuffer=D,H.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,H=0){nt=S,Y=D,W=H;let k=null,V=!1,dt=!1;if(S){let ft=G.get(S);if(ft.__useDefaultFramebuffer!==void 0){x.bindFramebuffer(U.FRAMEBUFFER,ft.__webglFramebuffer),et.copy(S.viewport),Pt.copy(S.scissor),Ct=S.scissorTest,x.viewport(et),x.scissor(Pt),x.setScissorTest(Ct),X=-1;return}else if(ft.__webglFramebuffer===void 0)q.setupRenderTarget(S);else if(ft.__hasExternalTextures)q.rebindTextures(S,G.get(S.texture).__webglTexture,G.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Gt=S.depthTexture;if(ft.__boundDepthTexture!==Gt){if(Gt!==null&&G.has(Gt)&&(S.width!==Gt.image.width||S.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(S)}}let St=S.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(dt=!0);let Tt=G.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Tt[D])?k=Tt[D][H]:k=Tt[D],V=!0):S.samples>0&&q.useMultisampledRTT(S)===!1?k=G.get(S).__webglMultisampledFramebuffer:Array.isArray(Tt)?k=Tt[H]:k=Tt,et.copy(S.viewport),Pt.copy(S.scissor),Ct=S.scissorTest}else et.copy(xt).multiplyScalar(j).floor(),Pt.copy(Xt).multiplyScalar(j).floor(),Ct=Be;if(H!==0&&(k=O),x.bindFramebuffer(U.FRAMEBUFFER,k)&&x.drawBuffers(S,k),x.viewport(et),x.scissor(Pt),x.setScissorTest(Ct),V){let ft=G.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,ft.__webglTexture,H)}else if(dt){let ft=D;for(let St=0;St<S.textures.length;St++){let Tt=G.get(S.textures[St]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+St,Tt.__webglTexture,H,ft)}}else if(S!==null&&H!==0){let ft=G.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ft.__webglTexture,H)}X=-1};function zu(S){let D=G.get(S);return(D.__readFormat!==S.format||D.__readType!==S.type)&&(D.__readFormat=S.format,D.__readType=S.type,D.__formatReadable=E.textureFormatReadable(S.format),D.__typeReadable=E.textureTypeReadable(S.type)),D}this.readRenderTargetPixels=function(S,D,H,k,V,dt,_t,ft=0){if(!(S&&S.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=G.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&_t!==void 0&&(St=St[_t]),St){x.bindFramebuffer(U.FRAMEBUFFER,St);try{let Tt=S.textures[ft],Gt=Tt.format,Zt=Tt.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ft);let bt=zu(Tt);if(bt.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-k&&H>=0&&H<=S.height-V&&U.readPixels(D,H,k,V,lt.convert(Gt),lt.convert(Zt),dt)}finally{let Tt=nt!==null?G.get(nt).__webglFramebuffer:null;x.bindFramebuffer(U.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(S,D,H,k,V,dt,_t,ft=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=G.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&_t!==void 0&&(St=St[_t]),St)if(D>=0&&D<=S.width-k&&H>=0&&H<=S.height-V){x.bindFramebuffer(U.FRAMEBUFFER,St);let Tt=S.textures[ft],Gt=Tt.format,Zt=Tt.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ft);let bt=zu(Tt);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,re),U.bufferData(U.PIXEL_PACK_BUFFER,dt.byteLength,U.STREAM_READ),U.readPixels(D,H,k,V,lt.convert(Gt),lt.convert(Zt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let De=nt!==null?G.get(nt).__webglFramebuffer:null;x.bindFramebuffer(U.FRAMEBUFFER,De);let ye=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Qf(U,ye,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,re),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,dt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(re),U.deleteSync(ye),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,D=null,H=0){let k=Math.pow(2,-H),V=Math.floor(S.image.width*k),dt=Math.floor(S.image.height*k),_t=D!==null?D.x:0,ft=D!==null?D.y:0;q.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,H,0,0,_t,ft,V,dt),x.unbindTexture()},this.copyTextureToTexture=function(S,D,H=null,k=null,V=0,dt=0){let _t,ft,St,Tt,Gt,Zt,bt,re,De,ye=S.isCompressedTexture?S.mipmaps[dt]:S.image;if(H!==null)_t=H.max.x-H.min.x,ft=H.max.y-H.min.y,St=H.isBox3?H.max.z-H.min.z:1,Tt=H.min.x,Gt=H.min.y,Zt=H.isBox3?H.min.z:0;else{let Ie=Math.pow(2,-V);_t=Math.floor(ye.width*Ie),ft=Math.floor(ye.height*Ie),S.isDataArrayTexture?St=ye.depth:S.isData3DTexture?St=Math.floor(ye.depth*Ie):St=1,Tt=0,Gt=0,Zt=0}k!==null?(bt=k.x,re=k.y,De=k.z):(bt=0,re=0,De=0);let pe=lt.convert(D.format),nn=lt.convert(D.type),gt;D.isData3DTexture?(q.setTexture3D(D,0),gt=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(q.setTexture2DArray(D,0),gt=U.TEXTURE_2D_ARRAY):(q.setTexture2D(D,0),gt=U.TEXTURE_2D),x.activeTexture(U.TEXTURE0),x.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),x.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),x.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let un=x.getParameter(U.UNPACK_ROW_LENGTH),te=x.getParameter(U.UNPACK_IMAGE_HEIGHT),An=x.getParameter(U.UNPACK_SKIP_PIXELS),$n=x.getParameter(U.UNPACK_SKIP_ROWS),Pi=x.getParameter(U.UNPACK_SKIP_IMAGES);x.pixelStorei(U.UNPACK_ROW_LENGTH,ye.width),x.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ye.height),x.pixelStorei(U.UNPACK_SKIP_PIXELS,Tt),x.pixelStorei(U.UNPACK_SKIP_ROWS,Gt),x.pixelStorei(U.UNPACK_SKIP_IMAGES,Zt);let xs=S.isDataArrayTexture||S.isData3DTexture,he=D.isDataArrayTexture||D.isData3DTexture;if(S.isDepthTexture){let Ie=G.get(S),Ii=G.get(D),ve=G.get(Ie.__renderTarget),Li=G.get(Ii.__renderTarget);x.bindFramebuffer(U.READ_FRAMEBUFFER,ve.__webglFramebuffer),x.bindFramebuffer(U.DRAW_FRAMEBUFFER,Li.__webglFramebuffer);for(let _s=0;_s<St;_s++)xs&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,G.get(S).__webglTexture,V,Zt+_s),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,G.get(D).__webglTexture,dt,De+_s)),U.blitFramebuffer(Tt,Gt,_t,ft,bt,re,_t,ft,U.DEPTH_BUFFER_BIT,U.NEAREST);x.bindFramebuffer(U.READ_FRAMEBUFFER,null),x.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||G.has(S)){let Ie=G.get(S),Ii=G.get(D);x.bindFramebuffer(U.READ_FRAMEBUFFER,P),x.bindFramebuffer(U.DRAW_FRAMEBUFFER,z);for(let ve=0;ve<St;ve++)xs?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ie.__webglTexture,V,Zt+ve):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ie.__webglTexture,V),he?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ii.__webglTexture,dt,De+ve):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ii.__webglTexture,dt),V!==0?U.blitFramebuffer(Tt,Gt,_t,ft,bt,re,_t,ft,U.COLOR_BUFFER_BIT,U.NEAREST):he?U.copyTexSubImage3D(gt,dt,bt,re,De+ve,Tt,Gt,_t,ft):U.copyTexSubImage2D(gt,dt,bt,re,Tt,Gt,_t,ft);x.bindFramebuffer(U.READ_FRAMEBUFFER,null),x.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else he?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(gt,dt,bt,re,De,_t,ft,St,pe,nn,ye.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(gt,dt,bt,re,De,_t,ft,St,pe,ye.data):U.texSubImage3D(gt,dt,bt,re,De,_t,ft,St,pe,nn,ye):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,dt,bt,re,_t,ft,pe,nn,ye.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,dt,bt,re,ye.width,ye.height,pe,ye.data):U.texSubImage2D(U.TEXTURE_2D,dt,bt,re,_t,ft,pe,nn,ye);x.pixelStorei(U.UNPACK_ROW_LENGTH,un),x.pixelStorei(U.UNPACK_IMAGE_HEIGHT,te),x.pixelStorei(U.UNPACK_SKIP_PIXELS,An),x.pixelStorei(U.UNPACK_SKIP_ROWS,$n),x.pixelStorei(U.UNPACK_SKIP_IMAGES,Pi),dt===0&&D.generateMipmaps&&U.generateMipmap(gt),x.unbindTexture()},this.initRenderTarget=function(S){G.get(S).__webglFramebuffer===void 0&&q.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?q.setTextureCube(S,0):S.isData3DTexture?q.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?q.setTexture2DArray(S,0):q.setTexture2D(S,0),x.unbindTexture()},this.resetState=function(){Y=0,W=0,nt=null,x.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};function Nd(i){let t;return e=>e?(t??=i(),t):null}function Ud(i,t){if(!t){i.paused||i.pause();return}if(i.hasAttribute("src")||(i.src="./dustline.wav"),i.paused)try{i.play()?.catch(()=>{})}catch{}}var Ft=1516587,ce=4609115,Oe=16769972,_n=15947552,lr=7340018,Bv=new F(.72,1,.56).normalize(),Wh=new F,Fd=new F,Gl=new Vt,zv=new Ee({vertexColors:!0,side:ke,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),kv=new Zs({color:924708,transparent:!0,opacity:.85,depthWrite:!1}),Hl=i=>new F(...i),Vv=(i,t,e)=>[i,t,e],de=[-1,1];function Wl(i){let t=i|0;return()=>(t=Math.imul(1664525,t)+1013904223|0,(t>>>0)/4294967296)}var Ye=class{constructor(t=!0){this.points=[],this.colors=[],this.edges=[],this.lines=t}edge(t,e){this.lines&&this.edges.push(...t,...e)}face(t,e,n=null,s=!1){if(!n){let[u,f,d]=e;Wh.set(f[0]-u[0],f[1]-u[1],f[2]-u[2]),Fd.set(d[0]-u[0],d[1]-u[1],d[2]-u[2]),n=Wh.cross(Fd).normalize()}let r=n.dot(Bv),a=s?1:r<-.48?.23:r<-.05?.4:r<.23?.57:r<.54?.8:1;Gl.set(t);let l=s?0:1-a,o=Gl.r*a+.007*l,c=Gl.g*(a+.1*l)+.013*l,h=Gl.b*(a+.27*l)+.028*l;for(let u=1;u<e.length-1;u++)this.points.push(...e[0],...e[u],...e[u+1]),this.colors.push(o,c,h,o,c,h,o,c,h)}skin(t,e,{edge:n=this.lines,bright:s=!1,caps:r=!0,inner:a=!1}={}){let l=e[0].length;for(let o=0;o<e.length;o++){let c=e[o],h=e[o-1];for(let u=0;u<l;u++){let f=(u+1)%l;if(n&&(o===0||o===e.length-1)&&this.edge(c[u],c[f]),!h)continue;n&&this.edge(h[u],c[u]);let d=[h[u],h[f],c[f],c[u]];this.face(t,a?d.reverse():d,null,s)}}return r&&(this.face(t,e[0].slice().reverse(),null,s),this.face(t,e.at(-1),null,s)),this}hull(t,e,n){let s=e.map(([r,a,l,o,c,h])=>{let u=a-o/2,f=a+o/2,d=l+c/2,g=l-c/2,y=Math.min(h??Math.min(o,c)*.18,o*.48,c*.48);return[[u+y,g,r],[f-y,g,r],[f,g+y,r],[f,d-y,r],[f-y,d,r],[u+y,d,r],[u,d-y,r],[u,g+y,r]]});return this.skin(t,s,n)}slab(t,e,n,s,r,a,l,o=.025,c){return this.hull(t,[[s-l/2,e,n,r,a,o],[s+l/2,e,n,r,a,o]],c)}prism(t,e,n,s,r){let a=0;e.forEach(([o,c],h)=>{let[u,f]=e[(h+1)%e.length];a+=o*f-u*c});let l=a<0?e.slice().reverse():e;return this.skin(t,[n,s].map(o=>l.map(([c,h])=>[c,h,o])),r)}box(t,e,n,s,r,a,l,o=0,c=0,h=0,u){let f=o||c||h?new ni(o,c,h,"YXZ"):null,d=de.map(g=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([y,m])=>{let p=Wh.set(y*r*.5,m*a*.5,g*l*.5);return f&&p.applyEuler(f),Vv(p.x+e,p.y+n,p.z+s)}));return this.skin(t,d,u)}pipe(t,e,n,s,r=s,a=8,l={edge:!1}){let o=Hl(e),c=Hl(n),h=c.clone().sub(o).normalize(),u=Math.abs(h.y)>.98?Hl([1,0,0]):Hl([0,1,0]),f=h.clone().cross(u).normalize();u.crossVectors(f,h);let d=[o,c].map((g,y)=>Array.from({length:a},(m,p)=>{let M=(p+.5)*2*Math.PI/a,b=y?r:s;return g.clone().addScaledVector(u,Math.cos(M)*b).addScaledVector(f,Math.sin(M)*b).toArray()}));return this.skin(t,d,l)}build(){let t=new Fe,e=new we;e.setAttribute("position",new Qt(this.points,3)),e.setAttribute("color",new Qt(this.colors,3));let n=new fe(e,zv);if(t.add(n),this.edges.length){let s=new we;s.setAttribute("position",new Qt(this.edges,3));let r=new Wr(s,kv);r.renderOrder=1,t.add(r)}return t}};function Zi(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Yr(n);return s.colorSpace=ze,s.anisotropy=4,s}function Gn(i,t,e,n,s,r,a,l=0,o=0,c=0,h={}){let u=new Ee({map:t,transparent:!0,depthWrite:!1,...h}),f=new fe(new Bn(e,n),u);return f.position.set(s,r,a),f.rotation.set(l,o,c,"YXZ"),i.add(f),f}function Od(){return Zi(128,128,i=>{let t=i.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"#fff"),t.addColorStop(.22,"#ffffff9a"),t.addColorStop(.54,"#ffffff33"),t.addColorStop(1,"#ffffff00"),i.fillStyle=t,i.fillRect(0,0,128,128)})}function pa(i,t,e){let n=new zr(new qs({map:i,color:t,transparent:!0,opacity:.9,blending:na,depthWrite:!1}));return n.scale.setScalar(e),n}function Gv(i){let t=new jr().load("./canyon.webp");t.colorSpace=ze,t.wrapS=Vs;let e=new Jr(155,155,1280,128,1,!0),n=e.attributes.uv,s=e.attributes.position;for(let a=0;a<s.count;a++){let l=Math.atan2(s.getX(a),-s.getZ(a));n.setXY(a,.5+l/Math.PI*1.6,(n.getY(a)-.5)*1280/148+.5)}let r=new fe(e,new Ee({map:t,side:Ke,fog:!1,depthWrite:!1}));return r.position.y=37,r.renderOrder=-2,i.background=new Vt(31879),i.add(r),r}function hi(i,t,e,n,s,r,a,l=5){let o=9+Math.floor(t()*4),c=t()*.8,h=Array.from({length:o},(d,g)=>{let y=c+g*Math.PI*2/o,m=.82+t()*.29;return[Math.cos(y)*m,Math.sin(y)*m,t()]}),u=[9846578,12079671,13262905,14250563,14975819,16031067,16758115],f;for(let d=0;d<=l;d++){let g=d/l,y=r*(1+.44*(1-g)+t()*.12),m=h.map(([p,M,b])=>{let v=y*(1+t()*.044);return[e+v*p,n-a*(1-g)+b*r*.05,s+v*M]});if(f){let p=u[Math.min(u.length-2,Math.floor(3*g+t()*2))],M=m.map(([b,v,w])=>[e+(b-e)*1.023,v-.22,s+(w-s)*1.023]);i.skin(p,[f,M],{caps:!1,inner:!0}),i.skin(10043445,[M,m],{caps:!1,inner:!0})}f=m}i.face(16758122,f.reverse())}function Hv(i){let t=new Ye(!1),e=Wl(796);for(let s of de){for(let r=0;r<3;r++){let a=(24+r*14)*s,l=-21-r*13,o=5+r*4+e()*5,c=8+e()*3;hi(t,e,a,o,l,c,o+28,5);for(let h=0;h<7;h++){let u=(h%2?2:4)+e()*2.3;hi(t,e,a-s*c*(.15+e()*.68),o*(.28+e()*.6)-h*.78,l-5+e()*15,u,o+25,3)}}hi(t,e,s*16,-.4,-22,6.7,26),hi(t,e,s*22,2,4,7.3,33),hi(t,e,s*20,7,24,9.3,38);for(let r=0;r<7;r++)hi(t,e,s*(17+e()*3),-4-e()*3,-64+r*11,6+e()*3,24,3);for(let r=0;r<4;r++)hi(t,e,s*(25+e()*27),15+e()*12,5+r*13,15,48)}hi(t,e,4,-12,-48,13,30),hi(t,e,-14,-11,-60,10,30),hi(t,e,0,-2,6,10.5,25),t.box(15304275,0,-21,0,290,2,290);let n=[15834461,16098152,16234361,16032872,14123082];for(let s=0;s<120;s++){let r=(e()-.5)*29,a=6-e()*78;t.box(n[s%n.length],r,-19.8+e()*1.1,a,1+e()*8,1,1+e()*5,.04,e()*.6,.05)}i.add(t.build())}function Wv(){return Zi(1024,1024,(i,t,e)=>{let n=Wl(732),s=(r,a,l,o,c)=>{i.fillStyle=c,i.fillRect(r,a,l,o)};s(0,0,t,e,"#635452");for(let r=0;r<4;r++)for(let a=0;a<4;a++){let l=r*256,o=a*256;s(l+2,o+2,252,252,"#efc798"),s(l+4,o+6,250,248,["#c79d77","#c9a282","#c8a17c","#d1ad88"][(r*3+a*7)%4]),s(l+204,o+12,38,11,"#755947"),s(l+207,o+14,32,5,"#4e4341");for(let c of[12,240])for(let h of[12,240])s(l+c-1,o+h-1,6,7,"#e3bc92"),s(l+c-1,o+h-2,6,6,"#685649");for(let c=0;c<18;c++)s(l+15+n()*201,o+15+n()*223,n()*23+1,1,"#603a251f");if((r+a)%3===0)for(let c=0;c<6;c++)s(l+25+c*9,o+226,6,4,"#f9cf8f")}for(let r=0;r<17e3;r++)s(n()*t,n()*e,n()*3+1,n()*2+1,r%2?"#fff0c518":"#2e15121c")})}function Bd(i,t){return Zi(512,256,(e,n,s)=>{e.fillStyle="#1c2b30",e.fillRect(0,0,n,s),e.fillStyle=t,e.fillRect(0,0,20,s),e.fillStyle="#ffe0a9",e.font="900 178px Arial",e.fillText(i,40,188),e.fillStyle=t;for(let r=0;r<3;r++){e.beginPath();let a=302+r*49;e.moveTo(a,53),e.lineTo(a+38,53),e.lineTo(a-18,184),e.lineTo(a-56,184),e.closePath(),e.fill()}e.fillStyle="#ebcda4",e.fillRect(43,209,418,5)})}function Xv(i,t){let e=Wv();e.wrapS=e.wrapT=ks,e.repeat.set(2.8,2.65),Gn(i,e,14,15,0,.007,6.5,-Math.PI/2,0,0,{transparent:!1,depthWrite:!0}),t.box(ce,0,-.62,6.5,14.8,1.22,15.8);for(let n of de){t.box(5782577,n*5.96,.022,6.5,.61,.03,15),t.box(16755751,n*5.96,.046,6.5,.42,.024,15),t.box(Oe,n*5.38,.02,6.5,.135,.026,14.8);for(let s=0;s<22;s++)t.box(3484713,n*5.96,.068,-.65+s*.68,.48,.025,.28,0,n*.53);for(let s=0;s<11;s++){let r=-.42+s*1.4;t.box(Ft,n*6.68,.04,r,.52,.12,1.28);for(let a=0;a<7;a++)t.box(ce,n*6.68,.12,r-.51+a*.16,.44,.042,.065)}for(let s=0;s<7;s++){let r=s*2.35-.8;t.box(Ft,n*7,.48,r,.18,1,.22),t.box(_n,n*7,.91,r,.24,.32,.25),t.box(Oe,n*7,1.09,r,.25,.08,.26)}for(let s of[.56,1])t.pipe(s===1?_n:ce,[n*7,s,-.8],[n*7,s,13.33],.062);for(let s=0;s<11;s++){let r=s*1.33;t.box(16771779,n*2.75,.031,r,.14,.024,.73)}t.box(4080962,n*3.1,.03,2,.18,.03,5),t.box(16740393,n*3.1,.05,2,.12,.01,5);for(let s=0;s<3;s++)t.box(16772552,n*.58,.032,1.32+s*.74,1.34,.02,.26,0,-n*.51);for(let s of[-1,13.5]){t.box(Ft,n*5.2,.35,s,3.6,.76,.5),t.box(14052149,n*5.2,.55,s+.03,3.47,.36,.53),t.box(Oe,n*5.2,.79,s,3.63,.14,.54);for(let r=0;r<5;r++)t.box(Ft,n*(3.86+r*.55),.49,s+.305,.26,.46,.034,0,0,-n*.4)}}t.box(3749944,0,.04,-.62,8.5,.07,.8),t.box(16751910,0,.09,-.52,8.4,.036,.1);for(let n=-7;n<=7;n++)t.box(9470326,n*.46,.08,-.78,.39,.022,.26),n%4===0&&t.box(lr,n*.46,.1,-.78,.29,.02,.085,0,0,0,{bright:!0});return t.face(8613218,[[7,.028,-.42],[3.56,.028,2.57],[4.3,.028,7.9],[7,.028,9]],null,!0),e}function qv(i,t,e){let n=new Fe,s=new Ye(!1),r=[0,14186289,3311763,10436405][e],a=[null,"#ffae32","#60e9d3","#ff5d32"][e],l=t.clone();l.repeat.set(5,3.8),Gn(n,l,25,21,0,.007,-11.5,-Math.PI/2,0,0,{transparent:!1,depthWrite:!0}),s.box(ce,0,-.59,-11.5,25.1,1.155,21);for(let c of de){for(let h=0;h<16;h++)s.box(Oe,c*3.8,.025,-2-h*1.22,.095,.025,.59);s.box(r,c*4.04,.025,-11.5,.138,.02,20.5),s.box(Ft,c*11.96,.227,-11.52,.486,.45,20.8);for(let h=0;h<9;h++)s.box(_n,c*11.96,.46,-2.1-2.35*h,.47,.052,1.12);if(cr(s,c*8.6,0,-20.15,5.55,2.68,3.52,r),e!==2){let h=e===1?5.25:7.8;if(s.box(Ft,c*5.28,h/2,-20.1,1.4,h,2.57),s.box(r,c*5.28,h/2,-18.82,1.11,h-.2,.18),s.box(Oe,c*5.28,2.13,-18.68,1.03,.165,.13),s.box(ce,0,h,-20,12.45,.64,2.66),e===3){cr(s,c*8.54,2.68,-20.12,5.55,2.56,3.45,8739400),ma(s,c*5.29,h,-20,3.9);for(let u=0;u<4;u++)s.box(2373960,c*(.557+u*1.145),3.78,-21.62,1.08,7.52,.5)}s.box(16760404,c*3.74,h-.344,-19.04,1.03,.065,.29,0,0,0,{bright:!0})}else ma(s,c*4.92,0,-20,c>0?9:7.2),Xl(s,[c*4.92,5.53,-20],[c*11.85,3.42,-10],1.27),cr(s,c*2.4,0,-21,4.6,1.72,1.86,r)}let o=Bd("0"+e,a);return Gn(n,o,3.83,1.92,0,[0,5.36,1,6.91][e],-18.51,0,0,0,{transparent:!1,depthWrite:!0}),n.add(s.build()),i.add(n),n}function cr(i,t,e,n,s=3,r=2.2,a=2.5,l=_n){i.box(ce,t,e+r*.5,n,s,r,a),i.box(l,t,e+r*.52,n+.04,s*.94,r*.86,a);let o=n+a*.5;for(let c=0;c<8;c++){let h=t-s*.38+c*s*.109;i.box(Ft,h,e+r*.5,o+.054,s*.052,r*.66,.056),i.box(l,h+.026,e+r*.49,o+.09,s*.04,r*.646,.044)}for(let c of de)i.box(Oe,t+c*s*.444,e+r*.5,o+.081,.091,r*.92,.1),i.box(Ft,t,e+r*(.5+c*.44),o+.086,s*.94,.1,.14),i.box(Ft,t+c*s*.501,e+r*.54,n,.05,.2,a*.96),i.box(l,t+c*s*.501,e+r*.88,n,.05,.24,a*.96);i.box(Oe,t-s*.26,e+r*.69,o+.14,s*.21,r*.17,.026)}function ma(i,t,e,n,s){i.pipe(ce,[t,e,n],[t,e+s,n],.15,.078);for(let r=0;r<5;r++)i.pipe(r%2?_n:Oe,[t,e+s*(.1+r*.14),n],[t,e+s*(.24+r*.14),n],.19,.18);i.pipe(Ft,[t,e+s,n],[t,e+s+1.3,n],.045),i.box(16734002,t,e+s+1.35,n,.16,.2,.16,0,0,0,{bright:!0});for(let r of de)i.box(Ft,t+r*.35,e+s*.7,n,.84,.09,.13),i.box(Oe,t+r*.78,e+s*.72,n,.22,1.25,.49),i.pipe(ce,[t+r*1.18,e,n],[t,e+s*.46,n],.066)}function Xl(i,t,e,n){let s=t;for(let r=1;r<=18;r++){let a=r/18,l=t.map((o,c)=>o+(e[c]-o)*a-(c===1?n*4*a*(1-a):0));i.pipe(1517101,s,l,.036,.036,4),s=l}}function Yv(i,t){let e=Bd("07","#ff7e32"),n=-15,s=-19;t.box(5849141,n,-3,s,8,6,9),t.box(16045478,n,2.1,s,5.8,5.1,5.5),t.box(_n,n,3.8,s,6,.45,5.69),t.box(Ft,n,4.6,s,7.25,.42,6.8),t.box(1586234,n,5.46,s,6.74,1.5,6.11);for(let o=-2;o<=2;o++)t.box(2716026,n+o*1.28,5.54,s+3.07,1.14,1.12,.1),t.box(5873056,n+o*1.28,5.95,s+3.14,1.1,.19,.05),t.box(1660514,n+3.4,5.54,s+o*1.16,.09,1.15,1);t.box(Oe,n,6.31,s,7.91,.51,7.08),t.box(_n,n,6.54,s,7.97,.18,7.13),t.box(ce,n,6.72,s,6.61,.28,6.21),Gn(i,e,3.65,1.83,n+.42,2.24,s+2.77,0,0,0,{transparent:!1,depthWrite:!0}),Gn(i,e,3.44,1.72,n+2.92,2.24,s,0,Math.PI/2,0,{transparent:!1,depthWrite:!0});for(let o of de)t.box(ce,n+o*2.77,2,s+2.8,.3,4.92,.34),t.pipe(Ft,[n+o*2.91,0,s],[n+o*2.91,4.7,s],.22);ma(t,n-.7,6.8,s,6.6),t.pipe(Ft,[n+1.7,6.8,s+.7],[n+1.7,9.35,s+.7],.08),t.pipe(Oe,[n+1.6,8,s+.5],[n+2,8.5,s+.9],.33,.96,12),t.pipe(ce,[n+2,8.5,s+.9],[n+2.4,9,s+1.3],.06);for(let o=0;o<2;o++)Xl(t,[-13,7-o*.54,-15],[-8,4.8-o*.25,2],2.44),Xl(t,[-8,4.8-o*.25,2],[-9,5.7-o*.33,20],1.4);for(let o of de){let c=o*9;t.box(Ft,c,-1.7,3,4.4,3,12),cr(t,c,-.2,3,2.8,2.32,4,o===1?14376242:13022099),cr(t,c,-.2,10),cr(t,o*11,0,-6,4,2.6,3,6124400),t.pipe(Ft,[o*8,-.32,2],[o*8,5.1,2],.142),t.pipe(Oe,[o*8,4.48,2],[o*8,4.85,2],.166),t.box(2306871,o*8,5.2,2,1.17,.49,.46),t.box(16773043,o*8,5.2,2.24,1.03,.27,.056,0,0,0,{bright:!0})}let r=14.1,a=-18.5,l=9;t.box(2701635,r,0,a,5.25,2.1,5.5),t.box(_n,r,1.2,a,4.9,.74,5.11);for(let o of de)t.box(16094513,r+o*.79,l/2,a,.24,l,1.22),t.box(ce,r+o*.79,l/2,a+.57,.28,l,.16),t.pipe(Ft,[r,l+3.2,a],[r+o*5.8,l+.73,a],.048);for(let o=0;o<6;o++)t.pipe(15627302,[r-.79*(o%2?1:-1),o*1.45,a],[r+.79*(o%2?1:-1),(o+1)*1.45,a],.11);t.box(Ft,r-.8,l,a,14.5,.37,1.53),t.box(16157227,r-.8,l+.79,a,14.6,.18,1.15);for(let o=0;o<14;o++)t.pipe(_n,[r-7.9+o,l+(o%2?.18:.81),a+.45],[r-6.9+o,l+(o%2?.81:.18),a+.45],.088);t.box(_n,r+4.1,l-.48,a,3.21,1.5,2.65),t.box(Ft,r,l+1.65,a,.32,3.4,.7),t.box(Oe,r-.96,l-1.07,a+1,1.75,1.95,1.8),t.box(2638666,r-.96,l-.79,a+1.04,1.81,.85,1.81);for(let o of[0,1])t.pipe(Ft,[r-6+o*.26,l,a],[r-6+o*.26,l-3,a],.036);t.box(15952679,r-5.87,l-3,a,.57,.6,.62),ma(t,18,0,-9,6.2),Xl(t,[18,5.7,-9],[8,4.78,2],1.19),t.box(2503742,0,2.4,18,21,7,5),t.box(12280884,0,5.52,18,22,.5,5.4);for(let o=-4;o<=4;o++)t.box(7372932,o*2.26,2.68,15.39,2,4.81,.34);Gn(i,e,4.8,2.4,0,3,15.16,0,Math.PI,0,{transparent:!1,depthWrite:!0}),ma(t,2,5.89,19,8)}function Zv(i,t,e,n,s){let r=new Bn(2.4,1,12,1),a=new fe(r,new Ee({color:16735010,side:ke}));a.position.set(t,e,n);let l=r.attributes.position;return i.add(a),o=>{for(let c=0;c<l.count;c++){let h=c%13/12;l.setXYZ(c,s*h*2.4,(c<13?.56:-.56)*(1-h*.44)+Math.sin(o*4-6*h)*h*.23-h*.24,Math.cos(h*8-o*5)*h*.42)}l.needsUpdate=!0}}function zd(i){i.fog=new Ur(16759689,.0158);let t=Gv(i);Hv(i);let e=new Ye(!1),n=Xv(i,e),s=[];Yv(i,e);let r=[];for(let[h,u,f,d]of[[-8.3,5,-6.8,-1],[10,4.6,-5,1],[11.5,6.5,-24,1],[-18,8,-27,-1]])e.pipe(Ft,[h,-4,f],[h,u+.74,f],.065),e.pipe(Oe,[h,u+.68,f],[h,u+.87,f],.11),r.push(Zv(i,h,u,f,d));i.add(e.build());let a=[],l=Wl(999);for(let h=0;h<248;h++)a.push((l()-.5)*50,-2+l()*14,10-l()*38);let o=new we;o.setAttribute("position",new Qt(a,3));let c=new Xr(o,new $s({size:.031,color:16769173,transparent:!0,depthWrite:!1,opacity:.67}));return i.add(c),(h,u,f=0)=>{f&&!s[f]&&(s[f]=qv(i,n,f)),s.forEach((d,g)=>{d.visible=g===f}),t.visible=!!t.material.map.image,t.position.x=h.x,t.position.z=h.z;for(let d of r)d(u);c.position.set(3*Math.sin(u*.29),.62*Math.sin(u*.46),0)}}var $v={x:0,y:1,z:0},Ti=(i,t,e)=>({x:i,y:t,z:e}),wi=(i,t)=>Ti(i[t],i[t+1],i[t+2]),us=(i,t)=>i.x*t.x+i.y*t.y+i.z*t.z,hr=(i,t)=>Ti(i.x-t.x,i.y-t.y,i.z-t.z),ql=i=>Math.hypot(i.x,i.y,i.z),Yl=(i,t)=>Ti(i.x*t,i.y*t,i.z*t),Jv=(i,t,e)=>Ti(i.x+(t.x-i.x)*e,i.y+(t.y-i.y)*e,i.z+(t.z-i.z)*e),hs=(i,t)=>Ti(us(i,t.right),us(i,t.up),us(i,t.back)),ga=i=>i?.length===16&&i.every(Number.isFinite),wn={x:0,y:-1.55,z:-9.5},xa={x:0,y:1.78,z:7};function Kv(i,t){if(!ga(i)||!ga(t)||i[5]<.88)return null;let e=wi(i,12),n=wi(t,12),s=hr(n,e),r=Math.hypot(s.x,s.z);return s.y<.1||s.y>2.75||r<.5||r>5||us(s,wi(t,8))<.1?null:{mark:e,range:r,distance:ql(s)}}var Zl=class{constructor(){this.reset()}reset(){this.candidate=null,this.anchor=null,this.at=0,this.frames=0,this.last=-1/0}observe(t,e,n){let s=Kv(t,e);return s?(this.candidate&&n-this.last<220&&ql(hr(s.mark,this.candidate.mark))<.145?(this.frames++,s.mark=Jv(this.candidate.mark,s.mark,.28),s.distance=ql(hr(wi(e,12),s.mark))):(this.frames=1,this.at=n),this.last=n,this.candidate=s,s.stable=this.frames>=4&&n-this.at>=160,s):(this.reset(),null)}place(t,e){if(this.anchor||!ga(t)||!this.candidate?.stable||e-this.last>280)return null;let n=this.candidate.mark,s=wi(t,12),r=hr(s,n),a=Math.hypot(r.x,r.z);if(a<.5||a>5)return null;let l=Ti(r.x/a,0,r.z/a);return this.anchor={origin:n,right:Ti(l.z,0,-l.x),up:$v,back:l,metres:a/(xa.z-wn.z),base:wn}}};function kd(i,t,e,n,s,r){let a=1/s[0],l=1/s[5];return{...i,axes:{right:t,up:e,back:n},projection:s,metres:r,wide:a,tan:l,aspect:a/l,fov:Math.atan(l)*360/Math.PI,yaw:Math.atan2(-n.x,n.z),pitch:Math.atan2(-n.y,Math.hypot(n.x,n.z))}}function Vd(i,t,e){if(!i||!ga(t)||!ga(e)||e[0]<=0||e[5]<=0)return null;let n=hs(hr(wi(t,12),i.origin),i),s=Yl(n,1/i.metres),r=i.base;return kd(Ti(r.x+s.x,r.y+s.y,r.z+s.z),hs(wi(t,0),i),hs(wi(t,4),i),hs(wi(t,8),i),e,i.metres)}function Gd(i,t,e,n){if(!i||!t||!(e>0))return null;let s={right:i.right,up:i.up,back:Yl(i.forward,-1)},r=Math.tan(35*Math.PI/180),a=n>0?n:e,l=r/Math.max(1,a)*Math.min(1,a/e),o=[1/(l*e),0,0,0,0,1/l,0,0,0,0,-1.0004,-1,0,0,-.08,0];return kd(xa,hs(t.right,s),hs(t.up,s),hs(Yl(t.forward,-1),s),o,1)}function Hd(i,t){let e=hr(t,i),{right:n,up:s,back:r}=i.axes,a=-us(r,e);return{x:us(n,e)/a/i.wide-i.projection[8],y:us(s,e)/a/i.tan-i.projection[9],depth:a}}function Wd(i,t){let e=(t.x+i.projection[8])*i.wide,n=(t.y+i.projection[9])*i.tan,{right:s,up:r,back:a}=i.axes,l=c=>e*s[c]+n*r[c]-a[c],o=Ti(l("x"),l("y"),l("z"));return Yl(o,1/ql(o))}var Wt=(i,t,e)=>Math.max(t,Math.min(e,i)),Ai=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Xd=i=>i*i;function jv(i,t=4/3){if(i?.length!==21||!(t>0&&t<5))return null;let e=o=>i[o];if(![0,4,5,8,9,13,17].every(o=>Number.isFinite(e(o)?.x)&&Number.isFinite(e(o)?.y)))return null;let n=(o,c)=>Math.hypot((e(o).x-e(c).x)*t,e(o).y-e(c).y),s=Math.max(n(5,17),n(0,9)*.83);if(s<.052||s>.85)return null;let r=o=>(e(0)[o]+e(5)[o]+2*e(9)[o]+e(13)[o]+e(17)[o])/6,a=1-r("x"),l=r("y");return a<-.02||a>1.02||l<-.02||l>1.02?null:{x:a,y:l,gap:n(4,8)/s}}var $l=class{constructor(){this.reset()}reset(){this.center={x:.5,y:.53},this.drop()}drop(){this.time=-1/0,this.current=null,this.closed=!1,this.canPinch=!1,this.x=this.y=0}recenter(){return this.current?(this.center={x:Wt(this.current.x,.2,.8),y:Wt(this.current.y,.24,.77)},this.x=this.y=0,!0):!1}sample(t,e,n,s=1){let r=jv(t,e);if(!r)return this.drop(),"lost";let a=(n-this.time)/1e3;a>.26&&this.drop();let l=r.gap<.27;r.gap>.42?(this.canPinch=!0,this.closed=!1):l&&this.canPinch&&(this.closed=!0);let o=Wt((r.x-this.center.x)*3.98*s,-.97,.97),c=Wt((this.center.y-r.y)*4.22*s,-.95,.95),h=Math.sqrt(Xd(o-this.x)+Xd(c-this.y)),u=10+Math.min(55,h*135),f=this.current?Wt(a,0,.15):1;return this.x=Ai(this.x,o,u,f),this.y=Ai(this.y,c,u,f),this.current=r,this.time=n,this.canPinch?this.closed?"pinch":"open":"lost"}};function qd(i){let t=Wt(58+(1.25-i)*27,58,85),e=Math.tan(t*Math.PI/360);return{aspect:i,fov:t,tan:e,wide:i*e}}function Xh(i,t){let e=Math.sin(i.yaw),n=Math.cos(i.yaw),s=Math.sin(i.pitch),r=Math.cos(i.pitch);return{...t,x:i.x,y:i.y,z:i.z,sy:e,cy:n,sp:s,cp:r}}function Yd(i,t){if(i.axes)return Hd(i,t);let e=t.x-i.x,n=t.y-i.y,s=t.z-i.z,r=e*i.sy-s*i.cy,a=r*i.cp+n*i.sp;return{x:(e*i.cy+s*i.sy)/(a*i.wide),y:(n*i.cp-r*i.sp)/(a*i.tan),depth:a}}function qh(i,t){if(i.axes)return Wd(i,t);let e=t.x*i.wide,n=t.y*i.tan,s=i.cp-n*i.sp,r=Math.sqrt(1+e*e+n*n);return{x:(e*i.cy+s*i.sy)/r,y:(n*i.cp+i.sp)/r,z:(e*i.sy-s*i.cy)/r}}function _a(i,t,e){let n=e.x-i.x,s=e.y-i.y,r=e.z-i.z,a=n*t.x+s*t.y+r*t.z,l=Math.sqrt(Math.max(0,n*n+s*s+r*r-a*a));return{along:a,dist:l}}var fs={single:[[0,0,0]],duo:[[-.84,0,0],[.84,0,.64]],fan:[[0,0,0],[-1.04,-2.26,0],[1.04,2.26,0]],cross:[[-1.04,2.1,0],[1.04,-2.1,0],[-.62,0,.12],[.62,0,.78]]},me=1/60,$i=i=>i.kind==="warden"&&i.hp*100<=i.maxHp*55;function Yh(i,t,e=!1){return i.hp<=0?"none":t==="core"&&i.kind==="prism"&&i.charge>0?(i.charge=0,i.cooldown=2.4,"disrupt"):t!=="tick"?"none":i.charge>0?(i.charge=Math.max(0,i.charge-me),i.charge>1e-8?"none":(i.charge=0,i.volley++,i.cooldown=(i.kind==="warden"?.9:2.8+i.id%3*.5)*(e?.68:1),i.pattern)):(i.cooldown=Math.max(0,i.cooldown-me),i.cooldown>1e-8?"none":(i.cooldown=0,i.pattern=i.kind==="prism"?"duo":$i(i)?i.volley%2?"cross":"fan":"single",i.charge=i.warm,"warning"))}var Zh={raider:{hp:4,r:.76,score:140,hurt:9,warm:1.55,speed:1},runner:{hp:3,r:.72,score:190,hurt:8,warm:1.16,speed:1.52},heavy:{hp:10,r:.92,score:300,hurt:15,warm:1.86,speed:.72},sniper:{hp:4,r:.74,score:260,hurt:21,warm:2.2,speed:.83},bastion:{hp:94,r:1.18,score:3e3,hurt:15,warm:1.67,speed:.84,special:!0},wraith:{hp:68,r:.91,score:3200,hurt:19,warm:1.24,speed:1.56,special:!0},marshal:{hp:58,r:1.04,score:2200,hurt:17,warm:1.25,speed:.87}},ui="raider",pn="runner",Pn="heavy",fi="sniper",Kd=[null,[[[0,ui,0],[2.2,ui,-1],[4.2,ui,1],[5.8,pn,0]],[[0,pn,1],[1.4,ui,0],[3.7,pn,-2],[5.1,ui,1],[7,Pn,0]],[[0,ui,-1],[1,ui,1],[2.9,pn,-2],[4.8,pn,2],[6,Pn,-1],[7.2,Pn,1]]],[[[0,ui,0],[1.7,"wing",1],[3.1,fi,-2],[5.1,pn,1],[6.4,"dart",-1]],[[0,fi,-1],[.9,ui,2],[3,"prism",0],[4.6,pn,-2],[5.8,Pn,1],[7,fi,0]],[[0,Pn,0],[1,fi,-2],[2.2,pn,2],[4,"prism",1],[6,fi,0],[6.9,Pn,-1],[8.5,pn,1]]],[[[0,pn,0],[1.1,pn,2],[2.7,ui,-1],[3.8,fi,1],[5,Pn,-2],[6.6,Pn,0]],[[0,fi,1],[.9,Pn,-1],[2.4,pn,2],[4,"armor",0],[5.7,pn,-1],[6.4,fi,-2],[8,Pn,1]],[[0,Pn,-1],[1.3,"prism",1],[3,fi,2],[4.4,pn,-2],[7.8,"marshal",0]]]],Zd=[[0,"bastion",0],[0,"wing",-1],[0,"wing",1]],$d=[[0,"wraith",0],[1.35,pn,1],[4.5,fi,-1]],$h=[null,[Zd],[$d],[Zd,$d,[[0,"marshal",0],[1,Pn,-1],[2.1,"prism",1]]]],Ze=[{code:"VX-24",color:"#ff8a38",damage:1,crit:2,interval:6,pitch:1},{code:"SG-12",color:"#ffbf41",damage:4,crit:5,interval:19,pitch:.64,cone:!0,secondary:2},{code:"SR-9",color:"#61eaff",damage:5,crit:14,interval:28,pitch:.77,pierce:!0,secondary:5},{code:"ARC-6",color:"#a3fb81",damage:2,crit:4,interval:12,pitch:1.43,range:6.5,secondary:2},{code:"GL-40",color:"#f09aff",damage:7,crit:10,interval:32,pitch:.5,range:4.25,secondary:5},{code:"RX-10",color:"#ff5268",damage:3,crit:6,interval:10,pitch:1.14,pierce:!0,secondary:3}],jd=Ze.map(i=>[i,...[1,2,3].map(t=>({...i,damage:i.damage+(t===3?2:1),crit:i.crit+(t===3?4:2),interval:t>=2?Math.max(6,Math.floor(i.interval*.8)):i.interval,secondary:i.secondary?i.secondary+t:void 0}))]);for(let i of[2,3])jd[0][i].crit++;var ds=(i,t=0)=>jd[i][t]||Ze[i];function Qd(i,t,e){if(!i.gun)return[];let n=Ze[i.gun],s=[];for(let r of i.drones){if(t===r)continue;let{along:a,dist:l}=_a(i.player,e,r);if(a<=.15)continue;let o=Math.hypot(t.x-r.x,t.y-r.y,t.z-r.z);(n.cone?l<=r.r+a*.16:n.pierce?l<r.r+.16:o<=n.range)&&s.push({d:r,gap:o})}return s.sort((r,a)=>r.gap-a.gap),s.slice(0,i.gun===3?2:n.pierce?1:s.length)}var Jd=i=>i*i*(3-2*i);function tp(i,t){let e=["heavy","bastion"].includes(i.kind),n=i.kind==="runner"||i.kind==="wraith",s=i.kind==="sniper",r=t.view.axes?.73:Wt(t.frame.wide/.78,.48,1),a=i.lane?Math.sign(i.lane):i.id%2?1:-1,l=i.lane*3.45*r;i.stride===void 0&&(i.size=i.r/.76,i.stride=i.gait=i.vx=i.vz=i.lean=i.brace=i.flash=0,i.shove=i.twist=i.dip=i.turn=i.forward=0,i.runTime=0,i.baseZ=s?-11.2:i.kind==="marshal"?-6:i.kind==="wraith"?-8.6:e?-6.6:-4.9-i.id%3*1.12,i.x=l+(i.id===1?0:1.93*a*r),i.z=i.baseZ+(i.id===1?0:-5.2));let o=i.charge>0||i.flash>.055,c=i.hurtTime>.04,h=i.speed*(i.rage?1.26:1),u=i.age===0?0:me;i.runTime+=u*h*(o?.05:c?.22:1);let f=i.runTime,d=i.id===1?0:1-Jd(Wt(f/1.64,0,1)),g=(Math.max(0,f-(i.id===1?0:1.4))+i.id%5*.19)/(s?3.2:e?2.75:2.21),y=Math.floor(g),m=g-y,p=y%2?-1:1,M=Jd(Wt(m/(n?.57:.68),0,1)),b=(y?p*(1-2*M):-M)*a,v=s?1.05:n?3.4:e?1.25:1.96,w=s?.55:e?1.15:n?2.25:1.52,T=l+r*(d*a*1.93+b*v),C=i.baseZ-5.2*d+w*(y%2?M:1-M)*(1-d),_=(n?6.6:e?3.45:5.2)*h,A=T-i.x,R=C-i.z,I=(o?.08:c?.18:1)*Math.min(5.2,_/Math.max(.01,Math.hypot(A,R))),L=1-Math.exp(-u*(o?20:e?6:11));i.vx+=(A*I-i.vx)*L,i.vz+=(R*I-i.vz)*L,i.x+=u*i.vx,i.z+=u*(i.vz-i.shove),i.shove*=Math.exp(-u*11),i.twist*=Math.exp(-u*15);let O=Math.hypot(i.vx,i.vz),P=Math.atan2(t.player.x-i.x,t.player.z-i.z),z=i.vx*Math.cos(P)-i.vz*Math.sin(P),Y=i.vz*Math.cos(P)+i.vx*Math.sin(P),W=1-Math.exp(-u*12);i.gait+=(Wt(O/3,0,1)-i.gait)*W,i.turn+=(z/Math.max(.2,O)-i.turn)*W,i.forward+=(Y/Math.max(.2,O)-i.forward)*W,i.stride+=O*u*2.85/i.size,i.lean+=(Wt(z*.057,-.27,.27)-i.lean)*W,i.brace+=((o?1:0)-i.brace)*W;let nt=s?.54:e?.19:n?.24:.34,X=s&&m>.68?.28:m>.75?.1:0;i.dip+=(Math.max(X,nt*i.brace)-i.dip)*W,i.floor=t.spatial?wn.y:0,i.y=i.floor+i.size*(2.36-i.dip-.08*i.gait*Math.cos(i.stride)**2+.013*Math.sin(i.age*4+i.phase)),i.flash=Math.max(0,i.flash-u)}function ep(i,t,e,n){let s=null,r=1/0;for(let[a,l]of[[.84,.36],[.12,.57],[-.56,.49],[-1.18,.47],[-1.78,.42]]){let o=e.y+a*e.size,{along:c,dist:h}=_a(i,t,{x:e.x,y:o,z:e.z}),u=l*e.size+c*n;if(c<=.15||h>u)continue;let f=c-Math.sqrt(Math.max(0,u*u-h*h));f<r&&(r=f,s={obj:e,core:a>.8&&h<.36*e.size,dist:h,along:c,entry:f})}return s}var Jl=()=>({ammo:24,reload:0,cool:0,shot:!1});function np({ammo:i,reload:t,cool:e},n,s,r){return n?t>0?{ammo:t===1?24:i,reload:t-1,cool:0,shot:!1}:!i||r&&i<24?{ammo:i,reload:72,cool:0,shot:!1}:e>0||!s?{ammo:i,reload:0,cool:Math.max(0,e-1),shot:!1}:{ammo:i-1,reload:i===1?72:0,cool:i===1?0:5,shot:!0}:{ammo:i,reload:t,cool:e,shot:!1}}var ps=2700090,Hn=1121574,Qv=13011804,Ce={edge:!1,bright:!0},Kl={edge:!1};function ip(i,t,e,n,s){for(let r=0;r<s;r++)i.box(Hn,t,e,n+r*.03,.007,.038,.016,.26,0,0,Kl)}function ty(i){let t=parseInt(Ze[i].color.slice(1),16),e=[16769972,11037508,11721701,4682857,6706552,11907238][i],n=new Ye;n.pipe(Hn,[0,0,-.93],[0,0,-.48],.04,.046,12),n.pipe(ce,[0,0,-.93],[0,0,-.82],.051,.055,12);for(let s of[-.9,-.865,-.805,-.77])n.pipe(Hn,[0,0,s],[0,0,s+.013],.056,.056,12);n.pipe(t,[0,0,-.83],[0,0,-.809],.056,.056,12),n.hull(ps,[[-.762,0,-.01,.118,.138],[-.71,0,-.02,.146,.166],[-.18,0,-.014,.154,.178]]),n.hull(e,[[-.717,0,.008,.149,.136],[-.68,0,.012,.159,.146],[-.455,0,.012,.163,.15]]),n.hull(t,[[-.56,0,.013,.165,.152],[-.492,0,.013,.165,.152]]),n.slab(Hn,0,.087,-.512,.079,.028,.414,.008);for(let s=0;s<13;s++)n.box(ce,0,.106,-.68+s*.026,.084,.013,.014,0,0,0,Kl);for(let s of de)n.slab(Ft,s*.074,0,-.394,.032,.087,.217,.014),n.slab(lr,s*.091,.008,-.387,.006,.019,.133,.003,Ce),ip(n,s*.081,.004,-.678,4),n.box(Ft,s*.02,.123,-.707,.009,.059,.027,0,0,-s*.28);n.slab(t,0,.142,-.703,.011,.017,.016,.002,Ce),n.hull(Hn,[[-.356,0,-.01,.169,.203],[-.258,0,-.018,.195,.238],[.114,0,-.03,.197,.25],[.205,0,-.05,.18,.206]]),n.hull(e,[[-.277,0,.017,.19,.153,.033],[-.23,0,.017,.211,.186,.038],[.095,0,.014,.22,.19,.042],[.182,0,.004,.185,.15,.029]]),n.hull(t,[[-.118,0,.016,.219,.194,.041],[-.047,0,.016,.222,.194,.041]]),n.hull(t,[[-.034,0,.016,.223,.194,.041],[-.021,0,.016,.223,.194,.041]]),n.slab(Ft,0,.098,-.043,.122,.049,.415,.012),n.slab(ce,0,.121,-.048,.113,.019,.411,.008);for(let s=0;s<5;s++)n.box(Hn,0,.133,.012+s*.028,.105,.009,.016,0,0,0,Kl);n.slab(Ft,0,-.023,.198,.172,.17,.108,.023),n.hull(ce,[[.231,0,-.03,.158,.148],[.262,0,-.045,.16,.153],[.396,0,-.08,.153,.178]]);for(let s=0;s<3;s++)n.slab(ps,0,-.049-s*.008,.278+s*.037,.169,.169,.021,.025);for(let s of de){n.slab(Hn,s*.106,-.028,-.059,.012,.054,.292,.005),n.slab(ce,s*.114,-.027,-.083,.009,.037,.187,.004),n.slab(lr,s*.12,-.025,-.097,.006,.012,.11,.002,Ce),ip(n,s*.109,.04,-.214,3);for(let r of[-.239,.013,.072])n.pipe(Ft,[s*.096,.031,r],[s*.115,.031,r],.009,.009,6),n.pipe(9208692,[s*.113,.031,r],[s*.116,.031,r],.004,.004,6)}if(i===1)for(let s of de){n.pipe(Ft,[s*.067,0,-.975],[s*.067,0,-.32],.065,.068,12);for(let r of[-.895,-.72,-.58])n.pipe(t,[s*.067,0,r],[s*.067,0,r+.04],.07,.07,12);n.slab(e,s*.084,.15,-.15,.03,.095,.081)}else if(i===2){n.pipe(ce,[0,0,-1.27],[0,0,-.895],.043,.059,12),n.pipe(Hn,[0,0,-1.31],[0,0,-1.1],.068,.068,12),n.slab(Ft,0,.156,-.225,.11,.073,.21),n.pipe(Hn,[0,.22,-.51],[0,.22,-.037],.073,.081,16),n.pipe(672588,[0,.22,-.039],[0,.22,-.032],.062,.062,16);for(let s of[-.48,-.28,-.095,-.068])n.pipe(t,[0,.22,s],[0,.22,s+.016],.084,.084,16);n.pipe(ce,[0,.23,-.214],[0,.337,-.214],.034,.034,12),n.slab(t,0,.22,-.03,.006,.023,.003,.001,Ce),n.slab(t,0,.22,-.03,.023,.006,.003,.001,Ce)}else if(i===4){n.pipe(ps,[0,0,-.982],[0,0,-.314],.115,.153,12);for(let s=0;s<6;s++){let r=-.92+s*.1,a=.129+s*.005;n.pipe(s%2?ce:t,[0,0,r],[0,0,r+.045],a,a,12)}n.pipe(Hn,[-.178,-.046,-.212],[.178,-.046,-.212],.166,.166,12),n.pipe(t,[-.181,-.046,-.212],[-.173,-.046,-.212],.114,.114,12)}else{if(i===3)for(let s=0;s<8;s++){let r=-.885+s*.069;n.pipe(s%2?t:ps,[0,0,r],[0,0,r+.046],.129,.122,10,s%2?Ce:Kl)}if(i===5)for(let s of de){n.slab(Ft,s*.1,.073,-.614,.063,.097,.925),n.slab(t,s*.1,.123,-.614,.04,.009,.869,.004,Ce);for(let r=0;r<3;r++)n.box(t,s*.117,.04,-.184+r*.032,.008,.06,.016,.4)}n.slab(Ft,0,.144,-.145,.156,.034,.179,.012),n.slab(t,0,.162,-.14,.133,.013,.151,.006);for(let s of de)n.box(ps,s*.064,.205,-.144,.017,.101,.091,0,0,s*.098),n.box(e,s*.073,.203,-.13,.007,.059,.058,0,0,s*.098),n.box(lr,s*.054,.193,-.096,.007,.027,.005,0,0,0,Ce),n.pipe(Ft,[s*.068,.168,-.153],[s*.094,.168,-.153],.027,.027,10),n.pipe(ce,[s*.09,.168,-.153],[s*.097,.168,-.153],.019,.019,10);n.slab(Ft,0,.252,-.144,.14,.022,.093,.008),n.slab(t,0,.264,-.144,.129,.011,.081,.004),n.slab(ce,0,.143,-.049,.093,.025,.022,.004)}n.pipe(2306619,[-.044,-.102,-.47],[-.345,-.414,-.224],.075,.103,9),n.pipe(Ft,[-.102,-.171,-.411],[-.18,-.253,-.349],.091,.088,9),n.pipe(e,[-.146,-.225,-.378],[-.311,-.383,-.251],.094,.112,9),n.pipe(t,[-.18,-.253,-.349],[-.212,-.286,-.322],.102,.104,9),n.pipe(6571574,[-.087,-.138,-.445],[-.014,-.075,-.492],.077,.076,8);for(let s=0;s<4;s++){let r=-.556+s*.043;n.box(4402985,-.083,-.059,r,.051,.094,.043,.14,-.18,-.27),n.box(12684120,-.108,-.041,r,.027,.052,.035,.14,-.18,-.27)}return n.pipe(7031092,[-.1,-.092,-.404],[-.1,.007,-.51],.038,.029,8),n.pipe(Qv,[-.1,-.008,-.493],[-.105,.01,-.518],.032,.031,8),n.build()}function sp(i){let t=new ii,e=new Ue(54,1,.015,4),n=new Fe,s=[],r=-1;t.add(n);let a=Zi(192,96,()=>{}),l=Gn(n,a,.09,.038,0,.148,-.024,-.28,0,0,{transparent:!1});l.renderOrder=2;let o=Zi(384,96,m=>{m.fillStyle="#263337",m.font="900 66px Arial",m.fillText("VX - 24",8,69),m.fillRect(281,16,13,52),m.fillRect(302,16,5,52),m.fillRect(316,16,19,52)}),c=Gn(n,o,.098,.027,-.112,.041,.038,0,-Math.PI/2),h=Zi(128,128,m=>{let p=m.createLinearGradient(0,0,128,128);p.addColorStop(0,"#70fff985"),p.addColorStop(.46,"#44aba938"),p.addColorStop(.5,"#43fff142"),p.addColorStop(.52,"#0b70863a"),p.addColorStop(1,"#113f5a66"),m.fillStyle=p,m.fillRect(0,0,128,128),m.strokeStyle="#65fff8",m.lineWidth=3,m.beginPath(),m.moveTo(53,70),m.lineTo(64,57),m.lineTo(75,70),m.stroke()}),u=Gn(n,h,.12,.082,0,.205,-.151),f=pa(i,7863039,.26);f.position.set(0,0,-1.01),n.add(f);let d=new fe(new Ks(.071),new Ee({color:12845055}));d.position.set(0,0,-1.045),n.add(d);let g=-1,y=-1;return{scene:t,camera:e,rifle:n,flash:f,update(m,p,M){let{player:b,weapon:v,kick:w,time:T}=m,C=m.gun??0;r!==C&&(r>=0&&n.remove(s[r]),n.add(s[C]??=ty(C)),c.visible=C===0,u.visible=[0,3,5].includes(C),f.material.color.set(C?Ze[C].color:7863039),f.position.z=C===2?-1.38:C===5?-1.14:-1.03,d.position.z=f.position.z-.035,r=C);let _=m.frame.aspect;e.aspect=_,e.fov=54+Wt(1.3-_,0,1)*32,e.updateProjectionMatrix();let A=Math.sin(Math.PI*v.reload/72),R=M?0:.004*Math.cos(T*1.95)+.012*b.pace*Math.sin(b.stride),I=M?0:.024*b.pace*Math.sin(b.stride*.5),L=M?w*.18:w*.64+m.recoil*1.19,O=M?A*.18:A;if(n.position.set(.217*Wt(_*.74,.55,1.22)+I+p.x*.035-O*.064,-.373-Wt(1-_,0,.75)*.047+R+p.y*.022+L*.01-O*.115,-.597+L*.04-O*.066),n.rotation.set(.078+L*.077+p.y*.14+O*.22,.148-p.x*.244+O*.17,-.046+I-.83*O+(M?0:m.recoil*.043*Math.sin(m.shots*7)),"YXZ"),d.visible=f.visible=!M&&w>.39,d.scale.set(.91,.91,(2.1+(C===1||C===4?1:0))*w),f.material.opacity=w,v.ammo!==g||y!==m.tier){y=m.tier,g=v.ammo;let P=a.image.getContext("2d");P.fillStyle="#0b2228",P.fillRect(0,0,192,96),P.fillStyle=v.ammo>5?"#84fff8":"#ff7941",P.font="900 76px Arial",P.fillText(String(v.ammo).padStart(2,"0"),18,74);for(let z=0;z<6;z++)P.fillStyle=z*4<v.ammo?"#59fafa":"#285356",P.fillRect(125,71-z*11,47,7);P.fillStyle="#ffb832";for(let z=0;z<m.tier;z++)P.fillRect(18+z*32,80,25,9);a.needsUpdate=!0}}}}function ey(i){let t=new Ye,e=i==="warden",n=i==="armor"||e,s=i==="dart",r=i==="prism",a=r?9860588:s?16736553:e?16758070:Oe,l=r?16315135:s?Oe:_n;for(let o of de){if(r){for(let u of de)t.prism(Ft,[[o*.37,u*.15],[o*1.1,u*.08],[o*1.59,u*1.19],[o*.8,u*.79]],-.52,.11),t.prism(a,[[o*.45,u*.19],[o*.98,u*.19],[o*1.52,u*1.13],[o*.85,u*.74]],-.19,.28),t.prism(15915007,[[o*.69,u*.41],[o*.85,u*.38],[o*1.4,u*1.03]],.29,.32,Ce);t.pipe(ce,[o*.91,0,-.63],[o*.91,0,.33],.31,.23,8),t.pipe(13335551,[o*.91,0,.33],[o*.91,0,.39],.157,.136,8,Ce);continue}let c=n?1.56:s?1.63:1.89,h=s?.97:n?.48:.69;if(t.prism(Ft,[[o*.31,-.18],[o*.57,.45],[o*c,h],[o*1.21,-.065]],-.39,.08),t.prism(a,[[o*.49,.09],[o*.47,.52],[o*c,h],[o*1.26,.17]],-.35,.19),t.prism(l,[[o*.94,.23],[o*.92,.566],[o*1.16,.57],[o*1.16,.27]],.19,.206),t.box(Ft,o*.82,.196,.19,.32,.068,.072,0,0,o*.12),t.box(16726809,o*1.27,.288,.215,.169,.052,.05,0,0,o*.26,Ce),n){t.hull(ps,[[-.61,o*.99,-.08,.57,.85],[-.27,o*1.02,-.02,.77,1.04],[.29,o*1.02,-.08,.69,.94]]),t.hull(a,[[.12,o*1.1,.02,.61,.85],[.38,o*1.14,-.014,.55,.66]]),t.pipe(Ft,[o*1.04,-.29,.23],[o*1.04,-.29,.58],.207,.183,10),t.pipe(16729640,[o*1.04,-.29,.58],[o*1.04,-.29,.59],.096,.096,10,Ce);for(let u=0;u<3;u++)t.box(Ft,o*1.128,.19-.065*u,.389,.29,.039,.056);t.box(l,o*1.34,.64,-.25,.115,.77,.38,-.38,0,-o*.42),t.box(Ft,o*.95,-.56,0,.38,.2,.38),t.box(16741956,o*.95,-.675,0,.29,.042,.28,0,0,0,Ce)}else t.pipe(ce,[o*.864,.093,-.56],[o*.864,.093,.04],.29,.22,9),t.prism(ce,[[o*.4,-.19],[o*.81,-.09],[o*.48,-.74]],-.42,-.18),t.box(l,o*.48,-.57,-.14,.073,.33,.13,0,0,-o*.16);e&&(t.prism(ce,[[o*1.18,.08],[o*1.36,.61],[o*2.18,1.06],[o*1.91,.32]],-.53,.09),t.prism(Oe,[[o*1.45,.29],[o*1.37,.6],[o*2.19,1.08],[o*1.94,.51]],-.32,.18),t.pipe(Ft,[o*.66,.32,-.29],[o*.79,1.17,-.62],.056),t.box(16733737,o*.79,1.17,-.62,.11,.13,.12,0,0,0,Ce),t.prism(_n,[[o*.58,-.17],[o*.91,-.14],[o*.72,-1.02],[o*.58,-.86]],-.23,-.08))}return t.hull(ps,[[-.67,0,.05,.54,.63],[-.23,0,0,1.47,1.19],[.41,0,-.044,1.17,.97]]),t.hull(a,[[-.55,0,.24,.7,.41],[-.15,0,.37,1.38,.48],[.4,0,.305,1.19,.37]]),t.slab(l,0,.5,.11,.18,.083,.62,.032),t.prism(a,[[-.41,-.35],[.41,-.35],[.24,-.74],[0,-.88],[-.24,-.74]],-.37,.25),t.box(Ft,0,-.611,.272,.25,.054,.05),t.pipe(Ft,[0,0,.28],[0,0,.59],.544,.513,12),t.pipe(ce,[0,0,.58],[0,0,.644],.478,.444,16),t.pipe(Hn,[0,0,.64],[0,0,.678],.389,.39,16),t.pipe(16723220,[0,0,.675],[0,0,.72],.307,.294,16,Ce),t.pipe(16758070,[0,0,.72],[0,0,.733],.201,.19,16,Ce),t.pipe(16773561,[0,0,.732],[0,0,.747],.133,.127,12,Ce),t.build()}function ny(){let i=new Ye;for(let t of de)i.prism(4332876,[[t*1.15,.05],[t*1.96,.66],[t*2.35,-.97],[t*1.38,-.53]],-.47,-.28),i.prism(13314143,[[t*1.16,-.13],[t*1.93,.46],[t*2.26,-.88],[t*1.48,-.45]],-.22,.01),i.prism(16745915,[[t*1.45,-.13],[t*1.59,-.05],[t*2.16,-.76]],.01,.06,Ce),i.prism(7477310,[[t*.19,.38],[t*.67,.25],[t*.92,1.28],[t*.36,1.04]],-.44,-.04),i.box(16726122,t*.56,.77,0,.14,.69,.12,0,0,-t*.34,Ce),i.pipe(16733593,[t*1.04,-.29,.56],[t*1.04,-.29,.64],.16,.15,12,Ce);return i.build()}function iy(){let i=new Ye;i.slab(Ft,0,0,0,1.36,1.24,.79,.21),i.slab(2604179,0,0,0,1.44,1.31,.45,.19),i.slab(2141056,0,0,.398,1.084,1.006,.05,.12,Ce);for(let t of de)i.box(Oe,t*.664,0,.047,.136,.81,.61);return i.box(15400921,0,0,.438,.215,.754,.052,0,0,0,Ce),i.box(15400921,0,0,.437,.754,.215,.05,0,0,0,Ce),i.build()}function rp(i){let t={repair:iy(),bolt:new fe(new Ks(.21),new Ee({color:16765517}))},e=ny();for(let c of["wing","armor","dart","prism","warden"])t[c]=ey(c);let n=new rs(.88,1,32),s=new Ee({color:16729127,transparent:!0,opacity:.92,side:ke,depthWrite:!1}),r=new Ee({color:15380991,transparent:!0,opacity:.96,side:ke,depthWrite:!1}),a=new Ee({color:16721920}),l=new Ee({color:16767382}),o={};for(let[c,h]of Object.entries({drone:16723209,bolt:16728585,repair:2686894}))o[c]=pa(i,h,1);return c=>{let h=new Fe,u=t[c].clone(),f=(o[c]||o.drone).clone(),d=new fe(n,c==="bolt"?a:s),g=c==="warden"?e.clone():null;g&&u.add(g),c==="prism"&&(d.material=r);let y=u.children[0]?.material;return h.add(u,f,d),h.userData.apply=(m,p)=>{if(h.position.set(m.x,m.y,m.z),h.lookAt(p.player.x,p.player.y,p.player.z),c==="bolt"){let M=Wt(h.position.distanceTo(sy.set(p.player.x,p.player.y,p.player.z))*.18,.22,1);h.scale.setScalar(M),u.rotation.z=m.age*4,f.scale.setScalar(2.1),f.position.z=.19,d.scale.setScalar(.325)}else c==="repair"?(f.scale.setScalar(3),f.position.z=-.2,d.visible=!1,u.rotation.y=Math.sin(m.age*2)*.38):(g&&(g.visible=$i(m)),h.scale.setScalar(m.r),u.rotation.z=m.tilt,u.children[0].material=m.hurtTime>.03?l:y,f.position.z=.79,f.scale.setScalar(m.charge>0?2.35+.4*Math.sin(p.time*25):1.42),d.visible=m.charge>0,d.position.z=.83,d.scale.setScalar(.53+Math.max(0,m.charge/m.warm)*.47))},h}}var sy=new F;var je=1645604,ur=3158072,Jh=4669510;var di={bright:!0,edge:!1};function ry(i){let t=i==="bastion",e=i==="wraith",n=i==="marshal",s=n||t||i==="heavy",r=i==="runner",a=i==="sniper"||e,l=t?5502207:e?15430143:n?16759346:a?16609856:14889762,o=t?3293526:e?4468057:n?4211793:s?7824987:a?5857634:r?9652270:11763796,c=s?ur:r?6502455:o,h=new Ye(!1);h.pipe(c,[0,-.8,0],[0,.26,0],.364,.47),h.pipe(je,[0,-.62,0],[0,-.46,0],.41,.401),h.slab(ur,0,-.03,.07,.88,.86,.64,.16),h.slab(je,0,.02,.356,.75,.53,.166,.09),h.slab(Jh,0,-.005,-.34,.69,.95,.35,.14);for(let M of de)h.box(6444099,.311*M,.12,.36,.112,.61,.175,0,0,-M*.15),h.slab(o,M*.38,-.5,.13,.225,.29,.35,.06),h.box(je,M*.23,-.7,.02,.39,.34,.49,0,0,M*.13),h.slab(l,M*.394,.22,.33,.042,.22,.06,.01,di),h.box(l,.078*M,.168,.45,.188,.066,.036,0,0,M*.49,di);for(let M=-1;M<=1;M++)h.slab(6838606,M*.22,-.19,.445,.186,.36,.14),h.slab(9994857,M*.22,-.08,.514,.187,.135,.04),h.slab(je,M*.22,-.072,.539,.071,.053,.019);let u=new Ye(!1);u.pipe(je,[0,.37,.04],[0,.97,.065],.242,.332,10),u.pipe(je,[0,.95,.065],[0,1.135,.034],.334,.202,10),h.pipe(l,[0,.33,.034],[0,.549,.06],.393,.332,10),h.box(l,.255,.209,.407,.238,.426,.059,-.15,.1,.39),u.slab(1185306,0,.875,.302,.639,.239,.169,.072);for(let M of de)u.box(t||e?l:n?16762199:16728097,M*.142,.884,.378,.255,.087,.045,0,M*.265,M*.175,di),u.slab(Jh,M*.313,.838,.015,.124,.298,.221,.052);u.slab(ur,0,.69,.359,.213,.145,.073,.025);for(let M=-1;M<=1;M++)u.box(je,M*.052,.688,.401,.024,.103,.02);if(r?u.pipe(l,[0,.989,.06],[0,1.095,.044],.347,.315,10):(u.pipe(s?4539473:o,[0,.967,0],[0,1.108,.006],.397,.357,10),u.pipe(s?ur:o,[0,1.105,.006],[0,1.226,0],.36,.18,10),u.slab(je,0,.996,.315,.678,.066,.273),u.slab(l,0,1.068,.372,.164,.104,.059)),(n||a)&&(u.pipe(Kh,[-.381,.75,-.151],[-.42,1.344,-.22],.021),u.slab(je,.164,.897,.448,.249,.274,.201,.055),u.pipe(l,[.164,.897,.55],[.164,.897,.567],.089,.089,10,di)),t){for(let M of de)h.slab(3496064,.61*M,.21,-.43,.45,1.56,.53,.13),h.slab(l,.64*M,.63,-.159,.24,.56,.055,.027,di),h.pipe(ur,[M*.68,.67,-.43],[M*.42,1.27,-.3],.11),u.slab(3428208,M*.286,.717,.205,.138,.65,.36,.06);u.slab(l,0,1.064,.435,.49,.064,.043,.02,di)}if(e){u.pipe(o,[0,.975,-.12],[0,1.39,-.215],.488,.197,9),h.pipe(3482697,[0,.344,-.18],[0,-1.19,-.424],.52,.67,9);for(let M of de)h.box(l,.483*M,-.268,-.22,.04,1.65,.114,.144,0,M*.191,di)}n&&(h.slab(l,0,.043,-.438,1.23,1.064,.23,.17),h.pipe(10102566,[0,-.37,-.31],[0,-1.67,-.447],.317,.56));let f=new Ye(!1);for(let M of de){let b=[M*.6,-.216,.224],v=M<0?[-.155,-.126,.662]:[.046,-.072,1.03];f.pipe(c,[M*.429,.214,0],b,.216,.158),f.pipe(l,[M*.502,.035,.087],[M*.542,-.055,.124],.205,.195),f.pipe(o,b,v,.165,.101),f.pipe(je,[v[0]+M*.075,v[1],v[2]-.104],v,.139,.119),s&&(f.slab(t?4223652:n?7684651:4539473,M*.56,.212,.071,.487,.453,.612,.119),f.slab(l,M*.563,.241,.377,.346,.07,.04,.01,di))}if(t)for(let M of de){f.slab(2312295,M*.649,.09,.205,.454,1.034,.595,.12);for(let b=0;b<3;b++)f.box(l,M*.649,.38-b*.15,.516,.318,.058,.024,0,0,-M*.27,di)}f.slab(je,-.065,.032,.664,.204,.257,.995,.054),f.box(je,-.067,-.201,.818,.155,.461,.185,-.25),f.slab(Kh,-.065,.126,.787,.219,.08,.67),f.slab(o,-.065,.051,1.043,.21,.148,.399);let d=a?2.23:r?1.435:1.76;f.pipe(je,[-.065,.084,1.183],[-.065,.084,d],s?.108:.067),f.pipe(Kh,[-.065,.084,d-.188],[-.065,.084,d],s?.151:.09),f.pipe(15684898,[-.065,.084,d],[-.065,.084,d+.008],.05,.05,9,di),(a||n)&&f.pipe(je,[-.065,.243,.517],[-.065,.243,.991],.092);let g=new Ye(!1),y=new Ye(!1);g.pipe(o,[0,0,0],[0,-.762,0],.23,.167),g.pipe(ur,[0,-.26,0],[0,-.33,0],.227,.218),g.slab(c,0,-.384,.139,.33,.295,.155,.06),y.pipe(o,[0,0,0],[0,-.64,0],.168,.124),y.slab(je,0,-.057,.128,.291,.337,.195,.074),y.slab(Jh,0,-.045,.229,.219,.21,.051,.031),y.pipe(je,[0,-.415,0],[0,-.729,0],.153,.167);let m=new Ye(!1);m.slab(je,0,.024,.094,.327,.244,.58,.062),m.slab(4667956,0,-.075,.094,.333,.073,.59);let p=u.build();return p.position.y=-.71,{head:p,shoe:m.build(),chest:h.build(),arms:f.build(),thigh:g.build(),shin:y.build(),tip:d}}var Kh=5855591;function ap(i){let t=new Map,e=new fe(new $r(1,18),new Ee({color:1642258,transparent:!0,opacity:.32,depthWrite:!1}));return e.rotation.x=-Math.PI/2,e.scale.set(.815,.49,1),e.position.y=.035,n=>{t.has(n)||t.set(n,ry(n));let s=t.get(n),r=new Fe,a=s.chest.clone(),l=s.arms.clone(),o=pa(i,16751153,1.74);o.position.set(-.065,.084,s.tip+.025),l.add(o);let c=new Fe;c.position.y=.71,c.add(s.head.clone()),a.add(l,c),r.add(a,e.clone());let h=de.map(u=>{let f=s.thigh.clone(),d=s.shin.clone();r.add(f),f.add(d),d.position.y=-.762;let g=s.shoe.clone();return g.position.y=-.762,d.add(g),{s:u,thigh:f,shin:d,shoe:g}});return r.userData.apply=(u,f)=>{r.position.set(u.x,u.floor,u.z),r.scale.setScalar(u.size),r.rotation.y=Math.atan2(f.player.x-u.x,f.player.z-u.z);let d=u.fallAt==null?0:Math.min(1,(f.time-u.fallAt)/.46),g=d*d*(3-2*d),y=(u.y-u.floor)/u.size-.92*g,m=u.gait,p=Math.sin(u.stride),M=.051*p*m;a.position.set(M,y,0),a.rotation.set(.035+m*.116-u.hurtTime*2.76,-u.lean*.57+u.twist+p*m*.139,-u.lean*.49+u.twist*.39),c.rotation.set(-a.rotation.x*.39-u.hurtTime*1.3,-a.rotation.y*.76+.056*Math.sin(u.age*2.8)*(1-u.brace),u.lean*.26);let b=Math.atan2(f.player.y-u.y-.27*u.size,Math.hypot(u.x-f.player.x,u.z-f.player.z));l.rotation.y=.56*(1-u.brace)+.043-a.rotation.y*.76,l.rotation.x=.32*(1-u.brace)-b*u.brace-u.flash*1.67+.046*p*m,l.position.set(-.014,u.brace*.21+.086+m*.046*p,-u.flash*.62),d&&(a.rotation.x-=g*1.12,a.rotation.z+=Math.sign(u.twist)*g*.44,a.position.z-=g*.48,l.rotation.x+=g*.86,c.rotation.x+=g*.22),o.visible=!d&&u.flash>.038&&!f.reduced,o.material.opacity=u.flash*8;for(let{s:v,thigh:w,shin:T,shoe:C}of h){let _=p*v*m,A=Math.max(0,Math.cos(u.stride)*v)*m*.245,R=v*(.126+u.dip*.29)+u.turn*_*.37,I=v*(.082+u.brace*.22)+u.forward*_*.45+g*.48,L=y-.75-.159-A,O=Math.acos(Math.min(1,Math.hypot(L,I,R)/1.524));w.position.set(v*.21+M,y-.75,-g*.48),w.rotation.set(-Math.atan2(I,Math.hypot(L,R))-O,0,Math.atan2(R,L),"ZXY"),T.rotation.x=O*2,C.rotation.set(-w.rotation.x-T.rotation.x,v*.11,-w.rotation.z,"XYZ")}},r}}function op(i,t,e,n){let s=t.x-i.x,r=t.y-i.y,a=t.z-i.z,l,o,c;if(i.axes){let M=b=>s*b.x+r*b.y+a*b.z;l=M(i.axes.right),o=M(i.axes.up),c=-M(i.axes.back)}else{let M=s*i.sy-a*i.cy;l=s*i.cy+a*i.sy,o=r*i.cp-M*i.sp,c=M*i.cp+r*i.sp}let h=e*.5,u=n*.5,f=(l/i.wide-Math.max(0,c)*(i.projection?.[8]??0))*h,d=-(o/i.tan-Math.max(0,c)*(i.projection?.[9]??0))*u;if(c>=.1&&Math.abs(f)<=h*c&&Math.abs(d)<=u*c)return null;Math.hypot(f,d)<.001&&(f=1);let g=Math.atan2(d,f),y=Math.max(1,h-30),m=Math.max(1,u-Math.min(n*.31,d>0?212:125)),p=1/Math.hypot(f/y,d/m);return{x:h+f*p,y:u+d*p,angle:g,behind:c<=0,count:1,danger:t.charge>0,priority:t.charge>0?t.charge:5+(t.kind==="warden"?0:1)}}function lp(i){let t=[];for(let e of i.sort((n,s)=>n.priority-s.priority)){let n=t.find(s=>(s.x-e.x)**2+(s.y-e.y)**2<1936);n?n.count+=e.count:t.push(e)}return t}function ay(){let i=[];for(let e=0;e<40;e++){let n=e*Math.PI/20,s=Math.cos(n),r=Math.sin(n),a=e%5===0,l=a?.024:.009,o=a?1.085:1;for(let[c,h]of[[.9,-1],[o,-1],[o,1],[o,1],[.9,1],[.9,-1]])i.push(s*c-h*r*l,0,r*c+h*s*l)}let t=new we;return t.setAttribute("position",new Qt(i,3)),t}function cp(){let i=new Fe,t=(c,h,u)=>{let f=new Ee({color:h,opacity:u,transparent:!0,side:ke,depthWrite:!1});f.forceSinglePass=!0;let d=new fe(c,f);return i.add(d),d},e=(c,h,u,f)=>t(new rs(c,h,72).rotateX(-Math.PI/2),u,f),n=e(0,.9,203812,.33),s=e(.83,.87,6291428,1),r=e(.68,.7,15925247,.85),a=t(ay(),12976111,1),l=e(.105,.16,16775374,.96);[n,s,r,a,l].forEach((c,h)=>c.renderOrder=h-9);function o(c,h,u){let f=c%1;s.material.color.setHex(h?6291428:16760909),a.material.color.copy(s.material.color),n.material.opacity=u?.42:.19,s.material.opacity=u?1:.72,a.material.opacity=u?1:.62,a.rotation.y=c*.17,r.scale.setScalar(.36+f*.84),r.material.opacity=(1-f)*(u?.92:.45),l.visible=u}return{root:i,update:o}}var jl=class{constructor(t,e){this.preview=new ii,this.eye=new Ue,this.guide=cp(),this.preview.add(this.guide.root),this.mark=cp(),this.mark.root.position.set(wn.x,wn.y,wn.z),this.mark.root.scale.setScalar(3.9),this.floor=new Fe,this.floor.add(this.mark.root),this.shadows=new Gr(new Bn(1,1).rotateX(-Math.PI/2),new Ee({color:1053978,map:e,transparent:!0,opacity:.53,depthWrite:!1}),16),this.shadows.frustumCulled=!1,this.shadows.renderOrder=-10,this.shadowMatrix=new ie,this.floor.add(this.shadows),t.add(this.floor),this.floor.visible=!1}sync(t,e,n){if(this.floor.visible=e,!e)return;this.mark.update(n?.5:t.time,!0,!1);let s=0;for(let r of t.drones){if(s===this.shadows.instanceMatrix.count)break;let a=r.r*3.6;this.shadowMatrix.makeScale(a,1,a).setPosition(r.x,wn.y,r.z),this.shadows.setMatrixAt(s++,this.shadowMatrix)}this.shadows.count=s,this.shadows.instanceMatrix.needsUpdate=!0}scan(t,e,n,s){let r=this.eye;if(t.clear(),!n)return;r.projectionMatrix.fromArray(e.projectionMatrix),r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.matrix.fromArray(e.transform.matrix).decompose(r.position,r.quaternion,r.scale);let{mark:a,range:l,stable:o}=n;this.guide.root.position.set(a.x,a.y+.004,a.z),this.guide.root.scale.setScalar(l*3.9/16.5),this.guide.update(s,o,!0),t.render(this.preview,r)}},Ql=class{constructor(t){this.r=t}async create(t){let e=this.r.getContext();e.getContextAttributes()?.xrCompatible||await e.makeXRCompatible();let n=new XRWebGLLayer(t,e,{alpha:!0,antialias:!1,depth:!0,framebufferScaleFactor:.9});return t.updateRenderState({baseLayer:n,depthNear:.025,depthFar:40}),n}draw(t,e,n){let s=this.r,r=this.target??=new on(t.framebufferWidth,t.framebufferHeight,{colorSpace:ze,generateMipmaps:!1});r.isXRRenderTarget=!0;let a=t.getViewport(e);r.viewport.set(a.x,a.y,a.width,a.height),s.setRenderTargetFramebuffer(r,t.framebuffer);try{s.setRenderTarget(r),n()}finally{s.setRenderTarget(null),s.setRenderTargetFramebuffer(r,null)}}};var ec=class{constructor(t,e){let n=this.renderer=new zl({canvas:t,context:e,alpha:!0,antialias:e.getContextAttributes().antialias,powerPreference:"high-performance"});n.autoClear=!1,this.camera=new Ue(58,1,.04,228),this.scene=new ii,this.environment=new ii,this.world=Nd(()=>zd(this.environment)),n.setClearColor(0,0);let s=Od();this.basis=new ie,this.ground=new jl(this.scene,s),this.layer=new Ql(n),this.gun=sp(s),this.troop=ap(s),this.make=rp(s),this.units=new Map,this.pool={},this.scale=1,this.frames=[],this.muzzle=new F}resize(t,e){this.w=t,this.h=e;let n=Math.min(2,devicePixelRatio||1,Math.sqrt(125e4/(t*e)));this.renderer.setPixelRatio(Math.max(.85,n*this.scale)),this.renderer.setSize(t,e,!1)}performance(t){if(t<=0||this.scale<=.5||(this.frames.push(t),this.frames.length<18))return;let e=this.frames.sort((n,s)=>n-s)[9];e>.034&&(this.scale=e>.06?.5:Math.max(.5,this.scale-.2),this.resize(this.w,this.h)),this.frames.length=0}sync(t){for(let[e,n]of this.units)!t.drones.includes(e)&&!t.bolts.includes(e)&&!t.crates.includes(e)&&!t.fallen.includes(e)&&(this.scene.remove(n),this.units.delete(e),(this.pool[e.kind]??=[]).push(n));for(let e of[t.drones,t.bolts,t.crates,t.fallen])for(let n of e){let s=this.units.get(n);s||(s=this.pool[n.kind]?.pop()??(n.human?this.troop:this.make)(n.kind),this.scene.add(s),this.units.set(n,s)),s.userData.apply(n,t)}}render(t,e,n,s=!1,r=!1){let{renderer:a,scene:l,camera:o,gun:c}=this,h=t.player;if(o.aspect=t.frame.aspect,o.fov=t.frame.fov,o.position.set(h.x,h.y,h.z),t.view.axes){let{right:u,up:f,back:d}=t.view.axes;o.quaternion.setFromRotationMatrix(this.basis.makeBasis(u,f,d)),o.projectionMatrix.fromArray(t.view.projection),o.projectionMatrix.elements[14]/=t.view.metres,o.projectionMatrixInverse.copy(o.projectionMatrix).invert()}else o.updateProjectionMatrix(),o.rotation.set(h.pitch,-h.yaw,0,"YXZ");return this.world(!s)?.(h,n?0:t.time,t.op),this.ground.sync(t,r,n),this.sync(t),c.update(t,e,n),a.clear(),s||a.render(this.environment,o),a.render(l,o),a.clearDepth(),a.render(c.scene,c.camera),c.flash.getWorldPosition(this.muzzle),this.muzzle.project(c.camera),this.muzzle}},fr="#ffb82e",tc="#77fff5",nc=class{constructor(t){this.canvas=t,this.ctx=t.getContext("2d"),this.reset()}reset(){this.events=[],this.numbers=[],this.cases=[],this.sparks=[],this.pulseAt=-1/0,this.links=[],this.tracer=null,this.time=0,this.ctx.clearRect(0,0,this.w??1,this.h??1)}resize(t,e){this.w=t,this.h=e;let n=Math.min(1.7,devicePixelRatio||1);this.canvas.width=t*n,this.canvas.height=e*n,this.ctx.setTransform(n,0,0,n,0,0)}event(t,e,n,s){if(t==="pulse"){this.pulseAt=n;return}if(t==="impact"){this.numbers.push({...e,time:n,side:this.numbers.at(-1)?.side===1?-1:1}),this.numbers.length>8&&this.numbers.shift();return}if(t==="link"&&!s&&this.links.push({...e,time:n}),t==="fire"){this.tracer={...e,time:n};return}if(!["hit","kill","intercept","heal"].includes(t))return;let r=t==="kill"||t==="heal",a=t==="heal"?"#77ffc7":t==="intercept"?tc:e.core?fr:"#fff9dc";if((r||t==="intercept")&&this.events.push({...e,type:t,time:n,color:a}),s)return;let l=e.boss?64:r?26:6;for(let o=0;o<l;o++){let c=Math.random()*Math.PI*2,h=(r?11:4)*(.2+Math.random()),u=e.point||e;this.sparks.push({x:u.x,y:u.y,z:u.z,time:n,vx:Math.cos(c)*h,vy:Math.sin(c)*h+(r?3:1),vz:Math.random()*6+1,life:(r?.4:.17)*(.55+Math.random()),color:o%3===0?a:o%2===0?"#ff6125":"#ffe668",size:r?1.5+Math.random()*3:1.7})}}draw(t,e,n,s,r){let{w:a,h:l,ctx:o}=this,c=a/2,h=l/2;o.clearRect(0,0,a,l),o.save(),o.lineCap="round";let u=b=>(b+1)*c,f=b=>(1-b)*h,d=Wt(Math.min(a/960,l/650),.72,1.5),g=b=>{let v=Yd(t.view,b);return{x:u(v.x),y:f(v.y),depth:v.depth}},y=(b,v,w,T,C,_)=>{o.lineWidth=_,o.strokeStyle=C,o.beginPath(),o.moveTo(b,v),o.lineTo(w,T),o.stroke()};if(t.flash>0||t.health<=25){let b=Math.max(t.flash*1.5,t.health<=25?.14:0)*(s?.48:1),v=o.createRadialGradient(c,h,h*.4,c,h,Math.max(c,h)*1.13);v.addColorStop(0,"rgba(255,49,19,0)"),v.addColorStop(1,"rgba(255,39,6,"+b+")"),o.fillStyle=v,o.fillRect(0,0,a,l)}let m=t.time-this.pulseAt;if(m<.52&&!s){o.save();let b=Math.hypot(c,h);for(let v of[0,.085]){let w=(m-v)/.43;if(w<0||w>1)continue;let T=20+b*(1-(1-w)**2);o.globalAlpha=(1-w)*.82,o.strokeStyle=tc,o.lineWidth=4*(1-w)+1,o.beginPath(),o.arc(c,h,T,0,Math.PI*2),o.stroke(),o.globalAlpha*=.32,o.lineWidth=18,o.stroke()}o.restore()}let p=[];for(let b of t.drones){let{x:v,y:w,depth:T}=g(b),C=b.r*h/t.frame.tan/Math.max(.1,T);if(T<.1||v<0||v>a||w<0||w>l){let L=op(t.view,b,a,l);L&&p.push(L);continue}let _=b.charge>0,A=b===t.boss;if(A&&t.protectedBoss){o.save(),o.strokeStyle="#75edff",o.lineWidth=3,o.globalAlpha=.88;for(let L of[-1,1]){o.beginPath();let O=L>0?0:Math.PI;o.arc(v,w,C*1.14,O-.86,O+.86),o.stroke()}o.restore()}if(A&&!_)continue;let R=Math.round(Wt(C*1.55,30,83)*.5),I=w-(b.human?1.78:1.08)*C-9;if(!A&&(o.fillStyle="rgba(23,19,21,.79)",o.fillRect(v-R-2,I-2,R*2+4,7),o.fillStyle=_?"#ffbd22":b.kind==="prism"?"#dc94ff":"#ff5532",o.fillRect(v-R,I,R*2*b.hp/b.maxHp,3),b.hp===b.maxHp&&b.maxHp<8)){o.fillStyle="#221916";for(let L=1;L<b.hp;L++)o.fillRect(v-R+R*2*L/b.hp,I,1,3)}if(_){o.save();let L=Wt(1-b.charge/b.warm,0,1),O=Wt(C*1.14,18,Math.min(a,l)*.36);o.strokeStyle="#42150dd9",o.lineWidth=5,o.beginPath(),o.arc(v,w,O,-Math.PI*.85,-Math.PI*.15),o.stroke(),o.strokeStyle=L>.72?"#ff5331":fr,o.lineWidth=3,o.beginPath(),o.arc(v,w,O,-Math.PI*.85,-Math.PI*(.85-L*.7)),o.stroke(),o.translate(v,Math.max(18,I-12)),o.fillStyle="#f43715",o.strokeStyle="#fff6ca",o.lineWidth=1.6,o.beginPath(),o.moveTo(-10,3),o.lineTo(0,-12),o.lineTo(10,3),o.closePath(),o.fill(),o.stroke(),y(0,-6,0,-3,"#fff",2),o.fillStyle="#fff",o.fillRect(-1,-1,2,2);let P=b.kind==="marshal"?b.volley%2?3:2:fs[b.pattern]?.length;if(P>1){o.font="900 13px Inter,Arial",o.textAlign="center",o.strokeStyle="#241423",o.lineWidth=4;let z=v>a-37?-22:22;o.strokeText("×"+P,z,2),o.fillText("×"+P,z,2)}o.restore()}}for(let b of lp(p)){o.save(),o.translate(b.x,b.y),o.rotate(b.angle);let v=b.danger?"#ff5036":fr;o.fillStyle="#111d23db",o.strokeStyle=v,o.lineWidth=1.5,o.beginPath(),o.arc(0,0,14,0,Math.PI*2),o.fill(),o.stroke(),o.fillStyle=v,o.beginPath(),o.moveTo(20,0),o.lineTo(11,-7),o.lineTo(11,7),o.closePath(),o.fill(),b.behind&&(y(21,-4,25,0,v,2),y(25,0,21,4,v,2)),b.count>1||b.danger?(o.rotate(-b.angle),o.font="900 15px Inter,Arial",o.textAlign="center",o.fillStyle="#fff9e2",o.fillText(b.count>1?String(b.count):"!",0,5)):(y(-3,-5,3,0,v,2.6),y(3,0,-3,5,v,2.6)),o.restore()}this.links=this.links.filter(b=>{let v=(t.time-b.time)/.16;if(s||v>=1)return!1;let w=g(b.from),T=g(b.to);if(Math.min(w.depth,T.depth)<.1)return!1;o.save(),o.globalAlpha=1-v;let C=Ze[b.gun].color,_=w,A=b.gun===3?7:1;for(let R=1;R<=A;R++){let I={x:w.x+(T.x-w.x)*R/A,y:w.y+(T.y-w.y)*R/A+(R===A?0:Math.sin(R*8+v*11)*8)};y(_.x,_.y,I.x,I.y,C,5*d),y(_.x,_.y,I.x,I.y,"#fff",1.4*d),_=I}return o.strokeStyle=C,o.beginPath(),o.arc(T.x,T.y,6+v*24,0,Math.PI*2),o.stroke(),o.restore(),!0});let M=this.tracer;if(M&&t.time-M.time<.071&&!s){let b=1-(t.time-M.time)/.071,v=u(n.x),w=f(n.y),T=u(M.aim.x),C=f(M.aim.y);M.ejected||(M.ejected=!0,t.gun!==3&&this.cases.push({x:v+40*d,y:w+56*d,time:M.time,v:.8+.35*Math.random()})),o.save(),o.translate(v,w),o.scale(d,d),o.rotate(t.shots*2.4),o.globalCompositeOperation="lighter",o.globalAlpha=b*.81;for(let _=0;_<8;_++){o.rotate(Math.PI/4);let A=(_%2?19:36)*b*(1+t.recoil*.58);y(0,0,A,0,Ze[t.gun].color,5),y(0,0,A*.65,0,"#fffbd6",2.2)}o.restore(),o.globalAlpha=b*.5,y(v,w,T,C,t.gun?Ze[t.gun].color:"#23f4ff",5*d),o.globalAlpha=b*.88,y(v,w,T,C,"#edffff",1.8*d)}this.cases=this.cases.filter(b=>{let v=t.time-b.time;return v>.45||s?!1:(o.save(),o.globalAlpha=Math.min(1,(.45-v)*7),o.translate(b.x+d*v*495*b.v,b.y+d*v*(1550*v-430*b.v)),o.rotate(v*25),y(-7,0,7,0,"#562c1f",5*d),y(-6,0,6,0,"#ffcf76",3*d),y(-6,-1,-5,1,"#fff6bd",2*d),o.restore(),!0)}),this.sparks=this.sparks.filter(b=>{let v=t.time-b.time;if(v>=b.life)return!1;let w=_=>g({x:b.x+b.vx*_,y:b.y+b.vy*_-7.8*_*_,z:b.z+b.vz*_}),T=w(v),C=w(Math.max(0,v-.041));return T.depth<=0?!1:(o.globalAlpha=1-v/b.life,y(C.x,C.y,T.x,T.y,b.color,b.size*d),!0)}),this.numbers=this.numbers.filter(b=>{let v=t.time-b.time;if(v>.38)return!1;let w=g(b);if(w.depth<=0)return!1;let T=Wt(w.x+b.side*(38+(s?0:52*v))*d,18,a-18),C=w.y-(12+(s?0:80*v))*d,_=(b.armor?"◇":b.core?"◆":"")+b.damage;return o.globalAlpha=Math.min(1,(.38-v)*6),o.font="italic 900 "+Math.round((b.core?26:21)*d*(s?1:1+.32*Math.exp(-v*24)))+"px Arial",o.textAlign="center",o.lineWidth=4,o.strokeStyle="#102028",o.fillStyle=b.armor?tc:b.core?fr:"#fff",o.strokeText(_,T,C),o.fillText(_,T,C),!0}),this.events=this.events.filter(b=>{let v=t.time-b.time;if(v>.74)return!1;let{x:w,y:T,depth:C}=g(b);if(C<=0)return!1;if(!s&&v<.32){let I=(b.r||.84)*h/C/t.frame.tan;o.beginPath(),o.arc(w,T,I*(.49+4*v),0,Math.PI*2),o.globalAlpha=1-v/.32,o.strokeStyle=b.color,o.lineWidth=I*.12,o.stroke(),v<.15&&(o.globalAlpha=(1-v/.15)*.74,o.fillStyle="#ffc030",o.fill())}o.globalAlpha=Wt((.74-v)*3,0,1);let A="+"+(b.points??(b.type==="intercept"?45:b.amount>0?b.amount:150));o.textAlign="center",o.font="italic 900 "+Math.round(24*d)+"px Inter,Arial",o.lineWidth=4,o.strokeStyle="rgba(9,25,30,.84)";let R=T-22*d-(s?0:46*(1-Math.exp(-v*4)));return o.strokeText(A,w,R),o.fillStyle=b.color,o.fillText(A,w,R),!0}),o.restore(),this.crosshair(t,e,d,r)}crosshair(t,e,n,s){let r=this.ctx,a=this.w*.5*(e.x+1),l=this.h*.5*(1-e.y),o=t.target(e,0);r.save(),r.translate(a,l),r.scale(n,n);let c=t.finishMark>0?"#ff5938":t.hit>0?t.critical>0?fr:"#fff":o?tc:s?"#a2fffc":"#fffefa",h=(o?7:10)+(t.reduced?0:t.kick*4+t.recoil*3);o?.core&&!t.hit&&(r.beginPath(),r.arc(0,0,5.6,0,Math.PI*2),r.strokeStyle="#0d222a",r.lineWidth=4.5,r.stroke(),r.strokeStyle=fr,r.lineWidth=2.2,r.stroke());for(let u of[4.6,2.4]){r.strokeStyle=r.fillStyle=u===4.6?"#10252dda":c,r.lineWidth=u,r.beginPath();for(let f=0;f<4;f++)r.moveTo(h,0),r.lineTo(h+9,0),r.rotate(Math.PI/2);if(r.stroke(),r.beginPath(),r.arc(0,0,u===4.6?3.3:1.9,0,Math.PI*2),r.fill(),t.hit>0||t.finishMark>0){r.rotate(Math.PI/4),r.beginPath();for(let f=0;f<4;f++)r.moveTo(6,0),r.lineTo(14+t.hit*25+t.finishMark*38,0),r.rotate(Math.PI/2);r.stroke(),r.rotate(-Math.PI/4)}}r.restore()}};var dr=i=>i.emp>510;function ic(i,t,e){if(!e||i.status!=="active"||i.intermission>0||(t==="wave"&&(i.emp=0),t==="tick"&&(i.emp=Math.max(0,i.emp-1)),t!=="press"||i.emp!==0))return!1;i.emp=600,i.bolts.length=0;for(let n of i.drones)n.charge=0,n.cooldown=Math.max(n.cooldown,.4);return!0}var oy={wing:{hp:3,r:1.02,score:120,hurt:10,warm:1.5,speed:1},dart:{hp:2,r:.86,score:160,hurt:9,warm:1.1,speed:1.48},prism:{hp:5,r:1.14,score:230,hurt:10,warm:1.6,speed:1.08},armor:{hp:7,r:1.34,score:260,hurt:16,warm:1.75,speed:.76},warden:{hp:72,r:2.6,score:1800,hurt:14,warm:1.35,speed:.66}},hp=[[[0,"wing",0],[.65,"wing",-2],[1.7,"wing",2],[4.2,"wing",1],[5.1,"wing",-1],[7.6,"dart",2],[9.4,"wing",-2],[10,"armor",0]],[[0,"dart",-1],[.4,"prism",2],[1.2,"dart",0],[3.3,"armor",-2],[4.1,"wing",1],[5.2,"dart",-1],[7.6,"dart",2],[7.9,"prism",0],[9.5,"armor",1],[11.6,"dart",-2],[12.1,"wing",0],[13.5,"armor",2]],[[0,"prism",1],[.4,"armor",-2],[1,"dart",-1],[2.1,"dart",2],[4.5,"armor",0],[5,"prism",-2],[9,"warden",0]]],Vb=hp.length,jh=Math.PI*2;function pi(i){return{x:i.x,y:i.y,z:i.z}}var ya=class{constructor({aspect:t=16/9,veteran:e=!1,op:n=0,gun:s=0,tier:r=0,hunt:a=0,emit:l=()=>{}}={}){this.hunt=$h[a]?a:0,this.op=this.hunt?0:n,this.tier=r,this.damageTaken=0,this.waves=$h[this.hunt]||Kd[n]||hp,this.gun=s,this.recoil=this.recoilSpeed=this.finishMark=0,this.headHits=this.blocks=this.bosses=0,this.recovery=0,this.spatial=!1,this.emit=l,this.veteran=e,this.player={...xa,yaw:0,pitch:.065,pace:0,stride:0},this.weapon=Jl(),this.status="active",this.time=this.waveTime=this.shots=this.hits=this.kills=0,this.score=this.chain=this.longest=this.comboEnd=0,this.emp=0,this.health=100,this.shield=this.flash=this.kick=this.hit=this.critical=0,this.intermission=0,this.wave=1,this.spawnIndex=this.serial=0,this.fallen=[],this.drones=[],this.bolts=[],this.crates=[],this.nextSupply=6.2,this.boss=null,this.autoFocus=null,this.focusTime=0,this.resize(t),this.arrivals()}resize(t){this.view?.axes||(this.frame=qd(Wt(t,.28,4)),this.view=Xh(this.player,this.frame))}setView(t){let{x:e,y:n,z:s,yaw:r,pitch:a}=t;Object.assign(this.player,{x:e,y:n,z:s,yaw:r,pitch:a,pace:0}),this.view=this.frame=t}leaveView(t){this.view?.axes&&(Object.assign(this.player,{...xa,yaw:0,pitch:.065,pace:0}),this.view=null,this.resize(t))}get remaining(){return Math.max(0,this.waves[this.wave-1].length-this.spawnIndex)+this.drones.length}get protectedBoss(){return this.boss?.kind==="bastion"&&!dr(this)&&this.drones.some(t=>t.kind==="wing")}get multiplier(){return 1+Math.min(4,Math.floor(Math.max(0,this.chain-1)/3))}get accuracy(){return this.shots?Math.round(this.hits/this.shots*100):0}spawn(t,e){let n=++this.serial,s=oy[t]||Zh[t],r=t==="warden"||t==="marshal"||s.special,a=r?1.7:1.9+n*17%9*.19,l={...s,human:!!Zh[t],kind:t,id:n,lane:e,age:0,phase:n*2.37,hp:s.hp,maxHp:s.hp,cooldown:a*(this.veteran?.72:1),charge:0,pattern:"single",hurtTime:0,tilt:0,x:0,y:0,z:0,nextEscort:6.8,volley:0};this.moveEnemy(l),r&&(this.boss=l),this.drones.push(l),this.emit("spawn",l)}arrivals(){let t=this.waves[this.wave-1];for(;this.spawnIndex<t.length&&this.waveTime>=t[this.spawnIndex][0];){let[,e,n]=t[this.spawnIndex++];this.spawn(e,n)}if(this.waveTime>=this.nextSupply){let e=this.wave===2?-1:1;this.crates.push({id:++this.serial,kind:"repair",r:.88,age:0,x:e*5,y:1,z:-9,side:e}),this.nextSupply+=15,this.emit("supply")}}moveEnemy(t){if(t.human)return tp(t,this);let e=t.kind==="warden",n=t.age*t.speed,s=t.charge>0?.35:1,r=t.kind==="dart"?3.2:e?4.4:1.55,a=this.frame.axes?.62:Wt(this.frame.wide/.87,.38,1),l=Math.exp(-t.age*1.9),o=t.lane*4.05,c=t.id===1,h=e?5.32:c?3.12:1.45+t.id*7%10*.57,u=Math.sin(n*1.45+t.phase)*r,f=a*(o+u-o*.31*(c?0:l)),d=h+Math.sin(n*1.9+t.phase)*.73+(c?0:l)*(e?5:2.8),g=(e?-13:-7.6-t.id%3*1.9)-l*(c?2:10)+Math.sin(n*.9+t.phase)*1.35,y=t.age===0?1:1-Math.exp(-me*8*s);t.x+=(f-t.x)*y,t.y+=(d-t.y)*y,t.z+=(g-t.z)*y,t.tilt=-Math.cos(n*1.45+t.phase)*(e?.09:.22)*s}updatePlayer(t){if(t.tracked)return this.setView(t.tracked);this.view?.axes&&this.leaveView(this.frame.aspect);let e=this.player,n=t.walkX||0,s=t.walkZ||0,r=Math.hypot(n,s),a=5.75*me/Math.max(1,r),l=t.locked?e.yaw:0,o=e.x+a*(n*Math.cos(l)+s*Math.sin(l)),c=e.z+a*(n*Math.sin(l)-s*Math.cos(l)),h=Wt(this.frame.wide*5.8,2.4,5.35);if(e.x=Wt(o,-h,h),e.z=Wt(c,4,10),e.pace=Ai(e.pace,Math.min(1,r),14,me),e.stride+=me*10.5*e.pace,e.y=1.78+(t.reduced?0:Math.sin(e.stride)*.038*e.pace),t.locked)e.yaw=((t.yaw+Math.PI)%jh+jh)%jh-Math.PI,e.pitch=Wt(t.pitch,-1.18,1.18);else{let u=Math.min(.13,this.frame.wide*.23),d=Math.atan2(-e.x,17)+t.aim.x*u;e.yaw+=Math.atan2(Math.sin(d-e.yaw),Math.cos(d-e.yaw))*(1-Math.exp(-me*8)),e.pitch=Ai(e.pitch,.065+t.aim.y*.094,9,me)}this.view=Xh(e,this.frame)}target(t,e=0){let n=qh(this.view,t),s=null,r=1/0;for(let a of[this.bolts,this.drones,this.crates])for(let l of a){if(l.human){let d=ep(this.player,n,l,e);d&&d.entry<r&&(s=d,r=d.entry);continue}let{along:o,dist:c}=_a(this.player,n,l);if(o<=.15)continue;let h=o*e,u=(l.kind==="bolt"?.43:l.r)+h;if(c>u)continue;let f=o-Math.sqrt(Math.max(0,u*u-c*c));f<r&&(r=f,s={obj:l,core:!!l.maxHp&&c<l.r*.47,dist:c,along:o})}return s}fire(t,e){this.shots++,this.kick=1,this.recoilSpeed+=[21,44,38,17,50,28][this.gun];let n=qh(this.view,e),s=t?.along??62,r={x:this.player.x+n.x*s,y:this.player.y+n.y*s,z:this.player.z+n.z*s};if(this.emit("fire",{impact:r,aim:{...e}}),!t)return;this.hits++;let{obj:a,core:l}=t;if(this.hit=.129,this.critical=l?.16:0,this.emit("hit",{point:a.human?r:pi(a),core:l}),a.kind==="bolt"){this.bolts.splice(this.bolts.indexOf(a),1),this.blocks++,this.score+=45,this.emit("intercept",pi(a));return}if(a.kind==="repair"){this.crates.splice(this.crates.indexOf(a),1);let u=Math.min(28,100-this.health);this.health+=u,this.score+=150,this.emit("heal",{...pi(a),amount:u});return}let o=ds(this.gun,this.tier),c=Qd(this,a,n);this.strike(a,l,l?o.crit:o.damage,r);let h=r;for(let{d:u}of c)this.status!=="active"||!this.drones.includes(u)||(this.emit("link",{from:h,to:pi(u),gun:this.gun}),this.strike(u,!1,o.secondary),this.gun===3&&(h=pi(u)))}strike(t,e,n,s=t){let r=t.hp;e&&this.headHits++;let a=$i(t),l=t===this.boss&&this.protectedBoss,o=l||t.human&&(t.kind==="heavy"||t.kind==="marshal")&&!t.charge&&!e&&!dr(this);if(t.hp=Math.max(0,t.hp-(l?Math.ceil(n*.25):o?Math.ceil(n*.5):n)),t.hp||(this.finishMark=.18),this.emit("impact",{...pi(s),damage:r-t.hp,core:e,armor:o,lethal:!t.hp}),o&&this.emit("plate"),t.special&&t.hp>0&&t.hp*2<=t.maxHp&&!t.rage&&(t.rage=!0,this.emit("rage",t)),e&&t.hp&&t.human&&t.charge>0&&(t!==this.boss||t.kind==="wraith"&&!t.rage)&&(t.charge=0,t.cooldown=1.6,this.emit("stagger",t)),t.hp>0&&!a&&$i(t)&&this.emit("overdrive",t),e&&Yh(t,"core")==="disrupt"&&this.emit("disrupt",t),t.human&&(t.shove=Math.min(3.1,.78+.26*n)*(t===this.boss?.5:1),t.twist=(this.shots%2?1:-1)*(e?.24:.146)),t.hurtTime=.09,t.hp===0){this.drones.splice(this.drones.indexOf(t),1),t.human&&!this.reduced&&(t.fallAt=this.time,this.fallen.push(t)),this.kills++,this.chain++,this.longest=Math.max(this.longest,this.chain),this.comboEnd=this.time+4.1;let c=(t.score+(e?40:0))*this.multiplier;this.score+=c,this.emit("kill",{...pi(t),points:c,core:e,r:t.r,boss:t===this.boss}),t===this.boss&&(this.bosses++,this.wave===this.waves.length?this.end(!0):(this.drones.length=this.bolts.length=0,this.spawnIndex=this.waves[this.wave-1].length,this.boss=null))}}fireBolt(t,e=0,n=0,s=0){let r=pi(t),a=pi(this.player);t.human&&(r.y+=.25*t.size,t.flash=.12);let l=Math.hypot(a.z-t.z,a.x-t.x)||1,o=(a.z-t.z)/l,c=(t.x-a.x)/l;r.x+=n*t.r*o,r.z+=n*t.r*c,a.x+=e*o,a.z+=e*c;let h=(t===this.boss?1.55:1.32)*(this.veteran?.78:1)+s;this.bolts.push({...r,origin:r,to:a,age:0,duration:h,id:++this.serial,kind:"bolt",r:.27,hurt:t.hurt})}pulse(t){return ic(this,"press",t)?(this.emit("pulse"),!0):!1}attacks(){let t=dr(this);ic(this,"tick",!0);for(let e of this.drones){if(e.age+=me,e.hurtTime=Math.max(0,e.hurtTime-me),this.moveEnemy(e),e===this.boss&&e.age>=e.nextEscort&&(e.nextEscort+=e.rage?6:8,this.drones.length<4&&this.spawn(e.kind==="bastion"?"wing":e.human?"runner":"dart",this.serial%2===0?2:-2)),t)continue;let n=Yh(e,"tick",this.veteran);if(n==="warning"){if(e.special){let s=e.kind==="bastion"?["fan","duo"]:["duo","fan"];e.pattern=e.rage&&e.volley%2===0?"cross":s[e.volley%2]}this.emit("warning",e)}if(fs[n]){e.special&&(e.cooldown=(e.rage?.81:1.53)*(this.veteran?.72:1));let s=e.kind==="marshal"?e.volley%2?fs.duo:fs.fan:fs[n];for(let[r,a,l]of s)this.fireBolt(e,a,r,l);this.emit("incoming",pi(e))}}for(let e=this.bolts.length-1;e>=0;e--){let n=this.bolts[e];n.age+=me;let s=Math.min(1,n.age/n.duration);for(let r of["x","y","z"])n[r]=n.origin[r]+(n.to[r]-n.origin[r])*s;if(s>=1){if(this.bolts.splice(e,1),this.shield>0||Math.hypot(this.player.x-n.to.x,this.player.z-n.to.z)>1.18)continue;if(this.damageTaken+=n.hurt,this.health=Math.max(0,this.health-n.hurt),this.flash=.32,this.shield=.46,this.chain=0,this.emit("damage",n.hurt),!this.health){this.end(!1);return}}}}end(t){this.status==="active"&&(this.status=t?"won":"lost",t&&(this.spawnIndex=this.waves[this.wave-1].length,this.score+=this.health*10+this.accuracy*15,this.drones.length=0,this.bolts.length=0,this.boss=null),this.emit(this.status))}step(t){if(this.status!=="active")return;this.time+=me,this.recoilSpeed-=(this.recoil*390+this.recoilSpeed*26)*me,this.recoil+=this.recoilSpeed*me,this.finishMark=Math.max(0,this.finishMark-me),this.kick=Ai(this.kick,0,19,me);for(let r of["hit","critical","flash","shield"])this[r]=Math.max(0,this[r]-me);for(this.time>=this.comboEnd&&(this.chain=0),this.reduced=!!t.reduced,this.reduced&&(this.fallen.length=0);this.fallen.length&&this.time-this.fallen[0].fallAt>=.46;)this.fallen.shift();if(this.spatial=!!t.spatial,this.updatePlayer(t),this.intermission>0){this.intermission=Math.max(0,this.intermission-me),this.intermission===0&&(this.wave++,this.recovery=0,ic(this,"wave",!0),this.waveTime=this.spawnIndex=0,this.nextSupply=6.2,this.weapon=Jl(),this.arrivals(),this.emit("wave",this.wave));return}this.waveTime+=me,this.arrivals();for(let r=this.crates.length-1;r>=0;r--){let a=this.crates[r];a.age+=me,a.x=a.side*(5.7-1.15*a.age)*(this.frame.axes?.62:Wt(this.frame.wide/.82,.45,1)),a.y=1.17+Math.sin(a.age*3)*.24,a.age>8.5&&this.crates.splice(r,1)}let e=this.target(t.aim,t.assist);this.autoFocus!==e?.obj&&(this.autoFocus=e?.obj,this.focusTime=0),this.focusTime+=me;let n=t.fire||t.auto&&e&&this.focusTime>.113,s=this.weapon;if(this.recovery=Math.max(0,this.recovery-1),this.weapon=np(s,!0,n&&this.recovery===0,t.manual),this.weapon.shot&&(this.recovery=ds(this.gun,this.tier).interval,this.fire(e,t.aim)),this.status==="active"){if(this.weapon.reload===72&&this.emit("reload"),s.reload===1&&this.emit("loaded"),!this.remaining){if(this.wave===this.waves.length){this.end(!0);return}this.bolts.length=this.crates.length=0,this.intermission=2.7,this.health=Math.min(100,this.health+12),this.weapon=Jl(),this.emit("clear",this.wave);return}this.attacks()}}};var Wn=(i,t)=>({phase:i,mode:t,armed:!1,held:!1}),tu=()=>Wn("home","none"),Qh=i=>i==="camera"||i==="rear",Ei=i=>Qh(i.mode)&&["loading","practice","active"].includes(i.phase),Xn=i=>i.phase==="active"&&(i.mode==="pointer"||i.mode==="rear"||i.armed),sc=i=>Xn(i)&&i.mode==="camera"&&i.held;function eu(i,t){let{phase:e,mode:n}=i;if(t==="home")return tu();if(t==="pointer"&&e!=="active")return Wn("active","pointer");if(Qh(t)&&e!=="active"&&!Ei(i))return Wn("loading",t);if(t==="resume"&&e==="paused")return Wn(Qh(n)?"loading":"active",n);if(t==="pause"&&["active","practice","loading"].includes(e))return Wn("paused",n);if(t==="failed"&&Ei(i))return Wn("error",n);if(t==="connected"&&e==="loading")return Wn("practice",n);if(t==="deploy"&&n==="rear"&&e==="practice")return Wn("active",n);if(n==="camera"&&(e==="practice"||e==="active")){if(t==="lost")return Wn(e,n);if(t==="open")return{...i,armed:!0,held:!1};if(t==="pinch"&&i.armed)return{...i,held:!0};if(t==="deploy"&&e==="practice"&&i.armed)return Wn("active",n)}return Xn(i)&&(t==="win"||t==="lose")?Wn(t==="win"?"won":"lost",n):i}function up(i){for(let t of i?.getTracks()??[])t.stop()}var rc=class{constructor({video:t,ready:e,sample:n,error:s,getStream:r=()=>navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}}}),makeWorker:a=()=>new Worker(new URL("./tracker.js",document.baseURI)),bitmap:l=u=>createImageBitmap(u),request:o=u=>requestAnimationFrame(u),cancel:c=u=>cancelAnimationFrame(u),clock:h=()=>performance.now()}){Object.assign(this,{video:t,ready:e,sample:n,error:s,getStream:r,makeWorker:a,bitmap:l,request:o,cancel:c,clock:h}),this.run=null}start(){this.stop();let t=this.run={ready:!1,playing:!1,started:!1,frame:null,seq:0,busy:!1,sent:-1/0,lastTime:-1,lastReply:this.clock()};this.open(t)}stop(){let t=this.run;t&&(this.run=null,t.frame!==null&&this.cancel(t.frame),t.worker&&(t.worker.onmessage=t.worker.onerror=null,t.worker.terminate()),t.track?.removeEventListener("ended",t.ended),t.stream&&this.video.srcObject===t.stream&&(this.video.pause(),this.video.srcObject=null),up(t.stream))}fail(t,e){this.run===t&&(this.stop(),this.error(e))}async open(t){try{let e=await this.getStream();if(this.run!==t)return up(e);if(t.stream=e,t.track=e.getVideoTracks()[0],!t.track||t.track.readyState==="ended")return this.fail(t,"ended");t.ended=()=>this.fail(t,"ended"),t.track.addEventListener("ended",t.ended),this.video.srcObject=e,t.lastReply=this.clock();let n=t.worker=this.makeWorker();if(n.onerror=()=>this.fail(t,"model"),n.onmessage=({data:s})=>{if(this.run===t)if(s.type==="ready")t.ready=!0,this.activate(t);else if(s.type==="frame"){if(!t.started||!t.busy||s.seq!==t.seq)return;t.busy=!1,t.lastReply=this.clock();let r=t.lastReply-t.sent>320;this.sample(r?null:s.marks,s.aspect,t.lastReply)}else s.type==="error"&&this.fail(t,"model")},n.postMessage({type:"boot"}),t.frame=this.request(()=>this.pump(t)),await this.video.play(),this.run!==t)return;t.playing=!0,this.activate(t)}catch(e){this.fail(t,e?.name||"camera")}}activate(t){!t.started&&t.ready&&t.playing&&(t.lastReply=this.clock(),t.started=!0,this.ready())}async pump(t){if(this.run!==t)return;let e=this.clock();if(e-t.lastReply>(t.started?6500:24e3))return this.fail(t,"timeout");t.frame=this.request(()=>this.pump(t));let n=this.video;if(!t.started||t.busy||n.readyState<2||e-t.sent<32||n.currentTime===t.lastTime)return;t.busy=!0,t.lastTime=n.currentTime,t.sent=e;let s=++t.seq,r;try{if(r=await this.bitmap(n),this.run!==t)return r.close();t.worker.postMessage({type:"detect",seq:s,time:e,bitmap:r},[r])}catch{r?.close(),this.fail(t,"frame")}}};var ac=class{constructor(t,e){this.translate=e,this.panel=document.getElementById("offline"),this.button=this.panel.querySelector("button"),this.base=new URL("./",location.href),this.url=new URL("dustline-offline.js",this.base).href,this.state="save",this.panel.hidden=!(t&&isSecureContext&&"serviceWorker"in navigator&&"caches"in window),!this.panel.hidden&&(navigator.serviceWorker.controller?.scriptURL===this.url&&(this.state="saved"),this.refresh())}refresh(){let t=this.translate;this.button.disabled=["saving","saved","update"].includes(this.state),this.button.querySelector("span").textContent=t("offline_"+this.state),this.panel.querySelector("p").textContent=t("offline_"+(this.state==="error"?"errorHint":this.state==="saved"?"done":"hint")),this.panel.dataset.state=this.state}async save(){if(!(this.panel.hidden||this.button.disabled)){this.state="saving",this.refresh();try{let t=navigator.serviceWorker,e=await t.getRegistration(this.base.href);if(e?.scope===this.base.href&&[e.installing,e.waiting,e.active].some(r=>r&&r.scriptURL!==this.url))throw Error("Another worker owns this site");let n=await t.register(this.url,{scope:this.base.href,updateViaCache:"none"}),s=n.installing||n.waiting||n.active;if(!s)throw Error("Install unavailable");this.state=await new Promise((r,a)=>{let l=()=>{let o=s.state;if(o==="activated")r("saved");else if(o==="installed"&&n.active&&n.active!==s)r("update");else if(o==="redundant")a(Error("Offline install failed"));else return;s.removeEventListener("statechange",l)};s.addEventListener("statechange",l),l()})}catch{this.state="error"}this.refresh()}}};function fp(i){try{i?.end().catch(()=>{})}catch{}}function nu(i){try{i?.cancel()}catch{}}var oc=class{constructor({overlay:t,prepare:e,ready:n,frame:s,exit:r,error:a,request:l=(h,u)=>navigator.xr.requestSession(h,u),schedule:o=h=>setTimeout(h,3e4),clear:c=h=>clearTimeout(h)}){Object.assign(this,{overlay:t,prepare:e,ready:n,frame:s,exit:r,error:a,request:l,schedule:o,clear:c}),this.run=null}start(){this.stop();let t=this.run={id:null,ready:!1};t.timer=this.schedule(()=>{t.ready||this.fail(t,"timeout")}),this.connect(t)}async connect(t){try{let e=await this.request("immersive-ar",{requiredFeatures:["local","hit-test","dom-overlay"],domOverlay:{root:this.overlay}});if(this.run!==t)return fp(e);if(t.session=e,t.done=()=>this.interrupt(t,!0),t.hidden=()=>{e.visibilityState==="hidden"&&this.interrupt(t,!1)},t.reset=()=>this.interrupt(t,!1),e.addEventListener("end",t.done),e.addEventListener("visibilitychange",t.hidden),!e.domOverlayState)throw new Error("No screen controls");let n=await this.prepare(e);if(this.run!==t)return;t.layer=n;let s=await e.requestReferenceSpace("local");if(this.run!==t)return;t.local=s,s.addEventListener("reset",t.reset);let r=await e.requestReferenceSpace("viewer");if(this.run!==t)return;let a=await e.requestHitTestSource({space:r});if(this.run!==t)return nu(a);t.source=a,this.clear(t.timer),t.ready=!0,t.tick=(l,o)=>{if(this.run===t){t.id=null;try{this.frame(l,o,t),this.run===t&&(t.id=e.requestAnimationFrame(t.tick))}catch(c){this.fail(t,c.name)}}},this.ready(),this.run===t&&(t.id=e.requestAnimationFrame(t.tick))}catch(e){this.fail(t,e?.name)}}place(){let t=this.run;t?.source&&(nu(t.source),t.source=null)}fail(t,e){this.run===t&&(this.stop(),this.error(e))}interrupt(t,e){this.run===t&&(this.stop(e),this.exit())}stop(t=!1){let e=this.run;if(!e)return;this.run=null,e.ready||this.clear(e.timer);let n=e.session;if(n){if(n.removeEventListener("end",e.done),n.removeEventListener("visibilitychange",e.hidden),e.local?.removeEventListener("reset",e.reset),e.id!==null)try{n.cancelAnimationFrame(e.id)}catch{}nu(e.source),t||fp(n)}}};var ly=()=>({audio:!1,video:{facingMode:{exact:"environment"},width:{ideal:1280},height:{ideal:720},frameRate:{ideal:30,max:30}}});async function cy(){let i=window.DeviceOrientationEvent;return i?typeof i.requestPermission!="function"?!0:await i.requestPermission()==="granted":!1}function dp(i){for(let t of i?.getTracks()??[])t.stop()}var lc=class{constructor({video:t,ready:e,error:n,direction:s,openVideo:r=()=>navigator.mediaDevices.getUserMedia(ly()),requestMotion:a=cy,watch:l=u=>window.addEventListener("deviceorientation",u),unwatch:o=u=>window.removeEventListener("deviceorientation",u),schedule:c=u=>setTimeout(u,3e4),clear:h=u=>clearTimeout(u)}){Object.assign(this,{video:t,ready:e,error:n,direction:s,openVideo:r,requestMotion:a,watch:l,unwatch:o,schedule:c,clear:h}),this.run=null}start(t=!0){this.stop();let e=this.run={};e.timer=this.schedule(()=>this.fail(e,"timeout")),t&&this.motion(e),this.connect(e)}async motion(t){try{if(!await this.requestMotion()||t!==this.run)return;t.listen=n=>{this.run===t&&this.direction(n)},this.watch(t.listen)}catch{}}async connect(t){try{let e=await this.openVideo();if(t!==this.run)return dp(e);t.stream=e;let n=t.track=e.getVideoTracks()[0];if(!n||n.readyState==="ended")return this.fail(t,"ended");if(n.getSettings?.().facingMode==="user")return this.fail(t,"NotFoundError");if(t.ended=()=>this.fail(t,"ended"),n.addEventListener("ended",t.ended),this.video.srcObject=e,await this.video.play(),t!==this.run)return;this.clear(t.timer),t.timer=null,this.ready()}catch(e){this.fail(t,e?.name||"camera")}}fail(t,e){this.run===t&&(this.stop(),this.error(e))}stop(){let t=this.run;t&&(this.run=null,t.timer!==null&&this.clear(t.timer),t.listen&&this.unwatch(t.listen),t.ended&&t.track.removeEventListener("ended",t.ended),t.stream&&this.video.srcObject===t.stream&&(this.video.pause(),this.video.srcObject=null),dp(t.stream))}};var Ji=Math.PI/180,iu=(i,t)=>i.x*t.x+i.y*t.y+i.z*t.z,pp=(i,t,e,n)=>({x:i.x*e+t.x*n,y:i.y*e+t.y*n,z:i.z*e+t.z*n});function hy(i,t=0){let{alpha:e,beta:n,gamma:s}=i;if(![e,n,s,t].every(Number.isFinite))return null;let r=Math.cos(e*Ji),a=Math.sin(e*Ji),l=Math.cos(n*Ji),o=Math.sin(n*Ji),c=Math.cos(s*Ji),h=Math.sin(s*Ji),u=Math.cos(t*Ji),f=Math.sin(t*Ji),d={x:r*c-a*o*h,y:a*c+r*o*h,z:-l*h},g={x:-a*l,y:r*l,z:o},y={x:-r*h-a*o*c,y:-a*h+r*o*c,z:-l*c};return{right:pp(d,g,u,-f),up:pp(d,g,f,u),forward:y,screenAngle:t}}function uy(i,t){let e=t.forward,n=iu(i.right,e),s=iu(i.up,e),r=iu(i.forward,e);return{yaw:Math.atan2(n,r),pitch:Math.atan2(s,Math.hypot(n,r))}}var cc=class{constructor(){this.clear()}clear(){this.latest=null,this.center()}center(){this.anchor=this.latest,this.yaw=this.pitch=this.dx=this.dy=0,this.desiredYaw=this.desiredPitch=0}direction(t,e){let n=hy(t,e);if(!n)return!1;let s=this.latest&&n.screenAngle!==this.latest.screenAngle;this.latest=n,s&&this.center(),this.anchor||(this.anchor=n);let r=uy(this.anchor,n);return this.desiredYaw=Wt(r.yaw,-1.24,1.24),this.desiredPitch=Wt(r.pitch,-.85,.85),!0}drag(t,e,n,s,r){let a=1.52*r/Math.max(1,Math.min(n,s));this.dx=Wt(this.dx+t*a,-1.27-this.yaw,1.27-this.yaw),this.dy=Wt(this.dy-e*a,-.81-this.pitch,.81-this.pitch)}update(t){let e=Math.hypot(this.yaw-this.desiredYaw*t,this.pitch-this.desiredPitch*t),n=20+Math.min(55,e*250);return this.yaw=Ai(this.yaw,this.desiredYaw*t,n,1/60),this.pitch=Ai(this.pitch,this.desiredPitch*t,n,1/60),{yaw:Wt(this.yaw+this.dx,-1.27,1.27),pitch:.065+Wt(this.pitch+this.dy,-.81,.81)}}};function mp({userAgent:i,userAgentData:t,maxTouchPoints:e},n=!1){return(e>0||n)&&(/iPhone|iPod/.test(i)||/Android/.test(i)&&(/Mobile/i.test(i)||t?.mobile===!0))}var hc=class{constructor(t,e,n,s){this.canvas=t,this.pad=e,this.fire=n,this.handlers=s,this.view=new cc,this.reset();let r=(a,l)=>{!s.active()||a.button!==0||a.pointerType==="mouse"||this.points.has(a.pointerId)||[...this.points.values()].some(o=>o.role===l)||s.hand()&&l!=="walk"||(a.preventDefault(),a.currentTarget.setPointerCapture(a.pointerId),this.points.set(a.pointerId,{role:l,x:a.clientX,y:a.clientY}),l==="walk"&&this.moveStick(a),l==="fire"&&(this.triggerId=a.pointerId,this.tap=!0,this.fire.classList.add("pressed")))};for(let[a,l]of[[t,"aim"],[e,"walk"],[n,"fire"]]){a.addEventListener("pointerdown",o=>r(o,l)),a.addEventListener("contextmenu",o=>o.preventDefault()),a.addEventListener("pointermove",o=>{let c=this.points.get(o.pointerId);if(!c||!s.active())return;if(c.role==="walk")return this.moveStick(o);let h=o.clientX-c.x,u=o.clientY-c.y;this.view.drag(h,u,t.clientWidth,t.clientHeight,s.sensitivity()),c.x=o.clientX,c.y=o.clientY});for(let o of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(o,c=>this.release(c.pointerId,o==="pointercancel"))}n.addEventListener("click",a=>{!a.detail&&s.active()&&!s.hand()&&a.pointerType!=="touch"&&(this.tap=!0)})}release(t,e){let n=this.points.get(t);n&&(this.points.delete(t),n.role==="walk"&&this.neutral(),n.role==="fire"&&(this.fire.classList.remove("pressed"),this.triggerId=null,e&&(this.tap=!1)))}moveStick(t){let e=this.pad.getBoundingClientRect(),n=(t.clientX-e.left-e.width/2)/(e.width*.38),s=(t.clientY-e.top-e.height/2)/(e.height*.38),r=Math.hypot(n,s),a=r<.13?0:Math.min(1,(r-.13)/.87)/r;this.stick={x:n*a,z:-s*a},this.pad.firstElementChild.style.transform="translate("+this.stick.x*80+"%,"+-this.stick.z*80+"%)"}neutral(){this.stick={x:0,z:0},this.pad.firstElementChild.style.transform=""}layout(t,e){let n=t>e;this.wide!==void 0&&this.wide!==n&&this.clearContacts(),this.wide=n}clearContacts(){this.points=new Map,this.neutral(),this.fire.classList.remove("pressed"),this.triggerId=null,this.tap=this.reload=!1}reset(){this.clearContacts(),this.aim={x:0,y:0},this.view.center()}sample(t,e,n,s){let r=this.view.update(s.sensitivity/100);this.aim=t?{x:e.x,y:e.y}:{x:0,y:0};let a={aim:this.aim,locked:!t,...r,walkX:this.stick.x,walkZ:this.stick.z,manual:this.reload,fire:!!(n||this.tap||this.triggerId!==null),auto:s.auto,assist:t?.031:.028,reduced:s.reduced};return this.tap=this.reload=!1,a}};var su=i=>({lefty:i?.lefty===!0,roomy:i?.roomy===!0,vibration:i?.vibration===!0}),fy=new Map([["kill",16],["damage",32],["pulse",45],["loaded",9]]);function gp(i,t,e,n,s){if(!e||!n||!i.vibration)return;let r=fy.get(t);if(r)try{s.vibrate?.(r)}catch{}}var uc=class{constructor(t){this.prefs=t,this.mood=0}unlock(){if(!(this.disabled||this.prefs.mute))try{if(!this.ctx){let t=this.ctx=new AudioContext,e=t.createDynamicsCompressor();e.threshold.value=-9,e.ratio.value=8,e.attack.value=.004,e.release.value=.14,e.connect(t.destination),this.sfx=t.createGain(),this.music=t.createGain(),this.sfx.connect(e),this.music.connect(e),this.song=new Audio,this.song.preload="none",this.song.loop=!0,t.createMediaElementSource(this.song).connect(this.music),this.noise=t.createBuffer(1,t.sampleRate,t.sampleRate);let n=this.noise.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;this.music.gain.value=this.sfx.gain.value=0,this.mix()}this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{})}catch{this.disabled=!0}}mix(t=this.mood){this.mood=t;let e=this.ctx;if(!e||this.disabled)return;let n=this.prefs,s=a=>n.mute?0:(a/100)**1.65,r=s(n.music)*t;this.sfx.gain.setTargetAtTime(s(n.sound),e.currentTime,.022),this.music.gain.setTargetAtTime(r,e.currentTime,.16),Ud(this.song,r>0)}duck(){let t=this.ctx,e=this.music.gain;e.cancelScheduledValues(t.currentTime),e.setTargetAtTime(e.value*.56,t.currentTime,.023),e.setTargetAtTime((this.prefs.music/100)**1.65*this.mood,t.currentTime+.15,.22)}sound(t,e=!1,n=1){let s=this.ctx;if(!s||this.disabled||this.prefs.mute||!this.prefs.sound)return;let r=(.94+Math.random()*.12)*(t==="fire"?n:1),a=(l,o,c,h,u,f=0)=>{let d=s.currentTime+f,g=s.createGain(),y=l==="noise",m=y?s.createBufferSource():s.createOscillator(),p=y?s.createBiquadFilter():m;y?(m.buffer=this.noise,p.type="lowpass",p.Q.value=1.12,m.connect(p)):m.type=l,p.frequency.setValueAtTime(o*r,d),p.frequency.exponentialRampToValueAtTime(c*r,d+u),g.gain.setValueAtTime(1e-4,d),g.gain.exponentialRampToValueAtTime(h,d+.003),g.gain.exponentialRampToValueAtTime(1e-4,d+u),p.connect(g),g.connect(this.sfx),y?m.start(d,Math.random()*(1-u)):m.start(d),m.stop(d+u+.01),m.onended=()=>{m.disconnect(),p.disconnect(),g.disconnect()}};switch(t){case"fire":a("noise",10400,1040,.46,.082),a("triangle",262,54,.42,.21/n),a("noise",1520,153,.35,.24/n,.009),a("noise",5410,2030,.17,.066,.045/n),n>1.3?a("sine",1900,219,.18,.137):a("triangle",1780,821,.071,.072,.079/n);break;case"plate":a("sine",2950,2380,.123,.22,.017),a("triangle",4830,1190,.071,.111,.021);break;case"hit":a("noise",2700,850,.21,.094,.013),a("sine",e?2010:1330,e?1370:755,.154,.126,.024);break;case"kill":case"intercept":a("noise",4100,88,.72,.56),a("sine",164,28,.46,.42),a("triangle",578,1420,.14,.13,.06);break;case"damage":a("noise",1900,86,.93,.53),a("sawtooth",124,39,.21,.44),this.duck();break;case"incoming":a("noise",4120,275,.21,.21),a("triangle",538,114,.16,.31);break;case"disrupt":a("noise",4800,115,.24,.21),a("sine",1700,260,.27,.23);break;case"overdrive":a("sawtooth",80,188,.116,.51),a("noise",250,1400,.16,.65);break;case"pulse":a("noise",7400,340,.36,.48),a("sine",560,45,.46,.47),a("triangle",115,1750,.12,.31,.08);break;case"reload":a("noise",3800,280,.37,.32),a("square",257,140,.048,.154,.12);break;case"loaded":case"tap":a("noise",4700,1260,.23,.078),a("sine",430,815,.175,.129);break;case"heal":case"clear":case"won":a("triangle",315,1140,.27,.4),a("sine",970,1440,.125,.47,.19);break;case"lost":a("triangle",314,38,.3,.88);break;case"warning":a("triangle",410,870,.093,.25);break}}};var In=i=>Math.min(10,1+Math.floor(i/100)),Sa=[1,2,4,6,8,10],Ma=(i,t)=>Number.isSafeInteger(i)&&i>=0&&i<=t,pr=(i,t)=>Ma(t,5)&&In(i.xp)>=Sa[t],ba=(i,t)=>Ma(t,3)&&(t<2||i.stars[t-1]>0);function ru(i,t){return pr(i,t)?(i.gun=t,!0):!1}function fc(i,t){return ba(i,t)?(i.op=t,!0):!1}function wa(i){let t={xp:Ma(i?.xp,999999)?i.xp:0,gun:0,op:0,stars:[0,0,0,0],scores:Array(8).fill(0)};for(let e=0;e<4;e++){let n=Array.isArray(i?.stars)?i.stars[e]:null;ba(t,e)&&Ma(n,3)&&(t.stars[e]=n)}return Array.isArray(i?.scores)&&(t.scores=t.scores.map((e,n)=>Ma(i.scores[n],9999999999)?i.scores[n]:0)),ru(t,i?.gun),fc(t,i?.op),t}function xp(i,t){if(t.reward||!["won","lost"].includes(t.status)||!ba(i,t.op))return;let e=t.status==="won",n=e?1+ +(t.health>=60)+ +(t.accuracy>=60):0,s=i.stars[t.op],r=Math.max(0,n-s),a=i.xp,l=t.kills*5+(e?30:0)+r*20;return i.xp=Math.min(999999,a+l),i.stars[t.op]=Math.max(s,n),t.reward={stars:n,earned:r,gain:i.xp-a,previous:In(a),level:In(i.xp)},t.reward}var dc=[30,50,80],au=9999;function _p(i,t,e,n){return!e||t!==n||t>=3||i<dc[t]?{parts:i,tier:t,ok:!1}:{parts:i-dc[t],tier:t+1,ok:!0}}function ou(i,t,e,n,s,r,a){if(!e||n)return{parts:i,claimed:t,gain:0};let l=Math.min(au,i+r+(s&&!t?a:0));return{parts:l,claimed:t||s,gain:l-i}}var Ci=i=>i.status==="won",Ta=[[12,i=>i.kills>=5],[15,i=>i.headHits>=5],[18,i=>i.blocks>=3],[20,i=>i.longest>=8],[20,i=>Ci(i)&&i.accuracy>=80],[25,i=>Ci(i)&&i.damageTaken===0],[25,i=>Ci(i)&&i.hunt===1],[25,i=>Ci(i)&&i.hunt===2],[45,i=>Ci(i)&&i.hunt===3],[30,i=>Ci(i)&&i.veteran]],pc=(i,t)=>Number.isSafeInteger(i)&&i>=0&&i<=t?i:0,mc=(i,t,e)=>Array.from({length:t},(n,s)=>e(Array.isArray(i)?i[s]:null,s));function ms(i,t){let e=mc(i?.wins,3,s=>pc(s,999999));(!e[0]||!e[1])&&(e[2]=0);let n={parts:pc(i?.parts,au),tiers:mc(i?.tiers,6,(s,r)=>t&&pr(t,r)?pc(s,3):0),claimed:mc(i?.claimed,Ta.length,s=>s===!0),scores:mc(i?.scores,6,s=>pc(s,9999999999)),hunt:0,wins:e};return lu(n,i?.hunt),n}function lu(i,t){return!Number.isInteger(t)||t<0||t>3||t===3&&!(i.wins[0]&&i.wins[1])?!1:(i.hunt=t,!0)}function vp(i,t,e,n){if(e!==t.gun||!pr(t,e))return!1;let s=_p(i.parts,i.tiers[e],!0,n);return s.ok?(i.parts=s.parts,i.tiers[e]=s.tier,!0):!1}function yp(i,t,e){if(e.loot||e.reward||!["won","lost"].includes(e.status))return;if(e.hunt){let a=t.xp,l=e.kills*5+(Ci(e)?30+20*e.bosses:0);t.xp=Math.min(999999,t.xp+l),e.reward={stars:0,earned:0,gain:t.xp-a,previous:In(a),level:In(t.xp)},Ci(e)&&(i.wins[e.hunt-1]=Math.min(999999,i.wins[e.hunt-1]+1))}else if(!xp(t,e))return;let n=i.parts,s=[],r=Math.min(24,e.kills*2)+(Ci(e)?e.hunt?40:20:0);return i.parts=ou(i.parts,!1,!0,!1,!1,r,0).parts,Ta.forEach(([a,l],o)=>{let c=ou(i.parts,i.claimed[o],!0,!1,l(e),0,a);!i.claimed[o]&&c.claimed&&s.push(o),i.parts=c.parts,i.claimed[o]=c.claimed}),e.loot={gain:i.parts-n,complete:s,hunt:e.hunt},e.reward}var py=`
tag|눈앞에 나타난 드론을 조준하세요.|Aim at the drones around you.|目の前のドローンを狙え。|瞄准眼前的无人机。
frontTag|손짓으로 조준해 드론 공습을 막아내세요.|Aim by hand. Stop the drone raid.|手で狙い、ドローンの襲撃を防ごう。|用手势瞄准，击退无人机。
camera|AR 전투 시작|Start AR|ARで出撃|开始 AR 战斗
roomStart|공간 AR 시작|Start spatial AR|空間ARで出撃|开始空间 AR
spatial|공간 AR|Spatial AR|空間AR|空间 AR
direction|방향 AR|Rotation AR|回転AR|方向 AR
swipeAim|터치 조준|Touch aim|タッチ照準|触控瞄准
basic|간편 AR로 전환|Switch to basic AR|かんたんARに切替|切换至简易 AR
basicStart|간편 AR 시작|Start basic AR|かんたんARを開始|开始简易 AR
roomPermission|공간 AR을 허용한 뒤 밝은 곳에서 바닥이나 테이블을 비추세요.|Allow AR access and point your camera at a well-lit floor or table.|ARを許可し、明るい床やテーブルにカメラを向けます。|请允许使用 AR，然后将镜头对准光线充足的地面或桌面。
scanning|바닥 찾는 중|Scan a surface|平面を探索中|寻找平面
found|배치 준비 완료|Surface found|配置できます|可放置
scanHelp|제자리에서 밝은 바닥이나 테이블을 비추고 휴대폰을 좌우로 천천히 움직이세요.|Stay in place. Slowly pan across a well-lit floor or table.|その場で明るい床やテーブルに向け、端末をゆっくり左右に動かします。|请在原地对准明亮的地面或桌面，缓慢左右移动手机。
placeHelp|원 주변에 가상 적이 나타납니다. 폰을 돌려 조준하고 발사를 길게 누르세요.|Virtual enemies appear by the ring. Turn to aim and hold Fire.|円の周りに仮想の敵が出ます。端末を向けて射撃を長押し。|虚拟敌人在圆环周围出现。转动手机瞄准，长按开火。
place|여기에 배치|Place here|ここに配置|放置在这里
relocalize|추적이 멈췄어요. 배치한 곳을 다시 비춰 주세요.|Tracking paused. Point back at the surface.|追跡が停止しました。配置した場所にカメラを戻してください。|追踪暂停，请重新对准放置区域。
roomError|공간 AR을 열 수 없어요|Spatial AR unavailable|空間ARを開始できません|无法启动空间 AR
roomDenied|브라우저에서 증강현실 권한을 허용하거나 후면 카메라로 간편 AR을 시작하세요.|Allow AR in your browser or start basic AR with the rear camera.|ブラウザでARを許可するか、背面カメラでかんたんARを開始してください。|请在浏览器里允许 AR，或用后置相机开始简易 AR。
roomFail|공간 추적을 시작하지 못했습니다. 간편 AR에서는 후면 카메라와 휴대폰 방향을 이용합니다.|Spatial tracking could not start. Basic AR uses the rear camera and phone orientation.|空間追跡を開始できません。かんたんARでは背面カメラと端末の向きを使います。|无法开启空间追踪。简易 AR 使用后置相机和手机方向。
spatialHelp|지원하는 휴대폰에서는 바닥이나 테이블의 원 위에 전장을 배치합니다. 제자리에서 폰을 돌려 조준하고 발사 버튼을 누르세요. 다시 연결할 때는 배치할 곳을 새로 정합니다.|On supported phones, place the arena on a floor or table. Stay in place, turn to aim and hold Fire. After reconnecting, place it again.|対応機種では床やテーブルに配置します。その場でスマホを動かして狙い、射撃を長押し。再接続時は置き直します。|在支持的手机上将战场放到地面或桌面。在原地转动手机瞄准，长按开火。重连时请重新放置。
frontPlay|손동작 전투|Hand tracking|手の動きで出撃|手势战斗
pointer|터치 훈련장|Touch training|タッチ訓練場|触控训练场
phone|휴대폰 전용 게임|Play on your phone|スマホ専用ゲーム|仅限手机游玩
phoneScan|휴대폰 카메라로 QR 코드를 비추면 게임이 열립니다.|Scan the QR code with your phone camera to open the game.|スマホのカメラでQRコードを読み取ってください。|用手机相机扫描二维码即可打开游戏。
fire|발사|Fire|射撃|开火
align|정면 다시 맞추기|Recenter view|正面に戻す|重新校准
camRear|후면 카메라|Rear camera|背面カメラ|后置摄像头
camMode|전면 손동작|Front · Hand|前面・手の動き|前置手势
method|카메라 모드|Camera mode|カメラモード|相机模式
gyro|휴대폰을 움직여 조준|Aim by moving phone|スマホを動かして狙う|移动手机瞄准
steady|정면 맞추기|Set your view|正面を合わせる|校准视角
steadyMotion|제자리에서 폰을 돌려 조준하세요. 방향만 추적하며, 이동은 반영되지 않습니다.|Turn your phone to aim. This mode tracks rotation only. Stay in place.|その場で端末を回して狙います。向きだけを追跡し、移動は反映しません。|请在原地转动手机瞄准。此模式仅追踪方向，不追踪位置。
steadyTouch|동작 추적이 꺼져 있습니다. 화면을 밀어 조준하고 발사 버튼을 길게 누르세요.|Motion tracking is off. Swipe to aim and hold Fire to shoot.|動きの追跡はオフです。画面をスワイプして狙い、射撃を長押しします。|动作追踪已关闭。滑动屏幕瞄准，长按开火。
face|이 방향으로 시작|Start facing here|この向きで開始|以此方向开始
rearPermission|후면 카메라를 허용해 주세요. 동작 센서도 허용하면 폰으로 조준할 수 있습니다.|Allow the rear camera. Allow motion access to aim by turning your phone.|背面カメラを許可してください。モーションも許可すると端末を動かして狙えます。|请允许使用后置摄像头。允许动作传感器后可以转动手机瞄准。
switchInput|터치 훈련장으로 전환|Switch to touch|タッチ操作に変更|切换到触控训练
useCamera|카메라 전투로 전환|Switch to camera|カメラ操作に変更|切换到摄像头
permission|전면 카메라를 허용해 주세요. 손 인식 준비에 잠시 시간이 걸립니다.|Allow the front camera. Hand tracking takes a moment to load.|前面カメラを許可してください。認識の準備に少し時間がかかります。|请允许使用前置摄像头，手势识别准备需要一点时间。
denied|휴대폰 설정에서 카메라 접근을 허용하고 다시 연결하세요.|Allow camera access in your phone settings and reconnect.|スマホの設定でカメラを許可し、再接続してください。|请在手机设置中允许相机权限后重试。
missing|선택한 카메라를 열 수 없습니다. 다른 카메라를 선택하거나 터치 훈련장으로 들어가세요.|Camera unavailable. Choose a different camera in Settings or try touch training.|カメラを開けません。設定で別のカメラを選ぶかタッチ訓練場をご利用ください。|无法开启所选相机。请切换相机或尝试触控训练。
secure|휴대폰 브라우저에서 HTTPS 또는 localhost 주소로 열어 주세요.|Open an HTTPS or localhost address on your phone.|スマホでHTTPSまたはlocalhostのアドレスを開いてください。|请在手机浏览器中打开 HTTPS 或 localhost 地址。
signal|카메라 연결이 끊겼습니다. 다시 연결하거나 터치 훈련장으로 전환하세요.|Camera disconnected. Reconnect or switch to touch training.|カメラの接続が切れました。再接続するかタッチ訓練場に切り替えてください。|摄像头已断开。请重连或切换到触控训练场。
sensitivity|터치·손동작 감도|Touch & hand sensitivity|タッチ・手の感度|触控与手势灵敏度
manualMode|터치 조작|Touch controls|タッチ操作|触控操作
around|간편 AR은 후면 영상에 가상 적을 띄웁니다. 방향 센서를 허용하면 제자리에서 폰을 돌려 조준합니다. 아래 중앙 버튼으로 정면을 다시 맞출 수 있습니다. 센서가 꺼져 있으면 손가락으로 조준하세요.|Basic AR places virtual enemies over the rear camera feed. Allow motion to aim by turning, then tap the bottom center button to recenter. Swipe when motion is off.|かんたんARでは背面映像に仮想の敵が出ます。端末の向きで狙い、下中央で正面を再設定。センサーがオフならスワイプします。|简易 AR 将虚拟敌人叠加到后置相机画面上。允许动作权限后可转动瞄准，点底部中央按钮重新校准。关闭传感器时滑动瞄准。
hands|설정에서 전면 손동작을 고르고 폰을 세워 두세요. 손바닥을 움직여 조준하고 엄지와 검지를 맞대면 연사합니다. 손이 사라지면 전투가 멈춥니다.|Select front hand tracking in Settings and prop up the phone. Move your open palm to aim. Pinch thumb and index to shoot. Combat stops if tracking is lost.|設定から前面モードを選び、端末を立てます。手で狙い、親指と人差し指を合わせて連射。手が見えない間は停止します。|在设置中选前置手势，支起手机。移动手掌瞄准，捏合拇指和食指连射。手掌离开会暂停。
touchHelp|스틱으로 이동하고 화면을 밀어 조준하세요. 발사 버튼을 누른 채로도 조준할 수 있습니다. 탄약 숫자를 누르면 재장전합니다. 설정에서 버튼 크기와 발사 위치를 바꿀 수 있습니다.|Move with the stick. Swipe to aim, even while holding Fire. Tap the ammo count to reload. Change the button size and firing side in Settings.|スティックで移動し、画面をスワイプして照準。射撃ボタンを押したままでも狙えます。弾数をタップして装填。設定からボタンの大きさと射撃位置を変更できます。|使用摇杆移动，滑屏瞄准。也可按住开火键滑动瞄准。点弹药数量换弹。在设置中可调整按钮大小和开火位置。
lefty|왼손으로 발사|Fire with left hand|左手で射撃|左手开火
roomy|큰 조작 버튼|Larger controls|操作ボタンを拡大|放大操作按钮
vibration|전투 진동|Combat vibration|戦闘時の振動|战斗振动
local|기기에 저장한 기록은 앱이나 사이트 데이터를 지우면 사라집니다.|Clearing app or site data erases local records.|アプリやサイトのデータを消去すると記録も消えます。|清除应用或网站数据后记录将消失。
about|더스트라인은 휴대폰 카메라로 즐기는 AR FPS입니다. 대테러 작전과 드론 방어전에서 가상 적과 싸우세요.|DUSTLINE is a mobile AR shooter. Defend against drones and fight simulated troops in your camera view.|スマホのカメラで遊ぶAR FPS。仮想の敵と戦い、基地を守ろう。|使用手机摄像头的AR射击游戏。在反恐行动与无人机防御中对抗虚拟敌人。
updateText|보스 2명과 연속전, 도전 미션 10개를 추가했습니다. 적의 이동과 총기 반동도 바뀌었습니다. 부품을 모아 무기 6종을 강화하세요.|Two new bosses, a boss rush and ten challenges. Track moving enemies, feel weapon recoil and upgrade six weapons with parts.|ボス2体とボス連戦、挑戦10種を追加。敵の動きと反動を改善し、部品で武器6種を強化できます。|增加两位首领、连战和十项挑战。改善敌人移动与后坐力，可用零件强化六种武器。
offline_save|오프라인 저장|Save for offline play|オフライン用に保存|保存以离线游玩
offline_saving|게임 파일 저장 중…|Saving game files…|ゲームを保存中…|正在保存游戏文件…
offline_saved|오프라인 저장 완료|Ready to play offline|オフライン保存完了|已保存，可离线游玩
offline_error|저장 다시 시도|Retry download|保存を再試行|重新保存
offline_update|탭을 모두 닫으면 업데이트됩니다|Close all game tabs to update|タブをすべて閉じると更新|关闭游戏标签页后更新
offline_hint|게임 파일 약 36MB를 이 브라우저에 저장합니다. 카메라 영상은 저장하지 않습니다.|Save about 36 MB of game files in this browser. Camera footage is never saved.|ゲームファイル約36MBをこのブラウザに保存します。カメラ映像は保存しません。|在本浏览器中保存约 36 MB 的游戏文件。不保存摄像头画面。
offline_done|같은 브라우저에서 이 주소를 다시 여세요. 사이트 데이터를 지우면 다시 저장해야 합니다.|Reopen this address in the same browser. Clearing site data removes the download.|同じブラウザでこのアドレスを開きます。サイトデータを消すと再保存が必要です。|请在同一浏览器打开此地址。清除网站数据后需重新保存。
offline_errorHint|게임을 저장하지 못했습니다. 연결과 브라우저 저장 공간을 확인하고 다시 시도하세요.|Could not save. Check your connection and available browser storage.|保存できませんでした。通信と空き容量を確認してください。|保存失败。请检查网络和浏览器存储空间。
dataText|카메라 영상, 손 좌표와 휴대폰 위치·방향은 기기에서만 처리합니다. 게임은 이 정보를 저장하거나 전송하지 않습니다. 설정과 전적, 레벨, 무기 강화와 미션 진행도를 기기에 보관하고, 오프라인 저장을 선택하면 게임 파일도 보관합니다.|Video, hand coordinates and phone pose stay on the device. The game never saves or sends them. It stores preferences, scores and progress locally, plus game files if you choose offline play.|カメラ映像、手の位置、端末の位置や向きは端末内で処理し、保存や送信はしません。設定と記録、進行状況に加え、選択時のみオフライン用ファイルを保存します。|影像、手部坐标和手机位姿仅在本机处理，不保存也不发送。设置、战绩和进度保存在本机，选择离线保存后也会保存游戏文件。
touchHint|밀어서 조준 · 길게 눌러 연사|Swipe to aim · Hold Fire|スワイプで狙い、長押しで連射|滑动瞄准 · 长按连射
rearHint|폰으로 조준 · 길게 눌러 연사|Turn to aim · Hold Fire|端末で狙い、長押しで連射|转动瞄准 · 长按连射
storage|이 기기에 기록을 저장할 수 없습니다.|Could not save on this device.|端末に記録できません。|无法在此设备上保存记录。
videoFail|3D 그래픽을 시작할 수 없습니다. 앱이나 브라우저를 업데이트하고 다시 열어주세요.|Could not start 3D graphics. Update and reopen the app or browser.|3D を起動できません。アプリまたはブラウザを更新して再度開いてください。|无法启动 3D 图形。请更新应用或浏览器后重新打开。
title|DUSTLINE · 더스트라인|DUSTLINE · Outpost 07|DUSTLINE · ダストライン|DUSTLINE · 尘境防线
controls|조작법|Controls|操作方法|操作方法
record|최고 기록|Best score|ハイスコア|最高分
privacy|카메라 영상은 이 기기에서만 처리됩니다.|Camera video stays on this device.|映像はこの端末内だけで処理されます。|摄像头画面仅在本机处理。
info|게임 정보|Game info|ゲーム情報|游戏信息
studio|Roky Studio로 돌아가기|Back to Roky Studio|Roky Studio に戻る|返回 Roky Studio
X|X|X|X|X
Threads|Threads|Threads|Threads|Threads
newTab|새 탭에서 열기|opens a new tab|新しいタブで開く|在新标签页打开
language|언어|Language|言語|语言
mute|소리 끄기|Mute|消音|静音
unmute|소리 켜기|Unmute|消音を解除|打开声音
full|전체 화면|Full screen|全画面|全屏
exitFull|전체 화면 종료|Exit full screen|全画面を終了|退出全屏
settings|설정|Settings|設定|设置
wave|웨이브|Wave|ウェーブ|波次
remaining|남은 적|Enemies left|残りの敵|剩余敌人
score|점수|Score|スコア|得分
pause|일시정지|Pause|一時停止|暂停
paused|일시정지|Paused|一時停止中|已暂停
resume|계속하기|Resume|再開|继续游戏
boss|지휘기 · 타이탄|Titan · Command drone|指揮機・タイタン|指挥机 · 泰坦
prism|프리즘과 타이탄|Prism & Titan|プリズムとタイタン|棱镜与泰坦
prismHelp|보라색 프리즘이 충전할 때 코어를 맞히면 2연사를 끊을 수 있습니다. 타이탄은 체력이 55% 이하가 되면 부채꼴 3발과 교차 4발을 번갈아 쏩니다.|Hit the purple Prism’s core while it charges to stop its double shot. At 55% health Titan starts alternating three-shot fans and four-shot crossfire.|紫のプリズムは充電中にコアを撃つと2連射が停止。タイタンは体力55%以下で3発の扇射と4発の交差射撃を交互に放ちます。|紫色棱镜蓄力时，击中核心可打断二连射。泰坦生命值降至 55% 后，交替发射 3 发扇形弹和 4 发交叉弹。
prismHint|보라색 기체의 코어를 노리세요|Aim at the purple drone’s core|紫の機体のコアを狙おう|瞄准紫色机体的核心
disrupted|프리즘 공격 차단|Prism interrupted|プリズムの攻撃を阻止|已打断棱镜攻击
bossPhase|타이탄 · 폭주|Titan · Overdrive|タイタン・暴走|泰坦 · 暴走
fan|부채꼴 · 3발|Fan · 3 shots|扇射・3発|扇形弹 · 3 发
cross|교차 사격 · 4발|Crossfire · 4 shots|交差射撃・4発|交叉弹 · 4 发
emp|EMP 방어|EMP defense|EMP 防御|EMP 防御
empHelp|경고가 뜨면 EMP를 눌러 적탄을 모두 지우고 1.5초간 공격을 차단하세요. 10초 뒤 또는 다음 웨이브에 다시 쓸 수 있습니다.|Tap EMP to clear incoming fire and jam attacks for 1.5 s. It recharges in 10 s or at the next wave.|警告が出たらEMPで全弾を消し、攻撃を1.5秒間停止。10秒後または次のウェーブで再使用できます。|出现警告时，点按 EMP 清除敌弹并阻断攻击 1.5 秒。10 秒后或下一波开始时可再次使用。
empHint|EMP로 적탄을 막으세요|Tap EMP to stop incoming fire|EMPで敵弾を消去|轻点 EMP 清除敌弹
empActive|EMP 작동 · 공격 차단|EMP active · Fire jammed|EMP 作動中・攻撃停止|EMP 生效 · 攻击中断
reload|재장전|Reload|リロード|换弹
loadingMag|재장전 중|Reloading|リロード中|换弹中
move|이동|Move|移動|移动
showHand|손을 펼쳐 보여주세요|Show your open hand|手を開いて見せてください|请张开手掌
frozen|손이 보일 때까지 전투가 멈춥니다.|Combat stops until your open hand is in view.|手のひらを認識すると戦闘が再開します。|识别到手掌后战斗将继续。
waiting|카메라 연결 중|Connecting camera|カメラに接続中|正在连接摄像头
cancel|취소|Cancel|キャンセル|取消
calibrate|손 조준 연습|Try hand aiming|手で照準を合わせる|手势瞄准练习
track|손바닥을 카메라에 보이고 상하좌우로 움직여 조준하세요.|Face your palm toward the camera. Move your hand to aim.|手のひらをカメラに向け、上下左右に動かして狙います。|将手掌朝向镜头，上下左右移动来瞄准。
pinch|엄지와 검지 끝을 맞대면 연사하고, 떼면 멈춥니다.|Pinch thumb and index finger to fire. Release to stop.|親指と人差し指の先を合わせると連射し、離すと止まります。|拇指和食指指尖捏合即可连射，松开停止。
center|현재 손 위치를 중앙으로|Center on my hand|今の手の位置を中心にする|以当前手位为中心
centered|중앙을 맞췄습니다.|Aim centered.|中心を合わせました。|已校准中心。
auto|표적 위에 조준하면 자동 사격|Auto-fire on target|照準が合うと自動射撃|瞄准目标时自动射击
deploy|전투 시작|Start mission|戦闘開始|开始战斗
pinchStart|손을 펼친 후 엄지와 검지를 0.6초간 맞대도 시작됩니다.|You can also open your hand, then pinch for 0.6 seconds to start.|手を開いてから指を0.6秒合わせても開始できます。|也可以先张开手掌，再捏合指尖 0.6 秒开始。
armed|손 인식 완료|Hand detected|手を認識しました|已识别手掌
closed|발사 준비|Trigger held|トリガーを保持中|已捏合
camError|카메라 연결 실패|Camera unavailable|カメラに接続できません|摄像头连接失败
retryCam|다시 연결|Reconnect|再接続|重新连接
busy|다른 앱에서 카메라를 사용 중인지 확인하고 다시 연결하세요.|Check whether another app is using the camera, then reconnect.|他のアプリがカメラを使用していないか確認してください。|请检查其他应用是否正在使用摄像头，然后重连。
main|처음으로|Main menu|メニューへ|主菜单
again|다시 도전|Play again|もう一度|再来一局
personal|최고 기록 갱신!|New best!|新記録！|刷新纪录！
close|닫기|Close|閉じる|关闭
effects|효과음|Effects|効果音|音效
music|배경음악|Music|音楽|背景音乐
reduce|흔들림·섬광 줄이기|Reduce motion and flashes|揺れと閃光を抑える|减少晃动和闪光
difficulty|난이도|Difficulty|難易度|难度
standard|일반|Normal|ノーマル|普通
veteran|정예|Veteran|ベテラン|精英
settingsNote|난이도는 다음 판부터 적용됩니다. 정예에서는 적이 더 자주, 빠르게 공격합니다.|Difficulty changes apply next round. Veteran drones shoot faster and more often.|難易度の変更は次のプレイから反映されます。ベテランでは攻撃が速くなります。|难度更改将在下一局生效。精英模式下敌人攻击更快、更频繁。
reset|기본 설정으로|Reset settings|初期設定に戻す|恢复默认设置
objective|작전을 고르고 세 차례의 공격을 막아내세요. 적은 모두 가상 캐릭터입니다.|Choose a mission and survive three waves. All enemies are virtual.|作戦を選び、3回の攻撃を防ごう。敵はすべて仮想です。|选择行动，抵挡三波进攻。敌人均为虚拟角色。
tips|전투 요령|Combat tips|戦闘のコツ|战斗技巧
tactic|드론의 붉은 코어는 무기마다 다른 추가 피해를 받습니다. 적의 탄은 쏴서 막거나 옆으로 피하세요. 초록 보급 상자를 맞히면 체력을 회복합니다. 탄창이 비면 자동으로 장전됩니다.|Red cores take extra damage. Shoot down incoming rounds or dodge sideways. Shoot green supplies to heal. Empty magazines reload automatically.|赤いコアは追加ダメージ。敵弾は撃ち落とすか横に回避。緑の補給箱を撃つと回復します。弾切れで自動装填されます。|击中红色核心可造成额外伤害。击落来袭炮弹或侧移躲避。射击绿色补给箱恢复生命值，弹匣清空后自动换弹。
records|전투 기록|Records|戦闘記録|战斗记录
erase|전적과 성장 기록 삭제|Clear records and progress|記録と進行状況を削除|清除记录与进度
confirm|한 번 더 누르면 전적, 레벨, 무기 강화, 부품과 미션이 초기화됩니다.|Press again to reset scores, levels, weapons, parts and missions.|もう一度押すと記録、レベル、武器、部品、ミッションをリセットします。|再次点击重置战绩、等级、武器、零件和任务。
updates|업데이트 내역|Updates|更新履歴|更新记录
data|카메라와 저장|Camera and storage|カメラと保存|摄像头和存储
feedback|의견 보내기|Feedback|ご意見|反馈
books|전자책|E-books|電子書籍|电子书
credits|제작 및 라이선스|Credits and licenses|クレジット・ライセンス|制作与许可
secured|작전 성공|Mission complete|作戦成功|行动成功
failedOp|작전 실패|Mission failed|作戦失敗|行动失败
won|방어 성공|Outpost secured|防衛成功|防守成功
lost|방어 실패|Outpost lost|防衛失敗|防守失败
accuracy|명중률|Accuracy|命中率|命中率
kills|처치|Kills|撃破|击败
chain|최대 연속 처치|Best streak|最大連続撃破|最多连击
wins|방어 성공 횟수|Victories|勝利数|获胜次数
games|완료한 전투|Rounds played|プレイ回数|完成对局
wave1|전초기지를 지켜라|Defend the outpost|前哨基地を守れ|守住前哨站
wave2|증원 부대 접근|Reinforcements inbound|増援部隊接近|增援来袭
wave3|마지막 공습|Final assault|最後の襲撃|最后的空袭
clear|웨이브 완료|Wave clear|ウェーブ突破|本波完成
repair|체력 회복 · 탄약 보충|Health restored · Ammo refilled|体力回復・弾薬補充|生命恢复 · 弹药补充
supply|초록 보급 상자를 쏘면 체력이 회복됩니다.|Shoot green supplies to heal.|緑の補給箱を撃って体力を回復。|射击绿色补给箱可恢复生命值。
combo|연속 처치|Streak|連続撃破|连击
handHint|엄지와 검지를 맞대면 연사|Pinch to fire|指を合わせて連射|捏合连射
fireOn|자동 사격|Auto-fire|自動射撃|自动射击
ops|대테러 작전|Counterterror|対テロ作戦|反恐行动
operations|작전 선택|Operations|作戦選択|选择行动
armory|무기고|Armory|武器庫|武器库
op0|드론 방어전|Drone defense|ドローン防衛|无人机防御
op1|검문소|Checkpoint|検問所|检查站
op2|중계소|Relay station|中継局|中继站
op3|사령부|Command post|司令部|指挥部
task0|공습을 막고 지휘기 타이탄을 격추하세요.|Repel the raid and down Titan.|空襲を防ぎタイタンを撃墜しよう。|抵御空袭并击落泰坦。
task1|검문소를 돌파하려는 기동병과 중장갑병을 저지하세요.|Stop runners and armored troops at the gate.|機動兵と重装兵の突破を阻止しよう。|阻止机动兵和重装兵突破关卡。
task2|드론의 엄호를 받는 저격수를 제압하세요.|Take out marksmen under drone cover.|ドローンが守る狙撃兵を倒そう。|击败无人机掩护下的狙击手。
task3|호위대를 뚫고 지휘관 바이퍼를 쓰러뜨리세요.|Break through the guards and defeat Viper.|護衛を突破し、司令官バイパーを倒そう。|突破护卫，击败指挥官蝰蛇。
brief|가상의 테러 조직 레드 바이퍼가 전초기지를 습격했습니다. 검문소부터 차례로 탈환하세요.|Red Viper, a fictional terrorist group, has seized the outpost. Retake it one sector at a time.|架空のテロ組織レッドバイパーが前哨基地を襲撃。検問所から順に奪還しよう。|虚构的恐怖组织红蝰蛇袭击了前哨站。从检查站开始逐一夺回据点。
stars|승리 시 별 1개. 남은 체력 60 이상, 명중률 60% 이상이면 각각 1개 추가됩니다.|Win for one star. Finish with 60+ HP and 60%+ accuracy for one extra star each.|勝利で星1個。残り体力60以上、命中率60%以上でそれぞれ星を1個追加。|胜利得一星。剩余生命值不低于60、命中率不低于60%各加一星。
earn|처치당 5 XP, 승리 시 30 XP, 새 별마다 20 XP를 받습니다. 100 XP마다 레벨이 오릅니다.|Earn 5 XP per kill, 30 per win and 20 per new star. Level up every 100 XP.|撃破ごとに5 XP、勝利で30 XP、新しい星ごとに20 XP。100 XPでレベルアップ。|每击败一个敌人得5 XP，获胜得30 XP，每颗新星得20 XP。每100 XP升一级。
helmet|일반 병사가 조준할 때 머리를 맞히면 공격이 끊깁니다. 중장갑병은 조준 중이거나 EMP에 걸렸을 때 장갑이 약해집니다.|A headshot interrupts a soldier aiming at you. Heavy armor weakens during aim and EMP.|兵士が狙っている時に頭部を撃つと攻撃を中断。重装兵は照準中かEMP中に装甲が弱まります。|士兵瞄准时击中头部可打断攻击。重装兵瞄准或受EMP影响时护甲减弱。
stagger|조준 차단|Aim interrupted|照準を阻止|瞄准中断
marshal|지휘관 · 바이퍼|Commander Viper|司令官・バイパー|指挥官 · 蝰蛇
next|다음 작전|Next operation|次の作戦|下一行动
unlock|무기 해제|Unlocked|武器解放|解锁武器
equipped|장착 중|Equipped|装備中|已装备
equip|장착|Equip|装備|装备
gate|이전 작전 완료 필요|Clear the previous operation first|前の作戦をクリア|先完成上一行动
gun0|돌격소총|Assault rifle|突撃銃|突击步枪
gun1|산탄총|Shotgun|散弾銃|霰弹枪
gun2|저격소총|Sniper rifle|狙撃銃|狙击步枪
gun3|전격총|Arc rifle|電撃銃|电弧枪
gun4|유탄발사기|Launcher|ランチャー|榴弹发射器
gun5|레일건|Railgun|レールガン|磁轨炮
perk0|빠른 연사|Rapid fire|高速連射|高速连射
perk1|부채꼴 산탄|Wide spread|広範囲拡散|扇形扩散
perk2|약점 특화 · 관통|Critical pierce|弱点特化・貫通|弱点加成 · 穿透
perk3|주변 2명 연쇄|Chains to two|2体へ連鎖|连锁两人
perk4|범위 폭발|Blast radius|範囲爆発|范围爆炸
perk5|고속 관통|Rapid pierce|高速貫通|高速穿透
spec|피해 / 약점 · 초당 발사 수|Damage / critical · shots per second|威力 / 弱点・毎秒の発射数|伤害 / 弱点 · 每秒发射数
shared|전투 중 교체해도 남은 탄약과 재장전 시간은 유지됩니다.|Switching weapons keeps your ammo and reload time.|交換しても残弾と再装填時間は変わりません。|切换武器保留剩余弹药和装填时间。
selected|선택됨|Selected|選択中|已选择
levelup|레벨 업|Level up|レベルアップ|升级
missions|미션|Missions|ミッション|任务
huntTab|보스·미션|Missions|ボス・任務|首领任务
huntWon|보스 격파|Boss defeated|ボス撃破|击败首领
huntLost|토벌 실패|Hunt failed|討伐失敗|挑战失败
rushWon|연속전 완주|Rush cleared|連戦突破|连战通关
runBonus|보스전 승리 시 보스당 20 XP를 추가로 받습니다.|Win a hunt for 20 extra XP per boss.|ボス戦勝利でボスごとに20 XPを追加獲得。|首领战获胜后，每位首领额外奖励20 XP。
hunts|보스전|Boss battles|ボス戦|首领战
hunt1|바스티온|Bastion|バスティオン|堡垒
hunt2|레이스|Wraith|レイス|幽影
hunt3|보스 연속전|Boss rush|ボス連戦|首领连战
briefHunt1|호위 드론을 격추하거나 EMP로 방어막을 끄세요.|Destroy the escort drones or use EMP to drop the shield.|護衛ドローンを撃墜するか、EMPで盾を解除。|击落护卫无人机或用EMP关闭护盾。
briefHunt2|빠른 돌진에 주의하세요. 폭주 전에는 약점 명중으로 사격을 끊을 수 있습니다.|Watch for dashes. Critical hits interrupt fire until frenzy.|突進に注意。暴走前は弱点を撃つと射撃を阻止できます。|小心突进。狂暴前命中弱点可中断射击。
briefHunt3|남은 체력으로 바스티온, 레이스, 바이퍼를 차례로 쓰러뜨리세요.|Face Bastion, Wraith and Viper with limited healing between fights.|回復量に限りがあります。3人のボスを順に倒そう。|恢复量有限，依次击败三位首领。
rushGate|두 보스에게 각각 승리하면 열립니다.|Defeat both bosses to unlock.|両方のボスを倒すと解放。|击败两位首领后解锁。
bastion|바스티온|Bastion|バスティオン|堡垒
wraith|레이스|Wraith|レイス|幽影
huntWavebastion|호위 드론부터 격추|Down the escorts first|護衛を先に撃墜|先击落护卫
huntWavewraith|약점 사격으로 저지|Interrupt with critical hits|弱点を狙って阻止|命中弱点打断攻击
huntWavemarshal|마지막 결전|Final showdown|最後の決戦|最后决战
frenzy|폭주|Frenzy|暴走|狂暴
guard|방어막|Shield|シールド|护盾
duo|시차 사격 · 2발|Double tap|時間差・2発|延迟双发
parts|부품|Parts|部品|零件
upgrade|강화|Upgrade|強化|强化
supplyGuide|처치와 승리로 부품을 얻어 장착한 무기를 3단계까지 강화하세요.|Earn parts from kills and victories. Upgrade the equipped weapon up to +3.|撃破と勝利で部品を集め、装備中の武器を+3まで強化。|击败敌人或赢得战斗，收集零件把当前武器强化至+3。
combatGuide|금색 ◆는 약점, 청록색 ◇는 장갑에 맞은 피해입니다. 미션에서 보스를 선택한 뒤 AR 전투나 터치 훈련을 시작하세요.|Gold ◆ indicates critical damage. Cyan ◇ means armor reduced damage. Choose a boss in Missions, then start AR or touch training.|金色の◆は弱点、水色の◇は装甲による軽減。ミッションでボスを選んでAR戦かタッチ訓練を開始。|金色◆表示弱点，青色◇表示装甲减伤。在任务中选择首领，再开始AR或触控训练。
tasks|도전 미션|Challenges|チャレンジ|挑战
missionHint|한 판에서 목표를 달성하세요. 전투가 끝나면 미션마다 최초 한 번 부품을 받습니다.|Complete each goal in a single run. Each pays parts once at the end of battle.|1戦で条件を満たそう。戦闘終了時に各目標で初回のみ部品を獲得。|单局内完成目标，结算时每项可领取一次零件。
paid|완료|Done|達成|完成
goal0|적 5명 처치|Defeat 5 enemies|敵を5体撃破|击败5名敌人
goal1|약점 5회 명중|Land 5 critical hits|弱点に5回命中|命中弱点5次
goal2|적 탄환 3발 요격|Intercept 3 shots|敵弾を3発迎撃|拦截3发敌弹
goal3|8연속 처치|Chain 8 kills|8連続撃破|连续击败8名敌人
goal4|명중률 80% 이상으로 승리|Win with at least 80% accuracy|命中率80%以上で勝利|以至少80%命中率获胜
goal5|피해 없이 승리|Win without taking damage|無傷で勝利|无伤获胜
goal6|바스티온 단독전 승리|Win the Bastion battle|バスティオン戦で勝利|赢得堡垒战
goal7|레이스 단독전 승리|Win the Wraith battle|レイス戦で勝利|赢得幽影战
goal8|보스 연속전 완주|Clear the boss rush|ボス連戦をクリア|完成首领连战
goal9|정예 난이도 승리|Win on Veteran|ベテランで勝利|以精英难度获胜
`,Aa=["ko","en","ja","zh"],my=Object.fromEntries(py.trim().split(`
`).map(i=>{let[t,...e]=i.split("|");if(e.length!==4||e.some(n=>!n))throw Error(t);return[t,e]})),Mp=(i,t)=>my[t]?.[Aa.indexOf(i)]??t;var cu="dustline.v1",hu=(i=!1)=>({lang:"ko",sound:70,music:44,level:0,sensitivity:100,front:0,motion:!0,auto:!1,reduced:i,mute:!1,...su()}),uu=()=>({best:0,elite:0,games:0,wins:0,kills:0,chain:0});function Sp(i,t=!1){let e=hu(t),n=uu(),s=wa(),r=ms();try{let a=JSON.parse(i.getItem(cu));if(a?.version===1){s=wa(a.career),r=ms(a.workshop,s);let l=a.prefs??{};Object.assign(e,su(l)),Aa.includes(l.lang)&&(e.lang=l.lang);for(let o of["mute","auto","reduced","motion"])typeof l[o]=="boolean"&&(e[o]=l[o]);for(let o of["sound","music","level","front","sensitivity"]){let c=l[o];Number.isInteger(c)&&(o==="level"||o==="front"?c===0||c===1:o==="sensitivity"?c>=60&&c<=160:c>=0&&c<=100)&&(e[o]=c)}for(let o of Object.keys(n)){let c=a.records?.[o];Number.isSafeInteger(c)&&c>=0&&c<1e10&&(n[o]=c)}}}catch{}return{version:1,prefs:e,records:n,career:s,workshop:r}}function bp(i,t,e,n){let s=t.veteran?"elite":"best",r=t.hunt?n.scores:t.op?e.scores:i,a=t.hunt?(t.hunt-1)*2+Number(t.veteran):t.op?t.op*2+Number(t.veteran):s,l=t.score>r[a];return r[a]=Math.max(t.score,r[a]),i.games++,i.wins+=t.status==="won"?1:0,i.kills+=t.kills,i.chain=Math.max(i.chain,t.longest),l}var wp=i=>'<span class="medals">'+"★".repeat(i)+"<span>"+"★".repeat(3-i)+"</span></span>",gy=["M30 19h29v-4h37v4h13v7H61l-3 9H47l2-10H30z M68 12h10v3H68z","M30 17h84v5H30z M68 24h34v5H68z M38 22h26l-9 8H38z","M28 19h108v4H28z M29 18h52v8H29z M44 9h34v6H44z M54 14h9v5h-9z M73 7h8v10h-8z M121 17h15v8h-15z","M30 16h53l7-4h16l12 5v10l-10 3H30z M53 12h15v4H53z","M28 16h86v14H28z M63 16a12 12 0 1 0 .1 0 M38 9h23v7H38z M105 13h12v20h-12z","M30 16h55l12-5h34v5h-28l-9 4h32v5H97l12 4h21v4H96l-13-4H30z M42 10h21v6H42z"],xy=i=>`<svg aria-hidden="true" viewBox="0 0 140 46">
  <path fill="#65818a" d="M5 17h34v8H19L6 32H3z M38 23h10l-5 14H32z M57 24h11l4 12H61z"/>
  <path fill="#e8eee7" d="${gy[i]}"/><path fill="#314248" d="M34 20h25v3H34z M77 19h21v2H77z"/>
  <path fill="var(--tone)" d="M24 16h6v10h-6z M47 16h3v9h-3z M51 16h2v9h-2z M72 16h5v11h-5z"/>
  ${i===3?'<path stroke="var(--tone)" stroke-width="5" d="M83 14v17m9-18v18m9-18v18m9-17v15"/>':""}</svg>`,Tp=i=>`<div class="xp-line"><b>LV. ${In(i.xp)}</b><span><i style="width:${In(i.xp)===10?100:i.xp%100}%"></i></span>
  <strong>${In(i.xp)===10?"MAX":i.xp%100+" / 100 XP"}</strong></div>`,fu=i=>`${i.damage} / ${i.crit} · ${+(60/i.interval).toFixed(1)}/s`;function _y(i,t,e){let n=i.gun,s=t.tiers[n],r=dc[s],a=ds(n,s),l=s<3?ds(n,s+1):null;return`<div id="bench" aria-live="polite">
    <div><strong>${a.code} +${s}</strong><span class="pips">${[1,2,3].map(o=>'<i class="'+(o<=s?"filled":"")+'"></i>').join("")}</span>
    <b>${e("parts")} ${t.parts}</b></div>
    <div class="quote"><span>${fu(a)}${l?"<br>→ "+fu(l):""}</span>
    <button data-id="${n}" data-upgrade="${s}" ${t.parts>=r?"":"disabled"}>${l?e("upgrade")+" · "+r:"MAX"}</button></div>
    <small>${e("supplyGuide")}</small></div>`}var vy=["M5 6h30v17L20 37 5 23z M10 11v10l10 10 10-10V11h-5v8l-5 5-5-5v-8z","M2 21 20 3l18 18-18 15z M7 21l13 7 13-7-13-7z M16 21l4-4 4 4-4 4z","M4 8 20 15 36 8v7L20 22 4 15z M4 19l16 7 16-7v6l-16 8-16-8z M20 2l5 5-5 5-5-5z"];function yy(i,t,e){let n=t.wins[0]&&t.wins[1];return`<div class="board-title">${e("hunts")}<b>${e("parts")} ${t.parts}</b></div>
    <div class="hunt-list">${[1,2,3].map(s=>{let r=s===3&&!n,a=t.wins[s-1];return`<button data-hunt="${s}" aria-pressed="${s===t.hunt}" style="--tone:${["#69e9ff","#eb97ff","#ffbe59"][s-1]}" ${r?"disabled":""}>
        <svg aria-hidden="true" viewBox="0 0 40 40"><path fill="currentColor" fill-rule="evenodd" d="${vy[s-1]}"/></svg>
        <span><strong>${e("hunt"+s)} ${a?"✓ "+a:""}</strong>
        <small>${e(r?"rushGate":"briefHunt"+s)}</small></span>
        <b>${r?"🔒":t.hunt===s?"✓":"›"}</b></button>`}).join("")}</div>
    ${t.hunt?'<button class="return-op" data-hunt="0">← '+e("op"+i.op)+"</button>":""}
    <div class="board-title">${e("tasks")}<b>${t.claimed.filter(Boolean).length} / ${Ta.length}</b></div>
    <small>${e("missionHint")}</small><ol class="tasks">${Ta.map(([s],r)=>`<li class="${t.claimed[r]?"done":""}"><em>${t.claimed[r]?"✓":String(r+1).padStart(2,"0")}</em><span>${e("goal"+r)}</span><b>${t.claimed[r]?e("paid"):"+"+s}</b></li>`).join("")}</ol>`}function du(i,t,e,n=ms()){return i==="missions"?yy(t,n,e):i==="operations"?`<p class="brief">${e("brief")}</p><div class="op-list">${t.stars.map((s,r)=>{let a=!ba(t,r);return`<button data-op="${r}" aria-pressed="${!n.hunt&&r===t.op}" ${a?"disabled":""}>
        <span class="op-index">0${r}</span><span><strong>${e("op"+r)}</strong>
        <small>${e("task"+r)}</small></span><span class="op-mark">${a?'<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 018 0v3" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>':wp(s)}
        ${!n.hunt&&r===t.op?"<b>"+e("selected")+"</b>":""}</span></button>`}).join("")}</div><p class="small">${t.stars[2]?"":e("gate")+" · "}${e("stars")}</p>`:Tp(t)+_y(t,n,e)+`<div class="gun-list">${Ze.map((s,r)=>{let a=ds(r,n.tiers[r]),l=!pr(t,r);return`<button data-gun="${r}" aria-pressed="${r===t.gun}" style="--tone:${a.color}" ${l?"disabled":""}>
      <span><strong>${a.code}${n.tiers[r]?` +${n.tiers[r]}`:""}</strong><small>${e("gun"+r)}</small></span>
      ${xy(r)}
      <small>${e("perk"+r)}</small><span class="spec">${fu(a)}</span>
      <b>${l?"LV. "+Sa[r]:e(r===t.gun?"equipped":"equip")}</b></button>`}).join("")}</div><p class="small">${e("spec")}</p><p class="small">${e("earn")} ${e("shared")}</p>`}function Ap(i,t,e,n){let s=Ze.filter((r,a)=>Sa[a]>t.previous&&Sa[a]<=t.level).map(r=>r.code);return`<div class="award">${n?.hunt?e("hunt"+n.hunt):wp(t.stars)}<strong>+${t.gain} XP</strong></div>`+Tp(i)+(n?`<div class="loot">${e("parts")} +${n.gain}${n.complete.length?"　"+e("missions")+" ✓ "+n.complete.map(r=>"#"+(r+1)).join(" "):""}</div>`:"")+(t.level>t.previous?`<b class="new-rank">${e("levelup")} · LV. ${t.level}${s.length?"　"+e("unlock")+" "+s.join(" / "):""}</b>`:"")}var Mt=i=>document.getElementById(i),Ca=i=>[...document.querySelectorAll(i)],Qe=i=>document.querySelector('[data-action="'+i+'"]'),gc=(i,t)=>i.querySelector("use").setAttribute("href","#i"+t),qt=(i,t)=>{let e=Mt(i);e.hidden===t&&(e.hidden=!t)},zt=(i,t)=>{i.textContent!==String(t)&&(i.textContent=t)},Ia=(i,t)=>{i.setAttribute("aria-label",t),i.title=t},Ra=i=>String(i).padStart(2,"0"),Lp=matchMedia("(prefers-reduced-motion: reduce)").matches,bu;try{bu=localStorage}catch{}var Dp=Sp(bu,Lp),{prefs:Bt,records:mi,career:oe,workshop:Pe}=Dp,yt=i=>Mp(Bt.lang,i),Ki=i=>i.toLocaleString(Bt.lang),He=new uc(Bt),tn=new $l,qn=mp(navigator,"ontouchstart"in window&&matchMedia("(any-pointer: coarse)").matches),Np=new ac(qn,yt),Ep=()=>Bt.front?"camera":"rear",ji=Mt("arena"),Da=new nc(Mt("effects")),Re=Mt("sheet"),ct=tu(),cn,mt,mr=0,xc=0,Ea=0,yc="signal",Ri="",Cp,pu=0,Up=!1,wu=0,Tu=0,mu="",Rp=!1,gu=!1,La=new Zl,Fp=!1,gs=!1,gr=!1,Pa=null,_c=null,hn=()=>gs&&ct.mode==="rear"&&Ei(ct),xu=()=>Fp&&Bt.motion&&!Bt.front,xr=()=>ct.mode==="rear"&&!!$e.view.latest,Op=()=>hn()||xr(),Bp=i=>i.toFixed(1)+" m",zp=()=>yt(hn()?"roomPermission":ct.mode==="rear"?"rearPermission":"permission");function Na(i){clearTimeout(Cp),zt(Mt("toast"),i),qt("toast",!0),Cp=setTimeout(()=>qt("toast",!1),2400)}function Yn(){try{bu.setItem(cu,JSON.stringify(Dp))}catch{Na(yt("storage"))}}function mn(){let i=!!document.fullscreenElement,t=Qe("fullscreen");t.hidden=!qn||!document.fullscreenEnabled||hn(),zt(Mt("startLabel"),yt(Bt.front?"frontPlay":xu()?"roomStart":"camera")),gc(Qe("lens"),Bt.front?"Hand":"ScanLine"),zt(document.querySelector(".tagline"),yt(Pe.hunt?"briefHunt"+Pe.hunt:oe.op?"task"+oe.op:Bt.front?"frontTag":"tag")),qt("motionRow",!Bt.front),qt("phoneOnly",!qn),qt("loadout",qn),zt(Mt("level"),"LV. "+In(oe.xp)),zt(Mt("fieldGun"),Ze[oe.gun].code+(Pe.tiers[oe.gun]?" +"+Pe.tiers[oe.gun]:"")),zt(Mt("opLabel"),Pe.hunt?yt("hunt"+Pe.hunt):oe.op?Ra(oe.op)+" · "+yt("op"+oe.op):yt("ops"));for(let e of["lens","pointer"])Qe(e).hidden=!qn;Ia(t,yt(i?"exitFull":"full")),gc(t,i?"Minimize":"Maximize"),Ia(Qe("mute"),yt(Bt.mute?"unmute":"mute")),gc(Qe("mute"),Bt.mute?"VolumeX":"Volume2"),Qe("mute").setAttribute("aria-pressed",String(Bt.mute)),document.body.classList.toggle("reduced",Bt.reduced),document.body.classList.toggle("lefty",Bt.lefty),document.body.classList.toggle("roomy",Bt.roomy),qt("vibrationRow",qn&&typeof navigator.vibrate=="function");for(let e of Ca("[data-setting]")){let n=Bt[e.dataset.setting];e.type==="checkbox"?e.checked=n:e.value=n}zt(Mt("best"),Ki(Pe.hunt?Pe.scores[(Pe.hunt-1)*2+Bt.level]:oe.op?oe.scores[oe.op*2+Bt.level]:Bt.level?mi.elite:mi.best))}function kp(){document.documentElement.lang=Bt.lang==="zh"?"zh-CN":Bt.lang,document.title=yt("title"),document.querySelector('meta[name="description"]').content=yt("about"),Np.refresh(),Mt("language").value=Bt.lang,zt(Mt("langName"),Mt("language").selectedOptions[0].textContent);for(let i of Ca("[data-t]"))zt(i,yt(i.dataset.t));for(let i of Ca("[data-label]"))Ia(i,yt(i.dataset.label));for(let i of Ca("[data-external]"))Ia(i,yt(i.dataset.external)+" · "+yt("newTab"));Ri&&zt(Mt("sheetTitle"),yt(Ri==="help"?"controls":Ri)),zt(Mt("permission"),zp()),ct.phase==="practice"&&ct.mode==="rear"&&Mc(),ct.phase==="error"&&Zp(),["won","lost"].includes(ct.phase)&&Wp(),Vp(),mn()}function Vp(){let i=Mt("paused").querySelector('[data-action="swap"]'),t=ct.mode!=="pointer";gc(i,t?"Pointer":"Video"),zt(i.querySelector("span"),yt(t?"switchInput":"useCamera"))}function Gp(i,t,e=!1){let n=t.map(([s,r])=>{let a=document.createElement("div"),l=document.createElement("span"),o=document.createElement("b");return e||(a.className="row"),l.textContent=s,o.textContent=r,a.append(l,o),a});i.replaceChildren(...n)}function Hp(){let i=[0,1,2,3].flatMap(e=>[0,1].map(n=>[yt("op"+e)+" · "+yt(n?"veteran":"standard"),Ki(e?oe.scores[e*2+n]:n?mi.elite:mi.best)])),t=[1,2,3].flatMap(e=>[0,1].map(n=>[yt("hunt"+e)+" · "+yt(n?"veteran":"standard"),Ki(Pe.scores[(e-1)*2+n])]));Gp(Mt("recordStats"),[...i,...t,[yt("games"),Ki(mi.games)],[yt("wins"),Ki(mi.wins)],[yt("kills"),Ki(mi.kills)],[yt("chain"),Ki(mi.chain)]]),zt(Qe("erase"),yt("erase")),pu=0}function Wp(){zt(Mt("resultName"),yt(mt.hunt?ct.phase==="lost"?"huntLost":mt.hunt===3?"rushWon":"huntWon":mt.op?ct.phase==="won"?"secured":"failedOp":ct.phase)),zt(Mt("finalScore"),Ki(mt.score)),qt("personal",Up),zt(Mt("result").querySelector(".kicker"),yt(mt.hunt?"hunt"+mt.hunt:"op"+mt.op)+"  /  "+Ze[mt.gun].code),Mt("reward").innerHTML=Ap(oe,mt.reward,yt,mt.loot);let i=ct.phase==="won"&&mt.op>0&&mt.op<3;Qe("next").hidden=!i,Qe("again").className="bar "+(i?"secondary":"primary"),Gp(Mt("stats"),[[yt("kills"),mt.kills],[yt("accuracy"),mt.accuracy+"%"],[yt("chain"),mt.longest]],!0)}function by(i){if(!(Re.open||Ei(ct)||ct.phase==="active")&&!((i==="operations"||i==="missions")&&ct.phase!=="home")){Ri=i,["operations","armory","missions"].includes(i)&&(Mt(i).innerHTML=du(i,oe,yt,Pe)),zt(Mt("sheetTitle"),yt(i==="help"?"controls":i));for(let t of Re.querySelectorAll("section"))t.hidden=t.id!==i;i==="records"&&Hp(),i==="info"&&!Mt("creditText").textContent&&fetch("./credits.txt").then(t=>t.text()).then(t=>zt(Mt("creditText"),t)).catch(()=>{}),mn(),Re.showModal(),Re.scrollTop=0,Au("sheet")}}function Au(i){try{history.state?.dustline!==i&&history.pushState({dustline:i},"")}catch{}}function Xp(i){history.state?.dustline===i&&history.back()}var _u=!1;Re.addEventListener("cancel",i=>{i.preventDefault(),Re.close()});Re.addEventListener("close",()=>{Ri="",history.state?.dustline==="sheet"&&(_u=!0,Xp("sheet"))});Re.addEventListener("click",i=>{if(qn&&Re.open){let n=i.target.closest("[data-upgrade]");if(n&&Ri==="armory"&&!n.disabled){vp(Pe,oe,Number(n.dataset.id),Number(n.dataset.upgrade))&&(ct.phase==="paused"&&mt&&(mt.tier=Pe.tiers[oe.gun]),Yn(),mn(),He.sound("loaded"),Mt("armory").innerHTML=du("armory",oe,yt,Pe),Mt("bench").classList.add("improved"));return}let s=i.target.closest("[data-hunt]");if(s&&Ri==="missions"&&ct.phase==="home"&&!s.disabled){lu(Pe,Number(s.dataset.hunt))&&(Yn(),mn(),Re.close());return}}let t=i.target.closest("[data-op],[data-gun]");if(t&&!t.disabled&&Re.open&&qn){Ri==="operations"&&ct.phase==="home"&&fc(oe,Number(t.dataset.op))?(Pe.hunt=0,Yn(),mn(),Re.close()):Ri==="armory"&&ru(oe,Number(t.dataset.gun))&&(ct.phase==="paused"&&mt&&(mt.gun=oe.gun,mt.tier=Pe.tiers[oe.gun]),Yn(),mn(),Re.close(),Na(Ze[oe.gun].code+" · "+yt("equipped"))),He.sound("tap");return}if(i.target!==Re)return;let e=Re.getBoundingClientRect();(i.clientX<e.left||i.clientX>e.right||i.clientY<e.top||i.clientY>e.bottom)&&Re.close()});window.addEventListener("popstate",()=>{if(_u){_u=!1;return}if(Re.open){Re.close();return}gu&&(ct.phase==="active"?(Se("pause"),Au("game")):ct.phase!=="home"&&Se("home"))});function vu(){mt=new ya({aspect:innerWidth/innerHeight,veteran:!!Bt.level,op:oe.op,gun:oe.gun,tier:Pe.tiers[oe.gun],hunt:Pe.hunt,emit:Ay}),Da.reset(),wu=Tu=0,mr=0}function qp(){if(cn)return!0;if(Rp)return!1;Rp=!0;try{let i={antialias:devicePixelRatio<2.5,alpha:!0,powerPreference:"high-performance"},t=navigator.xr&&ji.getContext("webgl2",{...i,xrCompatible:!0})||ji.getContext("webgl2",i);if(!t)throw Error("WebGL2");return cn=new ec(ji,t),Yp(),!0}catch(i){return console.error("Renderer initialization",i),cn=null,!1}}function Yp(){let i=Math.max(1,innerWidth),t=Math.max(1,innerHeight);$e.layout(i,t),Da.resize(i,t),mt?.resize(i/t),cn?.resize(i,t),mt&&cn&&ct.phase!=="home"&&!hn()&&Ru()}function wy(){return qp()?(mt||vu(),!0):(Na(yt("videoFail")),!1)}var $e=new hc(ji,Mt("touchPad"),Mt("fire"),{active:()=>Xn(ct)&&!Re.open&&!gr,hand:()=>ct.mode==="camera",sensitivity:()=>Bt.sensitivity/100});function Mc(){let i=hn(),t=La.candidate,e=i&&t?.stable;zt(Mt("viewTitle"),yt(i?e?"found":"scanning":xr()?"direction":"swipeAim")),zt(Mt("sense"),yt(i?e?"placeHelp":"scanHelp":xr()?"steadyMotion":"steadyTouch")),zt(Mt("placeLabel"),yt(i?"place":"face")),Qe("rearDeploy").disabled=i&&!e,qt("distance",i&&!!t),i&&t&&zt(Mt("distance"),Bp(t.distance)),qt("basic",i),document.querySelector(".focus-frame").hidden=i&&!!t}function Zp(){let i=gs&&ct.mode==="rear";zt(Mt("reason"),yt(yc)),zt(Mt("warningTitle"),yt(i?"roomError":"camError")),qt("useBasic",i);let t=Mt("camError").querySelector('[data-action="pointer"]');t.classList.toggle("primary",!i),t.classList.toggle("secondary",i)}function $p(){let i=ct.phase==="active";qt("touchPad",i&&!Op()),qt("align",i&&!hn()),qt("arMode",i&&ct.mode==="rear"),zt(Mt("arType"),yt(hn()?"spatial":xr()?"direction":"swipeAim")),qt("range",hn())}function Eu(){$e.reset(),mr=xc=0,mt&&(mt.autoFocus=null,mt.focusTime=0)}function Jp(i){i!==gr&&(gr=i,qt("trackingLost",i),qt("effects",!i),Eu(),i&&He.mix(0))}function Ty(i,t,e){let n=e.session.visibilityState==="visible-blurred"?null:t.getViewerPose(e.local),s=n&&!n.emulatedPosition?n.views[0]:null;Pa=s?.transform.matrix;let r=performance.now();if(ct.phase==="practice"){let o=(s?t.getHitTestResults(e.source):[])[0]?.getPose(e.local),c=La.observe(o?.emulatedPosition?null:o?.transform.matrix,Pa,r);Mc(),s&&cn.layer.draw(e.layer,s,()=>cn.ground.scan(cn.renderer,s,c,Bt.reduced?.5:i/1e3));return}if(ct.phase!=="active")return;let a=s&&Vd(La.anchor,Pa,s.projectionMatrix);Jp(!a),a&&(zt(Mt("range"),Bp(Math.hypot(a.x-wn.x,a.y-wn.y,a.z-wn.z)*a.metres)),cn.layer.draw(e.layer,s,()=>im(i,a)),sm())}var vc=new oc({overlay:document.body,prepare:i=>cn.layer.create(i),ready:()=>Se("connected"),frame:Ty,exit:()=>Se("pause"),error:i=>{yc=["NotAllowedError","SecurityError"].includes(i)?"roomDenied":"roomFail",Se("failed")}});function Kp(){let i=Mt("backdrop");return _c??=$e.view.latest,Gd(_c,$e.view.latest,innerWidth/innerHeight,i.videoWidth/i.videoHeight)}function jp(i){yc={NotAllowedError:"denied",NotFoundError:"missing",OverconstrainedError:"missing",NotReadableError:"busy",SecurityError:"denied"}[i]??"signal",Se("failed")}var yu=new lc({video:Mt("backdrop"),ready:()=>Se("connected"),error:jp,direction:i=>{let t=!!$e.view.latest;$e.view.direction(i,screen.orientation?.angle??window.orientation??0)&&!t&&(ct.phase==="practice"&&Mc(),ct.phase==="active"&&(Eu(),$p(),Tn("rearHint",2)))}});function Qp(i){let t=Mt("skeleton").getContext("2d"),e=Mt("preview"),n=640,s=e.videoWidth?Math.round(n*e.videoHeight/e.videoWidth):480;if(t.canvas.height!==s&&(t.canvas.height=s),t.clearRect(0,0,n,s),!tn.current||!i)return;let r=a=>[(1-a.x)*n,a.y*s];t.strokeStyle=tn.closed?"#ffcb4a":"#64fff3",t.fillStyle="#fff8d1",t.lineWidth=4;for(let a of[[0,1,2,3,4],[0,5,6,7,8],[5,9,10,11,12],[9,13,14,15,16],[13,17,18,19,20],[0,17]]){t.beginPath(),t.moveTo(...r(i[a[0]]));for(let l of a.slice(1))t.lineTo(...r(i[l]));t.stroke()}for(let a of i)t.beginPath(),t.arc(...r(a),5,0,Math.PI*2),t.fill();t.beginPath(),t.arc(tn.current.x*n,tn.current.y*s,11,0,Math.PI*2),t.stroke()}function Cu(){let i=ct.phase==="practice"&&ct.mode==="camera";if(qt("practiceCursor",i&&!!tn.current),!i)return;let t=Mt("practiceCursor");t.style.left=(tn.x+1)*50+"%",t.style.top=(1-tn.y)*50+"%",t.classList.toggle("held",ct.held),zt(Mt("status"),yt(ct.armed?ct.held?"closed":"armed":"showHand")),Qe("deploy").disabled=!ct.armed,Qe("center").disabled=!tn.current}function tm(i,t,e){if(!["practice","active"].includes(ct.phase)||ct.mode!=="camera")return;let n=tn.sample(i,t,e,Bt.sensitivity/100),s=ct.held;ct=eu(ct,n),ct.phase==="practice"?(Qp(i),Cu(),ct.held?(Ea||(Ea=e),e-Ea>=600&&Se("deploy")):Ea=0):(sc(ct)&&!s&&($e.tap=!0),ct.armed||($e.reset(),mt.autoFocus=null,mt.focusTime=0),ct.armed&&($e.aim={x:tn.x,y:tn.y}),qt("lostHand",!ct.armed))}var Mu=new rc({video:Mt("preview"),ready:()=>Se("connected"),sample:tm,error:jp});function Se(i){if(!qn)return;let t=ct,e=eu(t,i);if(e===t||(e.phase==="active"||e.phase==="loading")&&!wy())return;ct=e;let{phase:n}=e;Ei(t)&&!Ei(e)&&(vc.stop(),La.reset(),Pa=_c=null,Jp(!1),mt?.leaveView(innerWidth/innerHeight),Mu.stop(),yu.stop(),$e.view.clear(),tn.drop(),Qp(null)),Ea=0,Eu(),n==="home"?(gu=!1,Xp("game"),Da.reset(),mt=null):t.phase==="home"&&(Au("game"),gu=!0),n==="active"&&mt.status!=="active"&&vu(),n==="loading"&&mt.status!=="active"&&vu(),document.body.dataset.phase=n,document.body.dataset.mode=e.mode;let s=e.mode==="rear",r=e.mode==="camera",a=hn();document.body.classList.toggle("room",a),document.documentElement.classList.toggle("immersive",a),qt("backdrop",Ei(e)&&s&&!a),qt("previewRear",s&&n==="practice"),n==="practice"&&s&&Mc(),zt(Mt("permission"),zp()),qt("fire",n==="active"&&!r),$p(),Ia(Qe("align"),yt(r?"center":"align"));let l=n==="home";if(qt("splash",l||!mt),qt("home",l),qt("footer",l),qt("world",!l&&!!mt),qt("hud",n==="active"),qt("connect",n==="loading"),qt("camError",n==="error"),qt("practice",r&&n==="practice"),qt("paused",n==="paused"),qt("result",n==="won"||n==="lost"),qt("lostHand",n==="active"&&!Xn(e)),Qe("settings").hidden=Ei(e),qt("toast",!1),n==="paused"&&(zt(Qe("resume").querySelector("span"),yt("resume")),Vp()),n==="error"&&Zp(),l&&mn(),Cu(),(n==="won"||n==="lost")&&(yp(Pe,oe,mt)&&(Up=bp(mi,mt,oe,Pe)),Yn(),mn(),Wp()),n==="loading"){if(tn.reset(),!isSecureContext||!a&&!navigator.mediaDevices?.getUserMedia||r&&(!window.Worker||!window.createImageBitmap)){yc=isSecureContext?"missing":"secure",Se("failed");return}a?vc.start():s?yu.start(Bt.motion):Mu.start()}mt&&(n==="active"&&mt.time===0&&(em(),Tn(r?"handHint":Op()?"rearHint":"touchHint",3.25)),a||(n==="active"&&xr()&&mt.setView(Kp()),Ru())),n==="active"&&!a?(ji.tabIndex=-1,ji.focus({preventScroll:!0})):document.activeElement instanceof HTMLElement&&document.activeElement.blur(),He.mix(n==="active"&&Xn(ct)?.8:0),cn&&cn.renderer.setAnimationLoop(!a&&(n==="active"||r&&n==="practice")?Ey:null)}function em(){if(mt.hunt)return Su(yt(mt.boss.kind),yt("huntWave"+mt.boss.kind),1.85);Su(yt("wave")+" "+Ra(mt.wave),mt.op?yt("op"+mt.op):yt("wave"+mt.wave),1.85)}function Tn(i,t){mu=yt(i),Tu=mt.time+t,zt(Mt("playTip"),mu)}function Su(i,t,e){zt(Mt("banner").firstElementChild,i),zt(Mt("banner").lastElementChild,t),wu=mt.time+e}function Ay(i,t){i==="wave"&&em(),i==="warning"&&mt.wave===1&&mt.time<6&&mt.emp===0&&mu!==yt("empHint")&&Tn("empHint",2.2),i==="pulse"&&Tn("empActive",1.5),i==="clear"&&Su(yt("clear"),yt("repair"),2.35),i==="supply"&&Tn("supply",2.4),i==="spawn"&&t.kind==="warden"&&Tn("boss",2.05),i==="spawn"&&t.kind==="prism"&&mt.wave===2&&mt.waveTime<1&&Tn("prismHint",3.6),i==="spawn"&&t.kind==="marshal"&&Tn("marshal",2.45),i==="stagger"&&Tn("stagger",.85),i==="disrupt"&&Tn("disrupted",1.1),i==="rage"&&Tn("frenzy",1.55),i==="overdrive"&&Tn("bossPhase",1.6),gp(Bt,i,Xn(ct)&&!gr,!document.hidden,navigator),Da.event(i,t,mt?.time??0,Bt.reduced),He.sound(i,t?.core,Ze[mt?.gun??0].pitch)}function Pp(i,t){let e=Mt(i).style,n=Math.round(t*1e4)/100+"%";e.width!==n&&(e.width=n)}function nm(){let i=mt;if(zt(Mt("score"),String(i.score).padStart(6,"0")),zt(Mt("health"),i.health),Mt("hp").classList.toggle("low",i.health<=25),Pp("hpWidth",i.health/100),zt(Mt("waveNo"),Ra(i.wave)),zt(Mt("waveTotal"),"/ "+Ra(i.waves.length)),zt(Mt("remaining"),i.remaining),zt(Mt("combo"),i.chain>1?yt("combo")+" "+i.chain+"  ×"+i.multiplier:""),zt(Mt("rounds"),Ra(i.weapon.ammo)),Pp("magWidth",i.weapon.reload?1-i.weapon.reload/72:i.weapon.ammo/24),qt("reloadHint",!!i.weapon.reload),qt("boss",!!i.boss),i.boss){let r=Mt("boss"),a=!!i.boss.rage||$i(i.boss);r.classList.toggle("surge",a);let l=i.boss.human?"marshal":a&&i.boss.charge>0&&i.boss.pattern!=="single"?i.boss.pattern:a?"bossPhase":"boss",o=i.boss.charge>0?i.boss.pattern:i.protectedBoss?"guard":i.boss.rage?"frenzy":"";zt(r.firstElementChild,i.boss.special?yt(i.boss.kind)+(o?" · "+yt(o):""):yt(l));let c=i.boss.hp/i.boss.maxHp*100+"%",h=r.lastElementChild.firstElementChild;h.style.width!==c&&(h.style.width=c)}qt("banner",i.time<wu&&Xn(ct)),qt("playTip",i.time<Tu&&Xn(ct)&&!i.intermission),qt("autoMark",Bt.auto);let t=Mt("pulse"),e=Math.ceil(i.emp/60),n=!i.emp&&!i.intermission;t.disabled===n&&(t.disabled=!n),t.classList.toggle("disrupt",dr(i));let s=Math.round((1-i.emp/600)*100)+"%";t.style.getPropertyValue("--energy")!==s&&t.style.setProperty("--energy",s),zt(t.lastElementChild,i.emp?e:"EMP")}function Ru(){let i=cn.render(mt,$e.aim,Bt.reduced,ct.mode==="rear",hn());Da.draw(mt,$e.aim,i,Bt.reduced,$e.triggerId!==null||sc(ct)),nm()}function Ey(i){!mt||hn()||(im(i,xr()?Kp():null),sm())}function im(i,t){let e=xc?Math.max(0,(i-xc)*.001):0;if(xc=i,ct.mode==="camera"&&tn.current&&i-tn.time>260&&tm(null,1,i),!Xn(ct)){He.mood&&He.mix(0),mr=0;return}let n=mt.intermission?.38:mt.boss?1:.8;for(He.mood!==n&&He.mix(n),t&&mt.setView(t),e>0&&!hn()&&cn.performance(e),mr+=Math.min(e,.125);mr+1e-7>=me&&mt.status==="active";){let s=$e.sample(ct.mode==="camera",tn,sc(ct),Bt);s.reduced=Bt.reduced,s.spatial=hn(),s.tracked=t,mt.step(s),mr-=me}Ru()}function sm(){mt.status!=="active"&&ct.phase==="active"&&Se(mt.status==="won"?"win":"lose")}function Ip(){tn.recenter()&&(Cu(),Na(yt("centered")))}function Pu(i){if(i!=="mute"&&He.unlock(),["settings","help","records","info","operations","missions","armory"].includes(i))He.sound("tap"),by(i);else if(i==="offline")Np.save();else if(i==="close")Re.close();else if(i==="mute")Bt.mute=!Bt.mute,He.unlock(),He.mix(),mn(),Yn(),He.sound("tap");else if(i==="fullscreen")(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())?.catch(()=>{});else if(i==="lens")gs=xu(),Se(Ep());else if(i==="basic")Se("pause"),gs=!1,zt(Qe("resume").querySelector("span"),yt("basicStart"));else if(i==="useBasic")gs=!1,Se("rear");else if(i==="rearDeploy"){if(hn()){if(!La.place(Pa,performance.now()))return;vc.place()}Se("deploy")}else if(i==="retry")Se(ct.mode);else if(i==="resume")Bt.motion||(gs=!1),Se("resume");else if(i==="align")ct.mode==="camera"?Ip():(_c=$e.view.latest,$e.view.center(),Tn("centered",1.1));else if(i==="center")Ip();else if(i==="pulse")mt?.pulse(Xn(ct)&&!Re.open&&!gr&&!document.hidden)&&nm();else if(i==="reload"){if(gr)return;$e.reload=!0,hn()||ji.focus({preventScroll:!0})}else i==="swap"?(ct.phase==="active"&&Se("pause"),ct.mode==="pointer"&&(gs=xu()),Se(ct.mode==="pointer"?Ep():"pointer")):i==="again"?Se(ct.mode):i==="next"&&ct.phase==="won"&&mt.op>0&&fc(oe,mt.op+1)?(Yn(),mn(),Se(ct.mode)):i==="erase"?performance.now()>pu?(pu=performance.now()+5e3,zt(Qe("erase"),yt("confirm"))):(Object.assign(mi,uu()),Object.assign(oe,wa()),Object.assign(Pe,ms()),Yn(),Hp(),mn()):i==="reset"?(Object.assign(Bt,hu(Lp),{lang:Bt.lang}),Yn(),mn(),He.mix()):(["pause","home"].includes(i)||He.sound("tap"),Se(i))}Mt("pulse").addEventListener("pointerdown",i=>{i.button!==0||i.pointerType==="mouse"||i.currentTarget.disabled||(i.preventDefault(),Pu("pulse"))});document.addEventListener("click",i=>{let t=i.target.closest("[data-action]");t?.id==="pulse"&&i.detail>0||t&&!t.disabled&&Pu(t.dataset.action)});Mt("language").addEventListener("change",i=>{Aa.includes(i.target.value)&&(Bt.lang=i.target.value),kp(),Yn()});for(let i of Ca("[data-setting]"))i.addEventListener("input",()=>{Bt[i.dataset.setting]=i.type==="checkbox"?i.checked:Number(i.value),["music","sound"].includes(i.dataset.setting)&&(Bt.mute=!1),Yn(),mn(),He.unlock(),He.mix()});window.addEventListener("keydown",i=>{i.repeat||Re.open||i.target instanceof HTMLSelectElement||i.code==="Escape"&&(ct.phase==="active"?Se("pause"):ct.phase==="paused"?Pu("resume"):i.code==="Escape"&&ct.phase!=="home"&&Se("home"))});function Sc(){["active","practice","loading"].includes(ct.phase)&&Se("pause")}window.addEventListener("blur",()=>{ct.phase==="active"&&!hn()&&Sc()});document.addEventListener("visibilitychange",()=>{document.hidden&&Sc()});document.body.addEventListener("beforexrselect",i=>i.preventDefault());window.addEventListener("pagehide",()=>{Sc(),vc.stop(),Mu.stop(),yu.stop(),He.mix(0)});window.addEventListener("resize",Yp);document.addEventListener("fullscreenchange",mn);ji.addEventListener("webglcontextlost",i=>{i.preventDefault(),Sc(),Na(yt("videoFail"))});kp();qn&&isSecureContext&&window.XRWebGLLayer&&navigator.xr?.isSessionSupported&&navigator.xr.isSessionSupported("immersive-ar").then(i=>{Fp=i,mn()}).catch(()=>{});if(qn){let i=()=>{!cn&&ct.phase==="home"&&!Re.open&&!document.hidden&&qp()&&cn.render(new ya({aspect:innerWidth/innerHeight}),{x:0,y:0},!0,!0)};"requestIdleCallback"in window?requestIdleCallback(i,{timeout:2200}):setTimeout(i,350)}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
