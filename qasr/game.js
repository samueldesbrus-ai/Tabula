(()=>{var $d=0,Eu=1,Qd=2;var Xf=1,dh=2,wi=3,fi=0,Mn=1,dn=2,ss=0,hr=1,Pi=2,wu=3,Tu=4,ep=5,Es=100,tp=101,np=102,ip=103,sp=104,rp=200,ap=201,op=202,cp=203,Qc=204,el=205,lp=206,hp=207,up=208,fp=209,dp=210,pp=211,mp=212,gp=213,bp=214,tl=0,nl=1,il=2,pr=3,sl=4,rl=5,al=6,ol=7,ph=0,xp=1,_p=2,rs=0,yp=1,vp=2,Mp=3,mh=4,Sp=5,Ep=6,wp=7,Au="attached",Tp="detached",qf=300,mr=301,gr=302,cl=303,ll=304,qo=306,Dn=1e3,Ai=1001,aa=1002,Sn=1003,gh=1004;var ar=1005;var Ln=1006,na=1007;var ui=1008;var Ii=1009,jf=1010,Yf=1011,oa=1012,bh=1013,Ts=1014,ri=1015,ma=1016,xh=1017,_h=1018,br=1020,Kf=35902,Jf=1021,Zf=1022,jn=1023,$f=1024,Qf=1025,ur=1026,xr=1027,yh=1028,vh=1029,ed=1030,Mh=1031;var Sh=1033,co=33776,lo=33777,ho=33778,uo=33779,hl=35840,ul=35841,fl=35842,dl=35843,pl=36196,ml=37492,gl=37496,bl=37808,xl=37809,_l=37810,yl=37811,vl=37812,Ml=37813,Sl=37814,El=37815,wl=37816,Tl=37817,Al=37818,Rl=37819,Cl=37820,Pl=37821,fo=36492,Il=36494,Ll=36495,td=36283,Dl=36284,Nl=36285,Ul=36286,Eh=2200,Ap=2201,Rp=2202,_r=2300,yr=2301,yc=2302,or=2400,cr=2401,po=2402,wh=2500,Cp=2501,nd=0,jo=1,ga=2,Pp=3200,Ip=3201;var Th=0,Lp=1,qn="",kt="srgb",En="srgb-linear",Yo="linear",Ht="srgb";var Hs=7680;var Ru=519,Dp=512,Np=513,Up=514,id=515,Op=516,Fp=517,kp=518,Bp=519,Ol=35044;var Cu="300 es",Ri=2e3,mo=2001,Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pu=1234567,ia=Math.PI/180,vr=180/Math.PI;function ai(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[s&255]+yn[s>>8&255]+yn[s>>16&255]+yn[s>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function xn(s,e,t){return Math.max(e,Math.min(t,s))}function Ah(s,e){return(s%e+e)%e}function zp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Hp(s,e,t){return s!==e?(t-s)/(e-s):0}function sa(s,e,t){return(1-t)*s+t*e}function Vp(s,e,t,n){return sa(s,e,1-Math.exp(-t*n))}function Gp(s,e=1){return e-Math.abs(Ah(s,e*2)-e)}function Wp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Xp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function qp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function jp(s,e){return s+Math.random()*(e-s)}function Yp(s){return s*(.5-Math.random())}function Kp(s){s!==void 0&&(Pu=s);let e=Pu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jp(s){return s*ia}function Zp(s){return s*vr}function $p(s){return(s&s-1)===0&&s!==0}function Qp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function em(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function tm(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),b=a((n-e)/2);switch(i){case"XYX":s.set(o*u,c*h,c*f,o*l);break;case"YZY":s.set(c*f,o*u,c*h,o*l);break;case"ZXZ":s.set(c*h,c*f,o*u,o*l);break;case"XZX":s.set(o*u,c*b,c*p,o*l);break;case"YXY":s.set(c*p,o*u,c*b,o*l);break;case"ZYZ":s.set(c*b,c*p,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function si(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Bt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var sd={DEG2RAD:ia,RAD2DEG:vr,generateUUID:ai,clamp:xn,euclideanModulo:Ah,mapLinear:zp,inverseLerp:Hp,lerp:sa,damp:Vp,pingpong:Gp,smoothstep:Wp,smootherstep:Xp,randInt:qp,randFloat:jp,randFloatSpread:Yp,seededRandom:Kp,degToRad:Jp,radToDeg:Zp,isPowerOfTwo:$p,ceilPowerOfTwo:Qp,floorPowerOfTwo:em,setQuaternionFromProperEuler:tm,normalize:Bt,denormalize:si},at=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class s{constructor(e,t,n,i,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],p=n[5],b=n[8],y=i[0],m=i[3],d=i[6],_=i[1],x=i[4],g=i[7],T=i[2],M=i[5],A=i[8];return r[0]=a*y+o*_+c*T,r[3]=a*m+o*x+c*M,r[6]=a*d+o*g+c*A,r[1]=l*y+u*_+h*T,r[4]=l*m+u*x+h*M,r[7]=l*d+u*g+h*A,r[2]=f*y+p*_+b*T,r[5]=f*m+p*x+b*M,r[8]=f*d+p*g+b*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*r,p=l*r-a*c,b=t*h+n*f+i*p;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/b;return e[0]=h*y,e[1]=(i*l-u*n)*y,e[2]=(o*n-i*a)*y,e[3]=f*y,e[4]=(u*t-i*c)*y,e[5]=(i*r-o*t)*y,e[6]=p*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(vc.makeScale(e,t)),this}rotate(e){return this.premultiply(vc.makeRotation(-e)),this}translate(e,t){return this.premultiply(vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vc=new vt;function rd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ca(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function nm(){let s=ca("canvas");return s.style.display="block",s}var Iu={};function ea(s){s in Iu||(Iu[s]=!0,console.warn(s))}function im(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function sm(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function rm(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Pt={enabled:!0,workingColorSpace:En,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ht&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ht&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qn?Yo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ci(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Lu=[.64,.33,.3,.6,.15,.06],Du=[.2126,.7152,.0722],Nu=[.3127,.329],Uu=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ou=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Pt.define({[En]:{primaries:Lu,whitePoint:Nu,transfer:Yo,toXYZ:Uu,fromXYZ:Ou,luminanceCoefficients:Du,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:Lu,whitePoint:Nu,transfer:Ht,toXYZ:Uu,fromXYZ:Ou,luminanceCoefficients:Du,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}});var Vs,Fl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vs===void 0&&(Vs=ca("canvas")),Vs.width=e.width,Vs.height=e.height;let n=Vs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Vs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ca("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ci(t[n]/255)*255):t[n]=Ci(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},am=0,go=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=ai(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Mc(i[a].image)):r.push(Mc(i[a]))}else r=Mc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Mc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Fl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var om=0,pn=class s extends Li{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Ai,i=Ai,r=Ln,a=ui,o=jn,c=Ii,l=s.DEFAULT_ANISOTROPY,u=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=ai(),this.name="",this.source=new go(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dn:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case aa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dn:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case aa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=qf;pn.DEFAULT_ANISOTROPY=1;var Ot=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],p=c[5],b=c[9],y=c[2],m=c[6],d=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(b-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(b+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,g=(p+1)/2,T=(d+1)/2,M=(u+f)/4,A=(h+y)/4,C=(b+m)/4;return x>g&&x>T?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=M/n,r=A/n):g>T?g<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(g),n=M/i,r=C/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=A/r,i=C/r),this.set(n,i,r,t),this}let _=Math.sqrt((m-b)*(m-b)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-b)/_,this.y=(h-y)/_,this.z=(f-u)/_,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kl=class extends Li{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new pn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new go(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Di=class extends kl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bo=class extends pn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bl=class extends pn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $t=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],f=r[a+0],p=r[a+1],b=r[a+2],y=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=b,e[t+3]=y;return}if(h!==y||c!==f||l!==p||u!==b){let m=1-o,d=c*f+l*p+u*b+h*y,_=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){let T=Math.sqrt(x),M=Math.atan2(T,d*_);m=Math.sin(m*M)/T,o=Math.sin(o*M)/T}let g=o*_;if(c=c*m+f*g,l=l*m+p*g,u=u*m+b*g,h=h*m+y*g,m===1-o){let T=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=T,l*=T,u*=T,h*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[a],f=r[a+1],p=r[a+2],b=r[a+3];return e[t]=o*b+u*h+c*p-l*f,e[t+1]=c*b+u*f+l*h-o*p,e[t+2]=l*b+u*p+o*f-c*h,e[t+3]=u*b-o*h-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(i/2),h=o(r/2),f=c(n/2),p=c(i/2),b=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*p*b,this._y=l*p*h-f*u*b,this._z=l*u*b+f*p*h,this._w=l*u*h-f*p*b;break;case"YXZ":this._x=f*u*h+l*p*b,this._y=l*p*h-f*u*b,this._z=l*u*b-f*p*h,this._w=l*u*h+f*p*b;break;case"ZXY":this._x=f*u*h-l*p*b,this._y=l*p*h+f*u*b,this._z=l*u*b+f*p*h,this._w=l*u*h-f*p*b;break;case"ZYX":this._x=f*u*h-l*p*b,this._y=l*p*h+f*u*b,this._z=l*u*b-f*p*h,this._w=l*u*h+f*p*b;break;case"YZX":this._x=f*u*h+l*p*b,this._y=l*p*h+f*u*b,this._z=l*u*b-f*p*h,this._w=l*u*h-f*p*b;break;case"XZY":this._x=f*u*h-l*p*b,this._y=l*p*h-f*u*b,this._z=l*u*b+f*p*h,this._w=l*u*h+f*p*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-i)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+l)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-i)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+i*l-r*c,this._y=i*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-i*o,this._w=a*u-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),u=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=i+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sc.copy(this).projectOnVector(e),this.sub(Sc)}reflect(e){return this.sub(Sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sc=new L,Fu=new $t,Nn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),La.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(e.matrixWorld),this.union(La)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gr),Da.subVectors(this.max,Gr),Gs.subVectors(e.a,Gr),Ws.subVectors(e.b,Gr),Xs.subVectors(e.c,Gr),Ji.subVectors(Ws,Gs),Zi.subVectors(Xs,Ws),bs.subVectors(Gs,Xs);let t=[0,-Ji.z,Ji.y,0,-Zi.z,Zi.y,0,-bs.z,bs.y,Ji.z,0,-Ji.x,Zi.z,0,-Zi.x,bs.z,0,-bs.x,-Ji.y,Ji.x,0,-Zi.y,Zi.x,0,-bs.y,bs.x,0];return!Ec(t,Gs,Ws,Xs,Da)||(t=[1,0,0,0,1,0,0,0,1],!Ec(t,Gs,Ws,Xs,Da))?!1:(Na.crossVectors(Ji,Zi),t=[Na.x,Na.y,Na.z],Ec(t,Gs,Ws,Xs,Da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},_i=[new L,new L,new L,new L,new L,new L,new L,new L],ti=new L,La=new Nn,Gs=new L,Ws=new L,Xs=new L,Ji=new L,Zi=new L,bs=new L,Gr=new L,Da=new L,Na=new L,xs=new L;function Ec(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){xs.fromArray(s,r);let o=i.x*Math.abs(xs.x)+i.y*Math.abs(xs.y)+i.z*Math.abs(xs.z),c=e.dot(xs),l=t.dot(xs),u=n.dot(xs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var cm=new Nn,Wr=new L,wc=new L,kn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):cm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wr.subVectors(e,this.center);let t=Wr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Wr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wr.copy(e.center).add(wc)),this.expandByPoint(Wr.copy(e.center).sub(wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},yi=new L,Tc=new L,Ua=new L,$i=new L,Ac=new L,Oa=new L,Rc=new L,As=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Tc.copy(e).add(t).multiplyScalar(.5),Ua.copy(t).sub(e).normalize(),$i.copy(this.origin).sub(Tc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ua),o=$i.dot(this.direction),c=-$i.dot(Ua),l=$i.lengthSq(),u=Math.abs(1-a*a),h,f,p,b;if(u>0)if(h=a*c-o,f=a*o-c,b=r*u,h>=0)if(f>=-b)if(f<=b){let y=1/u;h*=y,f*=y,p=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f<=-b?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l):f<=b?(h=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Tc).addScaledVector(Ua,f),p}intersectSphere(e,t){yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),i=yi.dot(yi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,i,r){Ac.subVectors(t,e),Oa.subVectors(n,e),Rc.crossVectors(Ac,Oa);let a=this.direction.dot(Rc),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;$i.subVectors(this.origin,e);let c=o*this.direction.dot(Oa.crossVectors($i,Oa));if(c<0)return null;let l=o*this.direction.dot(Ac.cross($i));if(l<0||c+l>a)return null;let u=-o*$i.dot(Rc);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class s{constructor(e,t,n,i,r,a,o,c,l,u,h,f,p,b,y,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,u,h,f,p,b,y,m)}set(e,t,n,i,r,a,o,c,l,u,h,f,p,b,y,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=b,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/qs.setFromMatrixColumn(e,0).length(),r=1/qs.setFromMatrixColumn(e,1).length(),a=1/qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,p=a*h,b=o*u,y=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+b*l,t[5]=f-y*l,t[9]=-o*c,t[2]=y-f*l,t[6]=b+p*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,p=c*h,b=l*u,y=l*h;t[0]=f+y*o,t[4]=b*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-b,t[6]=y+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,p=c*h,b=l*u,y=l*h;t[0]=f-y*o,t[4]=-a*h,t[8]=b+p*o,t[1]=p+b*o,t[5]=a*u,t[9]=y-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,p=a*h,b=o*u,y=o*h;t[0]=c*u,t[4]=b*l-p,t[8]=f*l+y,t[1]=c*h,t[5]=y*l+f,t[9]=p*l-b,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,p=a*l,b=o*c,y=o*l;t[0]=c*u,t[4]=y-f*h,t[8]=b*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*h+b,t[10]=f-y*h}else if(e.order==="XZY"){let f=a*c,p=a*l,b=o*c,y=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+y,t[5]=a*u,t[9]=p*h-b,t[2]=b*h-p,t[6]=o*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lm,e,hm)}lookAt(e,t,n){let i=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),Qi.crossVectors(n,On),Qi.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Qi.crossVectors(n,On)),Qi.normalize(),Fa.crossVectors(On,Qi),i[0]=Qi.x,i[4]=Fa.x,i[8]=On.x,i[1]=Qi.y,i[5]=Fa.y,i[9]=On.y,i[2]=Qi.z,i[6]=Fa.z,i[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],p=n[13],b=n[2],y=n[6],m=n[10],d=n[14],_=n[3],x=n[7],g=n[11],T=n[15],M=i[0],A=i[4],C=i[8],v=i[12],S=i[1],D=i[5],O=i[9],B=i[13],W=i[2],V=i[6],z=i[10],G=i[14],H=i[3],re=i[7],pe=i[11],ye=i[15];return r[0]=a*M+o*S+c*W+l*H,r[4]=a*A+o*D+c*V+l*re,r[8]=a*C+o*O+c*z+l*pe,r[12]=a*v+o*B+c*G+l*ye,r[1]=u*M+h*S+f*W+p*H,r[5]=u*A+h*D+f*V+p*re,r[9]=u*C+h*O+f*z+p*pe,r[13]=u*v+h*B+f*G+p*ye,r[2]=b*M+y*S+m*W+d*H,r[6]=b*A+y*D+m*V+d*re,r[10]=b*C+y*O+m*z+d*pe,r[14]=b*v+y*B+m*G+d*ye,r[3]=_*M+x*S+g*W+T*H,r[7]=_*A+x*D+g*V+T*re,r[11]=_*C+x*O+g*z+T*pe,r[15]=_*v+x*B+g*G+T*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],p=e[14],b=e[3],y=e[7],m=e[11],d=e[15];return b*(+r*c*h-i*l*h-r*o*f+n*l*f+i*o*p-n*c*p)+y*(+t*c*p-t*l*f+r*a*f-i*a*p+i*l*u-r*c*u)+m*(+t*l*h-t*o*p-r*a*h+n*a*p+r*o*u-n*l*u)+d*(-i*o*u-t*c*h+t*o*f+i*a*h-n*a*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],p=e[11],b=e[12],y=e[13],m=e[14],d=e[15],_=h*m*l-y*f*l+y*c*p-o*m*p-h*c*d+o*f*d,x=b*f*l-u*m*l-b*c*p+a*m*p+u*c*d-a*f*d,g=u*y*l-b*h*l+b*o*p-a*y*p-u*o*d+a*h*d,T=b*h*c-u*y*c-b*o*f+a*y*f+u*o*m-a*h*m,M=t*_+n*x+i*g+r*T;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return e[0]=_*A,e[1]=(y*f*r-h*m*r-y*i*p+n*m*p+h*i*d-n*f*d)*A,e[2]=(o*m*r-y*c*r+y*i*l-n*m*l-o*i*d+n*c*d)*A,e[3]=(h*c*r-o*f*r-h*i*l+n*f*l+o*i*p-n*c*p)*A,e[4]=x*A,e[5]=(u*m*r-b*f*r+b*i*p-t*m*p-u*i*d+t*f*d)*A,e[6]=(b*c*r-a*m*r-b*i*l+t*m*l+a*i*d-t*c*d)*A,e[7]=(a*f*r-u*c*r+u*i*l-t*f*l-a*i*p+t*c*p)*A,e[8]=g*A,e[9]=(b*h*r-u*y*r-b*n*p+t*y*p+u*n*d-t*h*d)*A,e[10]=(a*y*r-b*o*r+b*n*l-t*y*l-a*n*d+t*o*d)*A,e[11]=(u*o*r-a*h*r-u*n*l+t*h*l+a*n*p-t*o*p)*A,e[12]=T*A,e[13]=(u*y*i-b*h*i+b*n*f-t*y*f-u*n*m+t*h*m)*A,e[14]=(b*o*i-a*y*i-b*n*c+t*y*c+a*n*m-t*o*m)*A,e[15]=(a*h*i-u*o*i+u*n*c-t*h*c-a*n*f+t*o*f)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,u*o+n,u*c-i*a,0,l*c-i*o,u*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,f=r*l,p=r*u,b=r*h,y=a*u,m=a*h,d=o*h,_=c*l,x=c*u,g=c*h,T=n.x,M=n.y,A=n.z;return i[0]=(1-(y+d))*T,i[1]=(p+g)*T,i[2]=(b-x)*T,i[3]=0,i[4]=(p-g)*M,i[5]=(1-(f+d))*M,i[6]=(m+_)*M,i[7]=0,i[8]=(b+x)*A,i[9]=(m-_)*A,i[10]=(1-(f+y))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=qs.set(i[0],i[1],i[2]).length(),a=qs.set(i[4],i[5],i[6]).length(),o=qs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],ni.copy(this);let l=1/r,u=1/a,h=1/o;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=u,ni.elements[5]*=u,ni.elements[6]*=u,ni.elements[8]*=h,ni.elements[9]*=h,ni.elements[10]*=h,t.setFromRotationMatrix(ni),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Ri){let c=this.elements,l=2*r/(t-e),u=2*r/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i),p,b;if(o===Ri)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===mo)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Ri){let c=this.elements,l=1/(t-e),u=1/(n-i),h=1/(a-r),f=(t+e)*l,p=(n+i)*u,b,y;if(o===Ri)b=(a+r)*h,y=-2*h;else if(o===mo)b=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=y,c[14]=-b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qs=new L,ni=new ft,lm=new L(0,0,0),hm=new L(1,1,1),Qi=new L,Fa=new L,On=new L,ku=new ft,Bu=new $t,Un=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],u=i[9],h=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(xn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(xn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(xn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-xn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ku.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ku,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bu.setFromEuler(this),this.setFromQuaternion(Bu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},um=0,zu=new L,js=new $t,vi=new ft,ka=new L,Xr=new L,fm=new L,dm=new $t,Hu=new L(1,0,0),Vu=new L(0,1,0),Gu=new L(0,0,1),Wu={type:"added"},pm={type:"removed"},Ys={type:"childadded",child:null},Cc={type:"childremoved",child:null},Kt=class s extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new Un,n=new $t,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ft},normalMatrix:{value:new vt}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(Hu,e)}rotateY(e){return this.rotateOnAxis(Vu,e)}rotateZ(e){return this.rotateOnAxis(Gu,e)}translateOnAxis(e,t){return zu.copy(e).applyQuaternion(this.quaternion),this.position.add(zu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hu,e)}translateY(e){return this.translateOnAxis(Vu,e)}translateZ(e){return this.translateOnAxis(Gu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ka.copy(e):ka.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Xr,ka,this.up):vi.lookAt(ka,Xr,this.up),this.quaternion.setFromRotationMatrix(vi),i&&(vi.extractRotation(i.matrixWorld),js.setFromRotationMatrix(vi),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wu),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pm),Cc.child=e,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wu),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,e,fm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,dm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),b=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),b.length>0&&(n.nodes=b)}return n.object=i,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Kt.DEFAULT_UP=new L(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new L,Mi=new L,Pc=new L,Si=new L,Ks=new L,Js=new L,Xu=new L,Ic=new L,Lc=new L,Dc=new L,Nc=new Ot,Uc=new Ot,Oc=new Ot,ns=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ii.subVectors(e,t),i.cross(ii);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ii.subVectors(i,t),Mi.subVectors(n,t),Pc.subVectors(e,t);let a=ii.dot(ii),o=ii.dot(Mi),c=ii.dot(Pc),l=Mi.dot(Mi),u=Mi.dot(Pc),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(l*c-o*u)*f,b=(a*u-o*c)*f;return r.set(1-p-b,b,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,Si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Si.x),c.addScaledVector(a,Si.y),c.addScaledVector(o,Si.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return Nc.setScalar(0),Uc.setScalar(0),Oc.setScalar(0),Nc.fromBufferAttribute(e,t),Uc.fromBufferAttribute(e,n),Oc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Nc,r.x),a.addScaledVector(Uc,r.y),a.addScaledVector(Oc,r.z),a}static isFrontFacing(e,t,n,i){return ii.subVectors(n,t),Mi.subVectors(e,t),ii.cross(Mi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),ii.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Ks.subVectors(i,n),Js.subVectors(r,n),Ic.subVectors(e,n);let c=Ks.dot(Ic),l=Js.dot(Ic);if(c<=0&&l<=0)return t.copy(n);Lc.subVectors(e,i);let u=Ks.dot(Lc),h=Js.dot(Lc);if(u>=0&&h<=u)return t.copy(i);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(Ks,a);Dc.subVectors(e,r);let p=Ks.dot(Dc),b=Js.dot(Dc);if(b>=0&&p<=b)return t.copy(r);let y=p*l-c*b;if(y<=0&&l>=0&&b<=0)return o=l/(l-b),t.copy(n).addScaledVector(Js,o);let m=u*b-p*h;if(m<=0&&h-u>=0&&p-b>=0)return Xu.subVectors(r,i),o=(h-u)/(h-u+(p-b)),t.copy(i).addScaledVector(Xu,o);let d=1/(m+y+f);return a=y*d,o=f*d,t.copy(n).addScaledVector(Ks,a).addScaledVector(Js,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function Fc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Pt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Pt.workingColorSpace){if(e=Ah(e,1),t=xn(t,0,1),n=xn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Fc(a,r,e+1/3),this.g=Fc(a,r,e),this.b=Fc(a,r,e-1/3)}return Pt.toWorkingColorSpace(this,i),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=ad[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return Pt.fromWorkingColorSpace(vn.copy(this),e),Math.round(xn(vn.r*255,0,255))*65536+Math.round(xn(vn.g*255,0,255))*256+Math.round(xn(vn.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.fromWorkingColorSpace(vn.copy(this),t);let n=vn.r,i=vn.g,r=vn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Pt.workingColorSpace){return Pt.fromWorkingColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=kt){Pt.fromWorkingColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,i=vn.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(es),this.setHSL(es.h+e,es.s+t,es.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(es),e.getHSL(Ba);let n=sa(es.h,Ba.h,t),i=sa(es.s,Ba.s,t),r=sa(es.l,Ba.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Ge;Ge.NAMES=ad;var mm=0,mn=class extends Li{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=ai(),this.name="",this.blending=hr,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=el,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hr&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qc&&(n.blendSrc=this.blendSrc),this.blendDst!==el&&(n.blendDst=this.blendDst),this.blendEquation!==Es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ru&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},zt=class extends mn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var sn=new L,za=new at,jt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ol,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)za.fromBufferAttribute(this,t),za.applyMatrix3(e),this.setXY(t,za.x,za.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=si(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=si(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=si(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),i=Bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),i=Bt(i,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ol&&(e.usage=this.usage),e}};var xo=class extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _o=class extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xt=class extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},gm=0,Xn=new ft,kc=new Kt,Zs=new L,Fn=new Nn,qr=new Nn,fn=new L,Wt=class s extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rd(e)?_o:xo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new vt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return kc.lookAt(e),kc.updateMatrix(),this.applyMatrix4(kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];qr.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(Fn.min,qr.min),Fn.expandByPoint(fn),fn.addVectors(Fn.max,qr.max),Fn.expandByPoint(fn)):(Fn.expandByPoint(qr.min),Fn.expandByPoint(qr.max))}Fn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)fn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(fn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)fn.fromBufferAttribute(o,l),c&&(Zs.fromBufferAttribute(e,l),fn.add(Zs)),i=Math.max(i,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new L,c[C]=new L;let l=new L,u=new L,h=new L,f=new at,p=new at,b=new at,y=new L,m=new L;function d(C,v,S){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,v),h.fromBufferAttribute(n,S),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,v),b.fromBufferAttribute(r,S),u.sub(l),h.sub(l),p.sub(f),b.sub(f);let D=1/(p.x*b.y-b.x*p.y);isFinite(D)&&(y.copy(u).multiplyScalar(b.y).addScaledVector(h,-p.y).multiplyScalar(D),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-b.x).multiplyScalar(D),o[C].add(y),o[v].add(y),o[S].add(y),c[C].add(m),c[v].add(m),c[S].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,v=_.length;C<v;++C){let S=_[C],D=S.start,O=S.count;for(let B=D,W=D+O;B<W;B+=3)d(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let x=new L,g=new L,T=new L,M=new L;function A(C){T.fromBufferAttribute(i,C),M.copy(T);let v=o[C];x.copy(v),x.sub(T.multiplyScalar(T.dot(v))).normalize(),g.crossVectors(M,v);let D=g.dot(c[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,D)}for(let C=0,v=_.length;C<v;++C){let S=_[C],D=S.start,O=S.count;for(let B=D,W=D+O;B<W;B+=3)A(e.getX(B+0)),A(e.getX(B+1)),A(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new L,r=new L,a=new L,o=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let f=0,p=e.count;f<p;f+=3){let b=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,b),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,b),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u),p=0,b=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?p=c[y]*o.data.stride+o.offset:p=c[y]*u;for(let d=0;d<u;d++)f[b++]=l[p++]}return new jt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let f=l[u],p=e(f,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qu=new ft,_s=new As,Ha=new kn,ju=new L,Va=new L,Ga=new L,Wa=new L,Bc=new L,Xa=new L,Yu=new L,qa=new L,lt=class extends Kt{constructor(e=new Wt,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Xa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(Bc.fromBufferAttribute(h,e),a?Xa.addScaledVector(Bc,u):Xa.addScaledVector(Bc.sub(t),u))}t.add(Xa)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(r),_s.copy(e.ray).recast(e.near),!(Ha.containsPoint(_s.origin)===!1&&(_s.intersectSphere(Ha,ju)===null||_s.origin.distanceToSquared(ju)>(e.far-e.near)**2))&&(qu.copy(r).invert(),_s.copy(e.ray).applyMatrix4(qu),!(n.boundingBox!==null&&_s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let b=0,y=f.length;b<y;b++){let m=f[b],d=a[m.materialIndex],_=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let g=_,T=x;g<T;g+=3){let M=o.getX(g),A=o.getX(g+1),C=o.getX(g+2);i=ja(this,d,e,n,l,u,h,M,A,C),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let b=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=b,d=y;m<d;m+=3){let _=o.getX(m),x=o.getX(m+1),g=o.getX(m+2);i=ja(this,a,e,n,l,u,h,_,x,g),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let b=0,y=f.length;b<y;b++){let m=f[b],d=a[m.materialIndex],_=Math.max(m.start,p.start),x=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let g=_,T=x;g<T;g+=3){let M=g,A=g+1,C=g+2;i=ja(this,d,e,n,l,u,h,M,A,C),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let b=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let m=b,d=y;m<d;m+=3){let _=m,x=m+1,g=m+2;i=ja(this,a,e,n,l,u,h,_,x,g),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function bm(s,e,t,n,i,r,a,o){let c;if(e.side===Mn?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===fi,o),c===null)return null;qa.copy(o),qa.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(qa);return l<t.near||l>t.far?null:{distance:l,point:qa.clone(),object:s}}function ja(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,Va),s.getVertexPosition(c,Ga),s.getVertexPosition(l,Wa);let u=bm(s,e,t,n,Va,Ga,Wa,Yu);if(u){let h=new L;ns.getBarycoord(Yu,Va,Ga,Wa,h),i&&(u.uv=ns.getInterpolatedAttribute(i,o,c,l,h,new at)),r&&(u.uv1=ns.getInterpolatedAttribute(r,o,c,l,h,new at)),a&&(u.normal=ns.getInterpolatedAttribute(a,o,c,l,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new L,materialIndex:0};ns.getNormal(Va,Ga,Wa,f.normal),u.face=f,u.barycoord=h}return u}var Cn=class s extends Wt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],f=0,p=0;b("z","y","x",-1,-1,n,t,e,a,r,0),b("z","y","x",1,-1,n,t,-e,a,r,1),b("x","z","y",1,1,e,n,t,i,a,2),b("x","z","y",1,-1,e,n,-t,i,a,3),b("x","y","z",1,-1,e,t,n,i,r,4),b("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(h,2));function b(y,m,d,_,x,g,T,M,A,C,v){let S=g/A,D=T/C,O=g/2,B=T/2,W=M/2,V=A+1,z=C+1,G=0,H=0,re=new L;for(let pe=0;pe<z;pe++){let ye=pe*D-B;for(let je=0;je<V;je++){let K=je*S-O;re[y]=K*_,re[m]=ye*x,re[d]=W,l.push(re.x,re.y,re.z),re[y]=0,re[m]=0,re[d]=M>0?1:-1,u.push(re.x,re.y,re.z),h.push(je/A),h.push(1-pe/C),G+=1}}for(let pe=0;pe<C;pe++)for(let ye=0;ye<A;ye++){let je=f+ye+V*pe,K=f+ye+V*(pe+1),ne=f+(ye+1)+V*(pe+1),ge=f+(ye+1)+V*pe;c.push(je,K,ge),c.push(K,ne,ge),H+=6}o.addGroup(p,H,v),p+=H,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Mr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Rn(s){let e={};for(let t=0;t<s.length;t++){let n=Mr(s[t]);for(let i in n)e[i]=n[i]}return e}function xm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function od(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}var _m={clone:Mr,merge:Rn},ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends mn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ym,this.fragmentShader=vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mr(e.uniforms),this.uniformsGroups=xm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},yo=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Ri}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ts=new L,Ku=new at,Ju=new at,cn=class extends yo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ts.x,ts.y).multiplyScalar(-e/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-e/ts.z)}getViewSize(e,t){return this.getViewBounds(e,Ku,Ju),t.subVectors(Ju,Ku)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ia*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$s=-90,Qs=1,zl=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new cn($s,Qs,e,t);i.layers=this.layers,this.add(i);let r=new cn($s,Qs,e,t);r.layers=this.layers,this.add(r);let a=new cn($s,Qs,e,t);a.layers=this.layers,this.add(a);let o=new cn($s,Qs,e,t);o.layers=this.layers,this.add(o);let c=new cn($s,Qs,e,t);c.layers=this.layers,this.add(c);let l=new cn($s,Qs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},vo=class extends pn{constructor(e,t,n,i,r,a,o,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:mr,super(e,t,n,i,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hl=class extends Di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new vo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ln}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Cn(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:ss});r.uniforms.tEquirect.value=t;let a=new lt(i,r),o=t.minFilter;return t.minFilter===ui&&(t.minFilter=Ln),new zl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},zc=new L,Mm=new L,Sm=new vt,Ti=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=zc.subVectors(n,t).cross(Mm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(zc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sm.getNormalMatrix(e),i=this.coplanarPoint(zc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ys=new kn,Ya=new L,ha=class{constructor(e=new Ti,t=new Ti,n=new Ti,i=new Ti,r=new Ti,a=new Ti){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ri){let n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],u=i[5],h=i[6],f=i[7],p=i[8],b=i[9],y=i[10],m=i[11],d=i[12],_=i[13],x=i[14],g=i[15];if(n[0].setComponents(c-r,f-l,m-p,g-d).normalize(),n[1].setComponents(c+r,f+l,m+p,g+d).normalize(),n[2].setComponents(c+a,f+u,m+b,g+_).normalize(),n[3].setComponents(c-a,f-u,m-b,g-_).normalize(),n[4].setComponents(c-o,f-h,m-y,g-x).normalize(),t===Ri)n[5].setComponents(c+o,f+h,m+y,g+x).normalize();else if(t===mo)n[5].setComponents(o,h,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){return ys.center.set(0,0,0),ys.radius=.7071067811865476,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ya.x=i.normal.x>0?e.max.x:e.min.x,Ya.y=i.normal.y>0?e.max.y:e.min.y,Ya.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function cd(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Em(s){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let u=c.array,h=c.updateRanges;if(s.bindBuffer(l,o),h.length===0)s.bufferSubData(l,0,u);else{h.sort((p,b)=>p.start-b.start);let f=0;for(let p=1;p<h.length;p++){let b=h[f],y=h[p];y.start<=b.start+b.count+1?b.count=Math.max(b.count,y.start+y.count-b.start):(++f,h[f]=y)}h.length=f+1;for(let p=0,b=h.length;p<b;p++){let y=h[p];s.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var as=class s extends Wt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,u=c+1,h=e/o,f=t/c,p=[],b=[],y=[],m=[];for(let d=0;d<u;d++){let _=d*f-a;for(let x=0;x<l;x++){let g=x*h-r;b.push(g,-_,0),y.push(0,0,1),m.push(x/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<o;_++){let x=_+l*d,g=_+l*(d+1),T=_+1+l*(d+1),M=_+1+l*d;p.push(x,g,M),p.push(g,T,M)}this.setIndex(p),this.setAttribute("position",new xt(b,3)),this.setAttribute("normal",new xt(y,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tm=`#ifdef USE_ALPHAHASH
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
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Im=`#ifdef USE_AOMAP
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
#endif`,Lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dm=`#ifdef USE_BATCHING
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
#endif`,Nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,km=`#ifdef USE_IRIDESCENCE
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
#endif`,Bm=`#ifdef USE_BUMPMAP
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ym=`#define PI 3.141592653589793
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
} // validated`,Km=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jm=`vec3 transformedNormal = objectNormal;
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
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t0="gl_FragColor = linearToOutputTexel( gl_FragColor );",n0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f0=`#ifdef USE_GRADIENTMAP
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
}`,d0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g0=`uniform bool receiveShadow;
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
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,x0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M0=`PhysicalMaterial material;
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
#endif`,S0=`struct PhysicalMaterial {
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
}`,E0=`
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
#endif`,w0=`#if defined( RE_IndirectDiffuse )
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
#endif`,T0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N0=`#if defined( USE_POINTS_UV )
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
#endif`,U0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,B0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`#ifdef USE_MORPHTARGETS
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
#endif`,H0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,j0=`#ifdef USE_NORMALMAP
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
#endif`,Y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lg=`float getShadowMask() {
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
}`,hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wg=`uniform sampler2D t2D;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`#include <common>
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
}`,Ig=`#if DEPTH_PACKING == 3200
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
}`,Lg=`#define DISTANCE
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
}`,Dg=`#define DISTANCE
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`uniform float scale;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Bg=`uniform vec3 diffuse;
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
}`,zg=`#define LAMBERT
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
}`,Hg=`#define LAMBERT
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
}`,Vg=`#define MATCAP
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
}`,Gg=`#define MATCAP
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
}`,Wg=`#define NORMAL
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
}`,Xg=`#define NORMAL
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
}`,qg=`#define PHONG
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
}`,jg=`#define PHONG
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
}`,Yg=`#define STANDARD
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
}`,Kg=`#define STANDARD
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
}`,Jg=`#define TOON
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
}`,Zg=`#define TOON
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
}`,$g=`uniform float size;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,eb=`#include <common>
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
}`,tb=`uniform vec3 color;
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
}`,nb=`uniform float rotation;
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
}`,ib=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:wm,alphahash_pars_fragment:Tm,alphamap_fragment:Am,alphamap_pars_fragment:Rm,alphatest_fragment:Cm,alphatest_pars_fragment:Pm,aomap_fragment:Im,aomap_pars_fragment:Lm,batching_pars_vertex:Dm,batching_vertex:Nm,begin_vertex:Um,beginnormal_vertex:Om,bsdfs:Fm,iridescence_fragment:km,bumpmap_pars_fragment:Bm,clipping_planes_fragment:zm,clipping_planes_pars_fragment:Hm,clipping_planes_pars_vertex:Vm,clipping_planes_vertex:Gm,color_fragment:Wm,color_pars_fragment:Xm,color_pars_vertex:qm,color_vertex:jm,common:Ym,cube_uv_reflection_fragment:Km,defaultnormal_vertex:Jm,displacementmap_pars_vertex:Zm,displacementmap_vertex:$m,emissivemap_fragment:Qm,emissivemap_pars_fragment:e0,colorspace_fragment:t0,colorspace_pars_fragment:n0,envmap_fragment:i0,envmap_common_pars_fragment:s0,envmap_pars_fragment:r0,envmap_pars_vertex:a0,envmap_physical_pars_fragment:b0,envmap_vertex:o0,fog_vertex:c0,fog_pars_vertex:l0,fog_fragment:h0,fog_pars_fragment:u0,gradientmap_pars_fragment:f0,lightmap_pars_fragment:d0,lights_lambert_fragment:p0,lights_lambert_pars_fragment:m0,lights_pars_begin:g0,lights_toon_fragment:x0,lights_toon_pars_fragment:_0,lights_phong_fragment:y0,lights_phong_pars_fragment:v0,lights_physical_fragment:M0,lights_physical_pars_fragment:S0,lights_fragment_begin:E0,lights_fragment_maps:w0,lights_fragment_end:T0,logdepthbuf_fragment:A0,logdepthbuf_pars_fragment:R0,logdepthbuf_pars_vertex:C0,logdepthbuf_vertex:P0,map_fragment:I0,map_pars_fragment:L0,map_particle_fragment:D0,map_particle_pars_fragment:N0,metalnessmap_fragment:U0,metalnessmap_pars_fragment:O0,morphinstance_vertex:F0,morphcolor_vertex:k0,morphnormal_vertex:B0,morphtarget_pars_vertex:z0,morphtarget_vertex:H0,normal_fragment_begin:V0,normal_fragment_maps:G0,normal_pars_fragment:W0,normal_pars_vertex:X0,normal_vertex:q0,normalmap_pars_fragment:j0,clearcoat_normal_fragment_begin:Y0,clearcoat_normal_fragment_maps:K0,clearcoat_pars_fragment:J0,iridescence_pars_fragment:Z0,opaque_fragment:$0,packing:Q0,premultiplied_alpha_fragment:eg,project_vertex:tg,dithering_fragment:ng,dithering_pars_fragment:ig,roughnessmap_fragment:sg,roughnessmap_pars_fragment:rg,shadowmap_pars_fragment:ag,shadowmap_pars_vertex:og,shadowmap_vertex:cg,shadowmask_pars_fragment:lg,skinbase_vertex:hg,skinning_pars_vertex:ug,skinning_vertex:fg,skinnormal_vertex:dg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:gg,tonemapping_pars_fragment:bg,transmission_fragment:xg,transmission_pars_fragment:_g,uv_pars_fragment:yg,uv_pars_vertex:vg,uv_vertex:Mg,worldpos_vertex:Sg,background_vert:Eg,background_frag:wg,backgroundCube_vert:Tg,backgroundCube_frag:Ag,cube_vert:Rg,cube_frag:Cg,depth_vert:Pg,depth_frag:Ig,distanceRGBA_vert:Lg,distanceRGBA_frag:Dg,equirect_vert:Ng,equirect_frag:Ug,linedashed_vert:Og,linedashed_frag:Fg,meshbasic_vert:kg,meshbasic_frag:Bg,meshlambert_vert:zg,meshlambert_frag:Hg,meshmatcap_vert:Vg,meshmatcap_frag:Gg,meshnormal_vert:Wg,meshnormal_frag:Xg,meshphong_vert:qg,meshphong_frag:jg,meshphysical_vert:Yg,meshphysical_frag:Kg,meshtoon_vert:Jg,meshtoon_frag:Zg,points_vert:$g,points_frag:Qg,shadow_vert:eb,shadow_frag:tb,sprite_vert:nb,sprite_frag:ib},He={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},hi={basic:{uniforms:Rn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:Rn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:Rn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:Rn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:Rn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:Rn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:Rn([He.points,He.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:Rn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:Rn([He.common,He.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:Rn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:Rn([He.sprite,He.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distanceRGBA:{uniforms:Rn([He.common,He.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distanceRGBA_vert,fragmentShader:Mt.distanceRGBA_frag},shadow:{uniforms:Rn([He.lights,He.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};hi.physical={uniforms:Rn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var Ka={r:0,b:0,g:0},vs=new Un,sb=new ft;function rb(s,e,t,n,i,r,a){let o=new Ge(0),c=r===!0?0:1,l,u,h=null,f=0,p=null;function b(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function y(_){let x=!1,g=b(_);g===null?d(o,c):g&&g.isColor&&(d(g,1),x=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,x){let g=b(x);g&&(g.isCubeTexture||g.mapping===qo)?(u===void 0&&(u=new lt(new Cn(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:Mr(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),vs.copy(x.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),u.material.uniforms.envMap.value=g,u.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(sb.makeRotationFromEuler(vs)),u.material.toneMapped=Pt.getTransfer(g.colorSpace)!==Ht,(h!==g||f!==g.version||p!==s.toneMapping)&&(u.material.needsUpdate=!0,h=g,f=g.version,p=s.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new lt(new as(2,2),new Yn({name:"BackgroundMaterial",uniforms:Mr(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Pt.getTransfer(g.colorSpace)!==Ht,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,p=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function d(_,x){_.getRGB(Ka,od(s)),n.buffers.color.setClear(Ka.r,Ka.g,Ka.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),c=x,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,d(o,c)},render:y,addToRenderList:m}}function ab(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(S,D,O,B,W){let V=!1,z=h(B,O,D);r!==z&&(r=z,l(r.object)),V=p(S,B,O,W),V&&b(S,B,O,W),W!==null&&e.update(W,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,g(S,D,O,B),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function u(S){return s.deleteVertexArray(S)}function h(S,D,O){let B=O.wireframe===!0,W=n[S.id];W===void 0&&(W={},n[S.id]=W);let V=W[D.id];V===void 0&&(V={},W[D.id]=V);let z=V[B];return z===void 0&&(z=f(c()),V[B]=z),z}function f(S){let D=[],O=[],B=[];for(let W=0;W<t;W++)D[W]=0,O[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:B,object:S,attributes:{},index:null}}function p(S,D,O,B){let W=r.attributes,V=D.attributes,z=0,G=O.getAttributes();for(let H in G)if(G[H].location>=0){let pe=W[H],ye=V[H];if(ye===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(ye=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(ye=S.instanceColor)),pe===void 0||pe.attribute!==ye||ye&&pe.data!==ye.data)return!0;z++}return r.attributesNum!==z||r.index!==B}function b(S,D,O,B){let W={},V=D.attributes,z=0,G=O.getAttributes();for(let H in G)if(G[H].location>=0){let pe=V[H];pe===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(pe=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(pe=S.instanceColor));let ye={};ye.attribute=pe,pe&&pe.data&&(ye.data=pe.data),W[H]=ye,z++}r.attributes=W,r.attributesNum=z,r.index=B}function y(){let S=r.newAttributes;for(let D=0,O=S.length;D<O;D++)S[D]=0}function m(S){d(S,0)}function d(S,D){let O=r.newAttributes,B=r.enabledAttributes,W=r.attributeDivisors;O[S]=1,B[S]===0&&(s.enableVertexAttribArray(S),B[S]=1),W[S]!==D&&(s.vertexAttribDivisor(S,D),W[S]=D)}function _(){let S=r.newAttributes,D=r.enabledAttributes;for(let O=0,B=D.length;O<B;O++)D[O]!==S[O]&&(s.disableVertexAttribArray(O),D[O]=0)}function x(S,D,O,B,W,V,z){z===!0?s.vertexAttribIPointer(S,D,O,W,V):s.vertexAttribPointer(S,D,O,B,W,V)}function g(S,D,O,B){y();let W=B.attributes,V=O.getAttributes(),z=D.defaultAttributeValues;for(let G in V){let H=V[G];if(H.location>=0){let re=W[G];if(re===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(re=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(re=S.instanceColor)),re!==void 0){let pe=re.normalized,ye=re.itemSize,je=e.get(re);if(je===void 0)continue;let K=je.buffer,ne=je.type,ge=je.bytesPerElement,ve=ne===s.INT||ne===s.UNSIGNED_INT||re.gpuType===bh;if(re.isInterleavedBufferAttribute){let ue=re.data,qe=ue.stride,Ue=re.offset;if(ue.isInstancedInterleavedBuffer){for(let We=0;We<H.locationSize;We++)d(H.location+We,ue.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let We=0;We<H.locationSize;We++)m(H.location+We);s.bindBuffer(s.ARRAY_BUFFER,K);for(let We=0;We<H.locationSize;We++)x(H.location+We,ye/H.locationSize,ne,pe,qe*ge,(Ue+ye/H.locationSize*We)*ge,ve)}else{if(re.isInstancedBufferAttribute){for(let ue=0;ue<H.locationSize;ue++)d(H.location+ue,re.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ue=0;ue<H.locationSize;ue++)m(H.location+ue);s.bindBuffer(s.ARRAY_BUFFER,K);for(let ue=0;ue<H.locationSize;ue++)x(H.location+ue,ye/H.locationSize,ne,pe,ye*ge,ye/H.locationSize*ue*ge,ve)}}else if(z!==void 0){let pe=z[G];if(pe!==void 0)switch(pe.length){case 2:s.vertexAttrib2fv(H.location,pe);break;case 3:s.vertexAttrib3fv(H.location,pe);break;case 4:s.vertexAttrib4fv(H.location,pe);break;default:s.vertexAttrib1fv(H.location,pe)}}}}_()}function T(){C();for(let S in n){let D=n[S];for(let O in D){let B=D[O];for(let W in B)u(B[W].object),delete B[W];delete D[O]}delete n[S]}}function M(S){if(n[S.id]===void 0)return;let D=n[S.id];for(let O in D){let B=D[O];for(let W in B)u(B[W].object),delete B[W];delete D[O]}delete n[S.id]}function A(S){for(let D in n){let O=n[D];if(O[S.id]===void 0)continue;let B=O[S.id];for(let W in B)u(B[W].object),delete B[W];delete O[S.id]}}function C(){v(),a=!0,r!==i&&(r=i,l(r.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:v,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function ob(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let p=0;for(let b=0;b<h;b++)p+=u[b];t.update(p,n,1)}function c(l,u,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let b=0;b<l.length;b++)a(l[b],u[b],f[b]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let b=0;for(let y=0;y<h;y++)b+=u[y]*f[y];t.update(b,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function cb(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==jn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let C=A===ma&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Ii&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ri&&!C)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),g=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=b>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:b,maxTextureSize:y,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:g,vertexTextures:T,maxSamples:M}}function lb(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Ti,o=new vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||i;return i=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let b=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,d=s.get(h);if(!i||b===null||b.length===0||r&&!m)r?u(null):l();else{let _=r?0:n,x=_*4,g=d.clippingState||null;c.value=g,g=u(b,f,x,p);for(let T=0;T!==x;++T)g[T]=t[T];d.clippingState=g,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,b){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=c.value,b!==!0||m===null){let d=p+y*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let x=0,g=p;x!==y;++x,g+=4)a.copy(h[x]).applyMatrix4(_,o),a.normal.toArray(m,g),m[g+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function hb(s){let e=new WeakMap;function t(a,o){return o===cl?a.mapping=mr:o===ll&&(a.mapping=gr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===cl||o===ll)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Hl(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Sr=class extends yo{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lr=4,Zu=[.125,.215,.35,.446,.526,.582],ws=20,Hc=new Sr,$u=new Ge,Vc=null,Gc=0,Wc=0,Xc=!1,Ss=(1+Math.sqrt(5))/2,er=1/Ss,Qu=[new L(-Ss,er,0),new L(Ss,er,0),new L(-er,0,Ss),new L(er,0,Ss),new L(0,Ss,-er),new L(0,Ss,er),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Mo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Vc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vc,Gc,Wc),this._renderer.xr.enabled=Xc,e.scissorTest=!1,Ja(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mr||e.mapping===gr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:ma,format:jn,colorSpace:En,depthBuffer:!1},i=ef(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ef(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ub(r)),this._blurMaterial=fb(r,e,t)}return i}_compileMaterial(e){let t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,Hc)}_sceneToCubeUV(e,t,n,i){let o=new cn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor($u),u.toneMapping=rs,u.autoClear=!1;let p=new zt({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),b=new lt(new Cn,p),y=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,y=!0):(p.color.copy($u),y=!0);for(let d=0;d<6;d++){let _=d%3;_===0?(o.up.set(0,c[d],0),o.lookAt(l[d],0,0)):_===1?(o.up.set(0,0,c[d]),o.lookAt(0,l[d],0)):(o.up.set(0,c[d],0),o.lookAt(0,0,l[d]));let x=this._cubeSize;Ja(i,_*x,d>2?x:0,x,x),u.setRenderTarget(i),y&&u.render(b,o),u.render(e,o)}b.geometry.dispose(),b.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===mr||e.mapping===gr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=nf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tf());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new lt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Ja(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Hc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Qu[(i-r-1)%Qu.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new lt(this._lodPlanes[i],l),f=l.uniforms,p=this._sizeLods[n]-1,b=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ws-1),y=r/b,m=isFinite(r)?1+Math.floor(u*y):ws;m>ws&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ws}`);let d=[],_=0;for(let A=0;A<ws;++A){let C=A/y,v=Math.exp(-C*C/2);d.push(v),A===0?_+=v:A<m&&(_+=2*v)}for(let A=0;A<d.length;A++)d[A]=d[A]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:x}=this;f.dTheta.value=b,f.mipInt.value=x-n;let g=this._sizeLods[i],T=3*g*(i>x-lr?i-x+lr:0),M=4*(this._cubeSize-g);Ja(t,T,M,3*g,2*g),c.setRenderTarget(t),c.render(h,Hc)}};function ub(s){let e=[],t=[],n=[],i=s,r=s-lr+1+Zu.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let c=1/o;a>s-lr?c=Zu[a-s+lr-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,b=6,y=3,m=2,d=1,_=new Float32Array(y*b*p),x=new Float32Array(m*b*p),g=new Float32Array(d*b*p);for(let M=0;M<p;M++){let A=M%3*2/3-1,C=M>2?0:-1,v=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];_.set(v,y*b*M),x.set(f,m*b*M);let S=[M,M,M,M,M,M];g.set(S,d*b*M)}let T=new Wt;T.setAttribute("position",new jt(_,y)),T.setAttribute("uv",new jt(x,m)),T.setAttribute("faceIndex",new jt(g,d)),e.push(T),i>lr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ef(s,e,t){let n=new Di(s,e,t);return n.texture.mapping=qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ja(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function fb(s,e,t){let n=new Float32Array(ws),i=new L(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function tf(){return new Yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function nf(){return new Yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Rh(){return`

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
	`}function db(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===cl||c===ll,u=c===mr||c===gr;if(l||u){let h=e.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Mo(s)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return l&&p&&p.height>0||u&&p&&i(p)?(t===null&&(t=new Mo(s)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function i(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function pb(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ea("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function mb(s,e,t,n){let i={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let b in f.attributes)e.remove(f.attributes[b]);for(let b in f.morphAttributes){let y=f.morphAttributes[b];for(let m=0,d=y.length;m<d;m++)e.remove(y[m])}f.removeEventListener("dispose",a),delete i[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let b in f)e.update(f[b],s.ARRAY_BUFFER);let p=h.morphAttributes;for(let b in p){let y=p[b];for(let m=0,d=y.length;m<d;m++)e.update(y[m],s.ARRAY_BUFFER)}}function l(h){let f=[],p=h.index,b=h.attributes.position,y=0;if(p!==null){let _=p.array;y=p.version;for(let x=0,g=_.length;x<g;x+=3){let T=_[x+0],M=_[x+1],A=_[x+2];f.push(T,M,M,A,A,T)}}else if(b!==void 0){let _=b.array;y=b.version;for(let x=0,g=_.length/3-1;x<g;x+=3){let T=x+0,M=x+1,A=x+2;f.push(T,M,M,A,A,T)}}else return;let m=new(rd(f)?_o:xo)(f,1);m.version=y;let d=r.get(h);d&&e.remove(d),r.set(h,m)}function u(h){let f=r.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function gb(s,e,t){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,p){s.drawElements(n,p,r,f*a),t.update(p,n,1)}function l(f,p,b){b!==0&&(s.drawElementsInstanced(n,p,r,f*a,b),t.update(p,n,b))}function u(f,p,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,b);let m=0;for(let d=0;d<b;d++)m+=p[d];t.update(m,n,1)}function h(f,p,b,y){if(b===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/a,p[d],y[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,y,0,b);let d=0;for(let _=0;_<b;_++)d+=p[_]*y[_];t.update(d,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function bb(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function xb(s,e,t){let n=new WeakMap,i=new Ot;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let v=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],x=0;p===!0&&(x=1),b===!0&&(x=2),y===!0&&(x=3);let g=o.attributes.position.count*x,T=1;g>e.maxTextureSize&&(T=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let M=new Float32Array(g*T*4*h),A=new bo(M,g,T,h);A.type=ri,A.needsUpdate=!0;let C=x*4;for(let S=0;S<h;S++){let D=m[S],O=d[S],B=_[S],W=g*T*4*S;for(let V=0;V<D.count;V++){let z=V*C;p===!0&&(i.fromBufferAttribute(D,V),M[W+z+0]=i.x,M[W+z+1]=i.y,M[W+z+2]=i.z,M[W+z+3]=0),b===!0&&(i.fromBufferAttribute(O,V),M[W+z+4]=i.x,M[W+z+5]=i.y,M[W+z+6]=i.z,M[W+z+7]=0),y===!0&&(i.fromBufferAttribute(B,V),M[W+z+8]=i.x,M[W+z+9]=i.y,M[W+z+10]=i.z,M[W+z+11]=B.itemSize===4?i.w:1)}}f={count:h,texture:A,size:new at(g,T)},n.set(o,f),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];let b=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",b),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function _b(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return h}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var So=class extends pn{constructor(e,t,n,i,r,a,o,c,l,u=ur){if(u!==ur&&u!==xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ur&&(n=Ts),n===void 0&&u===xr&&(n=br),super(null,i,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Sn,this.minFilter=c!==void 0?c:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ld=new pn,sf=new So(1,1),hd=new bo,ud=new Bl,fd=new vo,rf=[],af=[],of=new Float32Array(16),cf=new Float32Array(9),lf=new Float32Array(4);function Lr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=rf[i];if(r===void 0&&(r=new Float32Array(i),rf[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function ln(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function hn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ko(s,e){let t=af[e];t===void 0&&(t=new Int32Array(e),af[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function yb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function vb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;s.uniform2fv(this.addr,e),hn(t,e)}}function Mb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;s.uniform3fv(this.addr,e),hn(t,e)}}function Sb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;s.uniform4fv(this.addr,e),hn(t,e)}}function Eb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(ln(t,n))return;lf.set(n),s.uniformMatrix2fv(this.addr,!1,lf),hn(t,n)}}function wb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(ln(t,n))return;cf.set(n),s.uniformMatrix3fv(this.addr,!1,cf),hn(t,n)}}function Tb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(ln(t,n))return;of.set(n),s.uniformMatrix4fv(this.addr,!1,of),hn(t,n)}}function Ab(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Rb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;s.uniform2iv(this.addr,e),hn(t,e)}}function Cb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;s.uniform3iv(this.addr,e),hn(t,e)}}function Pb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;s.uniform4iv(this.addr,e),hn(t,e)}}function Ib(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Lb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;s.uniform2uiv(this.addr,e),hn(t,e)}}function Db(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;s.uniform3uiv(this.addr,e),hn(t,e)}}function Nb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;s.uniform4uiv(this.addr,e),hn(t,e)}}function Ub(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(sf.compareFunction=id,r=sf):r=ld,t.setTexture2D(e||r,i)}function Ob(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ud,i)}function Fb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||fd,i)}function kb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||hd,i)}function Bb(s){switch(s){case 5126:return yb;case 35664:return vb;case 35665:return Mb;case 35666:return Sb;case 35674:return Eb;case 35675:return wb;case 35676:return Tb;case 5124:case 35670:return Ab;case 35667:case 35671:return Rb;case 35668:case 35672:return Cb;case 35669:case 35673:return Pb;case 5125:return Ib;case 36294:return Lb;case 36295:return Db;case 36296:return Nb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ub;case 35679:case 36299:case 36307:return Ob;case 35680:case 36300:case 36308:case 36293:return Fb;case 36289:case 36303:case 36311:case 36292:return kb}}function zb(s,e){s.uniform1fv(this.addr,e)}function Hb(s,e){let t=Lr(e,this.size,2);s.uniform2fv(this.addr,t)}function Vb(s,e){let t=Lr(e,this.size,3);s.uniform3fv(this.addr,t)}function Gb(s,e){let t=Lr(e,this.size,4);s.uniform4fv(this.addr,t)}function Wb(s,e){let t=Lr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Xb(s,e){let t=Lr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function qb(s,e){let t=Lr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function jb(s,e){s.uniform1iv(this.addr,e)}function Yb(s,e){s.uniform2iv(this.addr,e)}function Kb(s,e){s.uniform3iv(this.addr,e)}function Jb(s,e){s.uniform4iv(this.addr,e)}function Zb(s,e){s.uniform1uiv(this.addr,e)}function $b(s,e){s.uniform2uiv(this.addr,e)}function Qb(s,e){s.uniform3uiv(this.addr,e)}function ex(s,e){s.uniform4uiv(this.addr,e)}function tx(s,e,t){let n=this.cache,i=e.length,r=Ko(t,i);ln(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||ld,r[a])}function nx(s,e,t){let n=this.cache,i=e.length,r=Ko(t,i);ln(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||ud,r[a])}function ix(s,e,t){let n=this.cache,i=e.length,r=Ko(t,i);ln(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||fd,r[a])}function sx(s,e,t){let n=this.cache,i=e.length,r=Ko(t,i);ln(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||hd,r[a])}function rx(s){switch(s){case 5126:return zb;case 35664:return Hb;case 35665:return Vb;case 35666:return Gb;case 35674:return Wb;case 35675:return Xb;case 35676:return qb;case 5124:case 35670:return jb;case 35667:case 35671:return Yb;case 35668:case 35672:return Kb;case 35669:case 35673:return Jb;case 5125:return Zb;case 36294:return $b;case 36295:return Qb;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}var Vl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Bb(t.type)}},Gl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rx(t.type)}},Wl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},qc=/(\w+)(\])?(\[|\.)?/g;function hf(s,e){s.seq.push(e),s.map[e.id]=e}function ax(s,e,t){let n=s.name,i=n.length;for(qc.lastIndex=0;;){let r=qc.exec(n),a=qc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){hf(t,l===void 0?new Vl(o,s,e):new Gl(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new Wl(o),hf(t,h)),t=h}}}var dr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);ax(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function uf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var ox=37297,cx=0;function lx(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ff=new vt;function hx(s){Pt._getMatrix(ff,Pt.workingColorSpace,s);let e=`mat3( ${ff.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(s)){case Yo:return[e,"LinearTransferOETF"];case Ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function df(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+lx(s.getShaderSource(e),a)}else return i}function ux(s,e){let t=hx(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function fx(s,e){let t;switch(e){case yp:t="Linear";break;case vp:t="Reinhard";break;case Mp:t="Cineon";break;case mh:t="ACESFilmic";break;case Ep:t="AgX";break;case wp:t="Neutral";break;case Sp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Za=new L;function dx(){Pt.getLuminanceCoefficients(Za);let s=Za.x.toFixed(4),e=Za.y.toFixed(4),t=Za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function px(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function mx(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gx(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function ta(s){return s!==""}function pf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xl(s){return s.replace(bx,_x)}var xx=new Map;function _x(s,e){let t=Mt[e];if(t===void 0){let n=xx.get(e);if(n!==void 0)t=Mt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Xl(t)}var yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gf(s){return s.replace(yx,vx)}function vx(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Mx(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Xf?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===dh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===wi&&(e="SHADOWMAP_TYPE_VSM"),e}function Sx(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case mr:case gr:e="ENVMAP_TYPE_CUBE";break;case qo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ex(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===gr&&(e="ENVMAP_MODE_REFRACTION"),e}function wx(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ph:e="ENVMAP_BLENDING_MULTIPLY";break;case xp:e="ENVMAP_BLENDING_MIX";break;case _p:e="ENVMAP_BLENDING_ADD";break}return e}function Tx(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ax(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Mx(t),l=Sx(t),u=Ex(t),h=wx(t),f=Tx(t),p=px(t),b=mx(r),y=i.createProgram(),m,d,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(ta).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(ta).join(`
`),d.length>0&&(d+=`
`)):(m=[bf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),d=[bf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rs?"#define TONE_MAPPING":"",t.toneMapping!==rs?Mt.tonemapping_pars_fragment:"",t.toneMapping!==rs?fx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,ux("linearToOutputTexel",t.outputColorSpace),dx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ta).join(`
`)),a=Xl(a),a=pf(a,t),a=mf(a,t),o=Xl(o),o=pf(o,t),o=mf(o,t),a=gf(a),o=gf(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=_+m+a,g=_+d+o,T=uf(i,i.VERTEX_SHADER,x),M=uf(i,i.FRAGMENT_SHADER,g);i.attachShader(y,T),i.attachShader(y,M),t.index0AttributeName!==void 0?i.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function A(D){if(s.debug.checkShaderErrors){let O=i.getProgramInfoLog(y).trim(),B=i.getShaderInfoLog(T).trim(),W=i.getShaderInfoLog(M).trim(),V=!0,z=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,y,T,M);else{let G=df(i,T,"vertex"),H=df(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+O+`
`+G+`
`+H)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(B===""||W==="")&&(z=!1);z&&(D.diagnostics={runnable:V,programLog:O,vertexShader:{log:B,prefix:m},fragmentShader:{log:W,prefix:d}})}i.deleteShader(T),i.deleteShader(M),C=new dr(i,y),v=gx(i,y)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let v;this.getAttributes=function(){return v===void 0&&A(this),v};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(y,ox)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cx++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=T,this.fragmentShader=M,this}var Rx=0,ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new jl(e),t.set(e,n)),n}},jl=class{constructor(e){this.id=Rx++,this.code=e,this.usedTimes=0}};function Cx(s,e,t,n,i,r,a){let o=new la,c=new ql,l=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,S,D,O,B){let W=O.fog,V=B.geometry,z=v.isMeshStandardMaterial?O.environment:null,G=(v.isMeshStandardMaterial?t:e).get(v.envMap||z),H=G&&G.mapping===qo?G.image.height:null,re=b[v.type];v.precision!==null&&(p=i.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));let pe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ye=pe!==void 0?pe.length:0,je=0;V.morphAttributes.position!==void 0&&(je=1),V.morphAttributes.normal!==void 0&&(je=2),V.morphAttributes.color!==void 0&&(je=3);let K,ne,ge,ve;if(re){let fe=hi[re];K=fe.vertexShader,ne=fe.fragmentShader}else K=v.vertexShader,ne=v.fragmentShader,c.update(v),ge=c.getVertexShaderID(v),ve=c.getFragmentShaderID(v);let ue=s.getRenderTarget(),qe=s.state.buffers.depth.getReversed(),Ue=B.isInstancedMesh===!0,We=B.isBatchedMesh===!0,F=!!v.map,$e=!!v.matcap,yt=!!G,J=!!v.aoMap,qt=!!v.lightMap,it=!!v.bumpMap,ht=!!v.normalMap,Me=!!v.displacementMap,Ze=!!v.emissiveMap,Pe=!!v.metalnessMap,I=!!v.roughnessMap,E=v.anisotropy>0,Q=v.clearcoat>0,de=v.dispersion>0,be=v.iridescence>0,ae=v.sheen>0,De=v.transmission>0,_e=E&&!!v.anisotropyMap,Ie=Q&&!!v.clearcoatMap,Xe=Q&&!!v.clearcoatNormalMap,le=Q&&!!v.clearcoatRoughnessMap,Se=be&&!!v.iridescenceMap,Te=be&&!!v.iridescenceThicknessMap,Oe=ae&&!!v.sheenColorMap,Le=ae&&!!v.sheenRoughnessMap,dt=!!v.specularMap,st=!!v.specularColorMap,It=!!v.specularIntensityMap,q=De&&!!v.transmissionMap,Fe=De&&!!v.thicknessMap,he=!!v.gradientMap,N=!!v.alphaMap,U=v.alphaTest>0,k=!!v.alphaHash,Y=!!v.extensions,oe=rs;v.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(oe=s.toneMapping);let xe={shaderID:re,shaderType:v.type,shaderName:v.name,vertexShader:K,fragmentShader:ne,defines:v.defines,customVertexShaderID:ge,customFragmentShaderID:ve,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:We,batchingColor:We&&B._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&B.instanceColor!==null,instancingMorph:Ue&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ue===null?s.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:En,alphaToCoverage:!!v.alphaToCoverage,map:F,matcap:$e,envMap:yt,envMapMode:yt&&G.mapping,envMapCubeUVHeight:H,aoMap:J,lightMap:qt,bumpMap:it,normalMap:ht,displacementMap:f&&Me,emissiveMap:Ze,normalMapObjectSpace:ht&&v.normalMapType===Lp,normalMapTangentSpace:ht&&v.normalMapType===Th,metalnessMap:Pe,roughnessMap:I,anisotropy:E,anisotropyMap:_e,clearcoat:Q,clearcoatMap:Ie,clearcoatNormalMap:Xe,clearcoatRoughnessMap:le,dispersion:de,iridescence:be,iridescenceMap:Se,iridescenceThicknessMap:Te,sheen:ae,sheenColorMap:Oe,sheenRoughnessMap:Le,specularMap:dt,specularColorMap:st,specularIntensityMap:It,transmission:De,transmissionMap:q,thicknessMap:Fe,gradientMap:he,opaque:v.transparent===!1&&v.blending===hr&&v.alphaToCoverage===!1,alphaMap:N,alphaTest:U,alphaHash:k,combine:v.combine,mapUv:F&&y(v.map.channel),aoMapUv:J&&y(v.aoMap.channel),lightMapUv:qt&&y(v.lightMap.channel),bumpMapUv:it&&y(v.bumpMap.channel),normalMapUv:ht&&y(v.normalMap.channel),displacementMapUv:Me&&y(v.displacementMap.channel),emissiveMapUv:Ze&&y(v.emissiveMap.channel),metalnessMapUv:Pe&&y(v.metalnessMap.channel),roughnessMapUv:I&&y(v.roughnessMap.channel),anisotropyMapUv:_e&&y(v.anisotropyMap.channel),clearcoatMapUv:Ie&&y(v.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&y(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&y(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&y(v.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&y(v.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&y(v.sheenColorMap.channel),sheenRoughnessMapUv:Le&&y(v.sheenRoughnessMap.channel),specularMapUv:dt&&y(v.specularMap.channel),specularColorMapUv:st&&y(v.specularColorMap.channel),specularIntensityMapUv:It&&y(v.specularIntensityMap.channel),transmissionMapUv:q&&y(v.transmissionMap.channel),thicknessMapUv:Fe&&y(v.thicknessMap.channel),alphaMapUv:N&&y(v.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ht||E),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!V.attributes.uv&&(F||N),fog:!!W,useFog:v.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:qe,skinning:B.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:je,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:oe,decodeVideoTexture:F&&v.map.isVideoTexture===!0&&Pt.getTransfer(v.map.colorSpace)===Ht,decodeVideoTextureEmissive:Ze&&v.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(v.emissiveMap.colorSpace)===Ht,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===dn,flipSided:v.side===Mn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Y&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Y&&v.extensions.multiDraw===!0||We)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return xe.vertexUv1s=l.has(1),xe.vertexUv2s=l.has(2),xe.vertexUv3s=l.has(3),l.clear(),xe}function d(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let D in v.defines)S.push(D),S.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(_(S,v),x(S,v),S.push(s.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function _(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function x(v,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),v.push(o.mask)}function g(v){let S=b[v.type],D;if(S){let O=hi[S];D=_m.clone(O.uniforms)}else D=v.uniforms;return D}function T(v,S){let D;for(let O=0,B=u.length;O<B;O++){let W=u[O];if(W.cacheKey===S){D=W,++D.usedTimes;break}}return D===void 0&&(D=new Ax(s,S,v,r),u.push(D)),D}function M(v){if(--v.usedTimes===0){let S=u.indexOf(v);u[S]=u[u.length-1],u.pop(),v.destroy()}}function A(v){c.remove(v)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:g,acquireProgram:T,releaseProgram:M,releaseShaderCache:A,programs:u,dispose:C}}function Px(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Ix(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function xf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function _f(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(h,f,p,b,y,m){let d=s[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:b,renderOrder:h.renderOrder,z:y,group:m},s[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=b,d.renderOrder=h.renderOrder,d.z=y,d.group=m),e++,d}function o(h,f,p,b,y,m){let d=a(h,f,p,b,y,m);p.transmission>0?n.push(d):p.transparent===!0?i.push(d):t.push(d)}function c(h,f,p,b,y,m){let d=a(h,f,p,b,y,m);p.transmission>0?n.unshift(d):p.transparent===!0?i.unshift(d):t.unshift(d)}function l(h,f){t.length>1&&t.sort(h||Ix),n.length>1&&n.sort(f||xf),i.length>1&&i.sort(f||xf)}function u(){for(let h=e,f=s.length;h<f;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:u,sort:l}}function Lx(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new _f,s.set(n,[a])):i>=r.length?(a=new _f,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Dx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ge};break;case"SpotLight":t={position:new L,direction:new L,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function Nx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Ux=0;function Ox(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Fx(s){let e=new Dx,t=Nx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let i=new L,r=new ft,a=new ft;function o(l){let u=0,h=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let p=0,b=0,y=0,m=0,d=0,_=0,x=0,g=0,T=0,M=0,A=0;l.sort(Ox);for(let v=0,S=l.length;v<S;v++){let D=l[v],O=D.color,B=D.intensity,W=D.distance,V=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=O.r*B,h+=O.g*B,f+=O.b*B;else if(D.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(D.sh.coefficients[z],B);A++}else if(D.isDirectionalLight){let z=e.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let G=D.shadow,H=t.get(D);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=D.shadow.matrix,_++}n.directional[p]=z,p++}else if(D.isSpotLight){let z=e.get(D);z.position.setFromMatrixPosition(D.matrixWorld),z.color.copy(O).multiplyScalar(B),z.distance=W,z.coneCos=Math.cos(D.angle),z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),z.decay=D.decay,n.spot[y]=z;let G=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,G.updateMatrices(D),D.castShadow&&M++),n.spotLightMatrix[y]=G.matrix,D.castShadow){let H=t.get(D);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,n.spotShadow[y]=H,n.spotShadowMap[y]=V,g++}y++}else if(D.isRectAreaLight){let z=e.get(D);z.color.copy(O).multiplyScalar(B),z.halfWidth.set(D.width*.5,0,0),z.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=z,m++}else if(D.isPointLight){let z=e.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),z.distance=D.distance,z.decay=D.decay,D.castShadow){let G=D.shadow,H=t.get(D);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,H.shadowCameraNear=G.camera.near,H.shadowCameraFar=G.camera.far,n.pointShadow[b]=H,n.pointShadowMap[b]=V,n.pointShadowMatrix[b]=D.shadow.matrix,x++}n.point[b]=z,b++}else if(D.isHemisphereLight){let z=e.get(D);z.skyColor.copy(D.color).multiplyScalar(B),z.groundColor.copy(D.groundColor).multiplyScalar(B),n.hemi[d]=z,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==p||C.pointLength!==b||C.spotLength!==y||C.rectAreaLength!==m||C.hemiLength!==d||C.numDirectionalShadows!==_||C.numPointShadows!==x||C.numSpotShadows!==g||C.numSpotMaps!==T||C.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=b,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=g+T-M,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=A,C.directionalLength=p,C.pointLength=b,C.spotLength=y,C.rectAreaLength=m,C.hemiLength=d,C.numDirectionalShadows=_,C.numPointShadows=x,C.numSpotShadows=g,C.numSpotMaps=T,C.numLightProbes=A,n.version=Ux++)}function c(l,u){let h=0,f=0,p=0,b=0,y=0,m=u.matrixWorldInverse;for(let d=0,_=l.length;d<_;d++){let x=l[d];if(x.isDirectionalLight){let g=n.directional[h];g.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(m),h++}else if(x.isSpotLight){let g=n.spot[p];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let g=n.rectArea[b];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),g.halfWidth.set(x.width*.5,0,0),g.halfHeight.set(0,x.height*.5,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),b++}else if(x.isPointLight){let g=n.point[f];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let g=n.hemi[y];g.direction.setFromMatrixPosition(x.matrixWorld),g.direction.transformDirection(m),y++}}}return{setup:o,setupView:c,state:n}}function yf(s){let e=new Fx(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function kx(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new yf(s),e.set(i,[o])):r>=a.length?(o=new yf(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Yl=class extends mn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kl=class extends mn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zx=`uniform sampler2D shadow_pass;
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
}`;function Hx(s,e,t){let n=new ha,i=new at,r=new at,a=new Ot,o=new Yl({depthPacking:Ip}),c=new Kl,l={},u=t.maxTextureSize,h={[fi]:Mn,[Mn]:fi,[dn]:dn},f=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Bx,fragmentShader:zx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let b=new Wt;b.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new lt(b,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xf;let d=this.type;this.render=function(M,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let v=s.getRenderTarget(),S=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),O=s.state;O.setBlending(ss),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let B=d!==wi&&this.type===wi,W=d===wi&&this.type!==wi;for(let V=0,z=M.length;V<z;V++){let G=M[V],H=G.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let re=H.getFrameExtents();if(i.multiply(re),r.copy(H.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/re.x),i.x=r.x*re.x,H.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/re.y),i.y=r.y*re.y,H.mapSize.y=r.y)),H.map===null||B===!0||W===!0){let ye=this.type!==wi?{minFilter:Sn,magFilter:Sn}:{};H.map!==null&&H.map.dispose(),H.map=new Di(i.x,i.y,ye),H.map.texture.name=G.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();let pe=H.getViewportCount();for(let ye=0;ye<pe;ye++){let je=H.getViewport(ye);a.set(r.x*je.x,r.y*je.y,r.x*je.z,r.y*je.w),O.viewport(a),H.updateMatrices(G,ye),n=H.getFrustum(),g(A,C,H.camera,G,this.type)}H.isPointLightShadow!==!0&&this.type===wi&&_(H,C),H.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(v,S,D)};function _(M,A){let C=e.update(y);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Di(i.x,i.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(A,null,C,f,y,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(A,null,C,p,y,null)}function x(M,A,C,v){let S=null,D=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)S=D;else if(S=C.isPointLight===!0?c:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let O=S.uuid,B=A.uuid,W=l[O];W===void 0&&(W={},l[O]=W);let V=W[B];V===void 0&&(V=S.clone(),W[B]=V,A.addEventListener("dispose",T)),S=V}if(S.visible=A.visible,S.wireframe=A.wireframe,v===wi?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:h[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let O=s.properties.get(S);O.light=C}return S}function g(M,A,C,v,S){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&S===wi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let B=e.update(M),W=M.material;if(Array.isArray(W)){let V=B.groups;for(let z=0,G=V.length;z<G;z++){let H=V[z],re=W[H.materialIndex];if(re&&re.visible){let pe=x(M,re,v,S);M.onBeforeShadow(s,M,A,C,B,pe,H),s.renderBufferDirect(C,null,B,pe,M,H),M.onAfterShadow(s,M,A,C,B,pe,H)}}}else if(W.visible){let V=x(M,W,v,S);M.onBeforeShadow(s,M,A,C,B,V,null),s.renderBufferDirect(C,null,B,V,M,null),M.onAfterShadow(s,M,A,C,B,V,null)}}let O=M.children;for(let B=0,W=O.length;B<W;B++)g(O[B],A,C,v,S)}function T(M){M.target.removeEventListener("dispose",T);for(let C in l){let v=l[C],S=M.target.uuid;S in v&&(v[S].dispose(),delete v[S])}}}var Vx={[tl]:nl,[il]:al,[sl]:ol,[pr]:rl,[nl]:tl,[al]:il,[ol]:sl,[rl]:pr};function Gx(s,e){function t(){let q=!1,Fe=new Ot,he=null,N=new Ot(0,0,0,0);return{setMask:function(U){he!==U&&!q&&(s.colorMask(U,U,U,U),he=U)},setLocked:function(U){q=U},setClear:function(U,k,Y,oe,xe){xe===!0&&(U*=oe,k*=oe,Y*=oe),Fe.set(U,k,Y,oe),N.equals(Fe)===!1&&(s.clearColor(U,k,Y,oe),N.copy(Fe))},reset:function(){q=!1,he=null,N.set(-1,0,0,0)}}}function n(){let q=!1,Fe=!1,he=null,N=null,U=null;return{setReversed:function(k){if(Fe!==k){let Y=e.get("EXT_clip_control");Fe?Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.ZERO_TO_ONE_EXT):Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.NEGATIVE_ONE_TO_ONE_EXT);let oe=U;U=null,this.setClear(oe)}Fe=k},getReversed:function(){return Fe},setTest:function(k){k?ue(s.DEPTH_TEST):qe(s.DEPTH_TEST)},setMask:function(k){he!==k&&!q&&(s.depthMask(k),he=k)},setFunc:function(k){if(Fe&&(k=Vx[k]),N!==k){switch(k){case tl:s.depthFunc(s.NEVER);break;case nl:s.depthFunc(s.ALWAYS);break;case il:s.depthFunc(s.LESS);break;case pr:s.depthFunc(s.LEQUAL);break;case sl:s.depthFunc(s.EQUAL);break;case rl:s.depthFunc(s.GEQUAL);break;case al:s.depthFunc(s.GREATER);break;case ol:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}N=k}},setLocked:function(k){q=k},setClear:function(k){U!==k&&(Fe&&(k=1-k),s.clearDepth(k),U=k)},reset:function(){q=!1,he=null,N=null,U=null,Fe=!1}}}function i(){let q=!1,Fe=null,he=null,N=null,U=null,k=null,Y=null,oe=null,xe=null;return{setTest:function(fe){q||(fe?ue(s.STENCIL_TEST):qe(s.STENCIL_TEST))},setMask:function(fe){Fe!==fe&&!q&&(s.stencilMask(fe),Fe=fe)},setFunc:function(fe,ce,Ae){(he!==fe||N!==ce||U!==Ae)&&(s.stencilFunc(fe,ce,Ae),he=fe,N=ce,U=Ae)},setOp:function(fe,ce,Ae){(k!==fe||Y!==ce||oe!==Ae)&&(s.stencilOp(fe,ce,Ae),k=fe,Y=ce,oe=Ae)},setLocked:function(fe){q=fe},setClear:function(fe){xe!==fe&&(s.clearStencil(fe),xe=fe)},reset:function(){q=!1,Fe=null,he=null,N=null,U=null,k=null,Y=null,oe=null,xe=null}}}let r=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,p=[],b=null,y=!1,m=null,d=null,_=null,x=null,g=null,T=null,M=null,A=new Ge(0,0,0),C=0,v=!1,S=null,D=null,O=null,B=null,W=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,G=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=G>=1):H.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=G>=2);let re=null,pe={},ye=s.getParameter(s.SCISSOR_BOX),je=s.getParameter(s.VIEWPORT),K=new Ot().fromArray(ye),ne=new Ot().fromArray(je);function ge(q,Fe,he,N){let U=new Uint8Array(4),k=s.createTexture();s.bindTexture(q,k),s.texParameteri(q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Y=0;Y<he;Y++)q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?s.texImage3D(Fe,0,s.RGBA,1,1,N,0,s.RGBA,s.UNSIGNED_BYTE,U):s.texImage2D(Fe+Y,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,U);return k}let ve={};ve[s.TEXTURE_2D]=ge(s.TEXTURE_2D,s.TEXTURE_2D,1),ve[s.TEXTURE_CUBE_MAP]=ge(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[s.TEXTURE_2D_ARRAY]=ge(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ve[s.TEXTURE_3D]=ge(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(s.DEPTH_TEST),a.setFunc(pr),it(!1),ht(Eu),ue(s.CULL_FACE),J(ss);function ue(q){u[q]!==!0&&(s.enable(q),u[q]=!0)}function qe(q){u[q]!==!1&&(s.disable(q),u[q]=!1)}function Ue(q,Fe){return h[q]!==Fe?(s.bindFramebuffer(q,Fe),h[q]=Fe,q===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=Fe),q===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=Fe),!0):!1}function We(q,Fe){let he=p,N=!1;if(q){he=f.get(Fe),he===void 0&&(he=[],f.set(Fe,he));let U=q.textures;if(he.length!==U.length||he[0]!==s.COLOR_ATTACHMENT0){for(let k=0,Y=U.length;k<Y;k++)he[k]=s.COLOR_ATTACHMENT0+k;he.length=U.length,N=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,N=!0);N&&s.drawBuffers(he)}function F(q){return b!==q?(s.useProgram(q),b=q,!0):!1}let $e={[Es]:s.FUNC_ADD,[tp]:s.FUNC_SUBTRACT,[np]:s.FUNC_REVERSE_SUBTRACT};$e[ip]=s.MIN,$e[sp]=s.MAX;let yt={[rp]:s.ZERO,[ap]:s.ONE,[op]:s.SRC_COLOR,[Qc]:s.SRC_ALPHA,[dp]:s.SRC_ALPHA_SATURATE,[up]:s.DST_COLOR,[lp]:s.DST_ALPHA,[cp]:s.ONE_MINUS_SRC_COLOR,[el]:s.ONE_MINUS_SRC_ALPHA,[fp]:s.ONE_MINUS_DST_COLOR,[hp]:s.ONE_MINUS_DST_ALPHA,[pp]:s.CONSTANT_COLOR,[mp]:s.ONE_MINUS_CONSTANT_COLOR,[gp]:s.CONSTANT_ALPHA,[bp]:s.ONE_MINUS_CONSTANT_ALPHA};function J(q,Fe,he,N,U,k,Y,oe,xe,fe){if(q===ss){y===!0&&(qe(s.BLEND),y=!1);return}if(y===!1&&(ue(s.BLEND),y=!0),q!==ep){if(q!==m||fe!==v){if((d!==Es||g!==Es)&&(s.blendEquation(s.FUNC_ADD),d=Es,g=Es),fe)switch(q){case hr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pi:s.blendFunc(s.ONE,s.ONE);break;case wu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Tu:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case hr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pi:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case wu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Tu:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}_=null,x=null,T=null,M=null,A.set(0,0,0),C=0,m=q,v=fe}return}U=U||Fe,k=k||he,Y=Y||N,(Fe!==d||U!==g)&&(s.blendEquationSeparate($e[Fe],$e[U]),d=Fe,g=U),(he!==_||N!==x||k!==T||Y!==M)&&(s.blendFuncSeparate(yt[he],yt[N],yt[k],yt[Y]),_=he,x=N,T=k,M=Y),(oe.equals(A)===!1||xe!==C)&&(s.blendColor(oe.r,oe.g,oe.b,xe),A.copy(oe),C=xe),m=q,v=!1}function qt(q,Fe){q.side===dn?qe(s.CULL_FACE):ue(s.CULL_FACE);let he=q.side===Mn;Fe&&(he=!he),it(he),q.blending===hr&&q.transparent===!1?J(ss):J(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),r.setMask(q.colorWrite);let N=q.stencilWrite;o.setTest(N),N&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Ze(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?ue(s.SAMPLE_ALPHA_TO_COVERAGE):qe(s.SAMPLE_ALPHA_TO_COVERAGE)}function it(q){S!==q&&(q?s.frontFace(s.CW):s.frontFace(s.CCW),S=q)}function ht(q){q!==$d?(ue(s.CULL_FACE),q!==D&&(q===Eu?s.cullFace(s.BACK):q===Qd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):qe(s.CULL_FACE),D=q}function Me(q){q!==O&&(z&&s.lineWidth(q),O=q)}function Ze(q,Fe,he){q?(ue(s.POLYGON_OFFSET_FILL),(B!==Fe||W!==he)&&(s.polygonOffset(Fe,he),B=Fe,W=he)):qe(s.POLYGON_OFFSET_FILL)}function Pe(q){q?ue(s.SCISSOR_TEST):qe(s.SCISSOR_TEST)}function I(q){q===void 0&&(q=s.TEXTURE0+V-1),re!==q&&(s.activeTexture(q),re=q)}function E(q,Fe,he){he===void 0&&(re===null?he=s.TEXTURE0+V-1:he=re);let N=pe[he];N===void 0&&(N={type:void 0,texture:void 0},pe[he]=N),(N.type!==q||N.texture!==Fe)&&(re!==he&&(s.activeTexture(he),re=he),s.bindTexture(q,Fe||ve[q]),N.type=q,N.texture=Fe)}function Q(){let q=pe[re];q!==void 0&&q.type!==void 0&&(s.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function de(){try{s.compressedTexImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function be(){try{s.compressedTexImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ae(){try{s.texSubImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function De(){try{s.texSubImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function _e(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ie(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Xe(){try{s.texStorage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function le(){try{s.texStorage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Se(){try{s.texImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Te(){try{s.texImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Oe(q){K.equals(q)===!1&&(s.scissor(q.x,q.y,q.z,q.w),K.copy(q))}function Le(q){ne.equals(q)===!1&&(s.viewport(q.x,q.y,q.z,q.w),ne.copy(q))}function dt(q,Fe){let he=l.get(Fe);he===void 0&&(he=new WeakMap,l.set(Fe,he));let N=he.get(q);N===void 0&&(N=s.getUniformBlockIndex(Fe,q.name),he.set(q,N))}function st(q,Fe){let N=l.get(Fe).get(q);c.get(Fe)!==N&&(s.uniformBlockBinding(Fe,N,q.__bindingPointIndex),c.set(Fe,N))}function It(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},re=null,pe={},h={},f=new WeakMap,p=[],b=null,y=!1,m=null,d=null,_=null,x=null,g=null,T=null,M=null,A=new Ge(0,0,0),C=0,v=!1,S=null,D=null,O=null,B=null,W=null,K.set(0,0,s.canvas.width,s.canvas.height),ne.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ue,disable:qe,bindFramebuffer:Ue,drawBuffers:We,useProgram:F,setBlending:J,setMaterial:qt,setFlipSided:it,setCullFace:ht,setLineWidth:Me,setPolygonOffset:Ze,setScissorTest:Pe,activeTexture:I,bindTexture:E,unbindTexture:Q,compressedTexImage2D:de,compressedTexImage3D:be,texImage2D:Se,texImage3D:Te,updateUBOMapping:dt,uniformBlockBinding:st,texStorage2D:Xe,texStorage3D:le,texSubImage2D:ae,texSubImage3D:De,compressedTexSubImage2D:_e,compressedTexSubImage3D:Ie,scissor:Oe,viewport:Le,reset:It}}function vf(s,e,t,n){let i=Wx(n);switch(t){case Jf:return s*e;case $f:return s*e;case Qf:return s*e*2;case yh:return s*e/i.components*i.byteLength;case vh:return s*e/i.components*i.byteLength;case ed:return s*e*2/i.components*i.byteLength;case Mh:return s*e*2/i.components*i.byteLength;case Zf:return s*e*3/i.components*i.byteLength;case jn:return s*e*4/i.components*i.byteLength;case Sh:return s*e*4/i.components*i.byteLength;case co:case lo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ho:case uo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ul:case dl:return Math.max(s,16)*Math.max(e,8)/4;case hl:case fl:return Math.max(s,8)*Math.max(e,8)/2;case pl:case ml:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case gl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case bl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case _l:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case yl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case vl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case El:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case wl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Al:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case fo:case Il:case Ll:return Math.ceil(s/4)*Math.ceil(e/4)*16;case td:case Dl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Nl:case Ul:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wx(s){switch(s){case Ii:case jf:return{byteLength:1,components:1};case oa:case Yf:case ma:return{byteLength:2,components:1};case xh:case _h:return{byteLength:2,components:4};case Ts:case bh:case ri:return{byteLength:4,components:1};case Kf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Xx(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(I,E){return p?new OffscreenCanvas(I,E):ca("canvas")}function y(I,E,Q){let de=1,be=Pe(I);if((be.width>Q||be.height>Q)&&(de=Q/Math.max(be.width,be.height)),de<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ae=Math.floor(de*be.width),De=Math.floor(de*be.height);h===void 0&&(h=b(ae,De));let _e=E?b(ae,De):h;return _e.width=ae,_e.height=De,_e.getContext("2d").drawImage(I,0,0,ae,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+be.width+"x"+be.height+") to ("+ae+"x"+De+")."),_e}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+be.width+"x"+be.height+")."),I;return I}function m(I){return I.generateMipmaps}function d(I){s.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(I,E,Q,de,be=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ae=E;if(E===s.RED&&(Q===s.FLOAT&&(ae=s.R32F),Q===s.HALF_FLOAT&&(ae=s.R16F),Q===s.UNSIGNED_BYTE&&(ae=s.R8)),E===s.RED_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ae=s.R8UI),Q===s.UNSIGNED_SHORT&&(ae=s.R16UI),Q===s.UNSIGNED_INT&&(ae=s.R32UI),Q===s.BYTE&&(ae=s.R8I),Q===s.SHORT&&(ae=s.R16I),Q===s.INT&&(ae=s.R32I)),E===s.RG&&(Q===s.FLOAT&&(ae=s.RG32F),Q===s.HALF_FLOAT&&(ae=s.RG16F),Q===s.UNSIGNED_BYTE&&(ae=s.RG8)),E===s.RG_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ae=s.RG8UI),Q===s.UNSIGNED_SHORT&&(ae=s.RG16UI),Q===s.UNSIGNED_INT&&(ae=s.RG32UI),Q===s.BYTE&&(ae=s.RG8I),Q===s.SHORT&&(ae=s.RG16I),Q===s.INT&&(ae=s.RG32I)),E===s.RGB_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ae=s.RGB8UI),Q===s.UNSIGNED_SHORT&&(ae=s.RGB16UI),Q===s.UNSIGNED_INT&&(ae=s.RGB32UI),Q===s.BYTE&&(ae=s.RGB8I),Q===s.SHORT&&(ae=s.RGB16I),Q===s.INT&&(ae=s.RGB32I)),E===s.RGBA_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ae=s.RGBA8UI),Q===s.UNSIGNED_SHORT&&(ae=s.RGBA16UI),Q===s.UNSIGNED_INT&&(ae=s.RGBA32UI),Q===s.BYTE&&(ae=s.RGBA8I),Q===s.SHORT&&(ae=s.RGBA16I),Q===s.INT&&(ae=s.RGBA32I)),E===s.RGB&&Q===s.UNSIGNED_INT_5_9_9_9_REV&&(ae=s.RGB9_E5),E===s.RGBA){let De=be?Yo:Pt.getTransfer(de);Q===s.FLOAT&&(ae=s.RGBA32F),Q===s.HALF_FLOAT&&(ae=s.RGBA16F),Q===s.UNSIGNED_BYTE&&(ae=De===Ht?s.SRGB8_ALPHA8:s.RGBA8),Q===s.UNSIGNED_SHORT_4_4_4_4&&(ae=s.RGBA4),Q===s.UNSIGNED_SHORT_5_5_5_1&&(ae=s.RGB5_A1)}return(ae===s.R16F||ae===s.R32F||ae===s.RG16F||ae===s.RG32F||ae===s.RGBA16F||ae===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function g(I,E){let Q;return I?E===null||E===Ts||E===br?Q=s.DEPTH24_STENCIL8:E===ri?Q=s.DEPTH32F_STENCIL8:E===oa&&(Q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ts||E===br?Q=s.DEPTH_COMPONENT24:E===ri?Q=s.DEPTH_COMPONENT32F:E===oa&&(Q=s.DEPTH_COMPONENT16),Q}function T(I,E){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Sn&&I.minFilter!==Ln?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function M(I){let E=I.target;E.removeEventListener("dispose",M),C(E),E.isVideoTexture&&u.delete(E)}function A(I){let E=I.target;E.removeEventListener("dispose",A),S(E)}function C(I){let E=n.get(I);if(E.__webglInit===void 0)return;let Q=I.source,de=f.get(Q);if(de){let be=de[E.__cacheKey];be.usedTimes--,be.usedTimes===0&&v(I),Object.keys(de).length===0&&f.delete(Q)}n.remove(I)}function v(I){let E=n.get(I);s.deleteTexture(E.__webglTexture);let Q=I.source,de=f.get(Q);delete de[E.__cacheKey],a.memory.textures--}function S(I){let E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(E.__webglFramebuffer[de]))for(let be=0;be<E.__webglFramebuffer[de].length;be++)s.deleteFramebuffer(E.__webglFramebuffer[de][be]);else s.deleteFramebuffer(E.__webglFramebuffer[de]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[de])}else{if(Array.isArray(E.__webglFramebuffer))for(let de=0;de<E.__webglFramebuffer.length;de++)s.deleteFramebuffer(E.__webglFramebuffer[de]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let de=0;de<E.__webglColorRenderbuffer.length;de++)E.__webglColorRenderbuffer[de]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[de]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Q=I.textures;for(let de=0,be=Q.length;de<be;de++){let ae=n.get(Q[de]);ae.__webglTexture&&(s.deleteTexture(ae.__webglTexture),a.memory.textures--),n.remove(Q[de])}n.remove(I)}let D=0;function O(){D=0}function B(){let I=D;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),D+=1,I}function W(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function V(I,E){let Q=n.get(I);if(I.isVideoTexture&&Me(I),I.isRenderTargetTexture===!1&&I.version>0&&Q.__version!==I.version){let de=I.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(Q,I,E);return}}t.bindTexture(s.TEXTURE_2D,Q.__webglTexture,s.TEXTURE0+E)}function z(I,E){let Q=n.get(I);if(I.version>0&&Q.__version!==I.version){ne(Q,I,E);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture,s.TEXTURE0+E)}function G(I,E){let Q=n.get(I);if(I.version>0&&Q.__version!==I.version){ne(Q,I,E);return}t.bindTexture(s.TEXTURE_3D,Q.__webglTexture,s.TEXTURE0+E)}function H(I,E){let Q=n.get(I);if(I.version>0&&Q.__version!==I.version){ge(Q,I,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture,s.TEXTURE0+E)}let re={[Dn]:s.REPEAT,[Ai]:s.CLAMP_TO_EDGE,[aa]:s.MIRRORED_REPEAT},pe={[Sn]:s.NEAREST,[gh]:s.NEAREST_MIPMAP_NEAREST,[ar]:s.NEAREST_MIPMAP_LINEAR,[Ln]:s.LINEAR,[na]:s.LINEAR_MIPMAP_NEAREST,[ui]:s.LINEAR_MIPMAP_LINEAR},ye={[Dp]:s.NEVER,[Bp]:s.ALWAYS,[Np]:s.LESS,[id]:s.LEQUAL,[Up]:s.EQUAL,[kp]:s.GEQUAL,[Op]:s.GREATER,[Fp]:s.NOTEQUAL};function je(I,E){if(E.type===ri&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Ln||E.magFilter===na||E.magFilter===ar||E.magFilter===ui||E.minFilter===Ln||E.minFilter===na||E.minFilter===ar||E.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,re[E.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,re[E.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,re[E.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,pe[E.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,pe[E.minFilter]),E.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,ye[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Sn||E.minFilter!==ar&&E.minFilter!==ui||E.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function K(I,E){let Q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",M));let de=E.source,be=f.get(de);be===void 0&&(be={},f.set(de,be));let ae=W(E);if(ae!==I.__cacheKey){be[ae]===void 0&&(be[ae]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),be[ae].usedTimes++;let De=be[I.__cacheKey];De!==void 0&&(be[I.__cacheKey].usedTimes--,De.usedTimes===0&&v(E)),I.__cacheKey=ae,I.__webglTexture=be[ae].texture}return Q}function ne(I,E,Q){let de=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(de=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(de=s.TEXTURE_3D);let be=K(I,E),ae=E.source;t.bindTexture(de,I.__webglTexture,s.TEXTURE0+Q);let De=n.get(ae);if(ae.version!==De.__version||be===!0){t.activeTexture(s.TEXTURE0+Q);let _e=Pt.getPrimaries(Pt.workingColorSpace),Ie=E.colorSpace===qn?null:Pt.getPrimaries(E.colorSpace),Xe=E.colorSpace===qn||_e===Ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let le=y(E.image,!1,i.maxTextureSize);le=Ze(E,le);let Se=r.convert(E.format,E.colorSpace),Te=r.convert(E.type),Oe=x(E.internalFormat,Se,Te,E.colorSpace,E.isVideoTexture);je(de,E);let Le,dt=E.mipmaps,st=E.isVideoTexture!==!0,It=De.__version===void 0||be===!0,q=ae.dataReady,Fe=T(E,le);if(E.isDepthTexture)Oe=g(E.format===xr,E.type),It&&(st?t.texStorage2D(s.TEXTURE_2D,1,Oe,le.width,le.height):t.texImage2D(s.TEXTURE_2D,0,Oe,le.width,le.height,0,Se,Te,null));else if(E.isDataTexture)if(dt.length>0){st&&It&&t.texStorage2D(s.TEXTURE_2D,Fe,Oe,dt[0].width,dt[0].height);for(let he=0,N=dt.length;he<N;he++)Le=dt[he],st?q&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,Le.width,Le.height,Se,Te,Le.data):t.texImage2D(s.TEXTURE_2D,he,Oe,Le.width,Le.height,0,Se,Te,Le.data);E.generateMipmaps=!1}else st?(It&&t.texStorage2D(s.TEXTURE_2D,Fe,Oe,le.width,le.height),q&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,le.width,le.height,Se,Te,le.data)):t.texImage2D(s.TEXTURE_2D,0,Oe,le.width,le.height,0,Se,Te,le.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){st&&It&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Fe,Oe,dt[0].width,dt[0].height,le.depth);for(let he=0,N=dt.length;he<N;he++)if(Le=dt[he],E.format!==jn)if(Se!==null)if(st){if(q)if(E.layerUpdates.size>0){let U=vf(Le.width,Le.height,E.format,E.type);for(let k of E.layerUpdates){let Y=Le.data.subarray(k*U/Le.data.BYTES_PER_ELEMENT,(k+1)*U/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,k,Le.width,Le.height,1,Se,Y)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,Le.width,Le.height,le.depth,Se,Le.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,he,Oe,Le.width,Le.height,le.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?q&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,Le.width,Le.height,le.depth,Se,Te,Le.data):t.texImage3D(s.TEXTURE_2D_ARRAY,he,Oe,Le.width,Le.height,le.depth,0,Se,Te,Le.data)}else{st&&It&&t.texStorage2D(s.TEXTURE_2D,Fe,Oe,dt[0].width,dt[0].height);for(let he=0,N=dt.length;he<N;he++)Le=dt[he],E.format!==jn?Se!==null?st?q&&t.compressedTexSubImage2D(s.TEXTURE_2D,he,0,0,Le.width,Le.height,Se,Le.data):t.compressedTexImage2D(s.TEXTURE_2D,he,Oe,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?q&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,Le.width,Le.height,Se,Te,Le.data):t.texImage2D(s.TEXTURE_2D,he,Oe,Le.width,Le.height,0,Se,Te,Le.data)}else if(E.isDataArrayTexture)if(st){if(It&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Fe,Oe,le.width,le.height,le.depth),q)if(E.layerUpdates.size>0){let he=vf(le.width,le.height,E.format,E.type);for(let N of E.layerUpdates){let U=le.data.subarray(N*he/le.data.BYTES_PER_ELEMENT,(N+1)*he/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,N,le.width,le.height,1,Se,Te,U)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Se,Te,le.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Oe,le.width,le.height,le.depth,0,Se,Te,le.data);else if(E.isData3DTexture)st?(It&&t.texStorage3D(s.TEXTURE_3D,Fe,Oe,le.width,le.height,le.depth),q&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Se,Te,le.data)):t.texImage3D(s.TEXTURE_3D,0,Oe,le.width,le.height,le.depth,0,Se,Te,le.data);else if(E.isFramebufferTexture){if(It)if(st)t.texStorage2D(s.TEXTURE_2D,Fe,Oe,le.width,le.height);else{let he=le.width,N=le.height;for(let U=0;U<Fe;U++)t.texImage2D(s.TEXTURE_2D,U,Oe,he,N,0,Se,Te,null),he>>=1,N>>=1}}else if(dt.length>0){if(st&&It){let he=Pe(dt[0]);t.texStorage2D(s.TEXTURE_2D,Fe,Oe,he.width,he.height)}for(let he=0,N=dt.length;he<N;he++)Le=dt[he],st?q&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,Se,Te,Le):t.texImage2D(s.TEXTURE_2D,he,Oe,Se,Te,Le);E.generateMipmaps=!1}else if(st){if(It){let he=Pe(le);t.texStorage2D(s.TEXTURE_2D,Fe,Oe,he.width,he.height)}q&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Se,Te,le)}else t.texImage2D(s.TEXTURE_2D,0,Oe,Se,Te,le);m(E)&&d(de),De.__version=ae.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function ge(I,E,Q){if(E.image.length!==6)return;let de=K(I,E),be=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+Q);let ae=n.get(be);if(be.version!==ae.__version||de===!0){t.activeTexture(s.TEXTURE0+Q);let De=Pt.getPrimaries(Pt.workingColorSpace),_e=E.colorSpace===qn?null:Pt.getPrimaries(E.colorSpace),Ie=E.colorSpace===qn||De===_e?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Xe=E.isCompressedTexture||E.image[0].isCompressedTexture,le=E.image[0]&&E.image[0].isDataTexture,Se=[];for(let N=0;N<6;N++)!Xe&&!le?Se[N]=y(E.image[N],!0,i.maxCubemapSize):Se[N]=le?E.image[N].image:E.image[N],Se[N]=Ze(E,Se[N]);let Te=Se[0],Oe=r.convert(E.format,E.colorSpace),Le=r.convert(E.type),dt=x(E.internalFormat,Oe,Le,E.colorSpace),st=E.isVideoTexture!==!0,It=ae.__version===void 0||de===!0,q=be.dataReady,Fe=T(E,Te);je(s.TEXTURE_CUBE_MAP,E);let he;if(Xe){st&&It&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Fe,dt,Te.width,Te.height);for(let N=0;N<6;N++){he=Se[N].mipmaps;for(let U=0;U<he.length;U++){let k=he[U];E.format!==jn?Oe!==null?st?q&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,U,0,0,k.width,k.height,Oe,k.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,U,dt,k.width,k.height,0,k.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,U,0,0,k.width,k.height,Oe,Le,k.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,U,dt,k.width,k.height,0,Oe,Le,k.data)}}}else{if(he=E.mipmaps,st&&It){he.length>0&&Fe++;let N=Pe(Se[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Fe,dt,N.width,N.height)}for(let N=0;N<6;N++)if(le){st?q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,0,0,Se[N].width,Se[N].height,Oe,Le,Se[N].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,dt,Se[N].width,Se[N].height,0,Oe,Le,Se[N].data);for(let U=0;U<he.length;U++){let Y=he[U].image[N].image;st?q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,U+1,0,0,Y.width,Y.height,Oe,Le,Y.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,U+1,dt,Y.width,Y.height,0,Oe,Le,Y.data)}}else{st?q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,0,0,Oe,Le,Se[N]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,dt,Oe,Le,Se[N]);for(let U=0;U<he.length;U++){let k=he[U];st?q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,U+1,0,0,Oe,Le,k.image[N]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,U+1,dt,Oe,Le,k.image[N])}}}m(E)&&d(s.TEXTURE_CUBE_MAP),ae.__version=be.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function ve(I,E,Q,de,be,ae){let De=r.convert(Q.format,Q.colorSpace),_e=r.convert(Q.type),Ie=x(Q.internalFormat,De,_e,Q.colorSpace),Xe=n.get(E),le=n.get(Q);if(le.__renderTarget=E,!Xe.__hasExternalTextures){let Se=Math.max(1,E.width>>ae),Te=Math.max(1,E.height>>ae);be===s.TEXTURE_3D||be===s.TEXTURE_2D_ARRAY?t.texImage3D(be,ae,Ie,Se,Te,E.depth,0,De,_e,null):t.texImage2D(be,ae,Ie,Se,Te,0,De,_e,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),ht(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,de,be,le.__webglTexture,0,it(E)):(be===s.TEXTURE_2D||be>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&be<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,de,be,le.__webglTexture,ae),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ue(I,E,Q){if(s.bindRenderbuffer(s.RENDERBUFFER,I),E.depthBuffer){let de=E.depthTexture,be=de&&de.isDepthTexture?de.type:null,ae=g(E.stencilBuffer,be),De=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=it(E);ht(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e,ae,E.width,E.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e,ae,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ae,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,De,s.RENDERBUFFER,I)}else{let de=E.textures;for(let be=0;be<de.length;be++){let ae=de[be],De=r.convert(ae.format,ae.colorSpace),_e=r.convert(ae.type),Ie=x(ae.internalFormat,De,_e,ae.colorSpace),Xe=it(E);Q&&ht(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xe,Ie,E.width,E.height):ht(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xe,Ie,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Ie,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function qe(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let de=n.get(E.depthTexture);de.__renderTarget=E,(!de.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),V(E.depthTexture,0);let be=de.__webglTexture,ae=it(E);if(E.depthTexture.format===ur)ht(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,be,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,be,0);else if(E.depthTexture.format===xr)ht(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,be,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,be,0);else throw new Error("Unknown depthTexture format")}function Ue(I){let E=n.get(I),Q=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let de=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),de){let be=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,de.removeEventListener("dispose",be)};de.addEventListener("dispose",be),E.__depthDisposeCallback=be}E.__boundDepthTexture=de}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");qe(E.__webglFramebuffer,I)}else if(Q){E.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[de]),E.__webglDepthbuffer[de]===void 0)E.__webglDepthbuffer[de]=s.createRenderbuffer(),ue(E.__webglDepthbuffer[de],I,!1);else{let be=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer[de];s.bindRenderbuffer(s.RENDERBUFFER,ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,be,s.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),ue(E.__webglDepthbuffer,I,!1);else{let de=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,be),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,be)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function We(I,E,Q){let de=n.get(I);E!==void 0&&ve(de.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Q!==void 0&&Ue(I)}function F(I){let E=I.texture,Q=n.get(I),de=n.get(E);I.addEventListener("dispose",A);let be=I.textures,ae=I.isWebGLCubeRenderTarget===!0,De=be.length>1;if(De||(de.__webglTexture===void 0&&(de.__webglTexture=s.createTexture()),de.__version=E.version,a.memory.textures++),ae){Q.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(E.mipmaps&&E.mipmaps.length>0){Q.__webglFramebuffer[_e]=[];for(let Ie=0;Ie<E.mipmaps.length;Ie++)Q.__webglFramebuffer[_e][Ie]=s.createFramebuffer()}else Q.__webglFramebuffer[_e]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Q.__webglFramebuffer=[];for(let _e=0;_e<E.mipmaps.length;_e++)Q.__webglFramebuffer[_e]=s.createFramebuffer()}else Q.__webglFramebuffer=s.createFramebuffer();if(De)for(let _e=0,Ie=be.length;_e<Ie;_e++){let Xe=n.get(be[_e]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=s.createTexture(),a.memory.textures++)}if(I.samples>0&&ht(I)===!1){Q.__webglMultisampledFramebuffer=s.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let _e=0;_e<be.length;_e++){let Ie=be[_e];Q.__webglColorRenderbuffer[_e]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Q.__webglColorRenderbuffer[_e]);let Xe=r.convert(Ie.format,Ie.colorSpace),le=r.convert(Ie.type),Se=x(Ie.internalFormat,Xe,le,Ie.colorSpace,I.isXRRenderTarget===!0),Te=it(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Te,Se,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,Q.__webglColorRenderbuffer[_e])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(Q.__webglDepthRenderbuffer=s.createRenderbuffer(),ue(Q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ae){t.bindTexture(s.TEXTURE_CUBE_MAP,de.__webglTexture),je(s.TEXTURE_CUBE_MAP,E);for(let _e=0;_e<6;_e++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ie=0;Ie<E.mipmaps.length;Ie++)ve(Q.__webglFramebuffer[_e][Ie],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ie);else ve(Q.__webglFramebuffer[_e],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(E)&&d(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let _e=0,Ie=be.length;_e<Ie;_e++){let Xe=be[_e],le=n.get(Xe);t.bindTexture(s.TEXTURE_2D,le.__webglTexture),je(s.TEXTURE_2D,Xe),ve(Q.__webglFramebuffer,I,Xe,s.COLOR_ATTACHMENT0+_e,s.TEXTURE_2D,0),m(Xe)&&d(s.TEXTURE_2D)}t.unbindTexture()}else{let _e=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(_e=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(_e,de.__webglTexture),je(_e,E),E.mipmaps&&E.mipmaps.length>0)for(let Ie=0;Ie<E.mipmaps.length;Ie++)ve(Q.__webglFramebuffer[Ie],I,E,s.COLOR_ATTACHMENT0,_e,Ie);else ve(Q.__webglFramebuffer,I,E,s.COLOR_ATTACHMENT0,_e,0);m(E)&&d(_e),t.unbindTexture()}I.depthBuffer&&Ue(I)}function $e(I){let E=I.textures;for(let Q=0,de=E.length;Q<de;Q++){let be=E[Q];if(m(be)){let ae=_(I),De=n.get(be).__webglTexture;t.bindTexture(ae,De),d(ae),t.unbindTexture()}}}let yt=[],J=[];function qt(I){if(I.samples>0){if(ht(I)===!1){let E=I.textures,Q=I.width,de=I.height,be=s.COLOR_BUFFER_BIT,ae=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,De=n.get(I),_e=E.length>1;if(_e)for(let Ie=0;Ie<E.length;Ie++)t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ie=0;Ie<E.length;Ie++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(be|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(be|=s.STENCIL_BUFFER_BIT)),_e){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,De.__webglColorRenderbuffer[Ie]);let Xe=n.get(E[Ie]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Xe,0)}s.blitFramebuffer(0,0,Q,de,0,0,Q,de,be,s.NEAREST),c===!0&&(yt.length=0,J.length=0,yt.push(s.COLOR_ATTACHMENT0+Ie),I.depthBuffer&&I.resolveDepthBuffer===!1&&(yt.push(ae),J.push(ae),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,J)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),_e)for(let Ie=0;Ie<E.length;Ie++){t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,De.__webglColorRenderbuffer[Ie]);let Xe=n.get(E[Ie]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,Xe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let E=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function it(I){return Math.min(i.maxSamples,I.samples)}function ht(I){let E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Me(I){let E=a.render.frame;u.get(I)!==E&&(u.set(I,E),I.update())}function Ze(I,E){let Q=I.colorSpace,de=I.format,be=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Q!==En&&Q!==qn&&(Pt.getTransfer(Q)===Ht?(de!==jn||be!==Ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),E}function Pe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=O,this.setTexture2D=V,this.setTexture2DArray=z,this.setTexture3D=G,this.setTextureCube=H,this.rebindTextures=We,this.setupRenderTarget=F,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ht}function qx(s,e){function t(n,i=qn){let r,a=Pt.getTransfer(i);if(n===Ii)return s.UNSIGNED_BYTE;if(n===xh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===_h)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Kf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===jf)return s.BYTE;if(n===Yf)return s.SHORT;if(n===oa)return s.UNSIGNED_SHORT;if(n===bh)return s.INT;if(n===Ts)return s.UNSIGNED_INT;if(n===ri)return s.FLOAT;if(n===ma)return s.HALF_FLOAT;if(n===Jf)return s.ALPHA;if(n===Zf)return s.RGB;if(n===jn)return s.RGBA;if(n===$f)return s.LUMINANCE;if(n===Qf)return s.LUMINANCE_ALPHA;if(n===ur)return s.DEPTH_COMPONENT;if(n===xr)return s.DEPTH_STENCIL;if(n===yh)return s.RED;if(n===vh)return s.RED_INTEGER;if(n===ed)return s.RG;if(n===Mh)return s.RG_INTEGER;if(n===Sh)return s.RGBA_INTEGER;if(n===co||n===lo||n===ho||n===uo)if(a===Ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hl||n===ul||n===fl||n===dl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pl||n===ml||n===gl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pl||n===ml)return a===Ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bl||n===xl||n===_l||n===yl||n===vl||n===Ml||n===Sl||n===El||n===wl||n===Tl||n===Al||n===Rl||n===Cl||n===Pl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_l)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===El)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Al)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fo||n===Il||n===Ll)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===fo)return a===Ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===td||n===Dl||n===Nl||n===Ul)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===br?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Jl=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Rt=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},jx={type:"move"},ra=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),d=this._getHandJoint(l,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,b=.005;l.inputState.pinching&&f>p+b?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-b&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jx)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kx=`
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

}`,Zl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new pn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yn({vertexShader:Yx,fragmentShader:Kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new as(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$l=class extends Li{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,p=null,b=null,y=new Zl,m=t.getContextAttributes(),d=null,_=null,x=[],g=[],T=new at,M=null,A=new cn;A.viewport=new Ot;let C=new cn;C.viewport=new Ot;let v=[A,C],S=new Jl,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let ge=x[ne];return ge===void 0&&(ge=new ra,x[ne]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(ne){let ge=x[ne];return ge===void 0&&(ge=new ra,x[ne]=ge),ge.getGripSpace()},this.getHand=function(ne){let ge=x[ne];return ge===void 0&&(ge=new ra,x[ne]=ge),ge.getHandSpace()};function B(ne){let ge=g.indexOf(ne.inputSource);if(ge===-1)return;let ve=x[ge];ve!==void 0&&(ve.update(ne.inputSource,ne.frame,l||a),ve.dispatchEvent({type:ne.type,data:ne.inputSource}))}function W(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",V);for(let ne=0;ne<x.length;ne++){let ge=g[ne];ge!==null&&(g[ne]=null,x[ne].disconnect(ge))}D=null,O=null,y.reset(),e.setRenderTarget(d),p=null,f=null,h=null,i=null,_=null,K.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ne){l=ne},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return b},this.getSession=function(){return i},this.setSession=async function(ne){if(i=ne,i!==null){if(d=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",W),i.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(T),i.renderState.layers===void 0){let ge={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,ge),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Di(p.framebufferWidth,p.framebufferHeight,{format:jn,type:Ii,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ge=null,ve=null,ue=null;m.depth&&(ue=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=m.stencil?xr:ur,ve=m.stencil?br:Ts);let qe={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};h=new XRWebGLBinding(i,t),f=h.createProjectionLayer(qe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Di(f.textureWidth,f.textureHeight,{format:jn,type:Ii,depthTexture:new So(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),K.setContext(i),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function V(ne){for(let ge=0;ge<ne.removed.length;ge++){let ve=ne.removed[ge],ue=g.indexOf(ve);ue>=0&&(g[ue]=null,x[ue].disconnect(ve))}for(let ge=0;ge<ne.added.length;ge++){let ve=ne.added[ge],ue=g.indexOf(ve);if(ue===-1){for(let Ue=0;Ue<x.length;Ue++)if(Ue>=g.length){g.push(ve),ue=Ue;break}else if(g[Ue]===null){g[Ue]=ve,ue=Ue;break}if(ue===-1)break}let qe=x[ue];qe&&qe.connect(ve)}}let z=new L,G=new L;function H(ne,ge,ve){z.setFromMatrixPosition(ge.matrixWorld),G.setFromMatrixPosition(ve.matrixWorld);let ue=z.distanceTo(G),qe=ge.projectionMatrix.elements,Ue=ve.projectionMatrix.elements,We=qe[14]/(qe[10]-1),F=qe[14]/(qe[10]+1),$e=(qe[9]+1)/qe[5],yt=(qe[9]-1)/qe[5],J=(qe[8]-1)/qe[0],qt=(Ue[8]+1)/Ue[0],it=We*J,ht=We*qt,Me=ue/(-J+qt),Ze=Me*-J;if(ge.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(Ze),ne.translateZ(Me),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),qe[10]===-1)ne.projectionMatrix.copy(ge.projectionMatrix),ne.projectionMatrixInverse.copy(ge.projectionMatrixInverse);else{let Pe=We+Me,I=F+Me,E=it-Ze,Q=ht+(ue-Ze),de=$e*F/I*Pe,be=yt*F/I*Pe;ne.projectionMatrix.makePerspective(E,Q,de,be,Pe,I),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function re(ne,ge){ge===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(ge.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(i===null)return;let ge=ne.near,ve=ne.far;y.texture!==null&&(y.depthNear>0&&(ge=y.depthNear),y.depthFar>0&&(ve=y.depthFar)),S.near=C.near=A.near=ge,S.far=C.far=A.far=ve,(D!==S.near||O!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),D=S.near,O=S.far),A.layers.mask=ne.layers.mask|2,C.layers.mask=ne.layers.mask|4,S.layers.mask=A.layers.mask|C.layers.mask;let ue=ne.parent,qe=S.cameras;re(S,ue);for(let Ue=0;Ue<qe.length;Ue++)re(qe[Ue],ue);qe.length===2?H(S,A,C):S.projectionMatrix.copy(A.projectionMatrix),pe(ne,S,ue)};function pe(ne,ge,ve){ve===null?ne.matrix.copy(ge.matrixWorld):(ne.matrix.copy(ve.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(ge.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(ge.projectionMatrix),ne.projectionMatrixInverse.copy(ge.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=vr*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(ne){c=ne,f!==null&&(f.fixedFoveation=ne),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ne)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(S)};let ye=null;function je(ne,ge){if(u=ge.getViewerPose(l||a),b=ge,u!==null){let ve=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let ue=!1;ve.length!==S.cameras.length&&(S.cameras.length=0,ue=!0);for(let Ue=0;Ue<ve.length;Ue++){let We=ve[Ue],F=null;if(p!==null)F=p.getViewport(We);else{let yt=h.getViewSubImage(f,We);F=yt.viewport,Ue===0&&(e.setRenderTargetTextures(_,yt.colorTexture,f.ignoreDepthValues?void 0:yt.depthStencilTexture),e.setRenderTarget(_))}let $e=v[Ue];$e===void 0&&($e=new cn,$e.layers.enable(Ue),$e.viewport=new Ot,v[Ue]=$e),$e.matrix.fromArray(We.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(We.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(F.x,F.y,F.width,F.height),Ue===0&&(S.matrix.copy($e.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ue===!0&&S.cameras.push($e)}let qe=i.enabledFeatures;if(qe&&qe.includes("depth-sensing")){let Ue=h.getDepthInformation(ve[0]);Ue&&Ue.isValid&&Ue.texture&&y.init(e,Ue,i.renderState)}}for(let ve=0;ve<x.length;ve++){let ue=g[ve],qe=x[ve];ue!==null&&qe!==void 0&&qe.update(ue,ge,l||a)}ye&&ye(ne,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),b=null}let K=new cd;K.setAnimationLoop(je),this.setAnimationLoop=function(ne){ye=ne},this.dispose=function(){}}},Ms=new Un,Jx=new ft;function Zx(s,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,od(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,_,x,g){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,g)):d.isMeshMatcapMaterial?(r(m,d),b(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),y(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,_,x):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Mn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Mn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=e.get(d),x=_.envMap,g=_.envMapRotation;x&&(m.envMap.value=x,Ms.copy(g),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),m.envMapRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(Ms)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,_,x){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=x*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Mn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function b(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){let _=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $x(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,x){let g=x.program;n.uniformBlockBinding(_,g)}function l(_,x){let g=i[_.id];g===void 0&&(b(_),g=u(_),i[_.id]=g,_.addEventListener("dispose",m));let T=x.program;n.updateUBOMapping(_,T);let M=e.render.frame;r[_.id]!==M&&(f(_),r[_.id]=M)}function u(_){let x=h();_.__bindingPointIndex=x;let g=s.createBuffer(),T=_.__size,M=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,g),s.bufferData(s.UNIFORM_BUFFER,T,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,g),g}function h(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let x=i[_.id],g=_.uniforms,T=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let M=0,A=g.length;M<A;M++){let C=Array.isArray(g[M])?g[M]:[g[M]];for(let v=0,S=C.length;v<S;v++){let D=C[v];if(p(D,M,v,T)===!0){let O=D.__offset,B=Array.isArray(D.value)?D.value:[D.value],W=0;for(let V=0;V<B.length;V++){let z=B[V],G=y(z);typeof z=="number"||typeof z=="boolean"?(D.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,O+W,D.__data)):z.isMatrix3?(D.__data[0]=z.elements[0],D.__data[1]=z.elements[1],D.__data[2]=z.elements[2],D.__data[3]=0,D.__data[4]=z.elements[3],D.__data[5]=z.elements[4],D.__data[6]=z.elements[5],D.__data[7]=0,D.__data[8]=z.elements[6],D.__data[9]=z.elements[7],D.__data[10]=z.elements[8],D.__data[11]=0):(z.toArray(D.__data,W),W+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(_,x,g,T){let M=_.value,A=x+"_"+g;if(T[A]===void 0)return typeof M=="number"||typeof M=="boolean"?T[A]=M:T[A]=M.clone(),!0;{let C=T[A];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return T[A]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function b(_){let x=_.uniforms,g=0,T=16;for(let A=0,C=x.length;A<C;A++){let v=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,D=v.length;S<D;S++){let O=v[S],B=Array.isArray(O.value)?O.value:[O.value];for(let W=0,V=B.length;W<V;W++){let z=B[W],G=y(z),H=g%T,re=H%G.boundary,pe=H+re;g+=re,pe!==0&&T-pe<G.storage&&(g+=T-pe),O.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=g,g+=G.storage}}}let M=g%T;return M>0&&(g+=T-M),_.__size=g,_.__cache={},this}function y(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function m(_){let x=_.target;x.removeEventListener("dispose",m);let g=a.indexOf(x.__bindingPointIndex);a.splice(g,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function d(){for(let _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:c,update:l,dispose:d}}var Eo=class{constructor(e={}){let{canvas:t=nm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let b=new Uint32Array(4),y=new Int32Array(4),m=null,d=null,_=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=kt,this.toneMapping=rs,this.toneMappingExposure=1;let g=this,T=!1,M=0,A=0,C=null,v=-1,S=null,D=new Ot,O=new Ot,B=null,W=new Ge(0),V=0,z=t.width,G=t.height,H=1,re=null,pe=null,ye=new Ot(0,0,z,G),je=new Ot(0,0,z,G),K=!1,ne=new ha,ge=!1,ve=!1,ue=new ft,qe=new ft,Ue=new L,We=new Ot,F={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function yt(){return C===null?H:1}let J=n;function qt(w,X){return t.getContext(w,X)}try{let w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",N,!1),t.addEventListener("webglcontextrestored",U,!1),t.addEventListener("webglcontextcreationerror",k,!1),J===null){let X="webgl2";if(J=qt(X,w),J===null)throw qt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let it,ht,Me,Ze,Pe,I,E,Q,de,be,ae,De,_e,Ie,Xe,le,Se,Te,Oe,Le,dt,st,It,q;function Fe(){it=new pb(J),it.init(),st=new qx(J,it),ht=new cb(J,it,e,st),Me=new Gx(J,it),ht.reverseDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),Ze=new bb(J),Pe=new Px,I=new Xx(J,it,Me,Pe,ht,st,Ze),E=new hb(g),Q=new db(g),de=new Em(J),It=new ab(J,de),be=new mb(J,de,Ze,It),ae=new _b(J,be,de,Ze),Oe=new xb(J,ht,I),le=new lb(Pe),De=new Cx(g,E,Q,it,ht,It,le),_e=new Zx(g,Pe),Ie=new Lx,Xe=new kx(it),Te=new rb(g,E,Q,Me,ae,p,c),Se=new Hx(g,ae,ht),q=new $x(J,Ze,ht,Me),Le=new ob(J,it,Ze),dt=new gb(J,it,Ze),Ze.programs=De.programs,g.capabilities=ht,g.extensions=it,g.properties=Pe,g.renderLists=Ie,g.shadowMap=Se,g.state=Me,g.info=Ze}Fe();let he=new $l(g,J);this.xr=he,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let w=it.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=it.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(z,G,!1))},this.getSize=function(w){return w.set(z,G)},this.setSize=function(w,X,$=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=w,G=X,t.width=Math.floor(w*H),t.height=Math.floor(X*H),$===!0&&(t.style.width=w+"px",t.style.height=X+"px"),this.setViewport(0,0,w,X)},this.getDrawingBufferSize=function(w){return w.set(z*H,G*H).floor()},this.setDrawingBufferSize=function(w,X,$){z=w,G=X,H=$,t.width=Math.floor(w*$),t.height=Math.floor(X*$),this.setViewport(0,0,w,X)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(ye)},this.setViewport=function(w,X,$,te){w.isVector4?ye.set(w.x,w.y,w.z,w.w):ye.set(w,X,$,te),Me.viewport(D.copy(ye).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(je)},this.setScissor=function(w,X,$,te){w.isVector4?je.set(w.x,w.y,w.z,w.w):je.set(w,X,$,te),Me.scissor(O.copy(je).multiplyScalar(H).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(w){Me.setScissorTest(K=w)},this.setOpaqueSort=function(w){re=w},this.setTransparentSort=function(w){pe=w},this.getClearColor=function(w){return w.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor.apply(Te,arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha.apply(Te,arguments)},this.clear=function(w=!0,X=!0,$=!0){let te=0;if(w){let j=!1;if(C!==null){let we=C.texture.format;j=we===Sh||we===Mh||we===vh}if(j){let we=C.texture.type,Ce=we===Ii||we===Ts||we===oa||we===br||we===xh||we===_h,ke=Te.getClearColor(),Ve=Te.getClearAlpha(),tt=ke.r,ct=ke.g,Ke=ke.b;Ce?(b[0]=tt,b[1]=ct,b[2]=Ke,b[3]=Ve,J.clearBufferuiv(J.COLOR,0,b)):(y[0]=tt,y[1]=ct,y[2]=Ke,y[3]=Ve,J.clearBufferiv(J.COLOR,0,y))}else te|=J.COLOR_BUFFER_BIT}X&&(te|=J.DEPTH_BUFFER_BIT),$&&(te|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",N,!1),t.removeEventListener("webglcontextrestored",U,!1),t.removeEventListener("webglcontextcreationerror",k,!1),Ie.dispose(),Xe.dispose(),Pe.dispose(),E.dispose(),Q.dispose(),ae.dispose(),It.dispose(),q.dispose(),De.dispose(),he.dispose(),he.removeEventListener("sessionstart",Qe),he.removeEventListener("sessionend",_t),ut.stop()};function N(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=Ze.autoReset,X=Se.enabled,$=Se.autoUpdate,te=Se.needsUpdate,j=Se.type;Fe(),Ze.autoReset=w,Se.enabled=X,Se.autoUpdate=$,Se.needsUpdate=te,Se.type=j}function k(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Y(w){let X=w.target;X.removeEventListener("dispose",Y),oe(X)}function oe(w){xe(w),Pe.remove(w)}function xe(w){let X=Pe.get(w).programs;X!==void 0&&(X.forEach(function($){De.releaseProgram($)}),w.isShaderMaterial&&De.releaseShaderCache(w))}this.renderBufferDirect=function(w,X,$,te,j,we){X===null&&(X=F);let Ce=j.isMesh&&j.matrixWorld.determinant()<0,ke=Ee(w,X,$,te,j);Me.setMaterial(te,Ce);let Ve=$.index,tt=1;if(te.wireframe===!0){if(Ve=be.getWireframeAttribute($),Ve===void 0)return;tt=2}let ct=$.drawRange,Ke=$.attributes.position,gt=ct.start*tt,Et=(ct.start+ct.count)*tt;we!==null&&(gt=Math.max(gt,we.start*tt),Et=Math.min(Et,(we.start+we.count)*tt)),Ve!==null?(gt=Math.max(gt,0),Et=Math.min(Et,Ve.count)):Ke!=null&&(gt=Math.max(gt,0),Et=Math.min(Et,Ke.count));let wt=Et-gt;if(wt<0||wt===1/0)return;It.setup(j,te,ke,$,Ve);let bt,Tt=Le;if(Ve!==null&&(bt=de.get(Ve),Tt=dt,Tt.setIndex(bt)),j.isMesh)te.wireframe===!0?(Me.setLineWidth(te.wireframeLinewidth*yt()),Tt.setMode(J.LINES)):Tt.setMode(J.TRIANGLES);else if(j.isLine){let Je=te.linewidth;Je===void 0&&(Je=1),Me.setLineWidth(Je*yt()),j.isLineSegments?Tt.setMode(J.LINES):j.isLineLoop?Tt.setMode(J.LINE_LOOP):Tt.setMode(J.LINE_STRIP)}else j.isPoints?Tt.setMode(J.POINTS):j.isSprite&&Tt.setMode(J.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Tt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))Tt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Je=j._multiDrawStarts,bn=j._multiDrawCounts,Nt=j._multiDrawCount,un=Ve?de.get(Ve).bytesPerElement:1,li=Pe.get(te).currentProgram.getUniforms();for(let Tn=0;Tn<Nt;Tn++)li.setValue(J,"_gl_DrawID",Tn),Tt.render(Je[Tn]/un,bn[Tn])}else if(j.isInstancedMesh)Tt.renderInstances(gt,wt,j.count);else if($.isInstancedBufferGeometry){let Je=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,bn=Math.min($.instanceCount,Je);Tt.renderInstances(gt,wt,bn)}else Tt.render(gt,wt)};function fe(w,X,$){w.transparent===!0&&w.side===dn&&w.forceSinglePass===!1?(w.side=Mn,w.needsUpdate=!0,se(w,X,$),w.side=fi,w.needsUpdate=!0,se(w,X,$),w.side=dn):se(w,X,$)}this.compile=function(w,X,$=null){$===null&&($=w),d=Xe.get($),d.init(X),x.push(d),$.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),w!==$&&w.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),d.setupLights();let te=new Set;return w.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let we=j.material;if(we)if(Array.isArray(we))for(let Ce=0;Ce<we.length;Ce++){let ke=we[Ce];fe(ke,$,j),te.add(ke)}else fe(we,$,j),te.add(we)}),x.pop(),d=null,te},this.compileAsync=function(w,X,$=null){let te=this.compile(w,X,$);return new Promise(j=>{function we(){if(te.forEach(function(Ce){Pe.get(Ce).currentProgram.isReady()&&te.delete(Ce)}),te.size===0){j(w);return}setTimeout(we,10)}it.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let ce=null;function Ae(w){ce&&ce(w)}function Qe(){ut.stop()}function _t(){ut.start()}let ut=new cd;ut.setAnimationLoop(Ae),typeof self<"u"&&ut.setContext(self),this.setAnimationLoop=function(w){ce=w,he.setAnimationLoop(w),w===null?ut.stop():ut.start()},he.addEventListener("sessionstart",Qe),he.addEventListener("sessionend",_t),this.render=function(w,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(X),X=he.getCamera()),w.isScene===!0&&w.onBeforeRender(g,w,X,C),d=Xe.get(w,x.length),d.init(X),x.push(d),qe.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ne.setFromProjectionMatrix(qe),ve=this.localClippingEnabled,ge=le.init(this.clippingPlanes,ve),m=Ie.get(w,_.length),m.init(),_.push(m),he.enabled===!0&&he.isPresenting===!0){let we=g.xr.getDepthSensingMesh();we!==null&&Ft(we,X,-1/0,g.sortObjects)}Ft(w,X,0,g.sortObjects),m.finish(),g.sortObjects===!0&&m.sort(re,pe),$e=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,$e&&Te.addToRenderList(m,w),this.info.render.frame++,ge===!0&&le.beginShadows();let $=d.state.shadowsArray;Se.render($,w,X),ge===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=m.opaque,j=m.transmissive;if(d.setupLights(),X.isArrayCamera){let we=X.cameras;if(j.length>0)for(let Ce=0,ke=we.length;Ce<ke;Ce++){let Ve=we[Ce];St(te,j,w,Ve)}$e&&Te.render(w);for(let Ce=0,ke=we.length;Ce<ke;Ce++){let Ve=we[Ce];pt(m,w,Ve,Ve.viewport)}}else j.length>0&&St(te,j,w,X),$e&&Te.render(w),pt(m,w,X);C!==null&&(I.updateMultisampleRenderTarget(C),I.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(g,w,X),It.resetDefaultState(),v=-1,S=null,x.pop(),x.length>0?(d=x[x.length-1],ge===!0&&le.setGlobalState(g.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Ft(w,X,$,te){if(w.visible===!1)return;if(w.layers.test(X.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(X);else if(w.isLight)d.pushLight(w),w.castShadow&&d.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ne.intersectsSprite(w)){te&&We.setFromMatrixPosition(w.matrixWorld).applyMatrix4(qe);let Ce=ae.update(w),ke=w.material;ke.visible&&m.push(w,Ce,ke,$,We.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ne.intersectsObject(w))){let Ce=ae.update(w),ke=w.material;if(te&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),We.copy(w.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),We.copy(Ce.boundingSphere.center)),We.applyMatrix4(w.matrixWorld).applyMatrix4(qe)),Array.isArray(ke)){let Ve=Ce.groups;for(let tt=0,ct=Ve.length;tt<ct;tt++){let Ke=Ve[tt],gt=ke[Ke.materialIndex];gt&&gt.visible&&m.push(w,Ce,gt,$,We.z,Ke)}}else ke.visible&&m.push(w,Ce,ke,$,We.z,null)}}let we=w.children;for(let Ce=0,ke=we.length;Ce<ke;Ce++)Ft(we[Ce],X,$,te)}function pt(w,X,$,te){let j=w.opaque,we=w.transmissive,Ce=w.transparent;d.setupLightsView($),ge===!0&&le.setGlobalState(g.clippingPlanes,$),te&&Me.viewport(D.copy(te)),j.length>0&&Vt(j,X,$),we.length>0&&Vt(we,X,$),Ce.length>0&&Vt(Ce,X,$),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function St(w,X,$,te){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[te.id]===void 0&&(d.state.transmissionRenderTarget[te.id]=new Di(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?ma:Ii,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pt.workingColorSpace}));let we=d.state.transmissionRenderTarget[te.id],Ce=te.viewport||D;we.setSize(Ce.z,Ce.w);let ke=g.getRenderTarget();g.setRenderTarget(we),g.getClearColor(W),V=g.getClearAlpha(),V<1&&g.setClearColor(16777215,.5),g.clear(),$e&&Te.render($);let Ve=g.toneMapping;g.toneMapping=rs;let tt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),d.setupLightsView(te),ge===!0&&le.setGlobalState(g.clippingPlanes,te),Vt(w,$,te),I.updateMultisampleRenderTarget(we),I.updateRenderTargetMipmap(we),it.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let Ke=0,gt=X.length;Ke<gt;Ke++){let Et=X[Ke],wt=Et.object,bt=Et.geometry,Tt=Et.material,Je=Et.group;if(Tt.side===dn&&wt.layers.test(te.layers)){let bn=Tt.side;Tt.side=Mn,Tt.needsUpdate=!0,P(wt,$,te,bt,Tt,Je),Tt.side=bn,Tt.needsUpdate=!0,ct=!0}}ct===!0&&(I.updateMultisampleRenderTarget(we),I.updateRenderTargetMipmap(we))}g.setRenderTarget(ke),g.setClearColor(W,V),tt!==void 0&&(te.viewport=tt),g.toneMapping=Ve}function Vt(w,X,$){let te=X.isScene===!0?X.overrideMaterial:null;for(let j=0,we=w.length;j<we;j++){let Ce=w[j],ke=Ce.object,Ve=Ce.geometry,tt=te===null?Ce.material:te,ct=Ce.group;ke.layers.test($.layers)&&P(ke,X,$,Ve,tt,ct)}}function P(w,X,$,te,j,we){w.onBeforeRender(g,X,$,te,j,we),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),j.onBeforeRender(g,X,$,te,w,we),j.transparent===!0&&j.side===dn&&j.forceSinglePass===!1?(j.side=Mn,j.needsUpdate=!0,g.renderBufferDirect($,X,te,j,w,we),j.side=fi,j.needsUpdate=!0,g.renderBufferDirect($,X,te,j,w,we),j.side=dn):g.renderBufferDirect($,X,te,j,w,we),w.onAfterRender(g,X,$,te,j,we)}function se(w,X,$){X.isScene!==!0&&(X=F);let te=Pe.get(w),j=d.state.lights,we=d.state.shadowsArray,Ce=j.state.version,ke=De.getParameters(w,j.state,we,X,$),Ve=De.getProgramCacheKey(ke),tt=te.programs;te.environment=w.isMeshStandardMaterial?X.environment:null,te.fog=X.fog,te.envMap=(w.isMeshStandardMaterial?Q:E).get(w.envMap||te.environment),te.envMapRotation=te.environment!==null&&w.envMap===null?X.environmentRotation:w.envMapRotation,tt===void 0&&(w.addEventListener("dispose",Y),tt=new Map,te.programs=tt);let ct=tt.get(Ve);if(ct!==void 0){if(te.currentProgram===ct&&te.lightsStateVersion===Ce)return ie(w,ke),ct}else ke.uniforms=De.getUniforms(w),w.onBeforeCompile(ke,g),ct=De.acquireProgram(ke,Ve),tt.set(Ve,ct),te.uniforms=ke.uniforms;let Ke=te.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ke.clippingPlanes=le.uniform),ie(w,ke),te.needsLights=rt(w),te.lightsStateVersion=Ce,te.needsLights&&(Ke.ambientLightColor.value=j.state.ambient,Ke.lightProbe.value=j.state.probe,Ke.directionalLights.value=j.state.directional,Ke.directionalLightShadows.value=j.state.directionalShadow,Ke.spotLights.value=j.state.spot,Ke.spotLightShadows.value=j.state.spotShadow,Ke.rectAreaLights.value=j.state.rectArea,Ke.ltc_1.value=j.state.rectAreaLTC1,Ke.ltc_2.value=j.state.rectAreaLTC2,Ke.pointLights.value=j.state.point,Ke.pointLightShadows.value=j.state.pointShadow,Ke.hemisphereLights.value=j.state.hemi,Ke.directionalShadowMap.value=j.state.directionalShadowMap,Ke.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ke.spotShadowMap.value=j.state.spotShadowMap,Ke.spotLightMatrix.value=j.state.spotLightMatrix,Ke.spotLightMap.value=j.state.spotLightMap,Ke.pointShadowMap.value=j.state.pointShadowMap,Ke.pointShadowMatrix.value=j.state.pointShadowMatrix),te.currentProgram=ct,te.uniformsList=null,ct}function ee(w){if(w.uniformsList===null){let X=w.currentProgram.getUniforms();w.uniformsList=dr.seqWithValue(X.seq,w.uniforms)}return w.uniformsList}function ie(w,X){let $=Pe.get(w);$.outputColorSpace=X.outputColorSpace,$.batching=X.batching,$.batchingColor=X.batchingColor,$.instancing=X.instancing,$.instancingColor=X.instancingColor,$.instancingMorph=X.instancingMorph,$.skinning=X.skinning,$.morphTargets=X.morphTargets,$.morphNormals=X.morphNormals,$.morphColors=X.morphColors,$.morphTargetsCount=X.morphTargetsCount,$.numClippingPlanes=X.numClippingPlanes,$.numIntersection=X.numClipIntersection,$.vertexAlphas=X.vertexAlphas,$.vertexTangents=X.vertexTangents,$.toneMapping=X.toneMapping}function Ee(w,X,$,te,j){X.isScene!==!0&&(X=F),I.resetTextureUnits();let we=X.fog,Ce=te.isMeshStandardMaterial?X.environment:null,ke=C===null?g.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:En,Ve=(te.isMeshStandardMaterial?Q:E).get(te.envMap||Ce),tt=te.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ct=!!$.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ke=!!$.morphAttributes.position,gt=!!$.morphAttributes.normal,Et=!!$.morphAttributes.color,wt=rs;te.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(wt=g.toneMapping);let bt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Tt=bt!==void 0?bt.length:0,Je=Pe.get(te),bn=d.state.lights;if(ge===!0&&(ve===!0||w!==S)){let ze=w===S&&te.id===v;le.setState(te,w,ze)}let Nt=!1;te.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==bn.state.version||Je.outputColorSpace!==ke||j.isBatchedMesh&&Je.batching===!1||!j.isBatchedMesh&&Je.batching===!0||j.isBatchedMesh&&Je.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Je.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Je.instancing===!1||!j.isInstancedMesh&&Je.instancing===!0||j.isSkinnedMesh&&Je.skinning===!1||!j.isSkinnedMesh&&Je.skinning===!0||j.isInstancedMesh&&Je.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Je.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Je.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Je.instancingMorph===!1&&j.morphTexture!==null||Je.envMap!==Ve||te.fog===!0&&Je.fog!==we||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==le.numPlanes||Je.numIntersection!==le.numIntersection)||Je.vertexAlphas!==tt||Je.vertexTangents!==ct||Je.morphTargets!==Ke||Je.morphNormals!==gt||Je.morphColors!==Et||Je.toneMapping!==wt||Je.morphTargetsCount!==Tt)&&(Nt=!0):(Nt=!0,Je.__version=te.version);let un=Je.currentProgram;Nt===!0&&(un=se(te,X,j));let li=!1,Tn=!1,gs=!1,R=un.getUniforms(),Z=Je.uniforms;if(Me.useProgram(un.program)&&(li=!0,Tn=!0,gs=!0),te.id!==v&&(v=te.id,Tn=!0),li||S!==w){Me.buffers.depth.getReversed()?(ue.copy(w.projectionMatrix),sm(ue),rm(ue),R.setValue(J,"projectionMatrix",ue)):R.setValue(J,"projectionMatrix",w.projectionMatrix),R.setValue(J,"viewMatrix",w.matrixWorldInverse);let Ye=R.map.cameraPosition;Ye!==void 0&&Ye.setValue(J,Ue.setFromMatrixPosition(w.matrixWorld)),ht.logarithmicDepthBuffer&&R.setValue(J,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&R.setValue(J,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,Tn=!0,gs=!0)}if(j.isSkinnedMesh){R.setOptional(J,j,"bindMatrix"),R.setOptional(J,j,"bindMatrixInverse");let ze=j.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),R.setValue(J,"boneTexture",ze.boneTexture,I))}j.isBatchedMesh&&(R.setOptional(J,j,"batchingTexture"),R.setValue(J,"batchingTexture",j._matricesTexture,I),R.setOptional(J,j,"batchingIdTexture"),R.setValue(J,"batchingIdTexture",j._indirectTexture,I),R.setOptional(J,j,"batchingColorTexture"),j._colorsTexture!==null&&R.setValue(J,"batchingColorTexture",j._colorsTexture,I));let me=$.morphAttributes;if((me.position!==void 0||me.normal!==void 0||me.color!==void 0)&&Oe.update(j,$,un),(Tn||Je.receiveShadow!==j.receiveShadow)&&(Je.receiveShadow=j.receiveShadow,R.setValue(J,"receiveShadow",j.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(Z.envMap.value=Ve,Z.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&X.environment!==null&&(Z.envMapIntensity.value=X.environmentIntensity),Tn&&(R.setValue(J,"toneMappingExposure",g.toneMappingExposure),Je.needsLights&&Re(Z,gs),we&&te.fog===!0&&_e.refreshFogUniforms(Z,we),_e.refreshMaterialUniforms(Z,te,H,G,d.state.transmissionRenderTarget[w.id]),dr.upload(J,ee(Je),Z,I)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(dr.upload(J,ee(Je),Z,I),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&R.setValue(J,"center",j.center),R.setValue(J,"modelViewMatrix",j.modelViewMatrix),R.setValue(J,"normalMatrix",j.normalMatrix),R.setValue(J,"modelMatrix",j.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let ze=te.uniformsGroups;for(let Ye=0,ot=ze.length;Ye<ot;Ye++){let Lt=ze[Ye];q.update(Lt,un),q.bind(Lt,un)}}return un}function Re(w,X){w.ambientLightColor.needsUpdate=X,w.lightProbe.needsUpdate=X,w.directionalLights.needsUpdate=X,w.directionalLightShadows.needsUpdate=X,w.pointLights.needsUpdate=X,w.pointLightShadows.needsUpdate=X,w.spotLights.needsUpdate=X,w.spotLightShadows.needsUpdate=X,w.rectAreaLights.needsUpdate=X,w.hemisphereLights.needsUpdate=X}function rt(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,X,$){Pe.get(w.texture).__webglTexture=X,Pe.get(w.depthTexture).__webglTexture=$;let te=Pe.get(w);te.__hasExternalTextures=!0,te.__autoAllocateDepthBuffer=$===void 0,te.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),te.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,X){let $=Pe.get(w);$.__webglFramebuffer=X,$.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(w,X=0,$=0){C=w,M=X,A=$;let te=!0,j=null,we=!1,Ce=!1;if(w){let Ve=Pe.get(w);if(Ve.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(J.FRAMEBUFFER,null),te=!1;else if(Ve.__webglFramebuffer===void 0)I.setupRenderTarget(w);else if(Ve.__hasExternalTextures)I.rebindTextures(w,Pe.get(w.texture).__webglTexture,Pe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ke=w.depthTexture;if(Ve.__boundDepthTexture!==Ke){if(Ke!==null&&Pe.has(Ke)&&(w.width!==Ke.image.width||w.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(w)}}let tt=w.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Ce=!0);let ct=Pe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ct[X])?j=ct[X][$]:j=ct[X],we=!0):w.samples>0&&I.useMultisampledRTT(w)===!1?j=Pe.get(w).__webglMultisampledFramebuffer:Array.isArray(ct)?j=ct[$]:j=ct,D.copy(w.viewport),O.copy(w.scissor),B=w.scissorTest}else D.copy(ye).multiplyScalar(H).floor(),O.copy(je).multiplyScalar(H).floor(),B=K;if(Me.bindFramebuffer(J.FRAMEBUFFER,j)&&te&&Me.drawBuffers(w,j),Me.viewport(D),Me.scissor(O),Me.setScissorTest(B),we){let Ve=Pe.get(w.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ve.__webglTexture,$)}else if(Ce){let Ve=Pe.get(w.texture),tt=X||0;J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ve.__webglTexture,$||0,tt)}v=-1},this.readRenderTargetPixels=function(w,X,$,te,j,we,Ce){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0&&(ke=ke[Ce]),ke){Me.bindFramebuffer(J.FRAMEBUFFER,ke);try{let Ve=w.texture,tt=Ve.format,ct=Ve.type;if(!ht.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=w.width-te&&$>=0&&$<=w.height-j&&J.readPixels(X,$,te,j,st.convert(tt),st.convert(ct),we)}finally{let Ve=C!==null?Pe.get(C).__webglFramebuffer:null;Me.bindFramebuffer(J.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(w,X,$,te,j,we,Ce){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0&&(ke=ke[Ce]),ke){let Ve=w.texture,tt=Ve.format,ct=Ve.type;if(!ht.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=w.width-te&&$>=0&&$<=w.height-j){Me.bindFramebuffer(J.FRAMEBUFFER,ke);let Ke=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Ke),J.bufferData(J.PIXEL_PACK_BUFFER,we.byteLength,J.STREAM_READ),J.readPixels(X,$,te,j,st.convert(tt),st.convert(ct),0);let gt=C!==null?Pe.get(C).__webglFramebuffer:null;Me.bindFramebuffer(J.FRAMEBUFFER,gt);let Et=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await im(J,Et,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Ke),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,we),J.deleteBuffer(Ke),J.deleteSync(Et),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,X=null,$=0){w.isTexture!==!0&&(ea("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1]);let te=Math.pow(2,-$),j=Math.floor(w.image.width*te),we=Math.floor(w.image.height*te),Ce=X!==null?X.x:0,ke=X!==null?X.y:0;I.setTexture2D(w,0),J.copyTexSubImage2D(J.TEXTURE_2D,$,0,0,Ce,ke,j,we),Me.unbindTexture()},this.copyTextureToTexture=function(w,X,$=null,te=null,j=0){w.isTexture!==!0&&(ea("WebGLRenderer: copyTextureToTexture function signature has changed."),te=arguments[0]||null,w=arguments[1],X=arguments[2],j=arguments[3]||0,$=null);let we,Ce,ke,Ve,tt,ct,Ke,gt,Et,wt=w.isCompressedTexture?w.mipmaps[j]:w.image;$!==null?(we=$.max.x-$.min.x,Ce=$.max.y-$.min.y,ke=$.isBox3?$.max.z-$.min.z:1,Ve=$.min.x,tt=$.min.y,ct=$.isBox3?$.min.z:0):(we=wt.width,Ce=wt.height,ke=wt.depth||1,Ve=0,tt=0,ct=0),te!==null?(Ke=te.x,gt=te.y,Et=te.z):(Ke=0,gt=0,Et=0);let bt=st.convert(X.format),Tt=st.convert(X.type),Je;X.isData3DTexture?(I.setTexture3D(X,0),Je=J.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(I.setTexture2DArray(X,0),Je=J.TEXTURE_2D_ARRAY):(I.setTexture2D(X,0),Je=J.TEXTURE_2D),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,X.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,X.unpackAlignment);let bn=J.getParameter(J.UNPACK_ROW_LENGTH),Nt=J.getParameter(J.UNPACK_IMAGE_HEIGHT),un=J.getParameter(J.UNPACK_SKIP_PIXELS),li=J.getParameter(J.UNPACK_SKIP_ROWS),Tn=J.getParameter(J.UNPACK_SKIP_IMAGES);J.pixelStorei(J.UNPACK_ROW_LENGTH,wt.width),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,wt.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,Ve),J.pixelStorei(J.UNPACK_SKIP_ROWS,tt),J.pixelStorei(J.UNPACK_SKIP_IMAGES,ct);let gs=w.isDataArrayTexture||w.isData3DTexture,R=X.isDataArrayTexture||X.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Z=Pe.get(w),me=Pe.get(X),ze=Pe.get(Z.__renderTarget),Ye=Pe.get(me.__renderTarget);Me.bindFramebuffer(J.READ_FRAMEBUFFER,ze.__webglFramebuffer),Me.bindFramebuffer(J.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let ot=0;ot<ke;ot++)gs&&J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Pe.get(w).__webglTexture,j,ct+ot),w.isDepthTexture?(R&&J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Pe.get(X).__webglTexture,j,Et+ot),J.blitFramebuffer(Ve,tt,we,Ce,Ke,gt,we,Ce,J.DEPTH_BUFFER_BIT,J.NEAREST)):R?J.copyTexSubImage3D(Je,j,Ke,gt,Et+ot,Ve,tt,we,Ce):J.copyTexSubImage2D(Je,j,Ke,gt,Et+ot,Ve,tt,we,Ce);Me.bindFramebuffer(J.READ_FRAMEBUFFER,null),Me.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else R?w.isDataTexture||w.isData3DTexture?J.texSubImage3D(Je,j,Ke,gt,Et,we,Ce,ke,bt,Tt,wt.data):X.isCompressedArrayTexture?J.compressedTexSubImage3D(Je,j,Ke,gt,Et,we,Ce,ke,bt,wt.data):J.texSubImage3D(Je,j,Ke,gt,Et,we,Ce,ke,bt,Tt,wt):w.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,j,Ke,gt,we,Ce,bt,Tt,wt.data):w.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,j,Ke,gt,wt.width,wt.height,bt,wt.data):J.texSubImage2D(J.TEXTURE_2D,j,Ke,gt,we,Ce,bt,Tt,wt);J.pixelStorei(J.UNPACK_ROW_LENGTH,bn),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Nt),J.pixelStorei(J.UNPACK_SKIP_PIXELS,un),J.pixelStorei(J.UNPACK_SKIP_ROWS,li),J.pixelStorei(J.UNPACK_SKIP_IMAGES,Tn),j===0&&X.generateMipmaps&&J.generateMipmap(Je),Me.unbindTexture()},this.copyTextureToTexture3D=function(w,X,$=null,te=null,j=0){return w.isTexture!==!0&&(ea("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,te=arguments[1]||null,w=arguments[2],X=arguments[3],j=arguments[4]||0),ea('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,X,$,te,j)},this.initRenderTarget=function(w){Pe.get(w).__webglFramebuffer===void 0&&I.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?I.setTextureCube(w,0):w.isData3DTexture?I.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?I.setTexture2DArray(w,0):I.setTexture2D(w,0),Me.unbindTexture()},this.resetState=function(){M=0,A=0,C=null,Me.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}};var wo=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ge(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},To=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Er=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ol,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},An=new L,Rs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=si(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),i=Bt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),i=Bt(i,this.array),r=Bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ua=class extends mn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tr,jr=new L,nr=new L,ir=new L,sr=new at,Yr=new at,dd=new ft,$a=new L,Kr=new L,Qa=new L,Mf=new at,jc=new at,Sf=new at,Ao=class extends Kt{constructor(e=new ua){if(super(),this.isSprite=!0,this.type="Sprite",tr===void 0){tr=new Wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Er(t,5);tr.setIndex([0,1,2,0,2,3]),tr.setAttribute("position",new Rs(n,3,0,!1)),tr.setAttribute("uv",new Rs(n,2,3,!1))}this.geometry=tr,this.material=e,this.center=new at(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),nr.setFromMatrixScale(this.matrixWorld),dd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ir.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&nr.multiplyScalar(-ir.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;eo($a.set(-.5,-.5,0),ir,a,nr,i,r),eo(Kr.set(.5,-.5,0),ir,a,nr,i,r),eo(Qa.set(.5,.5,0),ir,a,nr,i,r),Mf.set(0,0),jc.set(1,0),Sf.set(1,1);let o=e.ray.intersectTriangle($a,Kr,Qa,!1,jr);if(o===null&&(eo(Kr.set(-.5,.5,0),ir,a,nr,i,r),jc.set(0,1),o=e.ray.intersectTriangle($a,Qa,Kr,!1,jr),o===null))return;let c=e.ray.origin.distanceTo(jr);c<e.near||c>e.far||t.push({distance:c,point:jr.clone(),uv:ns.getInterpolation(jr,$a,Kr,Qa,Mf,jc,Sf,new at),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function eo(s,e,t,n,i,r){sr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Yr.x=r*sr.x-i*sr.y,Yr.y=i*sr.x+r*sr.y):Yr.copy(sr),s.copy(e),s.x+=Yr.x,s.y+=Yr.y,s.applyMatrix4(dd)}var Ef=new L,wf=new Ot,Tf=new Ot,Qx=new L,Af=new ft,to=new L,Yc=new kn,Rf=new ft,Kc=new As,Ro=class extends lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Au,this.bindMatrix=new ft,this.bindMatrixInverse=new ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,to),this.boundingBox.expandByPoint(to)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,to),this.boundingSphere.expandByPoint(to)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yc.copy(this.boundingSphere),Yc.applyMatrix4(i),e.ray.intersectsSphere(Yc)!==!1&&(Rf.copy(i).invert(),Kc.copy(e.ray).applyMatrix4(Rf),!(this.boundingBox!==null&&Kc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Kc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ot,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Au?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Tp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;wf.fromBufferAttribute(i.attributes.skinIndex,e),Tf.fromBufferAttribute(i.attributes.skinWeight,e),Ef.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Tf.getComponent(r);if(a!==0){let o=wf.getComponent(r);Af.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Qx.copy(Ef).applyMatrix4(Af),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},fa=class extends Kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Co=class extends pn{constructor(e=null,t=1,n=1,i,r,a,o,c,l=Sn,u=Sn,h,f){super(null,a,o,c,l,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cf=new ft,e_=new ft,Po=class s{constructor(e=[],t=[]){this.uuid=ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ft)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ft;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:e_;Cf.multiplyMatrices(o,t[r]),Cf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Co(t,e,e,jn,ri);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new fa),this.bones.push(a),this.boneInverses.push(new ft().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Cs=class extends jt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rr=new ft,Pf=new ft,no=[],If=new Nn,t_=new ft,Jr=new lt,Zr=new kn,di=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,t_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),If.copy(e.boundingBox).applyMatrix4(rr),this.boundingBox.union(If)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),Zr.copy(e.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(Zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(n),e.ray.intersectsSphere(Zr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,rr),Pf.multiplyMatrices(n,rr),Jr.matrixWorld=Pf,Jr.raycast(e,no);for(let a=0,o=no.length;a<o;a++){let c=no[a];c.instanceId=r,c.object=this,t.push(c)}no.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Co(new Float32Array(i*this.count),i,this.count,yh,ri));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ni=class extends mn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Io=new L,Lo=new L,Lf=new ft,$r=new As,io=new kn,Jc=new L,Df=new L,wr=class extends Kt{constructor(e=new Wt,t=new Ni){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Io.fromBufferAttribute(t,i-1),Lo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Io.distanceTo(Lo);e.setAttribute("lineDistance",new xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(i),io.radius+=r,e.ray.intersectsSphere(io)===!1)return;Lf.copy(i).invert(),$r.copy(e.ray).applyMatrix4(Lf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),b=Math.min(u.count,a.start+a.count);for(let y=p,m=b-1;y<m;y+=l){let d=u.getX(y),_=u.getX(y+1),x=so(this,e,$r,c,d,_);x&&t.push(x)}if(this.isLineLoop){let y=u.getX(b-1),m=u.getX(p),d=so(this,e,$r,c,y,m);d&&t.push(d)}}else{let p=Math.max(0,a.start),b=Math.min(f.count,a.start+a.count);for(let y=p,m=b-1;y<m;y+=l){let d=so(this,e,$r,c,y,y+1);d&&t.push(d)}if(this.isLineLoop){let y=so(this,e,$r,c,b-1,p);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function so(s,e,t,n,i,r){let a=s.geometry.attributes.position;if(Io.fromBufferAttribute(a,i),Lo.fromBufferAttribute(a,r),t.distanceSqToSegment(Io,Lo,Jc,Df)>n)return;Jc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Jc);if(!(c<e.near||c>e.far))return{distance:c,point:Df.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var Nf=new L,Uf=new L,Ps=class extends wr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Nf.fromBufferAttribute(t,i),Uf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Nf.distanceTo(Uf);e.setAttribute("lineDistance",new xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Do=class extends wr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Kn=class extends mn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Of=new ft,Ql=new As,ro=new kn,ao=new L,pi=class extends Kt{constructor(e=new Wt,t=new Kn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(i),ro.radius+=r,e.ray.intersectsSphere(ro)===!1)return;Of.copy(i).invert(),Ql.copy(e.ray).applyMatrix4(Of);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let b=f,y=p;b<y;b++){let m=l.getX(b);ao.fromBufferAttribute(h,m),Ff(ao,m,c,i,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let b=f,y=p;b<y;b++)ao.fromBufferAttribute(h,b),Ff(ao,b,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ff(s,e,t,n,i,r,a){let o=Ql.distanceSqToPoint(s);if(o<t){let c=new L;Ql.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var mi=class extends pn{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Tr=class s extends Wt{constructor(e=[new at(0,-.5),new at(.5,0),new at(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=xn(i,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/t,h=new L,f=new at,p=new L,b=new L,y=new L,m=0,d=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,p.x=d*1,p.y=-m,p.z=d*0,y.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:m=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,p.x=d*1,p.y=-m,p.z=d*0,b.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),c.push(p.x,p.y,p.z),y.copy(b)}for(let _=0;_<=t;_++){let x=n+_*u*i,g=Math.sin(x),T=Math.cos(x);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*g,h.y=e[M].y,h.z=e[M].x*T,a.push(h.x,h.y,h.z),f.x=_/t,f.y=M/(e.length-1),o.push(f.x,f.y);let A=c[3*M+0]*g,C=c[3*M+1],v=c[3*M+0]*T;l.push(A,C,v)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){let g=x+_*e.length,T=g,M=g+e.length,A=g+e.length+1,C=g+1;r.push(T,M,C),r.push(A,C,M)}this.setIndex(r),this.setAttribute("position",new xt(a,3)),this.setAttribute("uv",new xt(o,2)),this.setAttribute("normal",new xt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Ui=class s extends Wt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new L,u=new at;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let p=n+h/t*i;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(o,3)),this.setAttribute("uv",new xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Qt=class s extends Wt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],f=[],p=[],b=0,y=[],m=n/2,d=0;_(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new xt(h,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(p,2));function _(){let g=new L,T=new L,M=0,A=(t-e)/n;for(let C=0;C<=r;C++){let v=[],S=C/r,D=S*(t-e)+e;for(let O=0;O<=i;O++){let B=O/i,W=B*c+o,V=Math.sin(W),z=Math.cos(W);T.x=D*V,T.y=-S*n+m,T.z=D*z,h.push(T.x,T.y,T.z),g.set(V,A,z).normalize(),f.push(g.x,g.y,g.z),p.push(B,1-S),v.push(b++)}y.push(v)}for(let C=0;C<i;C++)for(let v=0;v<r;v++){let S=y[v][C],D=y[v+1][C],O=y[v+1][C+1],B=y[v][C+1];(e>0||v!==0)&&(u.push(S,D,B),M+=3),(t>0||v!==r-1)&&(u.push(D,O,B),M+=3)}l.addGroup(d,M,0),d+=M}function x(g){let T=b,M=new at,A=new L,C=0,v=g===!0?e:t,S=g===!0?1:-1;for(let O=1;O<=i;O++)h.push(0,m*S,0),f.push(0,S,0),p.push(.5,.5),b++;let D=b;for(let O=0;O<=i;O++){let W=O/i*c+o,V=Math.cos(W),z=Math.sin(W);A.x=v*z,A.y=m*S,A.z=v*V,h.push(A.x,A.y,A.z),f.push(0,S,0),M.x=V*.5+.5,M.y=z*.5*S+.5,p.push(M.x,M.y),b++}for(let O=0;O<i;O++){let B=T+O,W=D+O;g===!0?u.push(W,W+1,B):u.push(W+1,W,B),C+=3}l.addGroup(d,C,g===!0?1:2),d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},No=class s extends Qt{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},da=class s extends Wt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),l(n),u(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let x=new L,g=new L,T=new L;for(let M=0;M<t.length;M+=3)p(t[M+0],x),p(t[M+1],g),p(t[M+2],T),c(x,g,T,_)}function c(_,x,g,T){let M=T+1,A=[];for(let C=0;C<=M;C++){A[C]=[];let v=_.clone().lerp(g,C/M),S=x.clone().lerp(g,C/M),D=M-C;for(let O=0;O<=D;O++)O===0&&C===M?A[C][O]=v:A[C][O]=v.clone().lerp(S,O/D)}for(let C=0;C<M;C++)for(let v=0;v<2*(M-C)-1;v++){let S=Math.floor(v/2);v%2===0?(f(A[C][S+1]),f(A[C+1][S]),f(A[C][S])):(f(A[C][S+1]),f(A[C+1][S+1]),f(A[C+1][S]))}}function l(_){let x=new L;for(let g=0;g<r.length;g+=3)x.x=r[g+0],x.y=r[g+1],x.z=r[g+2],x.normalize().multiplyScalar(_),r[g+0]=x.x,r[g+1]=x.y,r[g+2]=x.z}function u(){let _=new L;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];let g=m(_)/2/Math.PI+.5,T=d(_)/Math.PI+.5;a.push(g,1-T)}b(),h()}function h(){for(let _=0;_<a.length;_+=6){let x=a[_+0],g=a[_+2],T=a[_+4],M=Math.max(x,g,T),A=Math.min(x,g,T);M>.9&&A<.1&&(x<.2&&(a[_+0]+=1),g<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function p(_,x){let g=_*3;x.x=e[g+0],x.y=e[g+1],x.z=e[g+2]}function b(){let _=new L,x=new L,g=new L,T=new L,M=new at,A=new at,C=new at;for(let v=0,S=0;v<r.length;v+=9,S+=6){_.set(r[v+0],r[v+1],r[v+2]),x.set(r[v+3],r[v+4],r[v+5]),g.set(r[v+6],r[v+7],r[v+8]),M.set(a[S+0],a[S+1]),A.set(a[S+2],a[S+3]),C.set(a[S+4],a[S+5]),T.copy(_).add(x).add(g).divideScalar(3);let D=m(T);y(M,S+0,_,D),y(A,S+2,x,D),y(C,S+4,g,D)}}function y(_,x,g,T){T<0&&_.x===1&&(a[x]=_.x-1),g.x===0&&g.z===0&&(a[x]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},Uo=class s extends da{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Ar=class s extends da{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Rr=class s extends da{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Oo=class s extends Wt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],c=[],l=[],u=[],h=e,f=(t-e)/i,p=new L,b=new at;for(let y=0;y<=i;y++){for(let m=0;m<=n;m++){let d=r+m/n*a;p.x=h*Math.cos(d),p.y=h*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),b.x=(p.x/t+1)/2,b.y=(p.y/t+1)/2,u.push(b.x,b.y)}h+=f}for(let y=0;y<i;y++){let m=y*(n+1);for(let d=0;d<n;d++){let _=d+m,x=_,g=_+n+1,T=_+n+2,M=_+1;o.push(x,g,M),o.push(g,T,M)}}this.setIndex(o),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var oi=class s extends Wt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new L,f=new L,p=[],b=[],y=[],m=[];for(let d=0;d<=n;d++){let _=[],x=d/n,g=0;d===0&&a===0?g=.5/t:d===n&&c===Math.PI&&(g=-.5/t);for(let T=0;T<=t;T++){let M=T/t;h.x=-e*Math.cos(i+M*r)*Math.sin(a+x*o),h.y=e*Math.cos(a+x*o),h.z=e*Math.sin(i+M*r)*Math.sin(a+x*o),b.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),m.push(M+g,1-x),_.push(l++)}u.push(_)}for(let d=0;d<n;d++)for(let _=0;_<t;_++){let x=u[d][_+1],g=u[d][_],T=u[d+1][_],M=u[d+1][_+1];(d!==0||a>0)&&p.push(x,g,M),(d!==n-1||c<Math.PI)&&p.push(g,T,M)}this.setIndex(p),this.setAttribute("position",new xt(b,3)),this.setAttribute("normal",new xt(y,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Oi=class s extends Wt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],u=new L,h=new L,f=new L;for(let p=0;p<=n;p++)for(let b=0;b<=i;b++){let y=b/i*r,m=p/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(y),h.y=(e+t*Math.cos(m))*Math.sin(y),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(b/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let b=1;b<=i;b++){let y=(i+1)*p+b-1,m=(i+1)*(p-1)+b-1,d=(i+1)*(p-1)+b,_=(i+1)*p+b;a.push(y,m,_),a.push(m,d,_)}this.setIndex(a),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var et=class extends mn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Th,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bn=class extends et{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Fo=class extends mn{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new Ge(16777215),this.specular=new Ge(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Th,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function oo(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function n_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function i_(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function kf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function pd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var os=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},eh=class extends os{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:or,endingEnd:or}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case cr:r=e,o=2*t-n;break;case po:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case cr:a=e,c=2*n-t;break;case po:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,b=(n-t)/(i-t),y=b*b,m=y*b,d=-f*m+2*f*y-f*b,_=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*b+1,x=(-1-p)*m+(1.5+p)*y+.5*b,g=p*m-p*y;for(let T=0;T!==o;++T)r[T]=d*a[u+T]+_*a[l+T]+x*a[c+T]+g*a[h+T];return r}},ko=class extends os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*u;return r}},th=class extends os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Jn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oo(t,this.TimeBufferType),this.values=oo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:oo(e.times,Array),values:oo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new eh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _r:t=this.InterpolantFactoryMethodDiscrete;break;case yr:t=this.InterpolantFactoryMethodLinear;break;case yc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return yr;case this.InterpolantFactoryMethodSmooth:return yc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&n_(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===yc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(i)c=!0;else{let h=o*n,f=h-n,p=h+n;for(let b=0;b!==n;++b){let y=t[h+b];if(y!==t[f+b]||y!==t[p+b]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=yr;var cs=class extends Jn{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=_r;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends Jn{};Bo.prototype.ValueTypeName="color";var Fi=class extends Jn{};Fi.prototype.ValueTypeName="number";var nh=class extends os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let u=l+o;l!==u;l+=4)$t.slerpFlat(r,0,a,l-o,a,l,c);return r}},ki=class extends Jn{InterpolantFactoryMethodLinear(e){return new nh(this.times,this.values,this.getValueSize(),e)}};ki.prototype.ValueTypeName="quaternion";ki.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Jn{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=_r;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Jn{};Bi.prototype.ValueTypeName="vector";var Cr=class{constructor(e="",t=-1,n=[],i=wh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ai(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(r_(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Jn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=i_(c);c=kf(c,1,u),l=kf(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Fi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,p,b,y){if(p.length!==0){let m=[],d=[];pd(p,m,d,b),m.length!==0&&y.push(new h(f,m,d))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},b;for(b=0;b<f.length;b++)if(f[b].morphTargets)for(let y=0;y<f[b].morphTargets.length;y++)p[f[b].morphTargets[y]]=-1;for(let y in p){let m=[],d=[];for(let _=0;_!==f[b].morphTargets.length;++_){let x=f[b];m.push(x.time),d.push(x.morphTarget===y?1:0)}i.push(new Fi(".morphTargetInfluence["+y+"]",m,d))}c=p.length*a}else{let p=".bones["+t[h].name+"]";n(Bi,p+".position",f,"pos",i),n(ki,p+".quaternion",f,"rot",i),n(Bi,p+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function s_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fi;case"vector":case"vector2":case"vector3":case"vector4":return Bi;case"color":return Bo;case"quaternion":return ki;case"bool":case"boolean":return cs;case"string":return ls}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function r_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=s_(s.type);if(s.times===void 0){let t=[],n=[];pd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var is={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},ih=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let p=l[h],b=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return b}return null}}},a_=new ih,ci=class{constructor(e){this.manager=e!==void 0?e:a_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ci.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ei={},sh=class extends Error{constructor(e,t){super(e),this.response=t}},Is=class extends ci{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=is.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ei[e]!==void 0){Ei[e].push({onLoad:t,onProgress:n,onError:i});return}Ei[e]=[],Ei[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Ei[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,b=p!==0,y=0,m=new ReadableStream({start(d){_();function _(){h.read().then(({done:x,value:g})=>{if(x)d.close();else{y+=g.byteLength;let T=new ProgressEvent("progress",{lengthComputable:b,loaded:y,total:p});for(let M=0,A=u.length;M<A;M++){let C=u[M];C.onProgress&&C.onProgress(T)}d.enqueue(g),_()}},x=>{d.error(x)})}}});return new Response(m)}else throw new sh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(b=>p.decode(b))}}}).then(l=>{is.add(e,l);let u=Ei[e];delete Ei[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onLoad&&p.onLoad(l)}}).catch(l=>{let u=Ei[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ei[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var rh=class extends ci{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=is.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=ca("img");function c(){u(),is.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var hs=class extends ci{constructor(e){super(e)}load(e,t,n,i){let r=new pn,a=new rh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Pr=class extends Kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},zo=class extends Pr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Zc=new ft,Bf=new L,zf=new L,pa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ha,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Bf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bf),zf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zf),t.updateMatrixWorld(),Zc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ah=class extends pa{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=vr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ho=class extends Pr{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ah}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Hf=new ft,Qr=new L,$c=new L,oh=class extends pa{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new Ot(2,1,1,1),new Ot(0,1,1,1),new Ot(3,1,1,1),new Ot(1,1,1,1),new Ot(3,0,1,1),new Ot(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Qr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Qr),$c.copy(n.position),$c.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt($c),n.updateMatrixWorld(),i.makeTranslation(-Qr.x,-Qr.y,-Qr.z),Hf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hf)}},Ir=class extends Pr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new oh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ch=class extends pa{constructor(){super(new Sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends Pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new ch}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var us=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Vo=class extends ci{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=is.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return is.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),is.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});is.add(e,c),r.manager.itemStart(e)}};var Go=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Vf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Vf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Vf(){return performance.now()}var lh=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){$t.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let a=this._workIndex*r;$t.multiplyQuaternionsFlat(e,a,e,t,e,n),$t.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},Ch="\\[\\]\\.:\\/",o_=new RegExp("["+Ch+"]","g"),Ph="[^"+Ch+"]",c_="[^"+Ch.replace("\\.","")+"]",l_=/((?:WC+[\/:])*)/.source.replace("WC",Ph),h_=/(WCOD+)?/.source.replace("WCOD",c_),u_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ph),f_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ph),d_=new RegExp("^"+l_+h_+u_+f_+"$"),p_=["material","materials","bones","map"],hh=class{constructor(e,t,n){let i=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(o_,"")}static parseTrackName(e){let t=d_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);p_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=hh;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uh=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:or,endingEnd:or};for(let l=0;l!==a;++l){let u=r[l].createInterpolant(null);o[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Ap,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Cp:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulateAdditive(o);break;case wh:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,a=n===Rp;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===Eh){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=cr,i.endingEnd=cr):(e?i.endingStart=this.zeroSlopeAtStart?cr:or:i.endingStart=po,t?i.endingEnd=this.zeroSlopeAtEnd?cr:or:i.endingEnd=po)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},m_=new Float32Array(1),Wo=class extends Li{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){let f=i[h],p=f.name,b=u[p];if(b!==void 0)++b.referenceCount,a[h]=b;else{if(b=a[h],b!==void 0){b._cacheIndex===null&&(++b.referenceCount,this._addInactiveBinding(b,c,p));continue}let y=t&&t._propertyBindings[h].binding.parsedPath;b=new lh(Gt.create(n,p,y),f.ValueTypeName,f.getValueSize()),++b.referenceCount,this._addInactiveBinding(b,c,p),a[h]=b}o[h].resultBuffer=b.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ko(new Float32Array(2),new Float32Array(2),1,m_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,a=typeof e=="string"?Cr.findByName(i,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=wh),c!==void 0){let h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let u=new uh(this,a,t,n);return this._bindAction(u,l),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Cr.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Gf=new ft,Xo=class{constructor(e,t,n=0,i=1/0){this.ray=new As(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new la,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Gf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gf),this}intersectObject(e,t=!0,n=[]){return fh(e,this,n,t),n.sort(Wf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)fh(e[i],this,n,t);return n.sort(Wf),n}};function Wf(s,e){return s.distance-e.distance}function fh(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)fh(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ut=(s,e,t)=>Math.max(e,Math.min(t,s)),en=(s,e,t)=>s+(e-s)*t,Pn=(s,e,t)=>{let n=Ut((t-s)/(e-s),0,1);return n*n*(3-2*n)},Jo=s=>1+2.4*Math.pow(s-1,3)+1.4*Math.pow(s-1,2),Zo=s=>s<.5?2*s*s:1-Math.pow(-2*s+2,2)/2;function zn(s,e,t=0){let n=Math.imul(s|0,374761393)+Math.imul(e|0,668265263)+Math.imul(t|0,982451653)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function g_(s,e,t=0,n=0){let i=Math.floor(s),r=Math.floor(e),a=s-i,o=e-r,c=a*a*(3-2*a),l=o*o*(3-2*o),u=x=>t?(x%t+t)%t:x,h=u(i),f=u(i+1),p=u(r),b=u(r+1),y=zn(h,p,n),m=zn(f,p,n),d=zn(h,b,n),_=zn(f,b,n);return y+(m-y)*c+(d-y)*l+(y-m-d+_)*c*l}function wn(s,e,t=4,n=0,i=0){let r=0,a=.5,o=1,c=0;for(let l=0;l<t;l++)r+=a*g_(s*o,e*o,n?n*o:0,i+l),c+=a,a*=.5,o*=2;return r/c}function zi(s){let e=s>>>0||1;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function ba(s,e){let t=document.createElement("canvas");t.width=t.height=s;let n=t.getContext("2d"),i=n.createImageData(s,s),r=i.data;for(let a=0;a<s;a++)for(let o=0;o<s;o++){let[c,l,u]=e(o/s,a/s,o,a),h=(a*s+o)*4;r[h]=Ut(c,0,255),r[h+1]=Ut(l,0,255),r[h+2]=Ut(u,0,255),r[h+3]=255}return n.putImageData(i,0,0),t}function fs(s,e,t=[1,1]){let n=new mi(s);return n.wrapS=n.wrapT=Dn,n.repeat.set(t[0],t[1]),n.colorSpace=e?kt:qn,n.anisotropy=8,n}function md(){let e=ba(256,(a,o,c,l)=>{let u=wn(a*6,o*6,5,6,1),h=wn(a*3,o*3,3,3,9),f=zn(c,l,7),p=.84+(u-.5)*.32+(f-.5)*.07;return h>.6&&(p-=(h-.6)*.5),[p*255,p*246,p*232]}),t=ba(256,(a,o,c,l)=>{let u=wn(a*8,o*8,4,8,2),h=wn(a*4,o*4,3,4,5),f=Math.sin((a*10+o*3+h*1.2)*Math.PI*2),p=zn(c,l,3),b=.88+(u-.5)*.18+f*.035+(p-.5)*.14;return[b*255,b*242,b*222]}),n=ba(256,(a,o,c,l)=>{let u=wn(a*4,o*4,4,4,3),h=Math.sin((a*24+u*3)*Math.PI*2)*.5+.5,f=Math.abs(a*4%1-.5)>.47?.55:1,p=zn(c,l/6|0,11),b=(.72+h*.16+(p-.5)*.12)*f;return[b*255,b*240,b*222]}),i=ba(256,(a,o,c,l)=>{let u=wn(a*5,o*5,5,5,4),h=wn(a*10,o*4,2,4,8),f=zn(c,l,5),p=.78+(u-.5)*.4+(f-.5)*.1;return h<.3&&(p*=.9),[p*255,p*244,p*228]}),r=ba(128,(a,o,c,l)=>{let u=wn(a*8,o*8,4,8,6),h=zn(c,l,13),f=.7+(u-.5)*.4+(h-.5)*.3;return[f*255,f*240,f*225]});return{plaster:fs(e,!0),plasterBump:fs(e,!1),sand:fs(t,!0,[140,140]),sandBump:fs(t,!1,[140,140]),wood:fs(n,!0),stone:fs(i,!0,[3,1]),stoneBump:fs(i,!1,[3,1]),soil:fs(r,!0,[2,2])}}function gd(){let s=document.createElement("canvas");s.width=s.height=64;let e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,220,150,1)"),t.addColorStop(.25,"rgba(255,170,80,0.55)"),t.addColorStop(1,"rgba(255,140,40,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new mi(s);return n.colorSpace=kt,n}var xa=new L;function Zn(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),c=Math.PI/4;xa.copy(e),xa[n]=0,xa.normalize();let l=.5*a/(a+o),u=1-xa.angleTo(s)/c;return Math.sign(xa[t])===1?u*l:o/(a+o)+l+l*(1-u)}var $o=class extends Cn{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new L,c=new L,l=new L(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,b=new L,y=.5/i;for(let m=0,d=0;m<u.length;m+=3,d+=2)switch(o.fromArray(u,m),c.copy(o),c.x-=Math.sign(c.x)*y,c.y-=Math.sign(c.y)*y,c.z-=Math.sign(c.z)*y,c.normalize(),u[m+0]=l.x*Math.sign(o.x)+c.x*r,u[m+1]=l.y*Math.sign(o.y)+c.y*r,u[m+2]=l.z*Math.sign(o.z)+c.z*r,h[m+0]=c.x,h[m+1]=c.y,h[m+2]=c.z,Math.floor(m/p)){case 0:b.set(1,0,0),f[d+0]=Zn(b,c,"z","y",r,n),f[d+1]=1-Zn(b,c,"y","z",r,t);break;case 1:b.set(-1,0,0),f[d+0]=1-Zn(b,c,"z","y",r,n),f[d+1]=1-Zn(b,c,"y","z",r,t);break;case 2:b.set(0,1,0),f[d+0]=1-Zn(b,c,"x","z",r,e),f[d+1]=Zn(b,c,"z","x",r,n);break;case 3:b.set(0,-1,0),f[d+0]=1-Zn(b,c,"x","z",r,e),f[d+1]=1-Zn(b,c,"z","x",r,n);break;case 4:b.set(0,0,1),f[d+0]=1-Zn(b,c,"x","y",r,e),f[d+1]=1-Zn(b,c,"y","x",r,t);break;case 5:b.set(0,0,-1),f[d+0]=Zn(b,c,"x","y",r,e),f[d+1]=1-Zn(b,c,"y","x",r,t);break}}};var nt=2.6,Jt=3,ds=3,Hi=1.5,rn=24,b_=1337,Dr=(s,e)=>(s%e+e)%e,At=(s,e,t)=>zn(s,e,b_+t),gi=4,tn=24,tc=40;function Ns(s,e){let t=Math.max(Math.abs(s),Math.abs(e)),n=Math.abs(s)+Math.abs(e);return t<=tn&&n<=tc?"city":t<=tn+2&&n<=tc+3?"wall":"out"}var x_=(s,e)=>Math.abs(s)<=1&&Math.abs(e)>tn||Math.abs(e)<=1&&Math.abs(s)>tn;function gn(s,e){let t=Math.max(Math.abs(s),Math.abs(e))/nt,n=Pn(tn+4,tn+18,t);return n<=0?-.02:n*((wn(s*.016+7,e*.016-3,3)-.45)*5.5+(wn(s*.08,e*.08,2)-.5)*.5)-.02*(1-n)}var nc=(s,e)=>Math.abs(s)<=gi&&Math.abs(e)<=gi;function Gi(s,e){if(nc(s,e)||Ns(s,e)!=="city"||Math.max(Math.abs(s),Math.abs(e))>tn-3)return 0;let n=Math.hypot(s,e),i=wn(s*.045+31,e*.045-17,3)*3.2+Math.max(0,-e)*.035-1.1;return Ut(Math.floor(i*Pn(4,16,n)),0,4)}function bd(s,e){return At(s,e,11)<.6}function xd(s,e){return At(s,e,23)<.6}function _d(s,e){return At(s,e,37)<.05}function Vi(s,e){let t=__(s,e);return t.house&&!va(t.house).some(i=>s>=i.i0&&s<=i.i1&&e>=i.j0&&e<=i.j1)?{street:!0,garden:!0}:t}function __(s,e){let t=Ns(s,e);if(t==="out")return{out:!0};if(t==="wall")return x_(s,e)?{street:!0,gate:!0}:{wall:!0};if(nc(s,e))return{street:!0};if(Math.max(Math.abs(s),Math.abs(e))===tn||Math.abs(s)+Math.abs(e)>=tc-1)return{street:!0};let n=Dr(s,Jt)===0,i=Dr(e,Jt)===0,r=Math.floor(s/Jt),a=Math.floor(e/Jt);return n&&i?{street:!0}:n?bd(r,a)?{street:!0}:{house:`${r-1},${a}`}:i?xd(r,a)?{street:!0}:{house:`${r},${a-1}`}:_d(r,a)?{street:!0,garden:!0}:{house:`${r},${a}`}}var yd=(s,e)=>!!Vi(s,e).street,_a=(s,e)=>Vi(s,e).house,ic=["#e6c79c","#ddb07a","#d59c72","#eedfc6","#e7bf8c","#d8a985","#e2c29a","#c98d62"],sc=["#1f3d5c","#9a2f22","#c8902e","#3d5e3a","#2f7f86","#efe5d3","#1f3d5c","#9a2f22"];function ya(s){let[e,t]=s.split(",").map(Number),n=l=>At(e,t,l),i=e*Jt+1,r=t*Jt+1,a=Gi(i,r),o=Math.hypot(i,r),c=1+(n(3)<.55?1:0)+(n(4)<.22?1:0);return o<12&&(c=Math.min(c,2)),{I:e,J:t,lv:a,stories:c,tint:ic[Math.floor(n(5)*ic.length)],accent:sc[Math.floor(n(6)*sc.length)],crown:n(7)<.35?"saw":n(7)<.55?"step":"plain",hollow:n(8)<.5,stairs:c>=1&&n(9)<.45,stoneBase:n(10)<.45,beams:n(12)<.6,r:n}}var bi=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[]}quad(e,t,n,i,r,a,o,c,l){let u=this.p,h=this.n,f=this.u,p=this.c;for(let[b,y]of[[e,l[0]],[t,l[1]],[n,l[2]],[e,l[0]],[n,l[2]],[i,l[3]]])u.push(b[0],b[1],b[2]),h.push(r,a,o),f.push(y[0],y[1]),p.push(c.r,c.g,c.b)}box(e,t,n,i,r,a,o,c=.35,l=0,u=!0){let h=m=>u?.78+.22*Pn(0,1.4,m-t):1,f=m=>({r:o.r*h(m),g:o.g*h(m),b:o.b*h(m)}),p=f(t),b=f(r),y=(m,d,_,x,g,T,M,A,C)=>{let v=this.p,S=this.n,D=this.u,O=this.c;for(let[B,W]of[[m,A[0]],[d,A[1]],[_,A[2]],[m,A[0]],[_,A[2]],[x,A[3]]]){v.push(B[0],B[1],B[2]),S.push(g,T,M),D.push(W[0],W[1]);let V=B[1]<=t+1e-4?p:b;O.push(V.r,V.g,V.b)}};l&1||y([e,r,a],[i,r,a],[i,r,n],[e,r,n],0,1,0,[[e*c,-a*c],[i*c,-a*c],[i*c,-n*c],[e*c,-n*c]]),l&2||y([e,t,a],[i,t,a],[i,r,a],[e,r,a],0,0,1,[[e*c,t*c],[i*c,t*c],[i*c,r*c],[e*c,r*c]]),l&4||y([i,t,n],[e,t,n],[e,r,n],[i,r,n],0,0,-1,[[-i*c,t*c],[-e*c,t*c],[-e*c,r*c],[-i*c,r*c]]),l&8||y([i,t,a],[i,t,n],[i,r,n],[i,r,a],1,0,0,[[-a*c,t*c],[-n*c,t*c],[-n*c,r*c],[-a*c,r*c]]),l&16||y([e,t,n],[e,t,a],[e,r,a],[e,r,n],-1,0,0,[[n*c,t*c],[a*c,t*c],[a*c,r*c],[n*c,r*c]])}tooth(e,t,n,i,r,a,o,c){let l=this.p,u=this.n,h=this.u,f=this.c,p=o?[[e-i/2,t,n-a/2],[e+i/2,t,n-a/2],[e,t+r,n-a/2],[e-i/2,t,n+a/2],[e+i/2,t,n+a/2],[e,t+r,n+a/2]]:[[e-a/2,t,n-i/2],[e-a/2,t,n+i/2],[e-a/2,t+r,n],[e+a/2,t,n-i/2],[e+a/2,t,n+i/2],[e+a/2,t+r,n]],b=(y,m,d)=>{let _=new L(...p[y]),x=new L(...p[m]),g=new L(...p[d]),T=x.clone().sub(_).cross(g.clone().sub(_)).normalize();for(let M of[_,x,g])l.push(M.x,M.y,M.z),u.push(T.x,T.y,T.z),h.push((M.x+M.z)*.35,M.y*.35),f.push(c.r,c.g,c.b)};b(0,2,1),b(3,4,5),b(0,3,5),b(0,5,2),b(1,2,5),b(1,5,4)}cyl(e,t,n,i,r,a,o,c,l=6){let u=new L(e,t,n),h=new L(i,r,a),f=h.clone().sub(u).normalize(),p=Math.abs(f.y)>.9?new L(1,0,0):new L(0,1,0),b=f.clone().cross(p).normalize(),y=f.clone().cross(b).normalize(),m=this.p,d=this.n,_=this.u,x=this.c;for(let g=0;g<l;g++){let T=g/l*Math.PI*2,M=(g+1)/l*Math.PI*2,A=b.clone().multiplyScalar(Math.cos(T)).addScaledVector(y,Math.sin(T)),C=b.clone().multiplyScalar(Math.cos(M)).addScaledVector(y,Math.sin(M)),v=u.clone().addScaledVector(A,o),S=h.clone().addScaledVector(A,o),D=u.clone().addScaledVector(C,o),O=h.clone().addScaledVector(C,o);for(let[B,W,V]of[[v,A,0],[D,C,1],[O,C,1],[v,A,0],[O,C,1],[S,A,0]])m.push(B.x,B.y,B.z),d.push(W.x,W.y,W.z),_.push(V*.3,B===S||B===O?1:0),x.push(c.r,c.g,c.b)}}sheet(e,t,n,i,r,a,o=6,c=4){let l=this.p,u=this.n,h=this.u,f=this.c,p=(b,y)=>{let m=(1-b)*((1-y)*e[0]+y*i[0])+b*((1-y)*t[0]+y*n[0]),d=(1-b)*((1-y)*e[1]+y*i[1])+b*((1-y)*t[1]+y*n[1])-Math.sin(Math.PI*b)*Math.sin(Math.PI*y)*r-Math.sin(Math.PI*b)*r*.5,_=(1-b)*((1-y)*e[2]+y*i[2])+b*((1-y)*t[2]+y*n[2]);return[m,d,_]};for(let b=0;b<o;b++)for(let y=0;y<c;y++){let m=p(b/o,y/c),d=p((b+1)/o,y/c),_=p((b+1)/o,(y+1)/c),x=p(b/o,(y+1)/c);for(let g of[1,-1]){let T=g>0?[m,d,_,m,_,x]:[m,_,d,m,x,_];for(let M of T)l.push(M[0],M[1],M[2]),u.push(0,g,0),h.push(0,0),f.push(a.r,a.g,a.b)}}}mesh(e,t=!0){if(!this.p.length)return null;let n=new Wt;n.setAttribute("position",new xt(this.p,3)),n.setAttribute("normal",new xt(this.n,3)),n.setAttribute("uv",new xt(this.u,2)),n.setAttribute("color",new xt(this.c,3)),e.userData.recomputeNormals&&n.computeVertexNormals(),n.computeBoundingSphere();let i=new lt(n,e);return i.castShadow=t,i.receiveShadow=!0,i}},Be=s=>new Ge(s),Qo=s=>Math.floor((s+nt/2)/nt),rc=(s,e,t)=>s.clone().lerp(e,t);function Ih(s,e,t){let n=s*rn,i=e*rn,r={plaster:new bi,stone:new bi,paving:new bi,earth:new bi,wood:new bi,dark:new bi,cloth:new bi,metal:new bi},a=[],o=[],c=[],l=[],u=[],h=(x,g,T,M,A,C,v)=>{let S={x0:x,y0:g,z0:T,x1:M,y1:A,z1:C,...v};return a.push(S),S},f=x=>x*nt-nt/2,p=x=>x*nt-nt/2,b=new Set,y=7.2;for(let x=i;x<i+rn;x++)for(let g=n;g<n+rn;g++){let T=Vi(g,x),M=f(g),A=p(x),C=M+nt,v=A+nt;if(T.wall){let S=Math.abs(g)===2&&Math.abs(x)>tn||Math.abs(x)===2&&Math.abs(g)>tn,D=S||(Math.abs(g)%8===4||Math.abs(x)%8===4)&&Math.max(Math.abs(g),Math.abs(x))===tn+2&&At(g,x,61)<.6;if(S){let W=x<-tn?"#7ff0ff":x>tn?"#ffb347":g>tn?"#8dff7a":"#ff7ad9";l.push({type:"crystal",x:(M+C)/2,y:y+3.2+.6,z:(A+v)/2,s:.7,color:W})}let O=D?y+3.2:y,B=Be("#d6a878");r.stone.box(M,-1,A,C,1.6,v,Be("#d8b48c"),.45,1,!1),r.plaster.box(M,1.6,A,C,O,v,B,.35,0,!1),h(M,-3,A,C,O,v);for(let[W,V]of[[0,-1],[1,0],[0,1],[-1,0]]){if(Ns(g+W,x+V)!=="out"&&!D||Vi(g+W,x+V).wall&&D)continue;let G=V!==0;for(let H=0;H<3;H++){let re=(H+.5)/3,pe=G?M+nt*re:W>0?C-.2:M+.2,ye=G?V>0?v-.2:A+.2:A+nt*re;r.plaster.tooth(pe,O,ye,nt/3*.9,.6,.4,G,B)}if(At(g,x,62+W+V*3)<.4){let H=O-1.2;G?r.dark.box(M+.9,H,V>0?v:A-.01,M+1.1,H+.6,V>0?v+.01:A,Be("#120c08"),.35,0,!1):r.dark.box(W>0?C:M-.01,H,A+.9,W>0?C+.01:M,H+.6,A+1.1,Be("#120c08"),.35,0,!1)}}continue}T.gate&&(r.plaster.box(M,4.2,A,C,y,v,Be("#d0a070"),.35,0,!1),h(M,4.2,A,C,y,v),(Math.abs(g)===1&&Math.abs(x)>tn||Math.abs(x)===1&&Math.abs(g)>tn)&&l.push({type:"crystal",x:(M+C)/2,y:4.25,z:(A+v)/2,s:.5,hang:!0,color:x<-tn?"#7ff0ff":x>tn?"#ffb347":g>tn?"#8dff7a":"#ff7ad9"}))}let m=!1;for(let x=i;x<i+rn&&!m;x++)for(let g=n;g<n+rn;g++)if(Ns(g,x)==="out"){m=!0;break}if(m){let x=rn,g=r.earth,T=(M,A)=>gn(f(M),p(A));for(let M=0;M<x;M++)for(let A=0;A<x;A++){let C=n+A,v=i+M,S=f(C),D=p(v),O=S+nt,B=D+nt,W=T(C,v),V=T(C+1,v),z=T(C+1,v+1),G=T(C,v+1),H=.93+wn(S*.05,D*.05,2)*.14,re={r:H,g:H*.95,b:H*.88},pe=new L(W-V,nt,W-G).normalize();g.quad([S,G,B],[O,z,B],[O,V,D],[S,W,D],pe.x,pe.y,pe.z,re,[[S*.22,-B*.22],[O*.22,-B*.22],[O*.22,-D*.22],[S*.22,-D*.22]])}for(let M=i/8;M<(i+rn)/8;M++)for(let A=n/8;A<(n+rn)/8;A++){let C=A*8+4,v=M*8+4;if(Math.max(Math.abs(C),Math.abs(v))<tn+9)continue;let S=At(A,M,401),D=f(C)+(At(A,M,402)-.5)*6,O=p(v)+(At(A,M,403)-.5)*6,B=gn(D,O);S<.11?R_(A,M,D,O,r,h,l,t):S<.27?P_(A,M,D,O,r,h,l):S<.4?l.push({type:"rock",x:D,y:B,z:O,s:3+At(A,M,404)*5,seed:A*131+M}):S<.46?I_(D,B,O,r,h,l):S<.7&&l.push({type:"rock",x:D,y:B,z:O,s:.7+At(A,M,405)*1.2,seed:A*17+M*5})}}for(let x=i;x<i+rn;x++)for(let g=n;g<n+rn;g++){let T=Vi(g,x);if(!T.street)continue;let M=Gi(g,x),A=M*Hi,C=f(g),v=p(x),S=C+nt,D=v+nt,O=null;for(let[G,H]of[[0,-1],[1,0],[0,1],[-1,0]])if(yd(g+G,x+H)&&Gi(g+G,x+H)===M+1){O=[G,H];break}let B=rc(Be("#e2c49c"),Be("#d2ad82"),At(g,x,91));r.stone.box(C,A-3,v,S,A,D,Be("#cfae86"),.4,1,!1);let W=nc(g,x)?Math.hypot(g,x)<2.6:At(g,x,92)<.12;if((W?r.paving:r.earth).box(C,A-.02,v,S,A,D,B,W?.5:.22,30,!1),h(C,A-3,v,S,A,D),O){let[G,H]=O,re=6,pe=Hi/re,ye=nt/re;for(let je=0;je<re;je++){let K=A+pe*(je+1),ne=je*ye,ge=nt,ve,ue,qe,Ue;G===1?(ve=C+ne,ue=S,qe=v,Ue=D):G===-1?(ve=C,ue=S-ne,qe=v,Ue=D):H===1?(qe=v+ne,Ue=D,ve=C,ue=S):(qe=v,Ue=D-ne,ve=C,ue=S),r.paving.box(ve,K-pe,qe,ue,K,Ue,rc(B,Be("#bfa07c"),.3),.5,0,!1),h(ve,K-pe,qe,ue,K,Ue,{seat:je===1||je===3})}}T.garden&&Dr(g,Jt)===1&&Dr(x,Jt)===1&&l.push({type:At(g,x,5)<.5?"palm":"fig",x:S,y:A,z:D});let V=Dr(g,Jt)===0,z=Dr(x,Jt)===0;if((V||z)&&!(V&&z)&&!nc(g,x)){let G=V?_a(g-1,x):_a(g,x-1),H=V?_a(g+1,x):_a(g,x+1);if(G&&H){let re=ya(G),pe=ya(H),ye=Math.min(re.lv*Hi+re.stories*ds,pe.lv*Hi+pe.stories*ds),je=At(g,x,77);if(je<.22&&ye-A>3.4){let K=ye-.4,ne=t.clothColors[Math.floor(At(g,x,78)*t.clothColors.length)];V?r.cloth.sheet([C,K,v+.2],[S,K,v+.2],[S,K,D-.2],[C,K,D-.2],.35,Be(ne)):r.cloth.sheet([C+.2,K,v],[C+.2,K,D],[S-.2,K,D],[S-.2,K,v],.35,Be(ne))}else if(je<.42&&ye-A>3.2){let K=Math.min(ye-.6,A+3.4),ne=V?[C,K,v+1]:[C+1,K,v],ge=V?[S,K,v+1]:[C+1,K,D];r.dark.cyl(...ne,...ge,.008,Be("#4a3a2a"),3);for(let ve=0;ve<3;ve++){let ue=.2+ve*.3,qe=Be(t.clothColors[Math.floor(At(g+ve,x,79)*t.clothColors.length)]),Ue=ne[0]+(ge[0]-ne[0])*ue,We=ne[2]+(ge[2]-ne[2])*ue,F=.25+At(g,x+ve,80)*.2,$e=.5+At(g+ve,x+ve,81)*.4;V?r.cloth.sheet([Ue-F,K,We],[Ue+F,K,We],[Ue+F,K-$e,We+.02],[Ue-F,K-$e,We+.02],.02,qe,2,2):r.cloth.sheet([Ue,K,We-F],[Ue,K,We+F],[Ue+.02,K-$e,We+F],[Ue+.02,K-$e,We-F],.02,qe,2,2)}}if(At(g,x,85)<.1&&re.stories>=2&&pe.stories>=2&&re.lv===M&&pe.lv===M){let K=A+2.9,ne=A+ds*2;r.plaster.box(C,K,v,S,ne,D,Be(re.tint),.35,0,!1),r.wood.cyl(V?C:C+.2,K-.08,V?v+.2:v,V?S:C+.2,K-.08,V?v+.2:D,.08,Be("#8a6440")),r.wood.cyl(V?C:S-.2,K-.08,V?D-.2:v,V?S:S-.2,K-.08,V?D-.2:D,.08,Be("#8a6440")),h(C,K,v,S,ne,D)}}}}for(let x=i;x<i+rn;x++)for(let g=n;g<n+rn;g++){let T=_a(g,x);if(!T||b.has(T))continue;b.add(T);let[M,A]=v_(T);M!==s||A!==e||S_(T,r,h,o,c,l,u,t)}let d=(x,g)=>Qo(x)>=n&&Qo(x)<n+rn&&Qo(g)>=i&&Qo(g)<i+rn;d(6.6,-6.6)&&L_(6.6,-6.6,0,r,h,l);for(let[x,g,T]of[[0,-170,16],[175,30,13],[-150,140,18],[-60,-260,22],[260,-120,15]]){if(!d(x,g))continue;let M=gn(x,g);l.push({type:"ring",x,y:M,z:g,r:T}),r.plaster.box(x-T-2.5,M-1,g-2.5,x-T+2.5,M+2.5,g+2.5,Be("#e6d2b0"),.45,0,!1),r.plaster.box(x+T-2.5,M-1,g-2.5,x+T+2.5,M+2.5,g+2.5,Be("#e6d2b0"),.45,0,!1),h(x-T-2.5,M-2,g-2.5,x-T+2.5,M+2.5,g+2.5,{seat:!1}),h(x+T-2.5,M-2,g-2.5,x+T+2.5,M+2.5,g+2.5),l.push({type:"crystal",x,y:M+T*1,z:g,s:1.6,color:"#7ff0ff"})}let _=new Rt;for(let x of Object.keys(r)){let g=r[x].mesh(t.mats[x],x!=="dark");g&&_.add(g)}return{group:_,solids:a,seats:o,doors:c,props:l,specials:u,cx:s,cz:e}}function y_(s){let[e,t]=s.split(",").map(Number),n=[{i0:e*Jt+1,j0:t*Jt+1,i1:e*Jt+2,j1:t*Jt+2,core:!0}];bd(e+1,t)||n.push({i0:e*Jt+3,j0:t*Jt+1,i1:e*Jt+3,j1:t*Jt+2,ext:"x"}),xd(e,t+1)||n.push({i0:e*Jt+1,j0:t*Jt+3,i1:e*Jt+2,j1:t*Jt+3,ext:"z"}),_d(e,t)&&n.shift();let i=[];for(let o of n){if(!(o.i1>=-gi&&o.i0<=gi&&o.j1>=-gi&&o.j0<=gi)){i.push(o);continue}let l=[{...o,i1:Math.min(o.i1,-gi-1)},{...o,i0:Math.max(o.i0,gi+1)},{...o,j1:Math.min(o.j1,-gi-1)},{...o,j0:Math.max(o.j0,gi+1)}].filter(u=>u.i1>=u.i0&&u.j1>=u.j0);l.length&&(l.sort((u,h)=>(h.i1-h.i0+1)*(h.j1-h.j0+1)-(u.i1-u.i0+1)*(u.j1-u.j0+1)),i.push(l[0]))}let r=(o,c)=>Math.max(Math.abs(o),Math.abs(c))<=tn-1&&Math.abs(o)+Math.abs(c)<tc-1&&Ns(o,c)==="city",a=i.filter(o=>r(o.i0,o.j0)&&r(o.i1,o.j1)&&r(o.i0,o.j1)&&r(o.i1,o.j0));return a.length&&!a.some(o=>o.core)&&(a[0].core=!0,delete a[0].ext),a}var ec=new Map;function va(s){let e=ec.get(s);return e||(e=y_(s),ec.set(s,e),ec.size>2e4&&ec.clear()),e}function v_(s){let[e,t]=s.split(",").map(Number);return[Math.floor((e*Jt+1)/rn),Math.floor((t*Jt+1)/rn)]}var M_={"3,-4":"dome","-5,2":"windtower","4,4":"observatory","-4,-5":"redtower","-7,-7":"windtower","7,-6":"redtower"};function S_(s,e,t,n,i,r,a,o){let c=ya(s),l=M_[s];if(l){let x=va(s).find(g=>g.core);if(x){D_(l,x,c,e,t,r);return}}let u=va(s).map(x=>({...x}));if(!u.length)return;let h=c.lv*Hi,f=Be(c.tint),p=.55,b=.3,y=x=>x*nt-nt/2,m=x=>x*nt-nt/2,d=c.r;u.forEach((x,g)=>{let T=c.stories;!x.core&&T>1&&d(40+g)<.5&&(T-=1);let M=!x.core&&c.stairs&&c.stories===1;x.top=h+T*ds+(x.core?0:-.01),x.st=T,x.isStairs=M});let _=u[0].core?u[0].top:h+ds;for(let x of u){let g=y(x.i0),T=y(x.i1)+nt,M=m(x.j0),A=m(x.j1)+nt;if(x.isStairs){w_(x,g,T,M,A,h,_,e,t,f,n);continue}let C=x.top,v=C-p;x.core&&c.hollow&&x.i1-x.i0>=1&&x.j1-x.j0>=1?(e.paving.box(g,h-.4,M,T,h+.03,A,Be("#c9a882"),.5,0,!1),t(g,h-3,M,T,h+.03,A),x.hollowWalls={x0:g,x1:T,z0:M,z1:A,wt:.3}):(e.plaster.box(g,h-1,M,T,v,A,f,.35,0),t(g,h-3,M,T,v,A),c.stoneBase&&e.stone.box(g-.03,h-.2,M-.03,T+.03,h+.7+d(50)*.6,A+.03,Be("#d8b48c"),.45,1,!1));let D=[["n",g,M,T,M+b],["s",g,A-b,T,A],["w",g,M,g+b,A],["e",T-b,M,T,A]];for(let[O,B,W,V,z]of D){let G=u.find(pe=>pe!==x&&E_(x,pe,O));if(G&&G.top>=C-.05)continue;e.plaster.box(B,v-.01,W,V,C,z,rc(f,Be("#fff4e0"),.06),.35,0,!1),t(B,v,W,V,C,z,{seat:!0});let H=O==="n"||O==="s",re=H?V-B:z-W;if(c.crown==="saw"){let pe=Math.max(2,Math.round(re/.55));for(let ye=0;ye<pe;ye++){let je=(ye+.5)/pe,K=H?B+re*je:(B+V)/2,ne=H?(W+z)/2:W+re*je;e.plaster.tooth(K,C,ne,re/pe*.92,.42,b,H,f)}}else if(c.crown==="step"){let pe=Math.max(2,Math.round(re/.9));for(let ye=0;ye<pe;ye++){if(ye%2)continue;let je=ye/pe,K=(ye+1)/pe;H?e.plaster.box(B+re*je,C,W,B+re*K,C+.32,z,f,.35,0,!1):e.plaster.box(B,C,W+re*je,V,C+.32,W+re*K,f,.35,0,!1)}}}for(let O of["n","s","e","w"])T_(x,O,g,T,M,A,h,C,c,e,t,i,a,s,r)}for(let x of u){if(!x.hollowWalls)continue;let{x0:g,x1:T,z0:M,z1:A,wt:C}=x.hollowWalls,v=x.top-p,S=v-.3,D=x.door,O=g+C,B=T-C,W=M+C,V=A-C,z=B-O>=V-W,G=z?B-O:V-W,H=z?V-W:B-O,re=G>=4&&H>=3.2?x.st:1,pe=Me=>Me>=re?v:h+Me*ds,ye=1,je=Math.min(G-1.3,3.6),K=.65,ne=Me=>{let Ze=Me%2?H-2*ye:H-ye,Pe=Ze+ye,I=K,E=K+je;return z?{x0:O+I,x1:O+E,z0:W+Ze,z1:W+Pe}:{x0:O+Ze,x1:O+Pe,z0:W+I,z1:W+E}},ge=Be(c.tint),ve=Be("#c9a882"),ue=Be("#8a6440"),qe=(Me,Ze,Pe,I,E)=>{let Q=[];Pe?Q.push([g,M,T,Pe.z0],[g,Pe.z1,T,A],[g,Pe.z0,Pe.x0,Pe.z1],[Pe.x1,Pe.z0,T,Pe.z1]):Q.push([g,M,T,A]);for(let[de,be,ae,De]of Q)ae-de>.01&&De-be>.01&&(I.box(de,Me,be,ae,Ze,De,E,.45,0,!1),t(de,Me,be,ae,Ze,De))};e.paving.box(g,h-.4,M,T,h+.03,A,ve,.5,0,!1),t(g,h-3,M,T,h+.03,A);for(let Me=1;Me<=re;Me++){let Ze=re>1||Me<re?ne(Me-1):null,Pe=pe(Me),I=Pe-.28;if(Me<re?qe(I,Pe,Ze,e.wood,Be("#9a7650")):qe(I,Pe,re>1?Ze:null,e.plaster,ge),Me===re&&re>1){let E=Ze;e.wood.box(E.x0-.08,Pe,E.z0-.08,E.x1+.08,Pe+.12,E.z0,ue,.35,0,!1),e.wood.box(E.x0-.08,Pe,E.z1,E.x1+.08,Pe+.12,E.z1+.08,ue,.35,0,!1)}}for(let Me=0;Me<re&&re>1;Me++){let Ze=pe(Me),Pe=pe(Me+1),I=ne(Me),E=Math.max(8,Math.round((Pe-Ze)/.25)),Q=Me%2===0;for(let de=0;de<E;de++){let be=de/E,ae=(de+1)/E,De=Ze+(Pe-Ze)*(de+1)/E,_e=Q?be:1-ae,Ie=Q?ae:1-be,Xe,le,Se,Te;z?(Xe=I.x0+(I.x1-I.x0)*_e,le=I.x0+(I.x1-I.x0)*Ie,Se=I.z0,Te=I.z1):(Se=I.z0+(I.z1-I.z0)*_e,Te=I.z0+(I.z1-I.z0)*Ie,Xe=I.x0,le=I.x1),e.plaster.box(Xe,De-.25,Se,le,De,Te,rc(ge,Be("#fff4e0"),.1),.35,0,!1),t(Xe,Ze-.05,Se,le,De,Te)}}let Ue=.95,We=1,F=2,$e=(Me,Ze,Pe)=>{let I=Me==="n"||Me==="s",E=(ae,De,_e,Ie)=>{if(De-ae<.02||Ie-_e<.02)return;let Xe,le,Se,Te;I?(Xe=ae,le=De,Se=Me==="n"?M:A-C,Te=Se+C):(Se=ae,Te=De,Xe=Me==="w"?g:T-C,le=Xe+C),e.plaster.box(Xe,_e,Se,le,Ie,Te,ge,.35,0,_e<h+.1),t(Xe,_e,Se,le,Ie,Te)},Q=(ae,De,_e)=>{if(I){let Xe=Me==="n"?M-.06:A-C;e.wood.box(ae-Ue/2-.1,_e,Xe,ae+Ue/2+.1,_e+.1,Xe+C+.06,ue,.35,0,!1),e.wood.box(ae-Ue/2-.05,De-.06,Xe,ae+Ue/2+.05,De,Xe+C+.06,ue,.35,0,!1)}else{let Xe=Me==="w"?g-.06:T-C;e.wood.box(Xe,_e,ae-Ue/2-.1,Xe+C+.06,_e+.1,ae+Ue/2+.1,ue,.35,0,!1),e.wood.box(Xe,De-.06,ae-Ue/2-.05,Xe+C+.06,De,ae+Ue/2+.05,ue,.35,0,!1)}},de=Pe-Ze,be=Math.max(1,Math.floor(de/2.6));for(let ae=0;ae<re;ae++){let De=ae===0?h-1:pe(ae)-.28,_e=ae+1>=re?S:pe(ae+1)-.28,Ie=[];ae===0&&D&&D.side===Me&&Ie.push({u0:D.u-.6,u1:D.u+.6,y0:h,y1:h+2.25,door:!0});for(let le=0;le<be;le++){let Se=Ze+de*(le+.5)/be;Ie.some(Te=>Se+Ue/2>Te.u0-.3&&Se-Ue/2<Te.u1+.3)||d(300+ae*7+le+Me.charCodeAt(0))<.25||Ie.push({u0:Se-Ue/2,u1:Se+Ue/2,y0:pe(ae)+We,y1:Math.min(pe(ae)+F,_e-.2)})}Ie.sort((le,Se)=>le.u0-Se.u0);let Xe=Ze;for(let le of Ie)E(Xe,le.u0,De,_e),E(le.u0,le.u1,De,le.y0),E(le.u0,le.u1,le.y1,_e),le.door||Q((le.u0+le.u1)/2,le.y0,le.y1),Xe=le.u1;E(Xe,Pe,De,_e)}};$e("n",g,T),$e("s",g,T),$e("w",M+C,A-C),$e("e",M+C,A-C);let yt=z?"zlow":"xlow",J=(O+B)/2,qt=(W+V)/2,it=z?J:O+Math.min(1.2,(H-2*ye)/2),ht=z?W+Math.min(1.2,(H-2*ye)/2):qt;e.cloth.sheet([it-1,h+.05,ht-.6],[it+1,h+.05,ht-.6],[it+1,h+.05,ht+.6],[it-1,h+.05,ht+.6],0,Be(c.accent==="#efe5d3"?"#9a2f22":c.accent),2,2),z?(e.plaster.box(O+.4,h,W,B-.4,h+.42,W+.5,ge,.35,0,!1),t(O+.4,h,W,B-.4,h+.42,W+.5,{seat:!0})):(e.plaster.box(O,h,W+.4,O+.5,h+.42,V-.4,ge,.35,0,!1),t(O,h,W+.4,O+.5,h+.42,V-.4,{seat:!0})),e.wood.box(it-.35,h,ht-.3,it+.35,h+.35,ht+.3,Be("#a07a52"),.5,0,!1),t(it-.35,h,ht-.3,it+.35,h+.35,ht+.3),r.push({type:"lamp",x:it,y:h+.35,z:ht});for(let Me=0;Me<re;Me++){let Ze=pe(Me);[[O+.45,W+.45],[B-.45,W+.45]].forEach(([I,E],Q)=>{Me!==0&&(d(500+Me*3+Q)<.5?(e.wood.box(I-.4,Ze,E-.4,I+.4,Ze+.8,E+.4,Be("#8a6440"),.5,0,!1),t(I-.4,Ze,E-.4,I+.4,Ze+.8,E+.4)):r.push({type:"jar",x:I,y:Ze,z:E},{type:"jar",x:I+(Q?-.5:.5),y:Ze,z:E+.1,s:.7}))}),Me>0&&r.push({type:"lamp",x:J,y:Ze,z:W+.3})}}}function E_(s,e,t){return t==="n"?e.j1===s.j0-1&&e.i0<=s.i1&&e.i1>=s.i0:t==="s"?e.j0===s.j1+1&&e.i0<=s.i1&&e.i1>=s.i0:t==="w"?e.i1===s.i0-1&&e.j0<=s.j1&&e.j1>=s.j0:e.i0===s.i1+1&&e.j0<=s.j1&&e.j1>=s.j0}function w_(s,e,t,n,i,r,a,o,c,l,u){let h=s.ext!=="x",f=h?t-e:i-n,p=a-.55-r,b=Math.max(4,Math.round(p/.25)),y=(f-.6)/b;for(let d=0;d<b;d++){let _=r+p*(d+1)/b,x,g,T,M;h?(x=t-.6-y*(d+1),g=t,T=n+.25,M=i-.25):(T=i-.6-y*(d+1),M=i,x=e+.25,g=t-.25),d===b-1&&(h?x=e:T=n),o.plaster.box(x,r-1,T,g,_,M,l,.35,0),c(x,r-3,T,g,_,M)}let m=14;for(let d=0;d<m;d++){let _=d/m,x=(d+1)/m,g=r+.9+p*Math.min(1,x*1.05);h?o.plaster.box(t-f*x,r-1,i-.25,t-f*_,g,i,l,.35,0):o.plaster.box(t-.25,r-1,i-f*x,t,g,i-f*_,l,.35,0)}h?c(e,r-3,i-.25,t,r+p+.9,i):c(t-.25,r-3,n,t,r+p+.9,i)}function T_(s,e,t,n,i,r,a,o,c,l,u,h,f,p,b){if(s.isStairs)return;let y=[];if(e==="n"||e==="s")for(let g=s.i0;g<=s.i1;g++)y.push([g,e==="n"?s.j0-1:s.j1+1]);else for(let g=s.j0;g<=s.j1;g++)y.push([e==="w"?s.i0-1:s.i1+1,g]);let m={n:[0,0,-1],s:[0,0,1],e:[1,0,0],w:[-1,0,0]}[e],d={n:i,s:r,e:n,w:t}[e],_=e==="n"||e==="s",x=c.r;y.forEach(([g,T],M)=>{if(!Vi(g,T).street)return;let C=Gi(g,T)*Hi,v=_?g*nt:T*nt,S=(_?g:T)*7+M*13+e.charCodeAt(0),D=V=>zn(Math.round(v*10),S,900+V),O=(V,z,G,H,re,pe,ye)=>{let je=v+V[0],K=v+V[1];if(_){let ne=d+m[2]*H,ge=d+m[2]*re;pe.box(je,z,Math.min(ne,ge),K,G,Math.max(ne,ge),ye,.35,0,!1)}else{let ne=d+m[0]*H,ge=d+m[0]*re;pe.box(Math.min(ne,ge),z,je,Math.max(ne,ge),G,K,ye,.35,0,!1)}},B=Be(c.accent),W=Math.abs(C-a)<.05&&!s.door&&(s.core||D(1)<.3)&&D(2)<(s.hollowWalls?1:.65);if(W){s.door={side:e,u:v};let V=D(3)<.5?Be("#efe5d3"):B;if(O([-.74,-.56],a,a+2.28,-.01,.09,l.plaster,V),O([.56,.74],a,a+2.28,-.01,.09,l.plaster,V),O([-.74,.74],a+2.28,a+2.5,-.01,.09,l.plaster,V),s.hollowWalls){h.push({x:_?v:d,z:_?d:v,y:a,rot:Math.atan2(m[0],m[2]),color:B.getHexString(),open:!0,side:e,hollow:!0});let z=B.clone().lerp(Be("#7a5a3a"),.2);if(_){let G=d-m[2]*.32,H=d-m[2]*1.4;l.wood.box(v-.66,a,Math.min(G,H),v-.6,a+2.2,Math.max(G,H),z,.35,0,!1)}else{let G=d-m[0]*.32,H=d-m[0]*1.4;l.wood.box(Math.min(G,H),a,v-.66,Math.max(G,H),a+2.2,v-.6,z,.35,0,!1)}}else{let z=B.clone().lerp(Be("#7a5a3a"),D(8)<.3?.7:.15);O([-.555,.555],a,a+2.28,-.03,.03,l.wood,z);for(let G of[.45,1.75])O([-.54,.54],a+G,a+G+.06,.03,.045,l.dark,Be("#2a2420"));for(let G=0;G<3;G++)for(let H=0;H<4;H++)O([-.35+G*.35-.025,-.35+G*.35+.025],a+.75+H*.28,a+.8+H*.28,.03,.05,l.dark,Be("#2a2420"))}if(D(9)<.18){let z=a+2,G=v-1;b.push({type:"crystal",x:_?G:d+m[0]*.18,y:z,z:_?d+m[2]*.18:G,s:.22}),O([-1.08,-.92],z-.15,z,0,.22,l.metal,Be("#b87333"))}if(D(4)<.45){O([.85,1.75],a,a+.45,0,.45,l.plaster,Be(c.tint));let z=v+.85,G=v+1.75;_?u(z,a,Math.min(d,d+m[2]*.45),G,a+.45,Math.max(d,d+m[2]*.45),{seat:!0}):u(Math.min(d,d+m[0]*.45),a,z,Math.max(d,d+m[0]*.45),a+.45,G,{seat:!0})}if(D(5)<.35){let z=a+2.65,G=1.1,H=Be(["#9a2f22","#1f3d5c","#c8902e","#efe5d3","#3d5e3a"][Math.floor(D(6)*5)]);_?l.cloth.sheet([v-.9,z+.25,d],[v+.9,z+.25,d],[v+.9,z-.15,d+m[2]*G],[v-.9,z-.15,d+m[2]*G],.06,H,4,2):l.cloth.sheet([d,z+.25,v-.9],[d,z+.25,v+.9],[d+m[0]*G,z-.15,v+.9],[d+m[0]*G,z-.15,v-.9],.06,H,4,2)}}else!s.hollowWalls&&a+.5>C-.05&&D(7)<.35&&O([-.22,.22],a+1.3,a+1.85,-.01,.006,l.dark,Be("#120c08"));for(let V=1;V<=s.st;V++){let z=a+V*ds;if(z>o-.2)break;if(D(10+V)<.75){let G=D(20+V)<.5?.38:.55,H=.75,re=z-ds+1.35+(V>1,0);if((V>1||!W)&&!s.hollowWalls){let pe=D(30+V)<.4?B:Be("#efe5d3");if(O([-G/2-.09,-G/2],re-.09,re+H+.09,-.01,.06,l.plaster,pe),O([G/2,G/2+.09],re-.09,re+H+.09,-.01,.06,l.plaster,pe),O([-G/2,G/2],re+H,re+H+.09,-.01,.06,l.plaster,pe),O([-G/2,G/2],re-.09,re,-.01,.06,l.plaster,pe),O([-G/2,G/2],re,re+H,-.01,.005,l.dark,Be("#120c08")),D(40+V)<.5){for(let ye=1;ye<4;ye++)O([-G/2+G*ye/4-.015,-G/2+G*ye/4+.015],re,re+H,.005,.04,l.wood,Be("#7a5a3a"));for(let ye=1;ye<4;ye++){let je=re+H*ye/4;O([-G/2,G/2],je-.015,je+.015,.005,.04,l.wood,Be("#7a5a3a"))}}else D(50+V)<.6&&(O([-G/2-.3,-G/2-.02],re,re+H,.04,.08,l.wood,B),O([G/2+.02,G/2+.3],re,re+H,.04,.08,l.wood,B));O([-G/2-.12,G/2+.12],re-.12,re-.06,0,.14,l.wood,Be("#8a6440"))}}if(c.beams)for(let G of[-.6,.2,.9]){if(D(60+V+G*10)<.55)continue;let H=z-.35-(V===s.st?A_(o,z):0),re=v+G;_?l.wood.cyl(re,H,d-m[2]*.1,re,H-.03,d+m[2]*.5,.06,Be("#8a6a48"),5):l.wood.cyl(d-m[0]*.1,H,re,d+m[0]*.5,H-.03,re,.06,Be("#8a6a48"),5)}}if(D(70)<.5){let V=o-.62;_?l.wood.cyl(v+.5,V,d,v+.5,V-.08,d+m[2]*.6,.07,Be("#8a6a48"),5):l.wood.cyl(d,V,v+.5,d+m[0]*.6,V-.08,v+.5,.07,Be("#8a6a48"),5)}if(c.crown==="saw"&&D(71)<.6)for(let V of[-.45,0,.45]){let z=o-.42;O([V-.09,V+.09],z,z+.2,0,.01,l.dark,Be("#120c08"))}})}var A_=()=>0;function R_(s,e,t,n,i,r,a,o){let c=3+Math.floor(At(s,e,410)*4),l=[];for(let u=0;u<c;u++){let h=At(s,e,420+u)*Math.PI*2,f=4+At(s,e,430+u)*5,p=3+Math.round(At(s,e,440+u)*2),b=3+Math.round(At(s,e,450+u)*2),y=Math.round(t+Math.cos(h)*f-p/2),m=Math.round(n+Math.sin(h)*f-b/2);if(l.some(g=>y<g[2]+1&&y+p>g[0]-1&&m<g[3]+1&&m+b>g[1]-1))continue;l.push([y,m,y+p,m+b]);let d=Math.min(gn(y,m),gn(y+p,m),gn(y,m+b),gn(y+p,m+b),gn(y+p/2,m+b/2)),_=Be(ic[Math.floor(At(s,e,460+u)*ic.length)]),x=Be(sc[Math.floor(At(s,e,470+u)*sc.length)]);C_(i,r,a,y,m,y+p,m+b,d,2.8+At(s,e,480+u)*.6,At(s,e,490+u)<.6,Math.floor(At(s,e,495+u)*4),_,x)}a.push({type:"palm",x:t,y:gn(t,n),z:n})}function C_(s,e,t,n,i,r,a,o,c,l,u,h,f){let y=o+c,m=(n+r)/2,d=(i+a)/2,_=u<2?m:d,x=u<2,g=u===0?i:u===1?a:u===2?n:r,T=u===0?-1:u===1?1:u===2?-1:1;if(!l)s.plaster.box(n,o-1.5,i,r,y-.45,a,h,.35,0),e(n,o-3,i,r,y-.45,a);else{s.paving.box(n,o-.5,i,r,o+.03,a,Be("#c9a882"),.5,0,!1),e(n,o-3,i,r,o+.03,a),s.plaster.box(n,y-.45-.3,i,r,y-.45,a,h,.35,0,!1),e(n,y-.45-.3,i,r,y-.45,a);let C=(v,S,D)=>{let O=v<2,B=(W,V,z,G)=>{let H,re,pe,ye;O?(H=W,re=V,pe=v===0?i:a-.3,ye=pe+.3):(pe=W,ye=V,H=v===2?n:r-.3,re=H+.3),s.plaster.box(H,z,pe,re,G,ye,h,.35,0,z<o+.1),e(H,z,pe,re,G,ye)};v===u?(B(S,_-.6,o-1.5,y-.45-.3),B(_+.6,D,o-1.5,y-.45-.3),B(_-.6,_+.6,o+2.25,y-.45-.3)):B(S,D,o-1.5,y-.45-.3)};C(0,n,r),C(1,n,r),C(2,i+.3,a-.3),C(3,i+.3,a-.3),s.cloth.sheet([m-.9,o+.05,d-.6],[m+.9,o+.05,d-.6],[m+.9,o+.05,d+.6],[m-.9,o+.05,d+.6],0,f,2,2),t.push({type:"jar",x:r-.7,y:o,z:a-.7})}for(let[C,v,S,D]of[[n,i,r,i+.25],[n,a-.25,r,a],[n,i,n+.25,a],[r-.25,i,r,a]])s.plaster.box(C,y-.45-.01,v,S,y,D,h,.35,0,!1),e(C,y-.45,v,S,y,D,{seat:!0});let M=(C,v,S,D,O,B,W,V)=>{if(x){let z=g+T*O,G=g+T*B;W.box(_+C,S,Math.min(z,G),_+v,D,Math.max(z,G),V,.35,0,!1)}else{let z=g+T*O,G=g+T*B;W.box(Math.min(z,G),S,_+C,Math.max(z,G),D,_+v,V,.35,0,!1)}};M(-.74,-.56,o,o+2.28,-.01,.09,s.plaster,Be("#efe5d3")),M(.56,.74,o,o+2.28,-.01,.09,s.plaster,Be("#efe5d3")),M(-.74,.74,o+2.28,o+2.48,-.01,.09,s.plaster,Be("#efe5d3")),l||M(-.555,.555,o,o+2.28,-.03,.03,s.wood,f.clone().lerp(Be("#7a5a3a"),.2));let A=(u<2?r-n:a-i)>3.5?1.2:0;A&&M(A-.22,A+.22,o+1.3,o+1.85,-.01,.005,s.dark,Be("#120c08"))}function P_(s,e,t,n,i,r,a){let o=Be("#eadbc0"),c=4+Math.floor(At(s,e,510)*6),l=At(s,e,511)<.5;for(let u=0;u<c;u++){let h=t+(l?(u-c/2)*2.6:(At(s,e,520+u)-.5)*.6),f=n+(l?(At(s,e,520+u)-.5)*.6:(u-c/2)*2.6),p=gn(h,f)-.3,b=At(s,e,530+u);if(b<.25){let m=At(s,e,540+u)*Math.PI,d=3+b*4;i.plaster.cyl(h,p+.65,f,h+Math.cos(m)*d,p+.6,f+Math.sin(m)*d,.35,o,8),r(Math.min(h,h+Math.cos(m)*d)-.3,p,Math.min(f,f+Math.sin(m)*d)-.3,Math.max(h,h+Math.cos(m)*d)+.3,p+.95,Math.max(f,f+Math.sin(m)*d)+.3);continue}let y=1.5+b*5;i.plaster.box(h-.55,p,f-.55,h+.55,p+.6,f+.55,o,.45,0,!1),i.plaster.cyl(h,p+.6,f,h,p+y,f,.36,o,10),b>.6&&i.plaster.box(h-.55,p+y,f-.55,h+.55,p+y+.35,f+.55,o,.45,0,!1),r(h-.5,p-1,f-.5,h+.5,p+y+(b>.6?.35:0),f+.5,{seat:y<2.2})}if(At(s,e,560)<.5){let u=t+5,h=n+4,f=gn(u,h)-.3;for(let p of[-1.6,1.6])i.plaster.box(u+p-.45,f,h-.45,u+p+.45,f+4.6,h+.45,o,.45,0,!1),r(u+p-.45,f-1,h-.45,u+p+.45,f+4.6,h+.45);i.plaster.box(u-2.4,f+4.6,h-.55,u+2.4,f+5.4,h+.55,o,.45,0,!1),r(u-2.4,f+4.6,h-.55,u+2.4,f+5.4,h+.55),a.push({type:"crystal",x:u,y:f+4.55,z:h,s:.35,hang:!0})}else{let u=t-4,h=n+5,f=gn(u,h)-.3;for(let p=0;p<6;p++){let b=.8+At(s,e,570+p)*2.6;i.plaster.box(u+p*1.1,f,h,u+p*1.1+1.1,f+b,h+.7,o,.45,0,!1),r(u+p*1.1,f-1,h,u+p*1.1+1.1,f+b,h+.7,{seat:b<.9})}}}function I_(s,e,t,n,i,r){let a=Be("#b87333");n.plaster.box(s-1.2,e-.5,t-1.2,s+1.2,e+.6,t+1.2,Be("#e6d2b0"),.45,0,!1),i(s-1.2,e-1,t-1.2,s+1.2,e+.6,t+1.2,{seat:!0}),n.metal.box(s-.4,e+.6,t-.4,s+.4,e+6,t+.4,a,.5,0,!1);for(let o of[1.6,3.2,4.8])n.metal.box(s-.5,e+o,t-.5,s+.5,e+o+.18,t+.5,Be("#8a5a2a"),.5,0,!1);i(s-.45,e,t-.45,s+.45,e+6,t+.45),r.push({type:"crystal",x:s,y:e+6,z:t,s:.8})}function vd(s,e){if(!Vi(s,e).street)return null;let n=Gi(s,e);for(let[i,r]of[[0,-1],[1,0],[0,1],[-1,0]])if(yd(s+i,e+r)&&Gi(s+i,e+r)===n+1)return[i,r];return null}function L_(s,e,t,n,i,r){let a=Be("#e8cfa6"),o=Be("#d9b484"),c=27,l=(u,h,f,p)=>n.plaster.box(s-u,t+h,e-u,s+u,t+f,e+u,p,.35,0,h===0);l(1.9,-1,3,a),l(1.7,3,17,a);for(let u of[6,10.5,14.5])n.dark.box(s-.25,t+u,e+1.69,s+.25,t+u+1.1,e+1.72,Be("#120c08"),.35,0,!1),n.dark.box(s+1.69,t+u,e-.25,s+1.72,t+u+1.1,e+.25,Be("#120c08"),.35,0,!1);l(2.3,17,17.6,o);for(let[u,h,f]of[[0,-2.15,!0],[0,2.15,!0],[-2.15,0,!1],[2.15,0,!1]])for(let p=-3;p<=3;p++)n.plaster.tooth(s+(f?p*.62:u),t+17.6,e+(f?h:p*.62),.55,.55,.3,f,o);l(1.25,17.6,23,a);for(let u of[19.2])for(let[h,f]of[[0,1.24],[0,-1.24],[1.24,0],[-1.24,0]])n.dark.box(s+h-(f?.3:.02),t+u,e+f-(h?.3:.02),s+h+(f?.3:.02),t+u+1.6,e+f+(h?.3:.02),Be("#120c08"),.35,0,!1);l(1.6,23,23.4,o),r.push({type:"dome",x:s,y:t+23.4,z:e,r:1.3,color:"#3a9a92"}),r.push({type:"crystal",x:s,y:t+24.9,z:e,s:.55,color:"#7ff0ff"}),i(s-1.9,t-2,e-1.9,s+1.9,t+3,e+1.9),i(s-1.7,t+3,e-1.7,s+1.7,t+17,e+1.7),i(s-2.3,t+17,e-2.3,s+2.3,t+17.6,e+2.3),i(s-1.25,t+17.6,e-1.25,s+1.25,t+23.4,e+1.25)}function D_(s,e,t,n,i,r){let a=m=>m*nt-nt/2,o=m=>m*nt-nt/2,c=a(e.i0),l=a(e.i1)+nt,u=o(e.j0),h=o(e.j1)+nt,f=(c+l)/2,p=(u+h)/2,b=t.lv*Hi,y=(m,d,_,x,g,T,M,A=n.plaster)=>{A.box(m,b+g,d,_,b+T,x,M,.35,0,g<=0),i(m,b+g-(g<=0?2:0),d,_,b+T,x)};if(s==="dome"){let m=Be("#efe2c8");y(c,u,l,h,-1,7.5,m);for(let[d,_]of[[c,u],[l-.6,u],[c,h-.6],[l-.6,h-.6]])y(d,_,d+.6,_+.6,7.5,9.6,m);n.plaster.box(c+.3,b+7.5,u+.3,l-.3,b+8.4,h-.3,Be("#d8c3a0"),.35,0,!1),r.push({type:"dome",x:f,y:b+8.4,z:p,r:1.95,color:"#2f8f8a"}),r.push({type:"crystal",x:f,y:b+10.6,z:p,s:.4,color:"#8dff7a"});for(let[d,_]of[[0,1],[0,-1],[1,0],[-1,0]])n.dark.box(f+d*2.01-(_?.35:.01),b+4.5,p+_*2.01-(d?.35:.01),f+d*2.01+(_?.35:.01),b+6.3,p+_*2.01+(d?.35:.01),Be("#120c08"),.35,0,!1)}else if(s==="windtower"){let m=Be("#d9a46c"),d=1.9,_=19;n.plaster.cyl(f,b-1,p,f,b+_,p,d,m,18),i(f-d*.8,b-2,p-d*.8,f+d*.8,b+_,p+d*.8);for(let x of[5,10,15])n.metal.cyl(f,b+x,p,f,b+x+.25,p,d+.06,Be("#1f3d5c"),18);for(let x=0;x<14;x++){let g=x/14*Math.PI*2;n.plaster.box(f+Math.cos(g)*d-.22,b+_,p+Math.sin(g)*d-.22,f+Math.cos(g)*d+.22,b+_+.7,p+Math.sin(g)*d+.22,m,.35,0,!1)}for(let x=0;x<8;x++){let g=x/8*Math.PI*2,T=7+x%3*4;n.dark.box(f+Math.cos(g)*d-.15,b+T,p+Math.sin(g)*d-.15,f+Math.cos(g)*d+.15,b+T+.9,p+Math.sin(g)*d+.15,Be("#120c08"),.35,0,!1)}r.push({type:"crystal",x:f,y:b+_+.6,z:p,s:.6,color:"#ff7ad9"})}else if(s==="observatory"){let m=Be("#e2c29a");y(c+.4,u+.4,l-.4,h-.4,-1,13,m),n.metal.box(c+.2,b+12.6,u+.2,l-.2,b+13.1,h-.2,Be("#b87333"),.5,0,!1),r.push({type:"rings",x:f,y:b+16,z:p,r:2.6}),r.push({type:"crystal",x:f,y:b+15.2,z:p,s:.75,color:"#ffb347"})}else{let m=Be("#b8553a"),d=Be("#efe5d3");y(f-1.8,p-1.8,f+1.8,p+1.8,-1,21,m);for(let _ of[6,12,18])n.plaster.box(f-1.85,b+_,p-1.85,f+1.85,b+_+.35,p+1.85,d,.35,0,!1);for(let[_,x,g]of[[0,-1.7,!0],[0,1.7,!0],[-1.7,0,!1],[1.7,0,!1]])for(let T=-2;T<=2;T++)n.plaster.tooth(f+(g?T*.7:_),b+21,p+(g?x:T*.7),.62,.7,.3,g,m);n.cloth.sheet([f-.7,b+17,p+1.82],[f+.7,b+17,p+1.82],[f+.7,b+10,p+1.9],[f-.7,b+10,p+1.9],.05,Be("#1f3d5c"),2,6),n.cloth.sheet([f+1.82,b+17,p-.7],[f+1.82,b+17,p+.7],[f+1.9,b+10,p+.7],[f+1.9,b+10,p-.7],.05,Be("#1f3d5c"),2,6),r.push({type:"crystal",x:f,y:b+21.4,z:p,s:.6,color:"#7ff0ff"})}}var an=(s,e)=>new at(s,e),Lh=()=>0;function N_(s,e){let t=s.attributes.position,n=s.attributes.normal,i=new Float32Array(t.count*2);for(let r=0;r<t.count;r++){let a=Math.abs(n.getX(r)),o=Math.abs(n.getY(r)),c=Math.abs(n.getZ(r)),l,u;o>=a&&o>=c?(l=t.getX(r),u=t.getZ(r)):a>=c?(l=t.getZ(r),u=t.getY(r)):(l=t.getX(r),u=t.getY(r)),i[r*2]=l*e,i[r*2+1]=u*e}s.setAttribute("uv",new jt(i,2))}function U_(s,e,t=.7){let n=s.attributes.position,i=new Float32Array(n.count*3);for(let r=0;r<n.count;r++){let a=n.getY(r)+e/2,o=t+(1-t)*Pn(0,1.2,a);i[r*3]=o,i[r*3+1]=o*.965,i[r*3+2]=o*.93}s.setAttribute("color",new jt(i,3))}function Zt(s,e,t=!0,n=!0){let i=new lt(s,e);return i.castShadow=t,i.receiveShadow=n,i}function Md(s,e,t,n){let i=[],r=[],a=[],o=[],c=zi(7),l=(N,U,k,Y=2.4)=>i.push({x0:N-k,x1:N+k,z0:U-k,z1:U+k,y0:-1,y1:Y}),u=()=>{},h=[],p=["#ecccA4","#e2bb90","#f0d8b4","#dcae84","#eed2ac","#f2e7d3"].map(N=>new et({color:N,map:e.plaster,bumpMap:e.plasterBump,bumpScale:.9,roughness:.97,vertexColors:!0})),b=new zt({color:"#150d08"}),y=(N="#8a6440")=>new et({color:N,map:e.wood,roughness:.85}),m=y(),d=new et({color:"#c8a684",map:e.stone,bumpMap:e.stoneBump,bumpScale:2,roughness:.95}),_=new et({color:"#b2643b",roughness:.9});function x(N,U,k,Y,oe=.45,xe=.7){let fe=new $o(N,U,k,3,Math.min(oe,N/2-.02,U/2-.02,k/2-.02));N_(fe,.32),U_(fe,U,xe);let ce=Zt(fe,Y);return ce.position.y=U/2,ce}i.push({x0:-1.36,x1:1.36,z0:-1.36,z1:1.36,y0:-1,y1:.96,seat:!0});let g=(()=>{let N=new Rt;s.add(N);let U=[an(1.32,0),an(1.36,.12),an(1.3,.86),an(1.2,.96),an(.96,.96),an(.93,.86),an(.93,-.6)],k=Zt(new Tr(U,32),d);N.add(k),r.push(k);let Y=Zt(new Ui(.93,28),new et({color:"#8a6a4c",roughness:1}),!1,!0);Y.rotation.x=-Math.PI/2,Y.position.y=-.55,N.add(Y);let oe=new et({color:"#1f5566",roughness:.08,metalness:.2,emissive:"#0a2a33",emissiveIntensity:.4}),xe=Zt(new Ui(.93,28),oe,!1,!0);xe.rotation.x=-Math.PI/2,xe.position.y=-.6,xe.visible=!1,N.add(xe);let fe=()=>Zt(new Cn(.17,1.95,.17),m),ce={pl:fe(),pr:fe(),bar:Zt(new Qt(.07,.07,2.5,8),m),pul:Zt(new Oi(.17,.045,6,16),m),bucket:Zt(new Qt(.19,.15,.32,14),y("#6b4528"))},Ae=Zt(new Qt(.014,.014,1,5),new et({color:"#b89a6a"}));Ae.geometry.translate(0,-.5,0),Ae.position.set(0,2.55,0),N.add(Ae);let Qe=(pt,St,Vt)=>new $t().setFromEuler(new Un(pt,St,Vt,"YXZ")),_t={pl:[{p:new L(-1.9,.09,.9),q:Qe(0,.5,Math.PI/2)},{p:new L(-1.07,1.92,0),q:Qe(0,0,0)}],pr:[{p:new L(1.5,.09,-1.8),q:Qe(0,-.8,Math.PI/2)},{p:new L(1.07,1.92,0),q:Qe(0,0,0)}],bar:[{p:new L(.4,.08,2),q:Qe(0,.9,Math.PI/2)},{p:new L(0,2.82,0),q:Qe(0,0,Math.PI/2)}],pul:[{p:new L(-.9,.05,1.8),q:Qe(Math.PI/2,0,0)},{p:new L(0,2.62,0),q:Qe(0,Math.PI/2,0)}],bucket:[{p:new L(1.75,.18,1.2),q:Qe(Math.PI/2,.4,0)},{p:new L(0,1.45,0),q:Qe(0,0,0)}]};for(let pt in ce)N.add(ce[pt]);return{g:N,set:pt=>{for(let St in ce){let[Vt,P]=_t[St],se=Ut(pt*1.25-{pl:0,pr:.08,bar:.16,pul:.22,bucket:.25}[St],0,1),ee=Jo(se);ce[St].position.lerpVectors(Vt.p,P.p,ee),ce[St].quaternion.slerpQuaternions(Vt.q,P.q,Ut(ee,0,1))}Ae.visible=pt>=1,Ae.scale.y=1.12-0},water:xe,waterMat:oe,setBucketDepth:pt=>{ce.bucket.position.y=1.45-pt,Ae.scale.y=Math.max(.05,2.55-(1.45-pt)-.16)}}})(),T=(()=>{let N=new Rt;N.position.set(-6.5,0,7),N.rotation.y=.35,s.add(N);let U=new et({color:"#8a6446",map:e.soil,roughness:1}),k=x(4.4,.16,3.2,U,.08,1);k.castShadow=!1,N.add(k);for(let ce=0;ce<4;ce++){let Ae=x(4,.12,.32,U,.06,1);Ae.position.set(0,.16,-1.1+ce*.73),N.add(Ae)}let Y=[];for(let ce=0;ce<18;ce++){let Ae=ce/18*Math.PI*2,Qe=Zt(new Uo(.16+c()*.08,0),d);Qe.position.set(Math.cos(Ae)*2.45,.08,Math.sin(Ae)*1.8),Y.push(Qe),N.add(Qe)}let oe=new et({color:"#8f7c4a",roughness:.9}),xe=[];for(let ce=0;ce<4;ce++)for(let Ae=0;Ae<4;Ae++){let Qe=new Rt;for(let _t=0;_t<4;_t++){let ut=Zt(new oi(.16,6,4),oe,!0,!1);ut.scale.set(.35,1,.9),ut.position.set(Math.cos(_t*1.6)*.1,.18,Math.sin(_t*1.6)*.1),ut.rotation.set(Math.sin(_t*1.6)*.6,_t*1.6,Math.cos(_t*1.6)*.6),Qe.add(ut)}Qe.position.set(-1.5+Ae*1+(c()-.5)*.15,.2,-1.1+ce*.73),Qe.scale.setScalar(.3),xe.push(Qe),N.add(Qe)}return{g:N,setGrowth:(ce,Ae)=>{xe.forEach((Qe,_t)=>Qe.scale.setScalar(en(.3,.95+_t%3*.12,Ut(ce*1.3-_t%5*.06,0,1)))),oe.color.set("#8f7c4a").lerp(new Ge("#4e7a2a"),ce),U.color.set("#8a6446").lerp(new Ge("#4f3423"),Ae)},pos:new L(-6.5,0,7)}})(),M=gd(),C=[[-7.6,-6.2],[7.8,-1.6],[-2.4,7.6]].map(([N,U])=>{let k=new Rt;k.position.set(N,Lh(N,U),U),s.add(k);let Y=x(.5,1.25,.5,p[0],.12,.75);k.add(Y);let oe=[an(.001,0),an(.12,.02),an(.14,.07),an(.09,.11),an(.03,.12)],xe=Zt(new Tr(oe,12),_);xe.position.y=1.25,xe.scale.set(1,1,1.4),k.add(xe);let fe=new lt(new No(.045,.16,8),new zt({color:"#ffd08a"}));fe.position.set(0,1.45,.12),k.add(fe);let ce=new Ao(new ua({map:M,transparent:!0,depthWrite:!1,blending:Pi,opacity:0}));ce.position.copy(fe.position),ce.scale.setScalar(1.4),k.add(ce);let Ae=new Ir("#ffad5c",0,14,1.6);return Ae.position.set(0,1.6,.2),k.add(Ae),l(N,U,.4),{g:k,flame:fe,halo:ce,light:Ae,pos:new L(N,0,U)}}),v=[];function S(N,U,k){let Y=zi(k),oe=new Rt;oe.position.set(N,Lh(N,U),U),s.add(oe);let xe=new et({color:"#7c6a58",roughness:1}),fe=Zt(new Qt(.16,.26,1.6,8),xe);fe.position.y=.8,fe.rotation.z=.12;let ce=Zt(new Qt(.1,.15,1.3,7),xe);ce.position.set(-.25,1.95,.1),ce.rotation.z=.35;let Ae=Zt(new Qt(.08,.13,1.2,7),xe);Ae.position.set(.3,1.9,-.1),Ae.rotation.z=-.5,oe.add(fe,ce,Ae);let Qe=new et({color:"#5f7d39",roughness:.9,flatShading:!0});[[0,2.7,0,1.25],[-.9,2.4,.3,.9],[.95,2.45,-.2,.95],[.2,2.35,.9,.85],[-.2,2.5,-.9,.9]].forEach(([Ft,pt,St,Vt])=>{let P=Zt(new Ar(Vt,1),Qe);P.position.set(Ft,pt,St),P.scale.y=.72,oe.add(P)});let ut=new et({color:"#5a2a49",roughness:.6});for(let Ft=0;Ft<7;Ft++){let pt=Y()*Math.PI*2,St=1.15+Y()*.35,Vt=new L(Math.cos(pt)*St,1.85+Y()*.35,Math.sin(pt)*St),P=Zt(new oi(.085,10,8),ut);P.scale.y=1.2,P.position.copy(Vt),oe.add(P),v.push({kind:"fig",mesh:P,home:Vt.clone(),world:Vt.clone().add(oe.position),picked:0})}l(N,U,.4)}function D(N=2.3){let k=new as(N,.62,12,2),Y=k.attributes.position;for(let oe=0;oe<Y.count;oe++){let xe=Y.getX(oe)+N/2,fe=Y.getY(oe),ce=xe/N,Ae=Math.sin(Math.min(1,ce*1.15)*Math.PI)*.9+.1;Y.setXYZ(oe,xe,-ce*ce*1.15+Math.abs(fe)*.35*Ae,fe*Ae)}return k.computeVertexNormals(),k}let O=new et({color:"#6c8a3c",roughness:.85,side:dn});function B(N,U,k,Y,oe,xe){let fe=zi(oe),ce=new Rt;ce.position.set(N,Lh(N,U)-.05,U),ce.rotation.y=fe()*Math.PI*2,s.add(ce);let Ae=new Qt(.15,.24,k,10,14),Qe=Ae.attributes.position,_t=new Float32Array(Qe.count*3);for(let P=0;P<Qe.count;P++){let se=Qe.getY(P)+k/2,ee=se/k;Qe.setX(P,Qe.getX(P)+Y*ee*ee);let ie=.8+.2*(Math.floor(se*3.2)%2);_t[P*3]=ie,_t[P*3+1]=ie,_t[P*3+2]=ie}Ae.setAttribute("color",new jt(_t,3)),Ae.computeVertexNormals();let ut=Zt(Ae,new et({color:"#8b6d4d",roughness:1,vertexColors:!0}));ut.position.y=k/2,ce.add(ut);let Ft=new Rt;Ft.position.set(Y,k,0),ce.add(Ft);let pt=D(2.3),St=11,Vt=[];for(let P=0;P<St;P++){let se=Zt(pt,O);se.rotation.y=P/St*Math.PI*2+fe()*.3,se.rotation.z=.35-fe()*.45+P%2*.25,Ft.add(se),Vt.push(se)}if(o.push((P,se)=>Vt.forEach((ee,ie)=>ee.rotation.x=Math.sin(se*1.3+ie+oe)*.05)),xe){let P=new et({color:"#b5601f",roughness:.55});for(let se=0;se<2;se++){let ee=new Rt,ie=se*Math.PI+.6,Ee=new L(Y+Math.cos(ie)*.32,k-.45,Math.sin(ie)*.32);ee.position.copy(Ee);for(let rt=0;rt<14;rt++){let w=Zt(new oi(.06,7,5),P);w.scale.y=1.4,w.position.set((fe()-.5)*.28,-fe()*.45,(fe()-.5)*.28),ee.add(w)}ce.add(ee);let Re=Ee.clone().applyAxisAngle(new L(0,1,0),ce.rotation.y).add(ce.position);v.push({kind:"dates",mesh:ee,home:Ee.clone(),world:Re,picked:0})}}l(N,U,.35)}S(6.8,4.6,3),B(-7.2,-4.2,3,.35,11,!0),B(6.5,-6.8,2.9,-.3,13,!0),B(-7.5,2.4,6.5,.8,17,!1),B(7.6,7.4,6.2,-.7,23,!1);let W=new Map,V=new Map,z=(N,U)=>N*73856093^U*19349663,G=N=>Math.floor((N+nt/2)/nt);function H(N,U){N.tag=U;for(let k=G(N.x0+.001);k<=G(N.x1-.001);k++)for(let Y=G(N.z0+.001);Y<=G(N.z1-.001);Y++){let oe=z(k,Y),xe=V.get(oe);xe||V.set(oe,xe=[]),xe.push(N)}}i.forEach(N=>H(N,"static"));function re(N,U){for(let k of U.solids)for(let Y=G(k.x0+.001);Y<=G(k.x1-.001);Y++)for(let oe=G(k.z0+.001);oe<=G(k.z1-.001);oe++){let xe=z(Y,oe),fe=V.get(xe);if(fe){let ce=fe.filter(Ae=>Ae.tag!==N);ce.length?V.set(xe,ce):V.delete(xe)}}}function pe(N){let U=new Set(N);for(let k of N)for(let Y=G(k.x0+.001);Y<=G(k.x1-.001);Y++)for(let oe=G(k.z0+.001);oe<=G(k.z1-.001);oe++){let xe=z(Y,oe),fe=V.get(xe);if(fe){let ce=fe.filter(Ae=>!U.has(Ae));ce.length?V.set(xe,ce):V.delete(xe)}}}let ye=[];function je(N,U,k=1.2){ye.length=0;let Y=new Set;for(let oe=G(N-k);oe<=G(N+k);oe++)for(let xe=G(U-k);xe<=G(U+k);xe++){let fe=V.get(z(oe,xe));if(fe)for(let ce of fe)Y.has(ce)||(Y.add(ce),ye.push(ce))}return ye}function K(N,U,k,Y=.45){let oe=gn(N,U);oe>k+Y&&(oe=-50);let xe=V.get(z(G(N),G(U)));if(xe)for(let fe of xe)N>=fe.x0&&N<=fe.x1&&U>=fe.z0&&U<=fe.z1&&fe.y1<=k+Y&&fe.y1>oe&&(oe=fe.y1);return oe}let ne=[];t.kit.door.traverse(N=>{N.isMesh&&ne.push(N)});let ge=new Tr([an(.001,0),an(.17,.02),an(.27,.22),an(.27,.42),an(.17,.64),an(.1,.69),an(.125,.75),an(.1,.77)],12),ve=new zt({color:"#ffcf8a"}),ue=new Qt(.06,.09,.14,8),qe=null,Ue=(N,U=0)=>{let k=N.rot+U,Y=new L(Math.cos(N.rot),0,-Math.sin(N.rot)),oe=new L(Math.sin(N.rot),0,Math.cos(N.rot)),xe=new L(N.x,N.y+.02,N.z).addScaledVector(Y,-.55).addScaledVector(oe,N.hollow?-.15:-.08);return{m:new ft().compose(xe,new $t().setFromAxisAngle(new L(0,1,0),k),new L(1.1/1.12,2.25/2.35,1)),hinge:xe,out:oe,t:Y}};function We(N,U){let k=N+","+U;if(W.has(k))return;let Y=Ih(N,U,n);s.add(Y.group),Y.solids.forEach(ce=>H(ce,k));let oe=[];if(oe.length)for(let ce of ne){let Ae=new di(ce.geometry,ce.material,oe.length);oe.forEach((Qe,_t)=>{Ae.setMatrixAt(_t,Ue(Qe,Qe.open?-1.9:0).m.multiply(ce.matrixWorld)),Ae.setColorAt(_t,/Metal/i.test(ce.material.name)?new Ge("#ffffff"):new Ge("#"+Qe.color).lerp(new Ge("#ffffff"),.25))}),Ae.castShadow=!0,Ae.receiveShadow=!0,Y.group.add(Ae)}let xe=Y.props.filter(ce=>ce.type==="jar"),fe=Y.props.filter(ce=>ce.type==="lamp");if(xe.length){let ce=new di(ge,_,xe.length);xe.forEach((Ae,Qe)=>ce.setMatrixAt(Qe,new ft().compose(new L(Ae.x,Ae.y,Ae.z),new $t,new L(1,1,1).multiplyScalar(Ae.s||1)))),ce.castShadow=!0,Y.group.add(ce),xe.forEach(Ae=>H({x0:Ae.x-.28,x1:Ae.x+.28,z0:Ae.z-.28,z1:Ae.z+.28,y0:Ae.y,y1:Ae.y+.75*(Ae.s||1)},k))}if(fe.length){let ce=new di(ue,ve,fe.length);fe.forEach((Ae,Qe)=>ce.setMatrixAt(Qe,new ft().makeTranslation(Ae.x,Ae.y+.07,Ae.z))),Y.group.add(ce)}for(let ce of Y.props)ce.type==="rock"&&ht(Y.group,ce,k),ce.type==="crystal"&&De(Y.group,ce,k),ce.type==="dome"&&Q(Y.group,ce),ce.type==="rings"&&be(Y.group,ce),ce.type==="ring"&&ae(Y.group,ce),ce.type==="palm"&&J(Y.group,ce.x,ce.y,ce.z,k),ce.type==="fig"&&_e(Y.group,ce.x,ce.y,ce.z,k);W.set(k,Y)}function F(N){let U=W.get(N);s.remove(U.group),U.group.traverse(k=>{k.isMesh&&!k.isInstancedMesh&&k.geometry.dispose(),k.isInstancedMesh&&k.dispose()}),re(N,U),W.delete(N)}let $e=D(2.2),yt=new et({color:"#8b6d4d",roughness:1});function J(N,U,k,Y,oe){let xe=new Rt;xe.position.set(U,k,Y);let fe=4+Math.abs(U*13+Y*7)%30/10,ce=(Math.abs(U*7+Y*3)%10-5)/8,Ae=new Qt(.15,.24,fe,8,6),Qe=Ae.attributes.position;for(let ut=0;ut<Qe.count;ut++){let Ft=(Qe.getY(ut)+fe/2)/fe;Qe.setX(ut,Qe.getX(ut)+ce*Ft*Ft)}Ae.computeVertexNormals();let _t=Zt(Ae,yt);_t.position.y=fe/2,xe.add(_t);for(let ut=0;ut<9;ut++){let Ft=Zt($e,O);Ft.position.set(ce,fe,0),Ft.rotation.y=ut/9*Math.PI*2,Ft.rotation.z=.3-ut%3*.2,xe.add(Ft)}N.add(xe),H({x0:U-.3,x1:U+.3,z0:Y-.3,z1:Y+.3,y0:k,y1:k+fe},oe)}let qt=new et({color:"#5f7d39",roughness:.9,flatShading:!0}),it=new et({color:"#c8865c",map:n.mats.plaster.map,roughness:1,flatShading:!0});function ht(N,U,k){let Y=zi(U.seed+3),oe=new Ar(1,2),xe=oe.attributes.position,fe=1+Y()*.6,ce=.55+Y()*.8,Ae=1+Y()*.6;for(let pt=0;pt<xe.count;pt++){let St=new L().fromBufferAttribute(xe,pt),Vt=1+(wn(St.x*1.7+U.seed,St.y*1.7+St.z,3)-.5)*.55;St.multiplyScalar(Vt),St.y<-.2&&(St.y=-.2+(St.y+.2)*.3),xe.setXYZ(pt,St.x*fe*U.s,St.y*ce*U.s+U.s*.25*ce,St.z*Ae*U.s)}oe.computeVertexNormals();let Qe=oe.attributes.uv;for(let pt=0;pt<Qe.count;pt++)Qe.setXY(pt,Qe.getX(pt)*U.s,Qe.getY(pt)*U.s*.6);let _t=new lt(oe,it);_t.position.set(U.x,U.y-.2,U.z),_t.rotation.y=Y()*6,_t.castShadow=!0,_t.receiveShadow=!0,N.add(_t);let ut=U.s*ce*1.2+U.s*.25*ce,Ft=U.s*.72;for(let pt=0;pt<3;pt++){let St=1-pt*.28;H({x0:U.x-Ft*fe*St*.9,x1:U.x+Ft*fe*St*.9,z0:U.z-Ft*Ae*St*.9,z1:U.z+Ft*Ae*St*.9,y0:U.y-1+ut*pt/3,y1:U.y-.2+ut*(pt+1)/3*.92,seat:U.s<1.6&&pt===2},k)}}let Me=new et({color:"#7ff0ff",emissive:"#3ad8ff",emissiveIntensity:1.6,roughness:.2,metalness:.1,transparent:!0,opacity:.92}),Ze=new Rr(1,0),Pe={},I=N=>Pe[N]||(Pe[N]=new et({color:N,emissive:N,emissiveIntensity:1.7,roughness:.2,transparent:!0,opacity:.93})),E={};function Q(N,U){let k=E[U.color]||(E[U.color]=new et({color:U.color,roughness:.45,metalness:.25})),Y=new lt(new oi(U.r,28,14,0,Math.PI*2,0,Math.PI/2),k);Y.position.set(U.x,U.y,U.z),Y.scale.y=1.15,Y.castShadow=!0,N.add(Y)}let de=new et({color:"#b87333",metalness:.85,roughness:.35});function be(N,U){let k=new Rt;k.position.set(U.x,U.y,U.z);for(let Y=0;Y<3;Y++){let oe=new lt(new Oi(U.r-Y*.35,.09,8,48),de);oe.rotation.set(Y*.9,Y*.6,0),oe.castShadow=!0,k.add(oe)}N.add(k),o.push((Y,oe)=>{k.children.forEach((xe,fe)=>{xe.rotation.y+=Y*(.15+fe*.08),xe.rotation.x+=Y*.05*(fe-1)})})}function ae(N,U){let k=new lt(new Oi(U.r,U.r*.09,12,64),de);k.position.set(U.x,U.y+U.r*.85,U.z),k.castShadow=!0,N.add(k);let Y=new lt(new Oi(U.r*.78,U.r*.03,8,64),new et({color:"#7ff0ff",emissive:"#3ad8ff",emissiveIntensity:1.2}));Y.position.copy(k.position),N.add(Y),o.push((oe,xe)=>{Y.rotation.z=xe*.2})}function De(N,U){let k=new lt(Ze,U.color?I(U.color):Me);k.scale.set(U.s*.6,U.s*1.3,U.s*.6),k.position.set(U.x,U.y+(U.hang?-U.s*1.1:U.s*1.3),U.z),N.add(k),o.push((Y,oe)=>{k.rotation.y=oe*.6+U.x})}function _e(N,U,k,Y,oe){let xe=new Rt;xe.position.set(U,k,Y);let fe=Zt(new Qt(.14,.24,1.8,7),yt);fe.position.y=.9,xe.add(fe),[[0,2.5,0,1.3],[-.9,2.2,.4,.9],[.9,2.3,-.3,.95],[.2,2.2,.9,.85]].forEach(([ce,Ae,Qe,_t])=>{let ut=Zt(new Ar(_t,1),qt);ut.position.set(ce,Ae,Qe),ut.scale.y=.75,xe.add(ut)}),N.add(xe),H({x0:U-.3,x1:U+.3,z0:Y-.3,z1:Y+.3,y0:k,y1:k+2.2},oe)}let Ie=null,Xe=null,le=[];function Se(N,U,k=!1){let Y=Math.floor((N+nt/2)/(rn*nt)),oe=Math.floor((U+nt/2)/(rn*nt));if(Y!==Ie||oe!==Xe){Ie=Y,Xe=oe;let xe=new Set;le=[];for(let fe=-1;fe<=1;fe++)for(let ce=-1;ce<=1;ce++){let Ae=Y+ce+","+(oe+fe);xe.add(Ae),W.has(Ae)||le.push([Y+ce,oe+fe,Math.abs(ce)+Math.abs(fe)])}le.sort((fe,ce)=>fe[2]-ce[2]);for(let fe of[...W.keys()]){let[ce,Ae]=fe.split(",").map(Number);(Math.abs(ce-Y)>2||Math.abs(Ae-oe)>2)&&F(fe)}}if(k)for(;le.length;){let[xe,fe]=le.shift();We(xe,fe)}else if(le.length){let[xe,fe]=le.shift();We(xe,fe)}}let Te=null;{let N=[];for(let k=-1;k<=0;k++)for(let Y=-1;Y<=0;Y++){let oe=Ih(Y,k,n);oe.doors.filter(xe=>xe.hollow&&Math.abs(xe.y)<.01).forEach(xe=>N.push(xe)),oe.group.traverse(xe=>xe.geometry&&xe.geometry.dispose())}N.sort((k,Y)=>Math.hypot(k.x,k.z)-Math.hypot(Y.x,Y.z));let U=N[0];if(U){qe=U.x+","+U.z;let k=new Rt,Y=new Ge("#3f6c9c");for(let fe of ne){let ce=new lt(fe.geometry,fe.material.clone());/Metal/i.test(fe.material.name)||(ce.material.color=Y),ce.applyMatrix4(fe.matrixWorld),ce.castShadow=!0,ce.scale.multiply(new L(1.1/1.12,2.25/2.35,1)),ce.position.multiply(new L(1.1/1.12,2.25/2.35,1)),k.add(ce)}s.add(k);let oe=Ue(U),xe=new $t().setFromAxisAngle(new L(0,1,0),U.rot);Te={pivot:k,hinge:{p:oe.hinge.clone(),q:xe.clone()},open:{p:oe.hinge.clone(),q:new $t().setFromAxisAngle(new L(0,1,0),U.rot-1.9)},broken:{p:oe.hinge.clone().addScaledVector(oe.out,1.6).add(new L(0,.06,0)),q:new $t().setFromEuler(new Un(-Math.PI/2,U.rot+.5,0,"YXZ"))},world:new L(U.x,U.y,U.z).addScaledVector(oe.out,1.1),blocker:{x0:Math.min(U.x,U.x+oe.t.x*.6)-.6,x1:Math.max(U.x,U.x)+.6,z0:U.z-.6,z1:U.z+.6,y0:U.y,y1:U.y+2.2}},k.position.copy(Te.broken.p),k.quaternion.copy(Te.broken.q)}}Se(0,0,!0);let Oe=t.state,Le=new L;a.push({pos:new L(0,0,0),r:3,available:()=>!Oe.water||!Oe.well,label:()=>Oe.well?"Puiser de l\u2019eau":"R\xE9parer le puits",act:()=>{Oe.well?(t.busy=!0,t.player.gesture(1.6),t.sfx("rope"),t.tween(1.6,N=>g.setBucketDepth(Math.sin(N*Math.PI)*1.25),()=>{Oe.water=!0,t.busy=!1,t.sfx("splash"),t.toast("Un seau d\u2019eau fra\xEEche."),t.changed()})):(t.busy=!0,t.player.gesture(1.8,"fix"),t.sfx("wood"),setTimeout(()=>t.sfx("wood"),450),setTimeout(()=>t.sfx("wood"),900),t.tween(1.8,N=>g.set(N),()=>{Oe.well=!0,g.water.visible=!0,t.tween(2.2,N=>g.water.position.y=en(-.6,.5,Zo(N)),()=>t.busy=!1),t.sfx("splash"),t.sfx("chime"),t.toast("Le puits revit. L\u2019eau remonte."),t.changed()}))}}),a.push({pos:T.pos,r:3.4,available:()=>!Oe.garden,label:()=>"Arroser le jardin",hint:()=>Oe.water?null:Oe.well?"Il faut un seau d\u2019eau du puits":"La terre est s\xE8che. Le puits est \xE0 sec.",act:()=>{t.busy=!0,t.player.gesture(2.4,"fix"),Oe.water=!1,t.sfx("pour"),t.tween(3.2,N=>T.setGrowth(Zo(N),Ut(N*3,0,1)),()=>{Oe.garden=!0,t.busy=!1,t.sfx("chime"),t.toast("Les jeunes pousses rel\xE8vent la t\xEAte."),t.changed()})}});let dt=!1;Te&&a.push({pos:Te.world,r:2.2,available:()=>!0,label:()=>Oe.door?dt?"Fermer la porte":"Ouvrir la porte":"R\xE9parer la porte bleue",act:()=>{if(t.busy=!0,!Oe.door)t.player.gesture(1.5,"fix"),t.sfx("wood"),setTimeout(()=>t.sfx("wood"),600),t.tween(1.5,N=>{let U=Jo(N);Te.pivot.position.lerpVectors(Te.broken.p,Te.hinge.p,Ut(U,0,1.05)),Te.pivot.quaternion.slerpQuaternions(Te.broken.q,Te.hinge.q,Ut(U,0,1))},()=>{Oe.door=!0,t.busy=!1,t.sfx("chime"),t.toast("La porte bleue tient de nouveau sur ses gonds."),t.changed()});else{let N=dt?Te.open.q:Te.hinge.q,U=dt?Te.hinge.q:Te.open.q;dt=!dt,t.sfx("creak"),t.tween(.9,k=>Te.pivot.quaternion.slerpQuaternions(N,U,Zo(k)),()=>t.busy=!1)}}}),C.forEach((N,U)=>a.push({pos:N.pos,r:2,available:()=>!Oe.lamps[U],label:()=>"Allumer la lampe",act:()=>{Oe.lamps[U]=!0,t.player.gesture(.9),t.sfx("fire");let k=Oe.lamps.filter(Boolean).length;t.toast(k===3?"Les trois lampes veillent sur la place.":`Lampe allum\xE9e (${k}/3)`),t.changed()}})),v.forEach(N=>a.push({pos:N.world,r:2.3,available:()=>!N.picked,label:()=>N.kind==="fig"?"Cueillir une figue":"Cueillir des dattes",act:()=>{N.picked=t.time,t.player.gesture(.8),t.sfx("pick");let U=N.mesh.position.clone(),k=N.mesh.parent.matrixWorld.clone().invert();t.tween(.45,Y=>{Le.copy(t.player.root.position).add(new L(0,1.2,0)).applyMatrix4(k),N.mesh.position.lerpVectors(U,Le,Y),N.mesh.scale.setScalar(1-Y*.9)},()=>{N.mesh.visible=!1,N.mesh.position.copy(N.home),N.kind==="fig"?Oe.figs++:Oe.dates++,t.changed()})}}));function st(){g.set(Oe.well?1:0),g.water.visible=Oe.well,g.water.position.y=Oe.well?.5:-.6,T.setGrowth(Oe.garden?1:0,Oe.garden?1:0),Oe.door&&Te&&(Te.pivot.position.copy(Te.hinge.p),Te.pivot.quaternion.copy(Te.hinge.q))}st();function It(N,U,k){o.forEach(Y=>Y(N,U)),C.forEach((Y,oe)=>{let xe=Oe.lamps[oe];Y.flame.visible=xe;let fe=.85+Math.sin(U*13+oe*3)*.08+Math.sin(U*23+oe)*.06;Y.light.intensity=xe?(.4+k*9)*fe:0,Y.halo.material.opacity=xe?(.25+k*.75)*fe:0,Y.flame.scale.set(1,fe,1)}),Oe.well&&(g.waterMat.emissiveIntensity=.3+Math.sin(U*2)*.05),v.forEach(Y=>{Y.picked&&U-Y.picked>75&&(Y.picked=0,Y.mesh.visible=!0,Y.mesh.scale.setScalar(.01),t.tween(1.2,oe=>Y.mesh.scale.setScalar(Jo(oe))))})}function q(N,U,k){let Y=V.get(z(G(N),G(U)));if(Y){for(let oe of Y)if(N>=oe.x0&&N<=oe.x1&&U>=oe.z0&&U<=oe.z1&&oe.y0<k+1.6&&oe.y1>k+.45)return!0}return!1}function Fe(N,U,k){let Y=V.get(z(G(N),G(k)));if(Y){for(let oe of Y)if(N>=oe.x0&&N<=oe.x1&&k>=oe.z0&&k<=oe.z1&&U>=oe.y0&&U<=oe.y1)return oe}return U<gn(N,k)?!0:null}function he(N,U,k){let Y=V.get(z(G(N),G(k)));if(Y){for(let oe of Y)if(N>=oe.x0&&N<=oe.x1&&k>=oe.z0&&k<=oe.z1&&U>=oe.y0&&U<=oe.y1)return!0}return U<gn(N,k)}return{blockedAt:q,solidAt:he,solidHit:Fe,addSolid:H,removeSolids:pe,occluders:r,interactables:a,update:It,applyState:st,solidsNear:je,groundAt:K,streamAround:Se,chunks:W,cells:V,ck:z,cellOf:G}}function Dh(s,e){if(e===nd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===ga||e===jo){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===ga)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var ac=class extends ci{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new zh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new eu(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=us.extractUrlBase(e);a=us.resolveURL(l,this.path)}else a=us.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Is(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Ad){try{a[Ct.KHR_BINARY_GLTF]=new tu(e)}catch(h){i&&i(h);return}r=JSON.parse(a[Ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new cu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Ct.KHR_MATERIALS_UNLIT:a[h]=new kh;break;case Ct.KHR_DRACO_MESH_COMPRESSION:a[h]=new nu(r,this.dracoLoader);break;case Ct.KHR_TEXTURE_TRANSFORM:a[h]=new iu;break;case Ct.KHR_MESH_QUANTIZATION:a[h]=new su;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function O_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Fh=class{constructor(e){this.parser=e,this.name=Ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Ge(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],En);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ls(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ir(u),l.distance=h;break;case"spot":l=new Ho(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Wi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},kh=class{constructor(){this.name=Ct.KHR_MATERIALS_UNLIT}getMaterialType(){return zt}extendParams(e,t,n){let i=[];e.color=new Ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],En),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,kt))}return Promise.all(i)}},Bh=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},zh=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new at(o,o)}return Promise.all(r)}},Hh=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Vh=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Gh=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],En)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,kt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Wh=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Xh=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(o[0],o[1],o[2],En),Promise.all(r)}},qh=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},jh=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(o[0],o[1],o[2],En),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,kt)),Promise.all(r)}},Yh=class{constructor(e){this.parser=e,this.name=Ct.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Kh=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Jh=class{constructor(e){this.parser=e,this.name=Ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Zh=class{constructor(e){this.parser=e,this.name=Ct.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},$h=class{constructor(e){this.parser=e,this.name=Ct.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Qh=class{constructor(e){this.name=Ct.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(p),u,h,f,i.mode,i.filter),p})})}else return null}},eu=class{constructor(e){this.name=Ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==$n.TRIANGLES&&l.mode!==$n.TRIANGLE_STRIP&&l.mode!==$n.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,p=[];for(let b of h){let y=new ft,m=new L,d=new $t,_=new L(1,1,1),x=new di(b.geometry,b.material,f);for(let g=0;g<f;g++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,g),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,g),c.SCALE&&_.fromBufferAttribute(c.SCALE,g),x.setMatrixAt(g,y.compose(m,d,_));for(let g in c)if(g==="_COLOR_0"){let T=c[g];x.instanceColor=new Cs(T.array,T.itemSize,T.normalized)}else g!=="TRANSLATION"&&g!=="ROTATION"&&g!=="SCALE"&&b.geometry.setAttribute(g,c[g]);Kt.prototype.copy.call(x,b),this.parser.assignFinalMaterial(x),p.push(x)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},Ad="glTF",Ma=12,Sd={JSON:1313821514,BIN:5130562},tu=class{constructor(e){this.name=Ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ma),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ad)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ma,r=new DataView(e,Ma),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Sd.JSON){let l=new Uint8Array(e,Ma+a,o);this.content=n.decode(l)}else if(c===Sd.BIN){let l=Ma+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},nu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=au[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=au[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],p=Nr[f.componentType];l[h]=p.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(p){for(let b in p.attributes){let y=p.attributes[b],m=c[b];m!==void 0&&(y.normalized=m)}h(p)},o,l,En,f)})})}},iu=class{constructor(){this.name=Ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},su=class{constructor(){this.name=Ct.KHR_MESH_QUANTIZATION}},oc=class extends os{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=i-t,h=(n-t)/u,f=h*h,p=f*h,b=e*l,y=b-l,m=-2*p+3*f,d=p-f,_=1-m,x=d-f+h;for(let g=0;g!==o;g++){let T=a[y+g+o],M=a[y+g+c]*u,A=a[b+g+o],C=a[b+g]*u;r[g]=_*T+x*M+m*A+d*C}return r}},F_=new $t,ru=class extends oc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return F_.fromArray(r).normalize().toArray(r),r}},$n={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Nr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ed={9728:Sn,9729:Ln,9984:gh,9985:na,9986:ar,9987:ui},wd={33071:Ai,33648:aa,10497:Dn},Nh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},au={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},k_={CUBICSPLINE:void 0,LINEAR:yr,STEP:_r},Uh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function B_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new et({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:fi})),s.DefaultMaterial}function Us(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function z_(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;a.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function H_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function V_(s){let e,t=s.extensions&&s.extensions[Ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Oh(t.attributes):e=s.indices+":"+Oh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Oh(s.targets[n]);return e}function Oh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function ou(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function G_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var W_=new ft,cu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new O_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new hs(this.options.manager):this.textureLoader=new Vo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Is(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Us(r,o,i),Wi(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ct.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(us.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Nh[i.type],o=Nr[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new jt(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Nh[i.type],l=Nr[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,b=i.normalized===!0,y,m;if(p&&p!==h){let d=Math.floor(f/p),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,x=t.cache.get(_);x||(y=new l(o,d*p,i.count*p/u),x=new Er(y,p/u),t.cache.add(_,x)),m=new Rs(x,c,f%p/u,b)}else o===null?y=new l(i.count*c):y=new l(o,f,i.count*c),m=new jt(y,c,b);if(i.sparse!==void 0){let d=Nh.SCALAR,_=Nr[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,g=i.sparse.values.byteOffset||0,T=new _(a[1],x,i.sparse.count*d),M=new l(a[2],g,i.sparse.count*c);o!==null&&(m=new jt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,C=T.length;A<C;A++){let v=T[A];if(m.setX(v,M[A*c]),c>=2&&m.setY(v,M[A*c+1]),c>=3&&m.setZ(v,M[A*c+2]),c>=4&&m.setW(v,M[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=b}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=Ed[f.magFilter]||Ln,u.minFilter=Ed[f.minFilter]||ui,u.wrapS=wd[f.wrapS]||Dn,u.wrapT=wd[f.wrapT]||Dn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Sn&&u.minFilter!==Ln,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,p){let b=f;t.isImageBitmapLoader===!0&&(b=function(y){let m=new pn(y);m.needsUpdate=!0,f(m)}),t.load(us.resolveURL(h,r.path),b,void 0,p)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),Wi(h,a),h.userData.mimeType=a.mimeType||G_(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ct.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ct.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Ct.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Kn,mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ni,mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return et}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Ct.KHR_MATERIALS_UNLIT]){let h=i[Ct.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Ge(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],En),o.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,kt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=dn);let u=r.alphaMode||Uh.OPAQUE;if(u===Uh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Uh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==zt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new at(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==zt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==zt){let h=r.emissiveFactor;o.emissive=new Ge().setRGB(h[0],h[1],h[2],En)}return r.emissiveTexture!==void 0&&a!==zt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,kt)),Promise.all(l).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Wi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Us(i,h,r),h})}createUniqueName(e){let t=Gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Td(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=V_(l),h=i[u];if(h)a.push(h.promise);else{let f;l.extensions&&l.extensions[Ct.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Td(new Wt,l,t),i[u]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?B_(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let p=0,b=u.length;p<b;p++){let y=u[p],m=a[p],d,_=l[p];if(m.mode===$n.TRIANGLES||m.mode===$n.TRIANGLE_STRIP||m.mode===$n.TRIANGLE_FAN||m.mode===void 0)d=r.isSkinnedMesh===!0?new Ro(y,_):new lt(y,_),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===$n.TRIANGLE_STRIP?d.geometry=Dh(d.geometry,jo):m.mode===$n.TRIANGLE_FAN&&(d.geometry=Dh(d.geometry,ga));else if(m.mode===$n.LINES)d=new Ps(y,_);else if(m.mode===$n.LINE_STRIP)d=new wr(y,_);else if(m.mode===$n.LINE_LOOP)d=new Do(y,_);else if(m.mode===$n.POINTS)d=new pi(y,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&H_(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),Wi(d,r),m.extensions&&Us(i,d,m),t.assignFinalMaterial(d),h.push(d)}for(let p=0,b=h.length;p<b;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&Us(i,h[0],r),h[0];let f=new Rt;r.extensions&&Us(i,f,r),t.associations.set(f,{meshes:e});for(let p=0,b=h.length;p<b;p++)f.add(h[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new cn(sd.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Sr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let f=new ft;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Po(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let p=i.channels[h],b=i.samplers[p.sampler],y=p.target,m=y.node,d=i.parameters!==void 0?i.parameters[b.input]:b.input,_=i.parameters!==void 0?i.parameters[b.output]:b.output;y.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",_)),l.push(b),u.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],p=h[1],b=h[2],y=h[3],m=h[4],d=[];for(let _=0,x=f.length;_<x;_++){let g=f[_],T=p[_],M=b[_],A=y[_],C=m[_];if(g===void 0)continue;g.updateMatrix&&g.updateMatrix();let v=n._createAnimationTracks(g,T,M,A,C);if(v)for(let S=0;S<v.length;S++)d.push(v[S])}return new Cr(r,void 0,d)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,W_)});for(let p=0,b=h.length;p<b;p++)u.add(h[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new fa:l.length>1?u=new Rt:l.length===1?u=l[0]:u=new Kt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Wi(u,r),r.extensions&&Us(n,u,r),r.matrix!==void 0){let h=new ft;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Rt;n.name&&(r.name=i.createUniqueName(n.name)),Wi(r,n),n.extensions&&Us(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,p]of i.associations)(f instanceof mn||f instanceof pn)&&h.set(f,p);return u.traverse(f=>{let p=i.associations.get(f);p!=null&&h.set(f,p)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];ps[r.path]===ps.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(o);let l;switch(ps[r.path]){case ps.weights:l=Fi;break;case ps.rotation:l=ki;break;case ps.position:case ps.scale:l=Bi;break;default:n.itemSize===1?l=Fi:l=Bi;break}let u=i.interpolation!==void 0?k_[i.interpolation]:yr,h=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let b=new l(c[f]+"."+ps[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ou(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ki?ru:oc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function X_(s,e,t){let n=e.attributes,i=new Nn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),o.normalized){let u=ou(Nr[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new L,c=new L;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],p=f.min,b=f.max;if(p!==void 0&&b!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(b[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(b[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(b[2]))),f.normalized){let y=ou(Nr[f.componentType]);c.multiplyScalar(y)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new kn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Td(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=au[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return Pt.workingColorSpace!==En&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Pt.workingColorSpace}" not supported.`),Wi(s,e),X_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?z_(s,e.targets,t):s})}var Rd=(function(){"use strict";var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?e:s,r,a=WebAssembly.instantiate(o(i),{}).then(function(d){r=d.instance,r.exports.__wasm_call_ctors()});function o(d){for(var _=new Uint8Array(d.length),x=0;x<d.length;++x){var g=d.charCodeAt(x);_[x]=g>96?g-97:g>64?g-39:g+4}for(var T=0,x=0;x<d.length;++x)_[T++]=_[x]<60?n[_[x]]:(_[x]-60)*64+_[++x];return _.buffer.slice(0,T)}function c(d,_,x,g,T,M){var A=r.exports.sbrk,C=x+3&-4,v=A(C*g),S=A(T.length),D=new Uint8Array(r.exports.memory.buffer);D.set(T,S);var O=d(v,x,g,S,T.length);if(O==0&&M&&M(v,C,g),_.set(D.subarray(v,v+x*g)),A(v-A(0)),O!=0)throw new Error("Malformed buffer data: "+O)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function p(d){var _={object:new Worker(d),pending:0,requests:{}};return _.object.onmessage=function(x){var g=x.data;_.pending-=g.count,_.requests[g.id][g.action](g.value),delete _.requests[g.id]},_}function b(d){for(var _="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(i))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+m.toString(),x=new Blob([_],{type:"text/javascript"}),g=URL.createObjectURL(x),T=0;T<d;++T)h[T]=p(g);URL.revokeObjectURL(g)}function y(d,_,x,g,T){for(var M=h[0],A=1;A<h.length;++A)h[A].pending<M.pending&&(M=h[A]);return new Promise(function(C,v){var S=new Uint8Array(x),D=f++;M.pending+=d,M.requests[D]={resolve:C,reject:v},M.object.postMessage({id:D,count:d,size:_,source:S,mode:g,filter:T},[S.buffer])})}function m(d){a.then(function(){var _=d.data;try{var x=new Uint8Array(_.count*_.size);c(r.exports[_.mode],x,_.count,_.size,_.source,r.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:x},[x.buffer])}catch(g){self.postMessage({id:_.id,count:_.count,action:"reject",value:g})}})}return{ready:a,supported:!0,useWorkers:function(d){b(d)},decodeVertexBuffer:function(d,_,x,g,T){c(r.exports.meshopt_decodeVertexBuffer,d,_,x,g,r.exports[l[T]])},decodeIndexBuffer:function(d,_,x,g){c(r.exports.meshopt_decodeIndexBuffer,d,_,x,g)},decodeIndexSequence:function(d,_,x,g){c(r.exports.meshopt_decodeIndexSequence,d,_,x,g)},decodeGltfBuffer:function(d,_,x,g,T,M){c(r.exports[u[T]],d,_,x,g,r.exports[l[M]])},decodeGltfBufferAsync:function(d,_,x,g,T){return h.length>0?y(d,_,x,u[g],l[T]):a.then(function(){var M=new Uint8Array(d*_);return c(r.exports[u[g]],M,d,_,x,r.exports[l[T]]),M})}}})();function cc(s){let e=new Map,t=new Map,n=s.clone();return Cd(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Cd(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Cd(s.children[n],e.children[n],t)}var q_=/^[og]\s*(.+)?/,j_=/^mtllib /,Y_=/^usemtl /,K_=/^usemap /,Id=/\s+/,Ld=new L,lu=new L,Dd=new L,Nd=new L,Qn=new L,lc=new Ge;function J_(){let s={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(e,t){if(this.object&&this.object.fromDeclaration===!1){this.object.name=e,this.object.fromDeclaration=t!==!1;return}let n=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:e||"",fromDeclaration:t!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(i,r){let a=this._finalize(!1);a&&(a.inherited||a.groupCount<=0)&&this.materials.splice(a.index,1);let o={index:this.materials.length,name:i||"",mtllib:Array.isArray(r)&&r.length>0?r[r.length-1]:"",smooth:a!==void 0?a.smooth:this.smooth,groupStart:a!==void 0?a.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(c){let l={index:typeof c=="number"?c:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return l.clone=this.clone.bind(l),l}};return this.materials.push(o),o},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(i){let r=this.currentMaterial();if(r&&r.groupEnd===-1&&(r.groupEnd=this.geometry.vertices.length/3,r.groupCount=r.groupEnd-r.groupStart,r.inherited=!1),i&&this.materials.length>1)for(let a=this.materials.length-1;a>=0;a--)this.materials[a].groupCount<=0&&this.materials.splice(a,1);return i&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),r}},n&&n.name&&typeof n.clone=="function"){let i=n.clone(0);i.inherited=!0,this.object.materials.push(i)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(e,t){let n=parseInt(e,10);return(n>=0?n-1:n+t/3)*3},parseNormalIndex:function(e,t){let n=parseInt(e,10);return(n>=0?n-1:n+t/3)*3},parseUVIndex:function(e,t){let n=parseInt(e,10);return(n>=0?n-1:n+t/2)*2},addVertex:function(e,t,n){let i=this.vertices,r=this.object.geometry.vertices;r.push(i[e+0],i[e+1],i[e+2]),r.push(i[t+0],i[t+1],i[t+2]),r.push(i[n+0],i[n+1],i[n+2])},addVertexPoint:function(e){let t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addVertexLine:function(e){let t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addNormal:function(e,t,n){let i=this.normals,r=this.object.geometry.normals;r.push(i[e+0],i[e+1],i[e+2]),r.push(i[t+0],i[t+1],i[t+2]),r.push(i[n+0],i[n+1],i[n+2])},addFaceNormal:function(e,t,n){let i=this.vertices,r=this.object.geometry.normals;Ld.fromArray(i,e),lu.fromArray(i,t),Dd.fromArray(i,n),Qn.subVectors(Dd,lu),Nd.subVectors(Ld,lu),Qn.cross(Nd),Qn.normalize(),r.push(Qn.x,Qn.y,Qn.z),r.push(Qn.x,Qn.y,Qn.z),r.push(Qn.x,Qn.y,Qn.z)},addColor:function(e,t,n){let i=this.colors,r=this.object.geometry.colors;i[e]!==void 0&&r.push(i[e+0],i[e+1],i[e+2]),i[t]!==void 0&&r.push(i[t+0],i[t+1],i[t+2]),i[n]!==void 0&&r.push(i[n+0],i[n+1],i[n+2])},addUV:function(e,t,n){let i=this.uvs,r=this.object.geometry.uvs;r.push(i[e+0],i[e+1]),r.push(i[t+0],i[t+1]),r.push(i[n+0],i[n+1])},addDefaultUV:function(){let e=this.object.geometry.uvs;e.push(0,0),e.push(0,0),e.push(0,0)},addUVLine:function(e){let t=this.uvs;this.object.geometry.uvs.push(t[e+0],t[e+1])},addFace:function(e,t,n,i,r,a,o,c,l){let u=this.vertices.length,h=this.parseVertexIndex(e,u),f=this.parseVertexIndex(t,u),p=this.parseVertexIndex(n,u);if(this.addVertex(h,f,p),this.addColor(h,f,p),o!==void 0&&o!==""){let b=this.normals.length;h=this.parseNormalIndex(o,b),f=this.parseNormalIndex(c,b),p=this.parseNormalIndex(l,b),this.addNormal(h,f,p)}else this.addFaceNormal(h,f,p);if(i!==void 0&&i!==""){let b=this.uvs.length;h=this.parseUVIndex(i,b),f=this.parseUVIndex(r,b),p=this.parseUVIndex(a,b),this.addUV(h,f,p),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(e){this.object.geometry.type="Points";let t=this.vertices.length;for(let n=0,i=e.length;n<i;n++){let r=this.parseVertexIndex(e[n],t);this.addVertexPoint(r),this.addColor(r)}},addLineGeometry:function(e,t){this.object.geometry.type="Line";let n=this.vertices.length,i=this.uvs.length;for(let r=0,a=e.length;r<a;r++)this.addVertexLine(this.parseVertexIndex(e[r],n));for(let r=0,a=t.length;r<a;r++)this.addUVLine(this.parseUVIndex(t[r],i))}};return s.startObject("",!1),s}var hc=class extends ci{constructor(e){super(e),this.materials=null}load(e,t,n,i){let r=this,a=new Is(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(o))}catch(c){i?i(c):console.error(c),r.manager.itemError(e)}},n,i)}setMaterials(e){return this.materials=e,this}parse(e){let t=new J_;e.indexOf(`\r
`)!==-1&&(e=e.replace(/\r\n/g,`
`)),e.indexOf(`\\
`)!==-1&&(e=e.replace(/\\\n/g,""));let n=e.split(`
`),i=[];for(let o=0,c=n.length;o<c;o++){let l=n[o].trimStart();if(l.length===0)continue;let u=l.charAt(0);if(u!=="#")if(u==="v"){let h=l.split(Id);switch(h[0]){case"v":t.vertices.push(parseFloat(h[1]),parseFloat(h[2]),parseFloat(h[3])),h.length>=7?(lc.setRGB(parseFloat(h[4]),parseFloat(h[5]),parseFloat(h[6]),kt),t.colors.push(lc.r,lc.g,lc.b)):t.colors.push(void 0,void 0,void 0);break;case"vn":t.normals.push(parseFloat(h[1]),parseFloat(h[2]),parseFloat(h[3]));break;case"vt":t.uvs.push(parseFloat(h[1]),parseFloat(h[2]));break}}else if(u==="f"){let f=l.slice(1).trim().split(Id),p=[];for(let y=0,m=f.length;y<m;y++){let d=f[y];if(d.length>0){let _=d.split("/");p.push(_)}}let b=p[0];for(let y=1,m=p.length-1;y<m;y++){let d=p[y],_=p[y+1];t.addFace(b[0],d[0],_[0],b[1],d[1],_[1],b[2],d[2],_[2])}}else if(u==="l"){let h=l.substring(1).trim().split(" "),f=[],p=[];if(l.indexOf("/")===-1)f=h;else for(let b=0,y=h.length;b<y;b++){let m=h[b].split("/");m[0]!==""&&f.push(m[0]),m[1]!==""&&p.push(m[1])}t.addLineGeometry(f,p)}else if(u==="p"){let f=l.slice(1).trim().split(" ");t.addPointGeometry(f)}else if((i=q_.exec(l))!==null){let h=(" "+i[0].slice(1).trim()).slice(1);t.startObject(h)}else if(Y_.test(l))t.object.startMaterial(l.substring(7).trim(),t.materialLibraries);else if(j_.test(l))t.materialLibraries.push(l.substring(7).trim());else if(K_.test(l))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(u==="s"){if(i=l.split(" "),i.length>1){let f=i[1].trim().toLowerCase();t.object.smooth=f!=="0"&&f!=="off"}else t.object.smooth=!0;let h=t.object.currentMaterial();h&&(h.smooth=t.object.smooth)}else{if(l==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+l+'"')}}t.finalize();let r=new Rt;if(r.materialLibraries=[].concat(t.materialLibraries),!(t.objects.length===1&&t.objects[0].geometry.vertices.length===0)===!0)for(let o=0,c=t.objects.length;o<c;o++){let l=t.objects[o],u=l.geometry,h=l.materials,f=u.type==="Line",p=u.type==="Points",b=!1;if(u.vertices.length===0)continue;let y=new Wt;y.setAttribute("position",new xt(u.vertices,3)),u.normals.length>0&&y.setAttribute("normal",new xt(u.normals,3)),u.colors.length>0&&(b=!0,y.setAttribute("color",new xt(u.colors,3))),u.hasUVIndices===!0&&y.setAttribute("uv",new xt(u.uvs,2));let m=[];for(let _=0,x=h.length;_<x;_++){let g=h[_],T=g.name+"_"+g.smooth+"_"+b,M=t.materials[T];if(this.materials!==null){if(M=this.materials.create(g.name),f&&M&&!(M instanceof Ni)){let A=new Ni;mn.prototype.copy.call(A,M),A.color.copy(M.color),M=A}else if(p&&M&&!(M instanceof Kn)){let A=new Kn({size:10,sizeAttenuation:!1});mn.prototype.copy.call(A,M),A.color.copy(M.color),A.map=M.map,M=A}}M===void 0&&(f?M=new Ni:p?M=new Kn({size:1,sizeAttenuation:!1}):M=new Fo,M.name=g.name,M.flatShading=!g.smooth,M.vertexColors=b,t.materials[T]=M),m.push(M)}let d;if(m.length>1){for(let _=0,x=h.length;_<x;_++){let g=h[_];y.addGroup(g.groupStart,g.groupCount,_)}f?d=new Ps(y,m):p?d=new pi(y,m):d=new lt(y,m)}else f?d=new Ps(y,m[0]):p?d=new pi(y,m[0]):d=new lt(y,m[0]);d.name=l.name,r.add(d)}else if(t.vertices.length>0){let o=new Kn({size:1,sizeAttenuation:!1}),c=new Wt;c.setAttribute("position",new xt(t.vertices,3)),t.colors.length>0&&t.colors[0]!==void 0&&(c.setAttribute("color",new xt(t.colors,3)),o.vertexColors=!0);let l=new pi(c,o);r.add(l)}return r}};var fu=s=>Uint8Array.from(atob(s),e=>e.charCodeAt(0)).buffer;async function Os(s,e){window[e]||await new Promise((t,n)=>{let i=document.createElement("script");i.src=s,i.onload=t,i.onerror=n,document.head.appendChild(i)})}function uc(){let s=new ac;return s.setMeshoptDecoder(Rd),s}var Od=fu,Xi=[{id:"rodeur",label:"R\xF4deur",key:"Male_Ranger",fam:"ranger",emb:"prusse"},{id:"rodeuse",label:"R\xF4deuse",key:"Female_Ranger",fam:"ranger",emb:"azur"},{id:"paysan",label:"Paysan",key:"Male_Peasant",fam:"peasant",emb:"lin",hair:"#3a2618"},{id:"paysanne",label:"Paysanne",key:"Female_Peasant",fam:"peasant",emb:"lin",hair:"#22160f"}],ms={ranger:[["prusse","Bleu de Prusse","#2b4c7e"],["azur","Azur","#4f7fc0"],["sable","Sable","#c9a447"],["nuit","Nuit","#34343c"],["cyan","Cyan","#2fd6e6"],["magenta","Magenta","#d23fb6"],["cuivre","Cuivre","#c0682a"]],peasant:[["lin","Lin","#e6d9bd"],["indigo","Indigo","#2f506c"],["olive","Olive","#666a3c"],["cyan","Cyan","#2fd6e6"],["magenta","Magenta","#d23fb6"],["cuivre","Cuivre","#c0682a"]]};function qi(s){let e=Xi.find(n=>n.id===s?.o)||Xi[0],t=ms[e.fam].find(n=>n[0]===s?.c)?s.c:e.emb;return{o:e.id,c:t}}var hu={},uu={};function Z_(s){return hu[s]||(hu[s]=(async()=>{let e;return s==="Male_Ranger"?(await Os("hero-data.js","__HERO_GLB"),e=window.__HERO_GLB):(await Os("outfit-"+s+".js","__OUTFIT_"+s),e=window["__OUTFIT_"+s]),(await uc().parseAsync(fu(e),"")).scene})()),hu[s]}function $_(s){return uu[s]||(uu[s]=new Promise(e=>{new hs().load("skins/"+s+".webp",t=>{t.flipY=!1,t.colorSpace=kt,t.anisotropy=4,e(t)},void 0,()=>e(null))})),uu[s]}async function Sa(s){s=qi(s);let e=Xi.find(r=>r.id===s.o),t=await Z_(e.key),n=cc(t),i=s.c!==e.emb?await $_(e.fam+"_"+s.c):null;return n.traverse(r=>{r.isMesh&&(i&&/Ranger|Peasant/.test(r.material.name)&&(r.material=r.material.clone(),r.material.map=i,r.material.needsUpdate=!0),e.hair&&/Hair/.test(r.material.name)&&(r.material=r.material.clone(),r.material.color.set(e.hair)))}),n}var Ur=null;async function Fd(){if(Ur)return Ur;await Os("gun-data.js","__GUN_OBJ");let s=new hc().parse(window.__GUN_OBJ),t=new Nn().setFromObject(s).getCenter(new L);return s.traverse(n=>{n.isMesh&&(n.geometry.translate(-t.x,-t.y,-t.z),n.geometry.computeVertexNormals())}),Ur=s,s}function Q_(s="#2fd6e6",e="#7dffcf"){let t=new Rt;if(!Ur)return t;let n={Main:new et({color:s,roughness:.35,metalness:.15}),Main2:new et({color:"#ffc94a",roughness:.3,metalness:.6}),Detail:new et({color:"#2a2440",roughness:.5}),Muzzle:new et({color:e,emissive:e,emissiveIntensity:1.6,roughness:.3})};return Ur.traverse(i=>{if(!i.isMesh)return;let r=Array.isArray(i.material)?i.material:[i.material],a=new lt(i.geometry,r.length>1?r.map(o=>n[o.name]||n.Main):n[r[0].name]||n.Main);a.castShadow=!0,t.add(a)}),t.scale.setScalar(.1),t}var Ud={pos:[0,0,0],rot:[Math.PI/2,0,0]},Fs=class s{static async load(e,t){await Os(e,"__HERO_GLB");let n=await uc().parseAsync(fu(window.__HERO_ANIMS),"");return s.clips=n.animations,new s(await Sa(t),s.clips)}static async make(e){return new s(await Sa(e),s.clips)}constructor(e,t){this.root=new Rt,this.clips=t,this.sitting=!1,this.air=!1,this.onStep=null;let n=new et({color:"#6e4a2c",roughness:.85}),i=new Rt,r=new lt(new Qt(.15,.12,.24,14),n);r.position.y=-.28;let a=new lt(new Ui(.14,14),new et({color:"#2d6a7a",roughness:.15}));a.rotation.x=-Math.PI/2,a.position.y=-.17;let o=new lt(new Oi(.15,.01,4,16,Math.PI),new et({color:"#2a2220"}));o.position.y=-.16,i.add(r,a,o),i.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),i.visible=!1,this.bucket=i,this.bucketHolder=new Rt,this.root.add(this.bucketHolder),this.bucketHolder.add(i),this.w={idle:1,walk:0,jog:0,sprint:0,sit:0,air:0},this.setModel(e),this.stepPhase=0}setModel(e){this.model&&(this.mixer.stopAllAction(),this.root.remove(this.model));let t=this.clips;this.model=e,this.root.add(e),e.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1),a.isMesh&&/Pauldron/i.test(a.name)&&(a.visible=!1)});let n=null;e.traverse(a=>{a.isSkinnedMesh&&!n&&(n=a)}),this.B={},n.skeleton.bones.forEach(a=>this.B[a.name]=a),this.mixer=new Wo(e);let i={},r=a=>t.find(o=>o.name===a);for(let a of["Idle_Loop","Pistol_Idle_Loop","Walk_Loop","Jog_Fwd_Loop","Sprint_Loop","Sitting_Idle_Loop","Jump_Loop"]){let o=r(a);if(!o)continue;let c=this.mixer.clipAction(o);c.play(),c.setEffectiveWeight(a==="Idle_Loop"?1:0),i[a]=c}for(let a of["Interact","Fixing_Kneeling","Jump_Start","Jump_Land","Sitting_Enter","Pistol_Shoot","Pistol_Reload"]){let o=r(a);if(!o)continue;/^Pistol/.test(a)&&(o=o.clone(),o.tracks=o.tracks.filter(l=>!/^(root|pelvis|thigh|calf|foot|ball)/.test(l.name)),o.userData={upper:!0});let c=this.mixer.clipAction(o);c.setLoop(Eh,1),c.clampWhenFinished=!0,i[a]=c}this.A=i,this.one=null,this.gunColor&&this.setGun(this.gunColor,this.gunGlow)}setGun(e,t){if(this.gunColor=e,this.gunGlow=t,this.gun&&this.gun.parent?.remove(this.gun),!Ur||!this.B.hand_r)return;this.gun=Q_(e,t),this.gun.position.fromArray(Ud.pos),this.gun.rotation.fromArray(Ud.rot);let n=new L;this.B.hand_r.getWorldScale(n),this.gun.scale.multiplyScalar(1/(n.x||1)),this.B.hand_r.add(this.gun)}async setSkin(e){this.setModel(await Sa(e))}setCarry(e){this.bucket.visible=e}play(e,t,n=.15){let i=this.A[e];i&&(this.one&&this.one.a.stop(),i.reset(),t?i.setEffectiveTimeScale(i.getClip().duration/t):i.setEffectiveTimeScale(1),i.setEffectiveWeight(0),i.play(),this.one={a:i,t:t||i.getClip().duration,d:t||i.getClip().duration,fade:n,upper:!!i.getClip().userData?.upper})}gesture(e=1.2,t="reach"){this.play(t==="fix"?"Fixing_Kneeling":"Interact",Math.max(.6,e))}shoot(){this.A.Pistol_Shoot?this.play("Pistol_Shoot",.42,.04):this.gesture(.4)}reload(){this.A.Pistol_Reload&&this.play("Pistol_Reload",1.3,.1)}jump(){this.play("Jump_Start",.35,.05)}land(e){e&&this.play("Jump_Land",.45,.05)}update(e,t,n){let i=this.A,r=this.w,a=1-Math.exp(-e*10),o=Pn(4.8,6.2,t),c=Pn(2.4,3.8,t)*(1-o),l=Pn(.15,1,t)*(1-c-o),u={sit:this.sitting?1:0,air:this.air&&!this.sitting?1:0},h=(1-u.sit)*(1-u.air);u.walk=l*h,u.jog=c*h,u.sprint=o*h,u.idle=Math.max(0,1-l-c-o)*h;for(let g in u)r[g]=en(r[g],u[g],g==="air"?1-Math.exp(-e*16):a);let f=0;if(this.one){this.one.t-=e;let g=this.one.d-this.one.t;f=Ut(Math.min(g/this.one.fade,this.one.t/.2),0,1),this.one.t<=0||t>.6&&!this.one.upper&&this.one.a!==i.Jump_Start&&this.one.a!==i.Jump_Land?(this.one.a.stop(),this.one=null,f=0):this.one.a.setEffectiveWeight(this.one.upper?f*3:f)}let p=this.one?.upper?1:1-f,b=!!this.gun&&!!i.Pistol_Idle_Loop;i.Idle_Loop?.setEffectiveWeight(r.idle*p*(b?0:1)),i.Pistol_Idle_Loop?.setEffectiveWeight(r.idle*p*(b?1:0)),i.Walk_Loop?.setEffectiveWeight(r.walk*p),i.Jog_Fwd_Loop?.setEffectiveWeight(r.jog*p),i.Sprint_Loop?.setEffectiveWeight(r.sprint*p),i.Sitting_Idle_Loop?.setEffectiveWeight(r.sit*p),i.Jump_Loop?.setEffectiveWeight(r.air*p);let y=Ut(t/1.45,.6,1.9),m=Ut(t/3.6,.7,1.4),d=Ut(t/6.2,.8,1.3);i.Walk_Loop?.setEffectiveTimeScale(y),i.Jog_Fwd_Loop?.setEffectiveTimeScale(m),i.Sprint_Loop?.setEffectiveTimeScale(d);let _=this.stepPhase;this.stepPhase+=e*(r.walk*y*1.75+r.jog*m*2.7+r.sprint*d*3.2),Math.floor(_)!==Math.floor(this.stepPhase)&&t>.3&&!this.air&&this.onStep&&this.onStep(t),this.mixer.update(e),this.root.updateMatrixWorld(!0);let x=this.B.hand_r.getWorldPosition(new L);this.root.worldToLocal(x),this.bucketHolder.position.copy(x)}};var Hn=2.4,ji=2.4,fc=.24,Vn={mur:{label:"Mur",cost:{brique:4},hp:4,icon:"\u25AE"},rampe:{label:"Rampe",cost:{bois:4},hp:3,icon:"\u25E2"},sol:{label:"Sol",cost:{bois:3},hp:3,icon:"\u25AC"},porte:{label:"Porte",cost:{brique:2,bois:3},hp:4,icon:"\u2302"},meur:{label:"Meurtri\xE8re",cost:{brique:4,bois:1},hp:4,icon:"\u229F"}},pc=["mur","rampe","sol","porte","meur"],du={brique:"\u{1F9F1}",bois:"\u{1FAB5}"},wa=s=>Object.entries(s).map(([e,t])=>t+du[e]).join(" "),Ta=(s,e)=>Object.entries(e).every(([t,n])=>(s[t]||0)>=n),Xt=Hn/2;function ey(s){let e=Xt-fc;switch(s){case"mur":return[[-Xt,0,e,Xt,ji,Xt]];case"porte":return[[-Xt,0,e,-.55,ji,Xt],[.55,0,e,Xt,ji,Xt],[-.55,2.05,e,.55,ji,Xt]];case"meur":return[[-Xt,0,e,Xt,1.15,Xt],[-Xt,1.5,e,Xt,ji,Xt],[-Xt,1.15,e,-.45,1.5,Xt],[.45,1.15,e,Xt,1.5,Xt]];case"sol":return[[-Xt,-fc,-Xt,Xt,0,Xt]];case"rampe":{let n=[];for(let i=0;i<8;i++)n.push([-Xt,0,-Xt+i*Hn/8,Xt,(i+1)*ji/8,-Xt+(i+1)*Hn/8]);return n}}return[]}function dc(s,e,t){for(let n=0;n<t;n++)[s,e]=[e,-s];return[s,e]}function Ea(s){return ey(s.t).map(([e,t,n,i,r,a])=>{let[o,c]=dc(e,n,s.r),[l,u]=dc(i,a,s.r);return{x0:s.x+Math.min(o,l),x1:s.x+Math.max(o,l),z0:s.z+Math.min(c,u),z1:s.z+Math.max(c,u),y0:s.y+t,y1:s.y+r}})}function ty(){let s=document.createElement("canvas");s.width=s.height=256;let e=s.getContext("2d");e.fillStyle="#b98a5c",e.fillRect(0,0,256,256);for(let n=0;n<8;n++)for(let i=-1;i<5;i++){let r=i*64+(n%2?32:0),a=n*32,o=150+Math.random()*40;e.fillStyle=`rgb(${o+40},${o+8},${o-30})`,e.fillRect(r+2,a+2,60,28)}for(let n=0;n<900;n++)e.fillStyle=`rgba(80,50,25,${Math.random()*.12})`,e.fillRect(Math.random()*256,Math.random()*256,2,2);let t=new mi(s);return t.colorSpace=kt,t.wrapS=t.wrapT=Dn,t}function kd(){let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d");for(let n=0;n<8;n++){let i=120+Math.random()*40;e.fillStyle=`rgb(${i+20},${i-15},${i-55})`,e.fillRect(0,n*16,128,15),e.fillStyle="rgba(40,20,5,.5)",e.fillRect(0,n*16+15,128,1)}for(let n=0;n<300;n++)e.fillStyle=`rgba(60,30,10,${Math.random()*.15})`,e.fillRect(Math.random()*128,Math.random()*128,6,1);let t=new mi(s);return t.colorSpace=kt,t.wrapS=t.wrapT=Dn,t}function Bd(s,e){let t=ty(),n={me:new et({map:t,color:"#fff3e2",roughness:.95}),en:new et({map:t,color:"#ffd2c0",roughness:.95}),trimMe:new et({color:"#3fa7d6",roughness:.6,emissive:"#1a5a7a",emissiveIntensity:.3}),trimEn:new et({color:"#e0553a",roughness:.6,emissive:"#7a2a1a",emissiveIntensity:.3}),woodMe:new et({map:kd(),color:"#f2e6d8",roughness:.9}),woodEn:new et({map:kd(),color:"#f6d0c0",roughness:.9}),ghostOk:new zt({color:"#7dffcf",transparent:!0,opacity:.35,depthWrite:!1}),ghostNo:new zt({color:"#ff5a4a",transparent:!0,opacity:.3,depthWrite:!1})},i=new Cn(1,1,1);function r(_,x,g,T){let M=i.clone(),A=_.x1-_.x0,C=_.y1-_.y0,v=_.z1-_.z0,S=M.attributes.uv,D=M.attributes.normal;for(let B=0;B<S.count;B++){let W=Math.abs(D.getX(B)),V=Math.abs(D.getY(B)),z=W>.5?v:A,G=V>.5?v:C;S.setXY(B,S.getX(B)*z/2,S.getY(B)*G/1)}let O=new lt(M,x);return O.scale.set(A,C,v),O.position.set((_.x0+_.x1)/2-g,(_.y0+_.y1)/2,(_.z0+_.z1)/2-T),O.castShadow=O.receiveShadow=!0,O}function a(_,x,g){let T=new Rt;T.position.set(_.x,0,_.z);let M=_.t==="sol"||_.t==="rampe",A=g?n.ghostOk:M?x?n.woodMe:n.woodEn:x?n.me:n.en;if(_.t==="rampe"){let C=Math.hypot(Hn,ji),v=new lt(i,A);v.scale.set(Hn,fc,C);let[S,D]=dc(0,1,_.r);v.position.set(0,_.y+ji/2-fc/2,0),v.rotation.order="YXZ",v.rotation.y=Math.atan2(S,D),v.rotation.x=-Math.atan2(ji,Hn),v.castShadow=v.receiveShadow=!g,T.add(v)}else{for(let C of Ea(_))T.add(r(C,A,_.x,_.z));if(!g&&_.t!=="sol"){let C=Ea({..._,t:"mur"})[0];T.add(r({...C,y0:C.y1-.08,y1:C.y1+.04},x?n.trimMe:n.trimEn,_.x,_.z))}}return g&&T.traverse(C=>{C.isMesh&&(C.castShadow=!1,C.renderOrder=5)}),T}let o=new Map,c=null,l="";function u(_,x,g,T){let M={id:_,sp:x,mine:g,hp:T??Vn[x.t].hp,obj:a(x,g,!1),solids:Ea(x)};for(let A of M.solids)A.piece=M,e.addSolid(A,"build");return s.add(M.obj),o.set(_,M),M}function h(_,x=!0){let g=o.get(_);g&&(e.removeSolids(g.solids),s.remove(g.obj),o.delete(_),x&&b(g))}let f=[],p=new Cn(.22,.14,.14);function b(_){let x=new L(_.sp.x,_.sp.y+1,_.sp.z);for(let g=0;g<14;g++){let T=new lt(p,_.sp.t==="sol"||_.sp.t==="rampe"?n.woodMe:_.mine?n.me:n.en);T.position.copy(x).add(new L((Math.random()-.5)*2,Math.random()*1.4-.4,(Math.random()-.5)*2)),s.add(T),f.push({m:T,v:new L((Math.random()-.5)*4,2+Math.random()*3,(Math.random()-.5)*4),t:0})}}function y(_,x){let g=o.get(_);if(!g)return;g.hp=x,g.shake=.25;let T=Math.max(.45,x/Vn[g.sp.t].hp);g.obj.traverse(M=>{M.isMesh&&(M.material===n.me||M.material===n.en||M.material===n.woodMe||M.material===n.woodEn||M.material.userData.dmg)&&(M.material.userData.dmg||(M.material=M.material.clone(),M.material.userData.dmg=!0),M.material.color.setScalar(1).multiplyScalar(T))})}function m(_){for(let x of o.values())x.shake>0&&(x.shake-=_,x.obj.position.set(x.sp.x+(Math.random()-.5)*.06*(x.shake>0),0,x.sp.z+(Math.random()-.5)*.06*(x.shake>0)));for(let x=f.length-1;x>=0;x--){let g=f[x];g.t+=_,g.v.y-=14*_,g.m.position.addScaledVector(g.v,_),g.m.rotation.x+=_*6,g.m.rotation.z+=_*4,g.t>1.4&&(s.remove(g.m),f.splice(x,1))}}function d(_,x){let g=_?[_.t,_.x,_.y,_.z,_.r].join():"";g!==l&&(c&&s.remove(c),c=_?a(_,!0,!0):null,c&&s.add(c),l=g),c&&c.traverse(T=>{T.isMesh&&(T.material=x?n.ghostOk:n.ghostNo)})}return{pieces:o,place:u,remove:h,hurt:y,update:m,setGhost:d}}function zd(s,e,t,n){let i=-Math.sin(t),r=-Math.cos(t),a=(Math.round(Math.atan2(i,r)/(Math.PI/2))%4+4)%4,[o,c]=dc(0,1,a),l=s==="sol"||s==="rampe"?1.5:.6,u=Math.round((e.x+o*l)/Hn)*Hn,h=Math.round((e.z+c*l)/Hn)*Hn,f;return s==="sol"?f=Math.round(e.y/.3)*.3:(f=n.groundAt(u,h,e.y+.5,.9),(f<e.y-1.2||f>e.y+.6)&&(f=e.y)),{t:s,x:u,y:Math.round(f*100)/100,z:h,r:a}}var Or=3,ny=.32,pu=30,mu=7,gu=3,bu=1.5,xu=[{spread:2.4,cd:[2.2,1.2],react:1.1,see:18,hear:9,wait:30,speed:.85},{spread:1.4,cd:[1.5,.8],react:.55,see:24,hear:15,wait:18,speed:1},{spread:.7,cd:[1,.5],react:.25,see:30,hear:22,wait:10,speed:1.12}],Fr=s=>Math.floor((s+nt/2)/nt),Aa=s=>Math.round(s*100)/100,Hd=s=>Math.round(s*1e3)/1e3;function Vd(s,e){let t=new Rt,n=new et({color:"#b87333",metalness:.8,roughness:.35}),i=new lt(new Qt(.035,.045,2.6,8),n);i.position.y=1.3;let r=new as(1.1,.7,10,4);r.translate(.55,0,0);let a=new lt(r,new et({color:s,emissive:s,emissiveIntensity:.25,roughness:.9,side:dn}));a.position.y=2.15;let o=new lt(new Rr(.13,0),new et({color:e,emissive:e,emissiveIntensity:2.2}));o.position.y=2.72;let c=new lt(new Qt(.22,.28,.12,10),n);c.position.y=.06;let l=new lt(new Qt(.35,.35,60,12,1,!0),new zt({color:e,transparent:!0,opacity:0,depthWrite:!1,blending:Pi,side:dn,fog:!1}));l.position.y=30,t.add(i,a,o,c,l),t.traverse(h=>{h.isMesh&&h!==l&&(h.castShadow=!0)});let u=r.attributes.position.array.slice();return{g:t,beam:l,cloth:a,wave(h,f=1){let p=r.attributes.position;for(let b=0;b<p.count;b++){let y=u[b*3];p.setZ(b,Math.sin(h*6-y*5)*.08*y*f)}p.needsUpdate=!0,o.rotation.y=h*2}}}function Gd(s){let{scene:e,world:t,player:n,camera:i,toast:r,sfx:a,pos:o}=s,c=s.ui,l={phase:"plant",t:0,flags:{me:{owner:"me",base:null,at:null,carrier:null,obj:Vd("#3f78c4","#66e6ff"),pulse:0,v:0,w:""},bot:{owner:"bot",base:null,at:null,carrier:null,obj:Vd("#c23a26","#ffb347"),pulse:0,v:0,w:""}},shots:[],meStun:0,botStun:0,meCd:0,ammo:gu,reload:0,started:!1,res:{brique:0,bois:0},build:{on:!1,sel:"mur"},pieceN:0},u=xu[1],h=null,f=P=>{h&&(P.v++,P.w=h.role,h.dirty=!0)};for(let P of Object.values(l.flags))P.obj.g.visible=!1,e.add(P.obj.g);let p=new Qt(.022,.022,.75,6).rotateX(Math.PI/2),b={me:new zt({color:"#00ffc8",toneMapped:!1}),bot:new zt({color:"#ff1f9a",toneMapped:!1})},y=[],m=new Qt(.07,.001,1,6,1,!0).translate(0,-.5,0).rotateX(Math.PI/2),d={me:new zt({color:"#00ffc8",transparent:!0,opacity:.45,blending:Pi,depthWrite:!1}),bot:new zt({color:"#ff1f9a",transparent:!0,opacity:.45,blending:Pi,depthWrite:!1})};function _(P,se,ee){let ie=new lt(p,b[P]);ie.position.copy(se);let Ee=new lt(m,d[P]);Ee.scale.set(1,1,2.2),ie.add(Ee),e.add(ie),l.shots.push({owner:P,m:ie,tr:Ee,v:ee.clone().multiplyScalar(pu),life:2.2}),P==="me"?a("zap"):x(se,1.1,!0)}function x(P,se,ee){let ie=P.distanceTo(o);if(ie>32)return;let Ee=Math.atan2(P.x-o.x,P.z-o.z),Re=Ee-(s.camYaw()+Math.PI),rt=-Math.sin(Re);a(ee?"zap":"stepfar",se*(1-ie/34),rt),c.indicator(Ee,ee?1:.55)}function g(P,se){let ee=new lt(new oi(.25,8,6),new zt({color:se,transparent:!0,opacity:.8,depthWrite:!1,blending:Pi}));ee.position.copy(P),e.add(ee),y.push({m:ee,t:0})}let T=(P,se)=>{let ee=Ut(P.y,se.y+.25,se.y+1.65);return Math.hypot(P.x-se.x,P.y-ee,P.z-se.z)<.42};function M(P,se){let ee=P.distanceTo(se),ie=Math.ceil(ee/.45),Ee=new L;for(let Re=1;Re<ie;Re++)if(Ee.lerpVectors(P,se,Re/ie),t.solidAt(Ee.x,Ee.y,Ee.z))return!1;return!0}function A(P,se){let ee=Vi(P,se);if(ee.out){let ie=P*nt,Ee=se*nt,Re=gn(ie,Ee);return t.blockedAt(ie,Ee,Re)?null:{h:Re,out:!0}}return ee.street?{h:Gi(P,se)*Hi,L:Gi(P,se),st:vd(P,se)}:null}let C=new Map,v=(P,se)=>{let ee=P+","+se;return C.has(ee)||(C.size>6e4&&C.clear(),C.set(ee,A(P,se))),C.get(ee)};function S(P,se,ee,ie){return P.out||se.out?Math.abs(P.h-se.h)<.6:!!(P.L===se.L||se.L===P.L+1&&P.st&&P.st[0]===ee&&P.st[1]===ie||P.L===se.L+1&&se.st&&se.st[0]===-ee&&se.st[1]===-ie)}function D(P,se,ee,ie,Ee=7e3){let Re=Fr(P),rt=Fr(se),w=Fr(ee),X=Fr(ie);if(!v(Re,rt)||!v(w,X))return null;let $=(ke,Ve)=>ke*100003+Ve,te=[[Math.abs(w-Re)+Math.abs(X-rt),0,Re,rt]],j=new Map([[$(Re,rt),null]]),we=new Map([[$(Re,rt),0]]),Ce=0;for(;te.length&&Ce++<Ee;){let ke=0;for(let gt=1;gt<te.length;gt++)te[gt][0]<te[ke][0]&&(ke=gt);let[,Ve,tt,ct]=te.splice(ke,1)[0];if(tt===w&&ct===X){let gt=[],Et=$(tt,ct),wt=[tt,ct];for(;wt;)gt.push(wt),wt=j.get($(wt[0],wt[1]));return gt.reverse().map(([bt,Tt])=>new L(bt*nt,v(bt,Tt).h,Tt*nt))}let Ke=v(tt,ct);for(let[gt,Et]of[[1,0],[-1,0],[0,1],[0,-1]]){let wt=tt+gt,bt=ct+Et,Tt=v(wt,bt);if(!Tt||!S(Ke,Tt,gt,Et))continue;let Je=$(wt,bt),bn=Ve+1;bn<(we.get(Je)??1e9)&&(we.set(Je,bn),j.set(Je,[tt,ct]),te.push([bn+Math.abs(w-wt)+Math.abs(X-bt),bn,wt,bt]))}}return null}function O(P,se,ee,ie,Ee){for(let Re=0;Re<200;Re++){let rt=P()*Math.PI*2,w=ie+P()*(Ee-ie),X=Fr(se+Math.cos(rt)*w),$=Fr(ee+Math.sin(rt)*w);if(Ns(X,$)!=="city")continue;let te=v(X,$);if(te&&!te.out)return new L(X*nt,te.h,$*nt)}return null}let B=320,W=new Ui(.1,8).rotateX(-Math.PI/2).scale(.85,1,1.6),V=new di(W,new zt({color:"#5a3c22",transparent:!0,opacity:.32,depthWrite:!1}),B);V.frustumCulled=!1;let z=new ft().makeTranslation(0,-999,0);for(let P=0;P<B;P++)V.setMatrixAt(P,z);e.add(V);let G=0,H=new $t,re=new L(1,1,1),pe=new ft,ye=new L;function je(P,se,ee){let ie=P.x+Math.cos(se)*.12*ee,Ee=P.z-Math.sin(se)*.12*ee,Re=t.groundAt(ie,Ee,P.y+.3,.3);Math.abs(Re-P.y)>.3||(H.setFromAxisAngle(new L(0,1,0),se),pe.compose(ye.set(ie,Re+.025,Ee),H,re),V.setMatrixAt(G,pe),V.instanceMatrix.needsUpdate=!0,G=(G+1)%B)}let K=1,ne=1;function ge(P){K=-K,je(o,n.root.rotation.y,K),P>2.4&&E(o,P>4.5?u.hear*1.4:u.hear)}let ve=zi(Math.random()*1e9|0),ue=new Fs(cc(n.model),Fs.clips);e.add(ue.root);let qe=null;function Ue(P){P=qi(P);let se=P.o+"/"+P.c;se!==qe&&(qe=se,ue.setSkin(P).catch(()=>{}))}function We(){let P=qi(s.skin?.()),se=[];for(let ee of Xi)for(let ie of ms[ee.fam])ee.id!==P.o&&se.push({o:ee.id,c:ie[0]});Ue(se[Math.random()*se.length|0])}let F={pos:O(ve,0,0,30,40)||new L(30,0,0),heading:0,speed:0,vy:0,grounded:!0,state:"plant",path:null,pi:0,goal:null,repath:0,see:0,lastSeen:null,cd:1.5,think:0,visited:new Map,idle:0},$e=O(ve,F.pos.x,F.pos.z,8,26)||F.pos.clone();ue.onStep=P=>{ne=-ne,je(F.pos,F.heading,ne),P>2.4&&F.see<=0&&l.phase==="hunt"&&x(F.pos,P>4?1:.7,!1)};function yt(P){F.goal=P,F.path=D(F.pos.x,F.pos.z,P.x,P.z),F.pi=1,F.repath=4}yt($e);function J(P,se,ee,ie){P.pos.x+=se*ie,P.pos.z+=ee*ie;for(let Re=0;Re<2;Re++)for(let rt of t.solidsNear(P.pos.x,P.pos.z,1)){if(rt.y1<=P.pos.y+.42||rt.y0>=P.pos.y+1.75)continue;let w=Ut(P.pos.x,rt.x0,rt.x1),X=Ut(P.pos.z,rt.z0,rt.z1),$=P.pos.x-w,te=P.pos.z-X,j=$*$+te*te;if(j<.09&&j>1e-8){let we=Math.sqrt(j),Ce=(.3-we)/we;P.pos.x+=$*Ce,P.pos.z+=te*Ce}}let Ee=t.groundAt(P.pos.x,P.pos.z,P.pos.y,.5);P.vy-=19*ie,P.pos.y+=P.vy*ie,P.pos.y<=Ee?(P.pos.y=Ee,P.vy=0,P.grounded=!0):P.pos.y-Ee<.5&&P.vy<=0?(P.pos.y=Ee,P.vy=0):P.grounded=!1,P.pos.y<-20&&P.pos.set(0,0,0)}let qt=P=>P.carrier==="me"?o:P.carrier==="bot"?F.pos:P.at;function it(P,se){let ee=l.flags[P];ee.base=se.clone(),ee.at=se.clone(),ee.carrier=null,ee.obj.g.visible=!0,f(ee),ee.pulse=4,P==="me"&&(a("chime"),r("Drapeau cach\xE9. Trouve le drapeau rouge et rapporte-le ici."))}function ht(P){for(let se of Object.values(l.flags))if(se.carrier===P){let ee=(P==="me"?o:F.pos).clone();se.carrier=null,se.at=ee,f(se),P==="me"&&r("Tu as l\xE2ch\xE9 le drapeau !")}}function Me(P){P==="me"?(l.meStun=Or,n.gesture(Or,"fix"),a("wood"),ht("me"),s.onStun?.()):(F.stun=Or,ue.gesture(Or,"fix"),a("wood"),ht("bot"),F.state==="carry"&&(F.state="hunt"))}function Ze(P){l.phase!=="end"&&(h&&P&&(h.win=h.role,h.dirty=!0),l.phase="end",c.end(P),a("chime"))}function Pe(){if(l.meStun>0||l.phase==="end")return null;let P=l.flags.me,se=l.flags.bot;if(l.phase==="lobby")return null;if(l.build.on){let ee=Vn[l.build.sel];return Ta(l.res,ee.cost)?st?{label:`Poser : ${ee.label} (${wa(ee.cost)})`,act:()=>U()}:{label:"Pas de place ici",act:()=>{}}:{label:`${ee.label} : il faut ${wa(ee.cost)}`,act:()=>r("Ramasse des briques \u{1F9F1} et du bois \u{1FAB5} dans la ville et les ruines.")}}return l.phase==="plant"?{label:"Planter mon drapeau ici",act:()=>{it("me",o.clone()),l.phase="hunt"}}:!se.carrier&&se.at&&se.at.distanceTo(o)<1.6?{label:"Voler le drapeau rouge",act:()=>{se.carrier="me",f(se),a("pick"),r("Tu as le drapeau ! Rapporte-le \xE0 ton drapeau.")}}:!P.carrier&&P.at&&P.base&&P.at.distanceTo(P.base)>.5&&P.at.distanceTo(o)<1.6?{label:"Remettre mon drapeau en place",act:()=>{P.at=P.base.clone(),f(P),a("chime")}}:null}function I(P,se){if(l.meStun>0||l.meCd>0||l.phase==="end"||l.phase==="lobby"||l.reload>0)return!1;if(l.ammo<=0)return l.reload=bu,n.reload(),!1;l.meCd=ny,l.ammo--;let ee=o.clone().add(new L(0,1.5,0)),ie=F.pos.clone().add(new L(0,1.1,0)),Ee=ie.clone().sub(ee),Re=Ee.length(),rt=Ee.clone().normalize().angleTo(P);if(!(F.stun>0)&&Re<38&&rt<(se?.16:.07)&&M(ee,ie)){let w=Re/pu;Ee.y+=.5*mu*w*w,P=P.clone().lerp(Ee.normalize(),se?.9:.6).normalize()}return _("me",ee,P),h&&(h.shotId++,h.shots.push([h.shotId,...ee.toArray().map(Aa),...P.toArray().map(Hd)]),h.shots.length>4&&h.shots.shift(),h.lastShot=l.t,h.dirty=!0),n.shoot(),l.ammo<=0&&(l.reload=bu,setTimeout(()=>n.reload(),350)),E(o,30),!0}function E(P,se){F.pos.distanceTo(P)<Math.min(se,u.hear*(se>20?2:1))&&F.see<=0&&l.phase==="hunt"&&(F.hint=P.clone())}let Q=new L;function de(P,se){if(!l.started){ue.update(P,0,se);return}l.t+=P,l.meCd=Math.max(0,l.meCd-P),l.reload>0&&(l.reload-=P,l.reload<=0&&(l.ammo=gu,a("reload"))),c.ammo(l.ammo,l.reload>0?1-l.reload/bu:1),l.meStun>0&&(l.meStun-=P);for(let Ee=l.shots.length-1;Ee>=0;Ee--){let Re=l.shots[Ee];Re.life-=P;let rt=Re.life<=0,w=4;for(let X=0;X<w&&!rt;X++){Re.v.y-=mu*P/w,Re.m.position.addScaledVector(Re.v,P/w),Re.m.lookAt(Q.copy(Re.m.position).add(Re.v));let $=Re.m.position,te=t.solidHit($.x,$.y,$.z);te?(rt=!0,g($,Re.owner==="me"?"#5dffd8":"#ff5fc8"),te.piece?k(te.piece,Re.owner):a("step",1.5)):Re.owner==="me"&&h&&h.opp&&!(F.stun>0)&&T($,F.pos)?(rt=!0,g($,"#5dffd8")):Re.owner==="me"&&!h&&!(F.stun>0)&&T($,F.pos)?(rt=!0,g($,"#5dffd8"),Me("bot"),a("hit"),c.hit(),r("Touch\xE9 ! Le rival est \xE9tourdi.")):Re.owner==="bot"&&!(l.meStun>0)&&T($,o)&&(rt=!0,g($,"#ff5fc8"),Me("me"),r("\xC9tourdi !"))}rt&&(e.remove(Re.m),l.shots.splice(Ee,1))}for(let Ee=y.length-1;Ee>=0;Ee--){let Re=y[Ee];Re.t+=P,Re.m.scale.setScalar(1+Re.t*6),Re.m.material.opacity=.8*(1-Re.t/.35),Re.t>.35&&(e.remove(Re.m),y.splice(Ee,1))}h?St(P,se):ae(P,se),l.phase!=="lobby"&&Oe(P),he(),Le.update(P);for(let Ee of Object.values(l.flags)){if(Ee.obj.g.visible=!!(Ee.at||Ee.carrier),!Ee.at&&!Ee.carrier)continue;let Re=Ee.obj;if(Ee.carrier){let w=Ee.carrier==="me"?n:ue;Re.g.position.copy(Ee.carrier==="me"?o:F.pos),Re.g.rotation.y=w.root.rotation.y+Math.PI,Re.g.position.addScaledVector(new L(Math.sin(w.root.rotation.y),0,Math.cos(w.root.rotation.y)),-.25),Re.g.position.y+=.35,Re.g.scale.setScalar(.75)}else Re.g.position.copy(Ee.at),Re.g.rotation.y=0,Re.g.scale.setScalar(1);Re.wave(se,Ee.carrier?2:1),Ee.pulse-=P;let rt=Ee.carrier?7:25;Ee.pulse<-rt&&(Ee.pulse=2.2),Re.beam.material.opacity=Ee.pulse>0?Math.sin(Ee.pulse/2.2*Math.PI)*.35:0,!h&&(Ee.pulse>2.1&&Ee.owner==="me"&&!Ee.carrier&&(F.hint=Ee.at.clone().add(new L((ve()-.5)*16,0,(ve()-.5)*16))),Ee.pulse>2.1&&Ee.carrier==="me"&&(F.hint=o.clone()))}let ee=l.flags.me,ie=l.flags.bot;l.phase==="hunt"&&ie.carrier==="me"&&ee.at&&!ee.carrier&&o.distanceTo(ee.at)<2.2&&ee.at.distanceTo(ee.base)<.5&&Ze(!0),!h&&l.phase==="hunt"&&ee.carrier==="bot"&&ie.at&&F.pos.distanceTo(ie.at)<2.2&&Ze(!1),c.status(be()),c.compass(ee.base&&ee.carrier!=="me"?Math.atan2(ee.at?qt(ee).x-o.x:0,ee.at?qt(ee).z-o.z:0):null,ee.at?o.distanceTo(qt(ee)):0)}function be(){let P=l.flags.me,se=l.flags.bot;return l.phase==="lobby"?h?`Salle ${h.code} : en attente d\u2019un adversaire\u2026`:"":l.phase==="plant"?"Cache ton drapeau : choisis un endroit et plante-le":l.phase==="end"?"":l.meStun>0?"\xC9tourdi\u2026":P.carrier==="bot"?"Ton drapeau est vol\xE9 ! \xC9tourdis le rival pour le r\xE9cup\xE9rer":h&&!se.base?"Le rival cache son drapeau\u2026 explore la ville":se.carrier==="me"?"Rapporte le drapeau rouge \xE0 ton drapeau":P.at&&P.base&&P.at.distanceTo(P.base)>.5?"Ton drapeau tra\xEEne par terre : va le remettre en place":"Trouve le drapeau rouge (il s\u2019illumine de temps en temps)"}function ae(P,se){let ee=l.flags.me,ie=l.flags.bot,Ee=0,Re=0,rt=0;if(F.stun>0)F.stun-=P;else if(l.phase!=="end"){F.think-=P,F.cd-=P,F.repath-=P;let w=F.pos.clone().add(new L(0,1.55,0)),X=o.clone().add(new L(0,1.4,0)),$=F.pos.distanceTo(o);if(F.think<=0){F.think=.25;let Ce=new L(Math.sin(F.heading),0,Math.cos(F.heading)),ke=o.clone().sub(F.pos).setY(0).normalize();$<u.see&&(Ce.dot(ke)>-.2||$<6)&&l.meStun<=0&&M(w,X)&&(F.see<=0&&(F.react=u.react),F.see=3.5,F.lastSeen=o.clone()),l.phase==="hunt"&&F.state!=="carry"&&!ee.carrier&&ee.at&&F.pos.distanceTo(ee.at)<11&&M(w,ee.at.clone().add(new L(0,1.5,0)))&&(F.state="grab",yt(ee.at.clone())),ie.carrier==="me"&&F.state!=="carry"&&(F.state="recover"),!ie.carrier&&ie.at&&ie.base&&ie.at.distanceTo(ie.base)>.5&&F.state!=="carry"&&(F.state="restore")}if(F.see-=P,F.react=(F.react||0)-P,F.see>2.5&&F.react<=0&&F.cd<=0&&$<u.see&&l.meStun<=0){F.cd=u.cd[1]+ve()*(u.cd[0]-u.cd[1]);let Ce=u.spread*(.4+$/30),ke=o.clone().add(new L((ve()-.5)*Ce,1+(ve()-.5)*Ce*.6,(ve()-.5)*Ce)),Ve=w.clone(),tt=ke.sub(Ve),ct=tt.length()/pu;tt.y+=.5*mu*ct*ct,_("bot",Ve,tt.normalize()),ue.shoot()}let te=Ce=>F.pos.distanceTo(Ce)<1.4;if(F.state==="plant")(!F.path||te($e)||F.pi>=(F.path?.length||0))&&(it("bot",F.pos.clone()),F.state="wait",F.wait=u.wait,F.goal=null,F.path=null);else if(F.state==="wait")F.wait-=P,(F.wait<=0||F.see>0)&&(F.state="hunt");else if(F.state==="grab")ee.carrier||!ee.at?F.state="hunt":F.pos.distanceTo(ee.at)<1.5?(ee.carrier="bot",F.state="carry",r("Le rival a vol\xE9 ton drapeau !"),a("creak"),yt(ie.at.clone())):F.repath<=0&&yt(ee.at.clone());else if(F.state==="carry")ee.carrier!=="bot"?F.state="hunt":(F.repath<=0||!F.path)&&yt(ie.at.clone());else if(F.state==="recover")ie.carrier!=="me"?F.state="hunt":(F.repath<=0||!F.path)&&yt((F.see>0?o:F.hint||o).clone());else if(F.state==="restore")ie.at&&ie.base&&ie.at.distanceTo(ie.base)<.5?F.state="hunt":ie.at&&F.pos.distanceTo(ie.at)<1.5?(ie.at=ie.base.clone(),F.state="hunt"):(F.repath<=0||!F.path)&&yt(ie.at.clone());else if(F.state==="hunt"){if(F.see>0&&$<14&&$>6)F.repath<=0&&yt(o.clone());else if(F.hint)yt(F.hint),F.hint=null;else if(!F.path||F.pi>=F.path.length||F.repath<-12){let Ce=O(ve,F.pos.x,F.pos.z,14,40)||O(ve,0,0,5,40);Ce&&yt(Ce)}}if(F.path&&F.pi<F.path.length){let Ce=F.path[F.pi];Q.set(Ce.x-F.pos.x,0,Ce.z-F.pos.z);let ke=Q.length();ke<.5?F.pi++:(Q.divideScalar(ke),rt=(F.state==="carry"||F.state==="recover"?4.4:F.see>0?3.6:2.6)*u.speed,F.see>0&&$<7&&F.state==="hunt"&&(rt=0),Ee=Q.x,Re=Q.z)}if(F.idle=F.speed<.3&&rt>0?F.idle+P:0,F.idle>.8&&F.cd<=0){let Ce=Y(F.pos,3.2);if(Ce){let ke=F.pos.clone().add(new L(0,1.4,0)),Ve=new L(Ce.sp.x,Ce.sp.y+1.1,Ce.sp.z);_("bot",ke,Ve.sub(ke).normalize()),ue.shoot(),F.cd=.7}}F.idle>3&&(F.idle=0,F.path=null,F.vy=6.6);let j=F.see>0&&$<18?Math.atan2(o.x-F.pos.x,o.z-F.pos.z):Ee||Re?Math.atan2(Ee,Re):F.heading,we=Math.atan2(Math.sin(j-F.heading),Math.cos(j-F.heading));F.heading+=we*(1-Math.exp(-P*8))}F.speed=en(F.speed,rt,1-Math.exp(-P*6)),J(F,Ee*F.speed,Re*F.speed,P),ue.root.position.copy(F.pos),ue.root.rotation.y=F.heading,ue.air=!F.grounded,ue.update(P,F.stun>0?0:F.speed,se)}let De=new Cn(.34,.16,.18),_e=new et({color:"#c98f5a",roughness:.95}),Ie=new et({color:"#8a5a34",roughness:.9}),Xe={brique:new zt({color:"#ffb27a",transparent:!0,opacity:.45,depthWrite:!1}),bois:new zt({color:"#c8ff8a",transparent:!0,opacity:.45,depthWrite:!1})},le=[];function Se(P,se,ee){let ie=new Rt;if(se==="brique")for(let Re=0;Re<7;Re++){let rt=new lt(De,_e);rt.position.set((Re%3-1)*.36,.08+Math.floor(Re/3)*.16,Re%2*.05),rt.rotation.y=Re%2*.12,rt.castShadow=!0,ie.add(rt)}else for(let Re=0;Re<6;Re++){let rt=new lt(new Cn(1.3,.07,.2),Ie);rt.position.set(Re%2*.1,.04+Math.floor(Re/2)*.08,(Re%3-1)*.22),rt.rotation.y=Re%2*.25,rt.castShadow=!0,ie.add(rt)}let Ee=new lt(new Oo(.75,.85,24).rotateX(-Math.PI/2),Xe[se]);Ee.position.y=.03,ie.add(Ee),ie.position.copy(P),ie.rotation.y=Math.random()*6,e.add(ie),le.push({g:ie,at:P.clone(),kind:se,n:ee,ring:Ee})}let Te=zi(Math.random()*1e9|0);function Oe(P){let se=0;for(;le.length<15&&se++<6;){let ee=O(Te,o.x,o.z,14,60);!ee||le.some(ie=>ie.at.distanceTo(ee)<9)||(ee.y=t.groundAt(ee.x,ee.z,ee.y+.5,.6),Se(ee,Te()<.55?"brique":"bois",3+Math.floor(Te()*3)))}for(let ee=le.length-1;ee>=0;ee--){let ie=le[ee];ie.ring.material.opacity=.3+Math.sin(l.t*3+ee)*.15;let Ee=Math.hypot(ie.at.x-o.x,ie.at.z-o.z);Ee<1.3&&Math.abs(ie.at.y-o.y)<1.2&&l.meStun<=0?(l.res[ie.kind]=Math.min(40,l.res[ie.kind]+ie.n),a("pick"),r(`+${ie.n} ${ie.kind==="brique"?"briques":"bois"} ${du[ie.kind]}  (${l.res.brique}\u{1F9F1} \xB7 ${l.res.bois}\u{1FAB5})`),e.remove(ie.g),le.splice(ee,1)):Ee>80&&(e.remove(ie.g),le.splice(ee,1))}}let Le=Bd(e,t),dt=null,st=!1,It={mur:1,porte:1,meur:1},q=P=>{let se=[[0,1],[1,0],[0,-1],[-1,0]][P.r];return(It[P.t]?"w":P.t)+":"+Math.round((P.x+se[0]*(It[P.t]?Hn/2:0))*10)+","+Math.round((P.z+se[1]*(It[P.t]?Hn/2:0))*10)+","+Math.round(P.y*10)+(P.t==="rampe"?","+P.r:"")};function Fe(P){let se=q(P);for(let ee of Le.pieces.values())if(q(ee.sp)===se)return!1;if(P.t==="sol"||P.t==="rampe")return!0;for(let ee of Ea(P))for(let ie of[o,F.pos])if(!(ie===F.pos&&!ue.root.visible)&&ie.x>ee.x0-.25&&ie.x<ee.x1+.25&&ie.z>ee.z0-.25&&ie.z<ee.z1+.25&&ie.y<ee.y1-.3&&ie.y+1.7>ee.y0)return!1;return!0}function he(){if(!l.build.on||l.phase==="end"||l.phase==="lobby"||l.meStun>0){Le.setGhost(null),dt=null;return}let P=zd(l.build.sel,o,s.camYaw(),t);for(let se=0;se<3&&!Fe(P);se++){let ee={...P,y:P.y+2.4};if(Fe(ee)){P=ee;break}}dt=P,st=Fe(P)&&Ta(l.res,Vn[P.t].cost),Le.setGhost(P,st)}function N(){return[...Le.pieces.values()].filter(P=>P.mine)}function U(){if(!dt||!st)return;let P=Vn[dt.t];N().length>=40&&(r("40 pi\xE8ces au maximum : les plus anciennes tombent."),Le.remove(N()[0].id));for(let[se,ee]of Object.entries(P.cost))l.res[se]-=ee;Le.place("m"+ ++l.pieceN,{...dt},!0),a("build"),n.gesture(.5),h&&(h.dirty=!0),he()}function k(P,se){if(a("chip",1,0),P.mine&&se==="me")return;if(!P.mine){Le.hurt(P.id,P.hp);return}let ee=P.hp-1;ee<=0?(Le.remove(P.id),a("crumble")):Le.hurt(P.id,ee),h&&(h.dirty=!0)}function Y(P,se){let ee=null,ie=se;for(let Ee of Le.pieces.values()){let Re=Math.hypot(Ee.sp.x-P.x,Ee.sp.z-P.z);Re<ie&&(ie=Re,ee=Ee)}return ee}function oe(P){if(!Array.isArray(P))return;let se=JSON.stringify(P);if(se===h.lastBd)return;h.lastBd=se;let ee=new Set;for(let ie of P){if(!Array.isArray(ie)||ie.length!==7||!Vn[ie[1]])continue;let Ee="o"+ie[0];ee.add(Ee);let Re={t:ie[1],x:+ie[2],y:+ie[3],z:+ie[4],r:(ie[5]|0)&3},rt=Le.pieces.get(Ee);rt?rt.hp!==ie[6]&&Le.hurt(Ee,ie[6]):Le.place(Ee,Re,!1,ie[6])}for(let ie of[...Le.pieces.values()])!ie.mine&&!ee.has(ie.id)&&(Le.remove(ie.id),a("crumble",.6))}function xe(){for(let P of[...Le.pieces.keys()])Le.remove(P,!1);l.res={brique:0,bois:0}}let fe=P=>P?new L(P[0],P[1],P[2]):null,ce=P=>({v:P.v,w:P.w,b:P.base?P.base.toArray().map(Aa):null,at:P.at?P.at.toArray().map(Aa):null,c:P.carrier?P.carrier==="me"?h.role:h.oppRole:null});function Ae(P,se){if(!se||typeof se.v!="number"||!(se.v>P.v||se.v===P.v&&String(se.w)>P.w))return;let ee=P.carrier==="me";P.v=se.v,P.w=String(se.w),P.base=fe(se.b),P.at=fe(se.at),P.carrier=se.c===h.role?"me":se.c===h.oppRole?"bot":null,P.owner==="me"&&P.carrier==="bot"&&(r("Le rival a vol\xE9 ton drapeau !"),a("creak")),ee&&P.carrier!=="me"&&r("Tu as perdu le drapeau.")}function Qe(){let P=h.role==="a"?-30:30;return O(zi(Math.random()*1e9|0),0,P,0,10)||new L(0,0,P*.5)}function _t(P){h.g=P,h.win=null,h.shots=[],h.seenShot=0,h.dirty=!0;for(let ee of Object.values(l.flags))ee.base=ee.at=null,ee.carrier=null,ee.v=0,ee.w="",ee.obj.g.visible=!1;for(let ee of l.shots)e.remove(ee.m);l.shots.length=0,l.meStun=0,l.ammo=gu,l.reload=0,F.stun=0,xe(),h.lastBd="",l.phase=h.opp?"plant":"lobby";let se=Qe();s.teleport?.(se),c.endHide?.()}function ut(){let P=l.flags.me,se=l.flags.bot,ee={};ee[h.role]=ce(P),h.oppRole&&(ee[h.oppRole]=ce(se)),h.r.presence({r:h.role,g:h.g,sk:qi(s.skin?.()),ph:l.phase,p:o.toArray().map(Aa),h:Hd(n.root.rotation.y),s:Aa(s.speed?.()||0),a:n.air?1:0,st:l.meStun>0?1:0,sh:h.shots,f:ee,win:h.win,bd:N().map(ie=>[+ie.id.slice(1),ie.sp.t,ie.sp.x,ie.sp.y,ie.sp.z,ie.sp.r,ie.hp])}).catch(()=>{})}function Ft(){let P=null;for(let se of h.r.peers()){if(se.sameTab||se.kind!=="viewer")continue;let ee=se.presence;!ee||ee.r!=="a"&&ee.r!=="b"||!Array.isArray(ee.p)||ee.r!==h.role&&(!P||se.updatedAt>P.updatedAt)&&(P=se)}return P}let pt=new L;function St(P,se){h.sendT-=P;let ee=Ft(),ie=ee?.presence;if(ie&&!h.opp?(h.opp=ee.peer,h.oppRole=ie.r,ue.root.visible=!0,F.pos.copy(fe(ie.p)),pt.copy(F.pos),r("Un adversaire est arriv\xE9. Cache ton drapeau !"),a("chime"),l.phase==="lobby"&&(l.phase="plant",s.teleport?.(Qe())),h.dirty=!0):!ie&&h.opp&&(h.gone=(h.gone||0)+P,h.gone>4&&(h.opp=null,h.gone=0,ue.root.visible=!1,r("Ton adversaire est parti."),l.phase!=="end"&&(l.phase="lobby"))),ie){if(h.gone=0,typeof ie.g=="number"&&ie.g>h.g&&_t(ie.g),Ue(ie.sk),ie.g===h.g){if(ie.f&&(Ae(l.flags.me,ie.f[h.role]),Ae(l.flags.bot,ie.f[h.oppRole])),oe(ie.bd),ie.win&&ie.win===h.oppRole&&l.phase!=="end"&&(l.phase="end",c.end(!1),a("chime")),Array.isArray(ie.sh))for(let w of ie.sh){if(!Array.isArray(w)||w.length!==7||!(w[0]>h.seenShot)||(h.seenShot=w[0],l.phase==="end"))continue;let X=new L(w[1],w[2],w[3]),$=new L(w[4],w[5],w[6]);X.distanceTo(F.pos)<6&&$.lengthSq()>.5&&(_("bot",X,$.normalize()),ue.shoot())}let rt=ie.st?1:0;rt&&!(F.stun>0)&&(ue.gesture(Or,"fix"),h.lastShot!=null&&l.t-h.lastShot<3&&(a("hit"),c.hit(),r("Touch\xE9 ! Le rival est \xE9tourdi."))),F.stun=rt?Or:0}pt.fromArray(ie.p),pt.distanceTo(F.pos)>8&&F.pos.copy(pt),F.pos.lerp(pt,1-Math.exp(-P*12));let Ee=+ie.h||0,Re=Math.atan2(Math.sin(Ee-F.heading),Math.cos(Ee-F.heading));F.heading+=Re*(1-Math.exp(-P*14)),F.speed=+ie.s||0,F.grounded=!ie.a}ue.root.position.copy(F.pos),ue.root.rotation.y=F.heading,ue.air=!F.grounded,ue.update(P,F.stun>0?0:F.speed,se),(h.sendT<=0||h.dirty)&&(h.sendT=1/15,h.dirty=!1,ut())}function Vt(P){h={r:P.r,role:P.role,code:P.code,g:1,opp:null,oppRole:P.role==="a"?"b":"a",shots:[],shotId:0,seenShot:0,sendT:0,dirty:!0,win:null,lastShot:null},h.oppRole=null,ue.root.visible=!1,F.state="net",l.phase="lobby",l.started=!0,s.teleport?.(Qe())}return{S:l,B:F,bot:ue,update:de,playerAction:Pe,playerShoot:I,playerStep:ge,start(P,se){if(se)return Vt(se);u=xu[P]??xu[1],l.started=!0,We()},again(){if(!h)return location.reload();_t(h.g+1)},net:()=>h,toggleBuild(P){return l.build.on=P??!l.build.on,he(),l.build.on},selectPiece(P){Vn[P]&&(l.build.sel=P,l.build.on=!0,he())},buildState:()=>({on:l.build.on,sel:l.build.sel,res:l.res}),pieces:()=>[...Le.pieces.values()].map(P=>({...P.sp,hp:P.hp,mine:P.mine})),stunned:()=>l.meStun>0,restart:()=>location.reload()}}var iy=new URLSearchParams(location.search).get("salle")||"wss://tabula.samuel-desbrus.workers.dev";function Wd(){return{join(s){let e=s.replace(/^qasr-/,"").toUpperCase();return new Promise((t,n)=>{let i={},r=null,a="moi",o=!1,c=!1,l=500,u=null,h=0,f=new Map,p=`${iy}/salle/qasr/${e}`,b=()=>{u=null,h=Date.now(),r&&r.readyState===1&&r.send(JSON.stringify({p:i}))},y={name:s,presence(d){return i=Object.freeze({...i,...d}),u||(u=setTimeout(b,Math.max(0,80-(Date.now()-h)))),Promise.resolve()},peers(){let d=Date.now(),_=[{peer:a,by:null,isMe:!0,sameTab:!0,kind:"viewer",guest:!1,presence:i,updatedAt:d}];for(let x of f.values())_.push(x);return _},connected:()=>!!r&&r.readyState===1,leave(){o=!0;try{r?.close()}catch{}return Promise.resolve()}},m=()=>{r=new WebSocket(p),r.onopen=()=>{l=500,r.send(JSON.stringify({bonjour:1})),b(),c||(c=!0,t(y))},r.onmessage=d=>{let _;try{_=JSON.parse(d.data)}catch{return}_.moi?a=_.moi:_.bonjour?b():_.parti?f.delete(_.parti):_.peer&&_.p&&typeof _.p=="object"&&f.set(_.peer,Object.freeze({peer:_.peer,by:null,isMe:!1,sameTab:!1,kind:"viewer",guest:!1,presence:Object.freeze(_.p),updatedAt:Date.now()}))},r.onclose=d=>{if(!c){n(Object.assign(new Error("salle"),{code:d.code===1006?"injoignable":"pleine"}));return}f.clear(),o||(setTimeout(m,l),l=Math.min(l*2,8e3))}};m()})}}}var Yt=null,Br,mc,kr,_u,Xd=0;function Ca(){if(Yt){Yt.resume?.();return}try{Yt=new(window.AudioContext||window.webkitAudioContext)}catch{return}Br=Yt.createGain(),Br.gain.value=.9,Br.connect(Yt.destination);let s=Yt.sampleRate*3,e=Yt.createBuffer(1,s,Yt.sampleRate),t=e.getChannelData(0),n=0;for(let a=0;a<s;a++)n=(n+.02*(Math.random()*2-1))/1.02,t[a]=n*3.5;_u=Yt.createBuffer(1,Yt.sampleRate,Yt.sampleRate);let i=_u.getChannelData(0);for(let a=0;a<i.length;a++)i[a]=Math.random()*2-1;let r=Yt.createBufferSource();r.buffer=e,r.loop=!0,kr=Yt.createBiquadFilter(),kr.type="bandpass",kr.frequency.value=400,kr.Q.value=.7,mc=Yt.createGain(),mc.gain.value=0,r.connect(kr).connect(mc).connect(Br),r.start()}function qd(s,e){if(!Yt)return;let t=Yt.currentTime;if(kr.frequency.setTargetAtTime(320+180*Math.sin(s*.13)+110*Math.sin(s*.37),t,.5),mc.gain.setTargetAtTime(.2+.1*Math.sin(s*.21)+.05*Math.sin(s*.71),t,.6),e>.5&&t>Xd){Xd=t+.5+Math.random()*1.2;let n=4300+Math.random()*500;for(let i=0;i<3;i++)Gn(n,t+i*.07,.04,.012*e)}}var Ra=null;function Gn(s,e,t,n,i="sine"){let r=Ra||jd(),a=Yt.createOscillator(),o=Yt.createGain();return a.type=i,a.frequency.value=s,o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(n,e+.005),o.gain.exponentialRampToValueAtTime(1e-4,e+t),a.connect(o).connect(r),a.start(e),a.stop(e+t+.05),a}function In(s,e,t,n,i,r=1){let a=Ra||jd(),o=Yt.createBufferSource(),c=Yt.createBiquadFilter(),l=Yt.createGain();return o.buffer=_u,c.type=n,c.frequency.value=i,c.Q.value=r,l.gain.setValueAtTime(t,s),l.gain.exponentialRampToValueAtTime(1e-4,s+e),o.connect(c).connect(l).connect(a),o.start(s,Math.random()*.5),o.stop(s+e+.05),c}function jd(){return Br}function ks(s,e=1,t=0){if(!Yt)return;let n=Yt.currentTime;if(Ra=null,t&&Yt.createStereoPanner){let i=Yt.createStereoPanner();i.pan.value=Math.max(-1,Math.min(1,t)),i.connect(Br),Ra=i}switch(s){case"whoosh":{In(n,.25,.22*e,"bandpass",900,1.2).frequency.linearRampToValueAtTime(2600,n+.2),Gn(300,n,.08,.08*e,"triangle");break}case"zap":{Gn(1400,n,.16,.09*e,"square").frequency.exponentialRampToValueAtTime(220,n+.15),Gn(2100,n,.1,.05*e,"sawtooth").frequency.exponentialRampToValueAtTime(400,n+.1);break}case"build":In(n,.14,.35*e,"lowpass",500),Gn(180,n,.1,.12*e,"triangle"),In(n+.07,.08,.15*e,"bandpass",1500,3);break;case"chip":In(n,.08,.25*e,"bandpass",1100,2);break;case"crumble":for(let i=0;i<5;i++)In(n+i*.07,.25,.22*e,"lowpass",400+i*120);break;case"hit":Gn(880,n,.12,.12*e,"square"),Gn(1320,n+.05,.18,.1*e);break;case"reload":In(n,.08,.2*e,"bandpass",1800,4),In(n+.18,.08,.2*e,"bandpass",2200,4);break;case"stepfar":In(n,.1,.09*e,"lowpass",700);break;case"step":In(n,.09,.05*e,"lowpass",900);break;case"wood":In(n,.12,.5,"bandpass",380,3),Gn(140,n,.12,.25,"triangle");break;case"creak":{Gn(220,n,.7,.05,"sawtooth").frequency.linearRampToValueAtTime(150,n+.7);break}case"splash":In(n,.6,.35,"bandpass",1400,.8),In(n+.15,.4,.15,"highpass",2500);break;case"pour":for(let i=0;i<8;i++)In(n+i*.3,.5,.12,"bandpass",1100+Math.random()*600,1);break;case"rope":for(let i=0;i<6;i++)In(n+i*.22,.12,.12,"bandpass",700,4);break;case"pick":Gn(660,n,.18,.12),Gn(990,n+.06,.2,.08);break;case"fire":In(n,.5,.25,"lowpass",600),Gn(520,n+.05,.4,.05);break;case"chime":[523,659,784].forEach((i,r)=>Gn(i,n+r*.12,1.4,.07));break}Ra=null}var yu=new URLSearchParams(location.search).has("test"),Ne=s=>document.getElementById(s),sy={well:!1,door:!1,garden:!1,lamps:[!1,!1,!1],figs:0,dates:0,water:!1,a:.72*Math.PI,day:1};async function Yd(s){let e={};try{e=JSON.parse(localStorage.getItem("qasr.v1")||"{}")}catch{}let t=Object.assign(structuredClone(sy),e,s?.qasr||{}),n=()=>{try{localStorage.setItem("qasr.v1",JSON.stringify(t))}catch{}};window.claude?.hot?.snapshot?.(()=>({qasr:t}));let i=Ne("c"),r=matchMedia("(pointer: coarse)").matches,a=new Eo({canvas:i,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:yu});a.setPixelRatio(Math.min(devicePixelRatio,r?1.5:2)),a.shadowMap.enabled=!0,a.shadowMap.type=dh,a.toneMapping=mh,a.toneMappingExposure=1.15;let o=new To,c=new cn(55,1,.1,1500);o.fog=new wo("#cfdce6",35,120);let l={uTop:{value:new Ge},uHor:{value:new Ge},uSun:{value:new L(0,1,0)},uSunCol:{value:new Ge},uNight:{value:0},uTime:{value:0}},u=new lt(new oi(1e3,32,16),new Yn({uniforms:l,side:Mn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
      uniform vec3 uTop, uHor, uSun, uSunCol; uniform float uNight, uTime; varying vec3 vDir;
      void main(){
        vec3 d = normalize(vDir);
        float h = max(d.y, 0.0);
        vec3 col = mix(uHor, uTop, pow(h, 0.5));
        if (d.y < 0.0) col = uHor * 0.92;
        float s = max(dot(d, uSun), 0.0);
        float day = 1.0 - uNight;
        col += uSunCol * (pow(s, 900.0) * 6.0 * day + pow(s, 14.0) * 0.32 + pow(s, 3.0) * 0.14 * (1.0 - h));
        float m = max(dot(d, -uSun), 0.0);
        col += vec3(0.85, 0.9, 1.0) * (smoothstep(0.99955, 0.9997, m) * 1.4 + pow(m, 60.0) * 0.12) * uNight;
        if (uNight > 0.01 && d.y > 0.0) {
          vec3 p = d * 260.0; vec3 ip = floor(p); vec3 fp = fract(p) - 0.5;
          float r = fract(sin(dot(ip, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
          float star = step(0.985, r) * smoothstep(0.22, 0.0, length(fp)) * smoothstep(0.0, 0.25, d.y);
          col += vec3(star) * uNight * (0.7 + 0.3 * sin(uTime * 2.0 + r * 80.0)) * 1.4;
        }
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));u.frustumCulled=!1,o.add(u);let h=new Ls("#ffffff",3),f=r?1024:2048;h.castShadow=!0,h.shadow.mapSize.set(f,f),Object.assign(h.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:260}),h.shadow.bias=-5e-4,h.shadow.normalBias=.04,o.add(h,h.target);let p=new zo("#bcd2ee","#c89a6a",.9);o.add(p);let b=[[-.45,"#04071a","#141a37","#9fb3e6",.55,"#3e528f","#211c26",.8],[-.15,"#101839","#3f416c","#a9b8e8",.5,"#5561a0","#2c2430",.8],[-.05,"#1d2c5c","#9a5e66","#ff7a3d",.04,"#6a5f8e","#3a2a2e",.55],[0,"#2c4377","#ec8a58","#ff7a3d",.8,"#8a7fa8","#7a4a32",.6],[.13,"#4e77b7","#f4bf86","#ffad62",2.5,"#a8b5d6","#a8744a",.72],[.4,"#3d7bc7","#cddbe6","#fff0d8",3.1,"#bcd2ee","#c89a6a",.88],[1.01,"#2f6bbf","#c2d6ea","#fff6e8",3.3,"#c0d6f0","#c89a6a",.95]].map(([R,Z,me,ze,Ye,ot,Lt,nn])=>({e:R,top:new Ge(Z),hor:new Ge(me),sc:new Ge(ze),si:Ye,hs:new Ge(ot),hg:new Ge(Lt),hi:nn})),y=new L(.35,0,-1).normalize(),m=new L,d=0;function _(){let R=t.a,Z=Math.sin(R);m.copy(y).multiplyScalar(-Math.cos(R)).add(new L(.15,Z,0)).normalize();let me=0;for(;me<b.length-2&&Z>b[me+1].e;)me++;let ze=b[me],Ye=b[me+1],ot=Ut((Z-ze.e)/(Ye.e-ze.e),0,1);l.uTop.value.copy(ze.top).lerp(Ye.top,ot),l.uHor.value.copy(ze.hor).lerp(Ye.hor,ot),l.uSunCol.value.copy(ze.sc).lerp(Ye.sc,ot),l.uSun.value.copy(m),d=1-Pn(-.14,.03,Z),l.uNight.value=d,h.color.copy(l.uSunCol.value),h.intensity=en(ze.si,Ye.si,ot),p.color.copy(ze.hs).lerp(Ye.hs,ot),p.groundColor.copy(ze.hg).lerp(Ye.hg,ot),p.intensity=en(ze.hi,Ye.hi,ot),o.fog.color.copy(l.uHor.value).lerp(l.uTop.value,.15)}function x(){let R=(t.a%(Math.PI*2)+Math.PI*2)%(Math.PI*2)/Math.PI;return R<.1||R>1.93?["Aube","dawn"]:R<.4?["Matin","sun"]:R<.6?["Midi","sun"]:R<.82?["Apr\xE8s-midi","sun"]:R<.96?["Heure dor\xE9e","gold"]:R<1.08?["Cr\xE9puscule","dusk"]:["Nuit","moon"]}let g;await Os("hero-data.js","__HERO_GLB"),await Os("kit-data.js","__KIT_GLB");let T=qi(null);try{T=qi(JSON.parse(localStorage.getItem("qasr.skin")||"null"))}catch{}g=await Fs.load("hero-data.js",T),await Fd().catch(()=>{});let M=R=>{let Z=Xi.find(me=>me.id===R.o);return ms[Z.fam].find(me=>me[0]===R.c)?.[2]||"#2fd6e6"},A=R=>{let Z=new Ge(R),me={};return Z.getHSL(me),"#"+Z.setHSL(me.h,Math.max(.65,me.s),Math.max(.55,me.l)).getHexString()};g.setGun(A(M(T)),"#7dffcf");let v={door:(await uc().parseAsync(Od(window.__KIT_GLB),"")).scenes[0]};v.door.updateMatrixWorld(!0),o.add(g.root);let S=new hs,D=(R,Z,me=!0)=>{let ze=S.load("tex/"+R);return ze.wrapS=ze.wrapT=Dn,ze.colorSpace=me?kt:qn,ze.anisotropy=8,ze},O=md(),B={mats:{plaster:new et({map:D("plaster.webp"),normalMap:D("plaster_n.webp",1,!1),normalScale:new at(.8,.8),roughness:.95,vertexColors:!0}),stone:new et({map:D("stone.webp"),normalMap:D("stone_n.webp",1,!1),roughness:.95,vertexColors:!0}),paving:new et({map:D("paving.webp"),normalMap:D("paving_n.webp",1,!1),roughness:.95,vertexColors:!0}),wood:new et({map:O.wood,roughness:.85,vertexColors:!0}),earth:new et({color:"#efc995",map:(()=>{let R=O.sand.clone();return R.repeat.set(1,1),R.needsUpdate=!0,R})(),bumpMap:(()=>{let R=O.sandBump.clone();return R.repeat.set(1,1),R.needsUpdate=!0,R})(),bumpScale:1,roughness:1,vertexColors:!0}),dark:new zt({vertexColors:!0}),metal:new et({roughness:.35,metalness:.75,vertexColors:!0}),cloth:new et({roughness:1,vertexColors:!0,side:dn})},clothColors:["#9a2f22","#1f3d5c","#efe5d3","#c8902e","#b5532d","#2f7f86","#e8dcc2","#3d5e3a"]};B.mats.cloth.userData.recomputeNormals=!0;let W={state:t,busy:!1,time:0,player:g,kit:v,sfx:ks,toast:Ae,tween:(R,Z,me)=>V.push({t:0,dur:R,fn:Z,done:me}),changed:()=>{n(),Qe(),g.setCarry(t.water)}},V=[],z=Md(o,O,W,B);g.setCarry(t.water),Ne("enter").disabled=!1,Ne("enter").textContent="Entrer";let G=220,H=new Wt,re=new Float32Array(G*3);for(let R=0;R<G;R++)re[R*3]=(Math.random()-.5)*40,re[R*3+1]=Math.random()*6,re[R*3+2]=(Math.random()-.5)*40;H.setAttribute("position",new jt(re,3));let pe=document.createElement("canvas");pe.width=pe.height=32;{let R=pe.getContext("2d"),Z=R.createRadialGradient(16,16,0,16,16,16);Z.addColorStop(0,"rgba(255,255,255,1)"),Z.addColorStop(1,"rgba(255,255,255,0)"),R.fillStyle=Z,R.fillRect(0,0,32,32)}let ye=new Kn({color:"#f3dcb4",map:new mi(pe),size:.06,transparent:!0,opacity:.5,depthWrite:!1}),je=new pi(H,ye);je.frustumCulled=!1,o.add(je);let K=new L(0,0,5.5),ne=Math.PI,ge=0,ve=0,ue=!0,qe=!1,Ue=0,We=0,F=.3,$e=4.6,yt=4.6,J=-10,qt=.3,it=!1,ht=!1,Me=new L,Ze=new Xo,Pe=null,I=0,E=Gd({scene:o,world:z,player:g,camera:c,toast:Ae,sfx:ks,pos:K,camYaw:()=>We,skin:()=>T,speed:()=>ge,teleport:R=>{K.copy(R),ve=0,ge=0,un=R.y,g.sitting=!1,Pe=null},ui:{ammo:(R,Z)=>{(R!==de||Z<1)&&(de=R,Ne("ammo").innerHTML=[0,1,2].map(me=>`<i class="${me<R?"on":""}"></i>`).join("")+(Z<1?`<b style="width:${Math.round(Z*100)}%"></b>`:""))},hit:()=>{let R=Ne("crosshair");R.classList.remove("hit"),R.offsetWidth,R.classList.add("hit")},indicator:(R,Z)=>{let me=document.createElement("div");me.className="ind",me.style.transform=`rotate(${-(R-We-Math.PI)*180/Math.PI}deg)`,me.style.opacity=Z,Ne("inds").appendChild(me),setTimeout(()=>me.remove(),1100)},status:R=>{R!==Q&&(Q=R,Ne("status").textContent=R,Ne("status").hidden=!R)},compass:(R,Z)=>{let me=Ne("compass");if(R===null||Z<3){me.hidden=!0;return}me.hidden=!1,Ne("needle").style.transform=`rotate(${-(R-We-Math.PI)*180/Math.PI}deg)`,Ne("cdist").textContent=Math.round(Z)+" m"},end:R=>{Ne("endTitle").textContent=R?"Victoire":"D\xE9faite",Ne("endText").textContent=R?"Tu as rapport\xE9 le drapeau rouge \xE0 ton camp.":"Le rival a emport\xE9 ton drapeau jusqu\u2019au sien.",Ne("again").textContent=E.net()?"Revanche":"Rejouer",Ne("endScreen").hidden=!1},endHide:()=>{Ne("endScreen").hidden=!0}}}),Q=null,de=-1;E.bot.setGun("#ff7a3a","#ff3fb4");for(let R of pc){let Z=document.createElement("button");Z.dataset.t=R,Z.innerHTML=`<i>${Vn[R].icon}</i><span>${Vn[R].label}</span><small>${wa(Vn[R].cost)}</small>`,Z.addEventListener("pointerdown",me=>{me.preventDefault(),me.stopPropagation(),E.selectPiece(R)}),Ne("buildBar").appendChild(Z)}let be="";function ae(){let R=E.buildState(),Z=R.on+R.sel+R.res.brique+","+R.res.bois;Z!==be&&(be=Z,Ne("buildBar").hidden=!R.on,Ne("buildBtn").classList.toggle("on",R.on),Ne("matCount").textContent=R.res.brique+R.res.bois,Ne("buildMat").textContent=`${R.res.brique} \u{1F9F1} \xB7 ${R.res.bois} \u{1FAB5}`,Ne("buildBar").querySelectorAll("button").forEach(me=>{me.classList.toggle("on",me.dataset.t===R.sel),me.classList.toggle("poor",!Ta(R.res,Vn[me.dataset.t].cost))}))}Ne("again").addEventListener("click",()=>{Ne("endScreen").hidden=!0,E.again()});let De={x:0,y:0},_e=new Set,Ie=null,Xe=null,le=!1,Se={x:0,y:0},Te={x:0,y:0,t:0},Oe={move:!1,look:!1};try{Object.assign(Oe,JSON.parse(localStorage.getItem("qasr.tuto")||"{}"))}catch{}function Le(R){if(!Oe[R]){Oe[R]=!0;try{localStorage.setItem("qasr.tuto",JSON.stringify(Oe))}catch{}dt()}}function dt(){r&&(Ne("tutoMove").hidden=Oe.move,Ne("tutoLook").hidden=Oe.look)}let st=Ne("stick"),It=Ne("knob"),q=Ne("pad"),Fe=(R,Z)=>R<innerWidth*(it?.5:.38)&&Z>innerHeight*(it?.5:.4),he={x:0,y:0};function N(){he.x=it?86:Math.max(110,.13*innerWidth),he.y=innerHeight-(it?175:130),Ie===null&&(st.style.left=he.x+"px",st.style.top=he.y+"px")}let U=0,k=0;q.addEventListener("pointerdown",R=>{Ca(),R.pointerType!=="mouse"&&Ie===null&&Fe(R.clientX,R.clientY)?(Ie=R.pointerId,Se.x=R.clientX,Se.y=R.clientY,st.style.left=Se.x+"px",st.style.top=Se.y+"px",st.classList.add("on"),Le("move")):Xe===null&&(Xe=R.pointerId,Te.x=R.clientX,Te.y=R.clientY,Te.t=performance.now(),U=k=0,Ne("lookRing").style.left=R.clientX+"px",Ne("lookRing").style.top=R.clientY+"px",Ne("lookRing").classList.add("on")),q.setPointerCapture?.(R.pointerId)}),q.addEventListener("pointermove",R=>{if(R.pointerId===Ie){let Z=R.clientX-Se.x,me=R.clientY-Se.y,ze=Math.hypot(Z,me),Ye=56;ze>Ye*1.6&&(Se.x+=Z*(1-Ye*1.6/ze),Se.y+=me*(1-Ye*1.6/ze),st.style.left=Se.x+"px",st.style.top=Se.y+"px",Z=R.clientX-Se.x,me=R.clientY-Se.y);let ot=Math.hypot(Z,me);ot>Ye&&(Z*=Ye/ot,me*=Ye/ot),It.style.transform=`translate(${Z}px, ${me}px)`,De.x=Z/Ye,De.y=-me/Ye}else if(R.pointerId===Xe){let Z=R.pointerType==="mouse"?.0065:3.3/Math.min(innerWidth,900),me=R.clientX-Te.x,ze=R.clientY-Te.y;We-=me*Z,F=Ut(F+ze*Z*.7,-.25,1.2);let Ye=performance.now(),ot=Math.max(8,Ye-(Te.t||Ye));U=en(U,-me*Z/ot*1e3,.5),k=en(k,ze*Z*.7/ot*1e3,.5),Te.x=R.clientX,Te.y=R.clientY,Te.t=Ye,J=W.time,Math.abs(me)>2&&Le("look"),Ne("lookRing").style.left=R.clientX+"px",Ne("lookRing").style.top=R.clientY+"px"}});let Y=R=>{R.pointerId===Ie&&(Ie=null,De.x=De.y=0,It.style.transform="",st.classList.remove("on"),N()),R.pointerId===Xe&&(Xe=null,Ne("lookRing").classList.remove("on"),performance.now()-(Te.t||0)>60&&(U=k=0))};q.addEventListener("pointerup",Y),q.addEventListener("pointercancel",Y),q.addEventListener("wheel",R=>{ht=!0,$e=Ut($e+R.deltaY*.005,2.5,10),R.preventDefault()},{passive:!1}),addEventListener("keydown",R=>{_e.add(R.code),R.code==="Space"&&(R.preventDefault(),le=!0),(R.code==="KeyE"||R.code==="Enter")&&(R.preventDefault(),Vt()),R.code==="KeyC"&&se(),(R.code==="KeyJ"||R.code==="Tab")&&(R.preventDefault(),_t())}),addEventListener("keyup",R=>_e.delete(R.code)),addEventListener("blur",()=>_e.clear());let oe=(R,Z)=>R.addEventListener("pointerdown",me=>{me.preventDefault(),me.stopPropagation(),Ca(),Z()});oe(Ne("jumpBtn"),()=>le=!0),oe(Ne("runBtn"),()=>{qe=!qe,Ne("runBtn").classList.toggle("on",qe)}),oe(Ne("sitBtn"),()=>se()),oe(Ne("shootBtn"),()=>fe()),oe(Ne("buildBtn"),()=>{let R=E.toggleBuild();Ae(R?"Construction : vise un endroit et touche \xAB Poser \xBB.":"Construction rang\xE9e.")}),addEventListener("keydown",R=>{R.code==="KeyF"&&fe(),R.code==="KeyB"&&E.toggleBuild();let Z=+R.key;Z>=1&&Z<=pc.length&&E.selectPiece(pc[Z-1])});let xe=null;q.addEventListener("pointerdown",R=>{R.pointerType==="mouse"&&(xe=[R.clientX,R.clientY,performance.now()])}),q.addEventListener("pointerup",R=>{R.pointerType==="mouse"&&xe&&Math.hypot(R.clientX-xe[0],R.clientY-xe[1])<6&&performance.now()-xe[2]<300&&fe(),xe=null});function fe(){let R=new L;c.getWorldDirection(R);let Z=gt(c.position,R,60),me=c.position.clone().addScaledVector(R,Math.min(Z,60)),ze=K.clone().add(new L(0,1.5,0)),Ye=me.sub(ze),ot=Ye.length()/30;Ye.y+=.5*7*ot*ot,ne=Math.atan2(R.x,R.z),E.playerShoot(Ye.normalize(),r)&&(F=Math.min(1.2,F+.015))}let ce=0;function Ae(R){let Z=Ne("toast");Z.textContent=R,Z.classList.add("show"),ce=3.6}function Qe(){let R=t.lamps.filter(Boolean).length,Z=[[t.well,"Remettre le puits en marche"],[t.door,"R\xE9parer la porte bleue"],[t.garden,"Arroser le jardin (il faut de l\u2019eau)"],[R===3,`Allumer les lampes de la place (${R}/3)`],[t.figs+t.dates>=5,`Cueillir des fruits (${Math.min(5,t.figs+t.dates)}/5)`]];Ne("tasks").innerHTML=Z.map(([ze,Ye])=>`<li class="${ze?"ok":""}"><span></span>${Ye}</li>`).join(""),Ne("basket").innerHTML=`<b>${t.figs}</b> figue${t.figs>1?"s":""} \xB7 <b>${t.dates}</b> grappe${t.dates>1?"s":""} de dattes${t.water?" \xB7 <b>1</b> seau d\u2019eau":""}`;let me=Z.every(ze=>ze[0]);Ne("jfoot").textContent=me?"La place respire \xE0 nouveau. La ville, elle, n\u2019a pas de fin\u2026":"Rien ne presse. Tout est facultatif. Perds-toi dans les ruelles.",me&&!t.allDone&&(t.allDone=!0,n(),setTimeout(()=>Ae("La place respire \xE0 nouveau."),1200))}function _t(R){let Z=Ne("journal");Z.hidden=!(R??Z.hidden)}Ne("journalBtn").addEventListener("click",()=>_t()),Ne("jclose").addEventListener("click",()=>_t(!1)),Ne("home").addEventListener("click",()=>{K.set(0,0,5.5),ve=0,ne=Math.PI,We=0,g.sitting=!1,_t(!1),Ae("De retour sur la place du puits.")}),Ne("reset").addEventListener("click",()=>{if(Ne("reset").dataset.armed){try{localStorage.removeItem("qasr.v1")}catch{}location.reload()}else Ne("reset").dataset.armed="1",Ne("reset").textContent="Toucher encore pour confirmer"}),Qe();let ut=null,Ft=Ne("actBtn"),pt=Ne("action"),St=Ne("actLabel");function Vt(){if(ut&&ut.game){ut.act();return}if(!(!ut||W.busy)){if(ut.hint&&ut.hint()){Ae(ut.hint());return}Ca(),ut.act()}}Ft.addEventListener("click",Vt);function P(){let R=null,Z=1e9;for(let me of z.solidsNear(K.x,K.z,1.3)){let ze=me.y1-K.y;if(ze<.3||ze>.75)continue;let Ye=Ut(K.x,me.x0,me.x1),ot=Ut(K.z,me.z0,me.z1),Lt=Math.hypot(Ye-K.x,ot-K.z);Lt<Z&&Lt<1&&(Z=Lt,R={s:me,cx:Ye,cz:ot})}return R}function se(){if(g.sitting){g.sitting=!1;return}if(!ue)return;let R=P();if(!R){Ae("Approche-toi d\u2019un banc, d\u2019une marche ou d\u2019un muret.");return}let Z=K.x-R.cx,me=K.z-R.cz,ze=Math.hypot(Z,me);ze<.05?(Z=-Math.sin(ne),me=-Math.cos(ne)):(Z/=ze,me/=ze),ne=Math.atan2(Z,me),Pe={x:R.cx+Z*.42,z:R.cz+me*.42},g.sitting=!0,ge=0}let ee=1;try{ee=+(localStorage.getItem("qasr.level")??1)}catch{}let ie=R=>{ee=R,document.querySelectorAll("#levels button").forEach((Z,me)=>Z.classList.toggle("on",me===R));try{localStorage.setItem("qasr.level",R)}catch{}};document.querySelectorAll("#levels button").forEach((R,Z)=>R.addEventListener("click",()=>ie(Z))),ie(ee);let Ee={on:!0},Re=new Ls("#ffe8cc",0);Re.target=g.root,o.add(Re);let rt=()=>{let R=Xi.find(Z=>Z.id===T.o);Ne("outfits").querySelectorAll("button").forEach(Z=>Z.classList.toggle("on",Z.dataset.o===T.o)),Ne("colors").innerHTML="";for(let[Z,me,ze]of ms[R.fam]){let Ye=document.createElement("button");Ye.className="chip"+(Z===T.c?" on":""),Ye.style.setProperty("--c",ze),Ye.title=me,Ye.setAttribute("aria-label",me),Ye.addEventListener("click",()=>X({o:T.o,c:Z})),Ne("colors").appendChild(Ye)}Ne("skinName").textContent=R.label+" \xB7 "+ms[R.fam].find(Z=>Z[0]===T.c)[1]},w=0;async function X(R){T=qi(R);try{localStorage.setItem("qasr.skin",JSON.stringify(T))}catch{}rt();let Z=++w,me=await Sa(T);Z===w&&(g.setModel(me),g.setCarry(t.water),g.setGun(A(M(T)),"#7dffcf"))}for(let R of Xi){let Z=document.createElement("button");Z.textContent=R.label,Z.dataset.o=R.id,Z.addEventListener("click",()=>{let me=R.fam,ze=ms[me].find(Ye=>Ye[0]===T.c);X({o:R.id,c:ze?T.c:R.emb})}),Ne("outfits").appendChild(Z)}rt();let $="solo",te=R=>{$=R,document.querySelectorAll("#modes button").forEach(Z=>Z.classList.toggle("on",Z.dataset.m===R)),Ne("levels").hidden=R!=="solo",Ne("enter").hidden=R!=="solo",Ne("netbox").hidden=R!=="net"};document.querySelectorAll("#modes button").forEach(R=>R.addEventListener("click",()=>te(R.dataset.m))),te("solo");let j=()=>{Ca(),Ee.on=!1,document.body.classList.remove("intro"),Ne("intro").classList.add("gone"),setTimeout(()=>Ne("intro").hidden=!0,900)};Ne("enter").addEventListener("click",()=>{E.start(ee),j()});let we=null,Ce=!1,ke=R=>Ne("netmsg").textContent=R,Ve=R=>{Ne("create").disabled=Ne("join").disabled=!R};Ve(!1),ke("Connexion au salon\u2026"),(async()=>{try{we=window.claude&&typeof window.claude.use=="function"?await window.claude.use("room"):null}catch{we=null}we||(we=Wd()),Ce=!0,Ve(!0),ke("Cr\xE9e une salle et donne le code \xE0 ton adversaire, ou tape le sien.")})();let tt="ABCDEFGHJKLMNPQRSTUVWXYZ";async function ct(R,Z){Ve(!1),ke("Entr\xE9e dans la salle "+R+"\u2026");try{let me=await we.join("qasr-"+R.toLowerCase());try{sessionStorage.setItem("qasr.room",JSON.stringify({code:R,role:Z}))}catch{}E.start(ee,{r:me,role:Z,code:R}),j(),Ae(Z==="a"?`Salle ${R} cr\xE9\xE9e. Donne ce code \xE0 ton adversaire.`:`Tu as rejoint la salle ${R}.`)}catch(me){Ve(!0),ke(me?.code==="pleine"?"Cette salle est pleine.":"Impossible de joindre le serveur de salles. V\xE9rifie ta connexion et r\xE9essaie.")}}Ne("create").addEventListener("click",()=>{let R="";for(let Z=0;Z<4;Z++)R+=tt[Math.random()*tt.length|0];ct(R,"a")}),Ne("code").addEventListener("input",()=>{Ne("code").value=Ne("code").value.toUpperCase().replace(/[^A-Z]/g,"").slice(0,4)}),Ne("join").addEventListener("click",()=>{let R=Ne("code").value;if(R.length!==4){ke("Le code fait 4 lettres.");return}ct(R,"b")});try{let R=JSON.parse(sessionStorage.getItem("qasr.room")||"null");R?.code&&(Ne("code").value=R.code)}catch{}dt(),Ne("hint").textContent=r?"Pouce en bas \xE0 gauche pour marcher \xB7 glisser partout ailleurs pour tourner la vue \xB7 sauter deux fois pour s\u2019agripper aux murs":"ZQSD/fl\xE8ches : marcher \xB7 Maj : courir \xB7 Espace : sauter (deux fois pour s\u2019agripper) \xB7 clic : tirer \xB7 B : construire (1-5 : pi\xE8ce, E : poser) \xB7 souris : regarder",g.onStep=R=>{ks("step",R>3.5?1.3:R<2.4?.5:1),E.playerStep(R)};function Ke(){let R=innerWidth,Z=innerHeight;a.setSize(R,Z,!1),c.aspect=R/Z;let me=(R<Z?56:80)*Math.PI/180;c.fov=Ut(2*Math.atan(Math.tan(me/2)/c.aspect)*180/Math.PI,55,92),c.updateProjectionMatrix(),it=R<Z,ht||($e=it?5.2:4.6),N()}addEventListener("resize",Ke),Ke();function gt(R,Z,me){let ze=me,Ye=z.solidsNear(R.x+Z.x*me*.5,R.z+Z.z*me*.5,me*.6+.5);for(let ot of Ye){let Lt=0,nn=ze,_n=!0;for(let[xi,Bs,zr,zs]of[[R.x,Z.x,ot.x0-.15,ot.x1+.15],[R.y,Z.y,ot.y0,ot.y1+.15],[R.z,Z.z,ot.z0-.15,ot.z1+.15]]){if(Math.abs(Bs)<1e-8){if(xi<zr||xi>zs){_n=!1;break}continue}let Yi=(zr-xi)/Bs,Wn=(zs-xi)/Bs;if(Yi>Wn&&([Yi,Wn]=[Wn,Yi]),Lt=Math.max(Lt,Yi),nn=Math.min(nn,Wn),Lt>nn){_n=!1;break}}_n&&Lt>.05&&Lt<ze&&(ze=Lt)}return ze}let Et=.3;function wt(){for(let R=0;R<2;R++)for(let Z of z.solidsNear(K.x,K.z,1)){if(Z.y1<=K.y+.42||Z.y0>=K.y+1.75)continue;let me=Ut(K.x,Z.x0,Z.x1),ze=Ut(K.z,Z.z0,Z.z1),Ye=K.x-me,ot=K.z-ze,Lt=Ye*Ye+ot*ot;if(!(Lt>=Et*Et))if(Lt>1e-8){let nn=Math.sqrt(Lt),_n=(Et-nn)/nn;K.x+=Ye*_n,K.z+=ot*_n}else{let nn=Math.min(K.x-Z.x0,Z.x1-K.x),_n=Math.min(K.z-Z.z0,Z.z1-K.z);nn<_n?K.x=K.x-Z.x0<Z.x1-K.x?Z.x0-Et:Z.x1+Et:K.z=K.z-Z.z0<Z.z1-K.z?Z.z0-Et:Z.z1+Et}}}let bt=null;function Tt(){let R=Math.sin(ne),Z=Math.cos(ne);for(let me of[.55,.8,1.05]){let ze=K.x+R*me,Ye=K.z+Z*me,ot=z.groundAt(ze,Ye,K.y+2.7,0),Lt=ot-K.y;if(Lt<.5||Lt>2.7||z.groundAt(ze,Ye,ot+1.8,0)>ot+.05)continue;let nn=K.x+R*(me+.25),_n=K.z+Z*(me+.25);if(!(z.groundAt(nn,_n,ot+1.8,0)>ot+.4))return bt={t:0,d:.75,x0:K.x,z0:K.z,y0:K.y,x1:ze+R*.15,z1:Ye+Z*.15,top:ot},g.gesture(.75),ks("wood",.5),!0}return!1}let Je=0,bn="";function Nt(R){W.time+=R;let Z=W.time;t.dayT=(t.dayT||0)+R,t.a=Math.PI*(.3+.55*(.5-.5*Math.cos(t.dayT/1200*Math.PI*2+2.2))),_(),l.uTime.value=Z;let me=De.x,ze=De.y;(_e.has("KeyW")||_e.has("ArrowUp"))&&(ze+=1),(_e.has("KeyS")||_e.has("ArrowDown"))&&(ze-=1),(_e.has("KeyA")||_e.has("ArrowLeft"))&&(me-=1),(_e.has("KeyD")||_e.has("ArrowRight"))&&(me+=1);let Ye=Math.min(1,Math.hypot(me,ze)),ot=_e.size>0&&Ie===null,Lt=0,nn=0,_n=0;if(Ye>.1&&!W.busy&&!E.stunned()){g.sitting&&(g.sitting=!1,Pe=null);let mt=-Math.sin(We),Dt=-Math.cos(We),on=Math.cos(We),Ki=-Math.sin(We);nn=mt*ze+on*me,_n=Dt*ze+Ki*me;let Vr=Math.hypot(nn,_n);nn/=Vr,_n/=Vr,Lt=qe||_e.has("ShiftLeft")||_e.has("ShiftRight")?6.3:ot?2.9:en(1.2,3.8,Pn(.1,.95,Ye));let Su=Math.atan2(nn,_n),Zd=Math.atan2(Math.sin(Su-ne),Math.cos(Su-ne));if(ne+=Zd*(1-Math.exp(-R*(ue?12:5))),Z-J>1.2&&ze>.2&&Math.abs(me)<.8&&Xe===null){let Ia=ne+Math.PI-We;Ia=Math.atan2(Math.sin(Ia),Math.cos(Ia)),We+=Ia*(1-Math.exp(-R*1.1*Ye*(1-Math.abs(me)*.6)))}}if(ge=en(ge,Lt,1-Math.exp(-R*(ue?9:2))),yu&&window.__qasr&&window.__qasr.forceSpeed!==void 0&&(ge=window.__qasr.forceSpeed),bt||(Ye>.1&&!W.busy&&!E.stunned()?(K.x+=nn*ge*R,K.z+=_n*ge*R):ue||(K.x+=Math.sin(ne)*ge*R,K.z+=Math.cos(ne)*ge*R)),g.sitting&&Pe?(K.x=en(K.x,Pe.x,1-Math.exp(-R*10)),K.z=en(K.z,Pe.z,1-Math.exp(-R*10))):bt||wt(),le&&(le=!1,g.sitting?(g.sitting=!1,Pe=null):ue&&!W.busy&&!E.stunned()?(ve=6.6,ue=!1,g.jump(),ks("step",1.6)):!ue&&!bt&&Tt()),bt){bt.t+=R;let mt=Math.min(1,bt.t/bt.d),Dt=Pn(0,.6,mt),on=Pn(.45,1,mt);K.x=en(bt.x0,bt.x1,on),K.z=en(bt.z0,bt.z1,on),K.y=en(bt.y0,bt.top,Dt)+Math.sin(Math.PI*on)*.12,ve=0,mt>=1&&(K.set(bt.x1,bt.top,bt.z1),bt=null,ue=!0,Ue=0,g.land(!1))}if(!bt&&z.blockedAt(K.x,K.z,K.y)){if(I+=R,I>.35){let mt=z.groundAt(K.x,K.z,K.y+9,9);mt>K.y+.3&&(K.y=mt,ve=0,un=mt),I=0}}else I=0;let xi=z.groundAt(K.x,K.z,K.y,ue?.45:.05);bt||(ve-=19*R,K.y+=ve*R),bt||(K.y<=xi?(ue||(g.land(Ue>.55),Ue>.3&&ks("step",1.8)),K.y=xi,ve=0,ue=!0,Ue=0):ue&&K.y-xi<.45&&ve<=0?(K.y=xi,ve=0):(ue=!1,Ue+=R)),K.y<-20&&(K.set(0,0,5.5),ve=0),g.air=!ue&&Ue>.12&&!bt,g.root.position.copy(K),g.root.rotation.y=ne,g.update(R,g.sitting?0:ge,Z),z.streamAround(K.x,K.z);for(let mt=V.length-1;mt>=0;mt--){let Dt=V[mt];Dt.t+=R;let on=Math.min(1,Dt.t/Dt.dur);Dt.fn(on),on>=1&&(V.splice(mt,1),Dt.done?.())}if(z.update(R,Z,d),E.update(R,Z),ae(),Xe===null&&(U||k)){We+=U*R,F=Ut(F+k*R,-.25,1.2);let mt=Math.exp(-R*7);U*=mt,k*=mt,Math.abs(U)<.02&&(U=0),Math.abs(k)<.02&&(k=0)}un=en(un??K.y,K.y,1-Math.exp(-R*10));let Bs=it?.32:.55;Me.set(K.x+Math.cos(We)*Bs,un+1.55,K.z-Math.sin(We)*Bs);let zr=mt=>new L(Math.sin(We)*Math.cos(mt),Math.sin(mt),Math.cos(We)*Math.cos(mt)),zs=mt=>{let Dt=zr(mt);Ze.set(Me,Dt),Ze.far=$e;let on=Ze.intersectObjects(z.occluders,!1)[0];return Math.min(on?on.distance:$e,gt(Me,Dt,$e))},Yi=F,Wn=zs(F);if(Wn<$e*.8)for(let mt=Math.max(F,.3)+.12;mt<=1.25;mt+=.12){let Dt=zs(mt);if(Dt>Wn+.3&&(Wn=Dt,Yi=mt),Dt>=$e*.8)break}qt=en(qt,Yi,1-Math.exp(-R*(Yi>qt?5:2.5)));let Kd=zr(qt);Wn=Math.min(Wn,zs(qt));let gc=Wn<$e?Math.max(1.1,Wn-.25):$e;if(yt=gc<yt?gc:en(yt,gc,1-Math.exp(-R*3)),c.position.copy(Me).addScaledVector(Kd,yt),c.lookAt(Me),Ee.on){let mt=m.x,Dt=m.z,on=Math.hypot(mt,Dt)||1,Ki=Math.atan2(mt/on,Dt/on)+.35,Vr=innerWidth<innerHeight,_c=Vr?4.1:3.6;c.position.set(K.x+Math.sin(Ki)*_c,K.y+1.25,K.z+Math.cos(Ki)*_c),c.lookAt(K.x,K.y+(Vr?.3:.75),K.z),ne=Ki+Math.sin(Z*.45)*.8,Re.intensity=2.4,Re.position.copy(c.position).add(new L(0,1.5,0))}else Re.intensity&&(Re.intensity=0);u.position.copy(c.position);let Hr=m.clone();Hr.y<0&&Hr.negate(),Hr.y=Math.max(Hr.y,.08),h.position.copy(K).addScaledVector(Hr.normalize(),120),h.target.position.copy(K);let ei=H.attributes.position.array;for(let mt=0;mt<G;mt++){let Dt=mt*3;ei[Dt]+=R*(1.2+Math.sin(Z+mt)*.4),ei[Dt+1]+=Math.sin(Z*1.3+mt*.7)*R*.15,ei[Dt+2]+=R*.3;for(let[on,Ki]of[[0,K.x],[2,K.z]])ei[Dt+on]-Ki>20&&(ei[Dt+on]-=40),ei[Dt+on]-Ki<-20&&(ei[Dt+on]+=40);ei[Dt+1]-K.y>7&&(ei[Dt+1]-=7),ei[Dt+1]-K.y<0&&(ei[Dt+1]+=7)}H.attributes.position.needsUpdate=!0,ye.opacity=.45*(1-d*.7);let Pa=null,Mu=1e9;for(let mt of z.interactables){if(!mt.available())continue;let Dt=Math.hypot(mt.pos.x-K.x,mt.pos.z-K.z);Dt<mt.r&&Dt<Mu&&Math.abs((mt.pos.y||0)-K.y)<2.5&&(Mu=Dt,Pa=mt)}W.busy&&(Pa=null);let bc=E.playerAction();if(bc&&(Pa={game:!0,label:()=>bc.label,act:bc.act,available:()=>!0}),ut=Pa,ut){let mt=ut.hint&&ut.hint();St.textContent=mt||ut.label(),pt.classList.toggle("muted",!!mt),pt.hidden=!1}else pt.hidden=!0;Ne("sitBtn").classList.toggle("ready",g.sitting||ue&&!!Tn(Z));let[xc,Jd]=x();xc!==bn&&(bn=xc,Ne("phase").textContent=xc,Ne("sunIcon").className=Jd),ce>0&&(ce-=R,ce<=0&&Ne("toast").classList.remove("show")),Z-Je>10&&(Je=Z,t.px=K.x,t.py=K.y,t.pz=K.z,n()),qd(Z,d)}let un=null,li={t:-1,v:null};function Tn(R){return R-li.t>.25&&(li={t:R,v:P()}),li.v}if(_(),yu){window.__qasr={state:t,world:z,player:g,game:E,join:(R,Z)=>ct(R,Z),set(R){R.a!==void 0&&(t.a=R.a),R.x!==void 0&&(K.x=R.x,K.z=R.z,R.y!==void 0?K.y=R.y:K.y=z.groundAt(R.x,R.z,50,0),un=K.y),R.h!==void 0&&(ne=R.h),R.yaw!==void 0&&(We=R.yaw),R.pitch!==void 0&&(F=R.pitch),R.dist!==void 0&&($e=yt=R.dist),R.state&&(Object.assign(t,R.state),z.applyState(),W.changed()),R.speed!==void 0&&(this.forceSpeed=R.speed),R.sit&&se(),R.jump&&(le=!0),R.gesture&&g.gesture(R.gesture),R.shoot&&fe(),R.act&&Vt(),R.keys&&(_e.clear(),R.keys.forEach(Z=>_e.add(Z)))},act(){Vt()},findHollow(R=2){let Z=[];for(let me=-6;me<=6;me++)for(let ze=-6;ze<=6;ze++){let Ye=me+","+ze,ot=ya(Ye);if(!ot.hollow||ot.stories<R)continue;let Lt=va(Ye).find(nn=>nn.core);!Lt||Lt.i1-Lt.i0<1||Lt.j1-Lt.j0<1||Z.push({k:Ye,st:ot.stories,x0:Lt.i0*nt-nt/2,x1:(Lt.i1+1)*nt-nt/2,z0:Lt.j0*nt-nt/2,z1:(Lt.j1+1)*nt-nt/2,base:ot.lv*1.5})}return Z},step(R=1,Z=1/60){for(let me=0;me<R;me++)Nt(Z);a.render(o,c)},info(){return{bot:E.B.pos.toArray().map(R=>+R.toFixed(1)),bstate:E.B.state,phase:E.S.phase,status:Ne("status").textContent,info:a.info.render,label:St.textContent,hidden:pt.hidden,pos:K.toArray().map(R=>+R.toFixed(2)),grounded:ue,chunks:z.chunks.size,stun:E.S.meStun,flags:Object.fromEntries(Object.entries(E.S.flags).map(([R,Z])=>[R,{v:Z.v,c:Z.carrier,at:Z.at&&Z.at.toArray().map(me=>+me.toFixed(1)),b:!!Z.base}])),toast:Ne("toast").textContent,end:!Ne("endScreen").hidden&&Ne("endTitle").textContent}}},Ne("intro").hidden=!0,Ee.on=!1,document.body.classList.remove("intro"),new URLSearchParams(location.search).get("test")!=="net"&&E.start(1);return}let gs=new Go;a.setAnimationLoop(()=>{let R=Math.min(gs.getDelta(),.05);Nt(R),a.render(o,c)})}var vu=window.claude?.hot;vu?.ready?vu.ready(s=>Yd(s)):Yd(vu?.data??{});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
