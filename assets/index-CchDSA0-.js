var T0=Object.defineProperty;var w0=(n,t,e)=>t in n?T0(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var B=(n,t,e)=>w0(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Kn=[{id:"warm-wishes",labelEn:"Warm Wishes",labelZh:"温暖祝福",headlineEn:`May your Christmas be
filled with joy, happiness,
and warm holiday cheer.`,subtitleEn:"A season of peace, love, and beautiful memories.",headlineZh:`愿你的圣诞节
满载喜悦、幸福，
与温暖的节日欢歌。`,subtitleZh:"愿这是一个充满安宁、爱意与美好回忆的季节。"},{id:"quiet-magic",labelEn:"Quiet Magic",labelZh:"冬夜星光",headlineEn:`May the winter stars
guide you home to warmth,
laughter, and gentle peace.`,subtitleEn:"Every glowing light holds a cherished moment.",headlineZh:`愿冬夜的繁星
指引你归向温暖、
欢笑与温柔的安宁。`,subtitleZh:"每一盏亮起的灯火，都珍藏着一段闪光的回忆。"},{id:"new-year-glow",labelEn:"Season of Light",labelZh:"岁末新禧",headlineEn:`Wishing you bright nights,
golden memories, and a
joyful year ahead.`,subtitleEn:"Here is to magic shared with those you love.",headlineZh:`祝你拥有璀璨冬夜、
金色回忆，
与充满希望的新岁。`,subtitleZh:"敬我们与所爱之人共同点亮的每一个奇幻瞬间。"}],sd=[{en:"Warm Wishes",zh:"温暖祝福",side:"left",topPct:24,offsetPx:42,rotateDeg:-4,delayMs:0},{en:"Peace & Love",zh:"安宁与爱",side:"left",topPct:45,offsetPx:26,rotateDeg:3,delayMs:120},{en:"Winter Stars",zh:"冬夜繁星",side:"left",topPct:65,offsetPx:245,rotateDeg:-3,delayMs:240},{en:"Cozy Moments",zh:"温馨时刻",side:"right",topPct:24,offsetPx:48,rotateDeg:4,delayMs:80},{en:"Holiday Cheer",zh:"节日欢歌",side:"right",topPct:45,offsetPx:22,rotateDeg:-3,delayMs:200},{en:"Home for Christmas",zh:"归家过圣诞",side:"right",topPct:65,offsetPx:225,rotateDeg:3,delayMs:300}],rd=[[349.23,440,523.25,659.25],[293.66,349.23,440,523.25,659.25],[233.08,293.66,349.23,440],[261.63,349.23,392,466.16]],od=[659.25,587.33,523.25,440,523.25,587.33,659.25,783.99,698.46,659.25,587.33,523.25,587.33,523.25,440,392];class A0{constructor(){B(this,"ctx",null);B(this,"masterGain",null);B(this,"loopTimer",null);B(this,"step",0);B(this,"enabled",!1)}isEnabled(){return this.enabled}ensureContext(){if(typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=1e-4,this.masterGain.connect(this.ctx.destination)}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}setEnabled(t){this.enabled=t;const e=this.ensureContext();if(!e||!this.masterGain)return;const i=e.currentTime;this.masterGain.gain.cancelScheduledValues(i),this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value,1e-4),i),t?(this.masterGain.gain.exponentialRampToValueAtTime(.24,i+.6),this.startLoop()):(this.masterGain.gain.exponentialRampToValueAtTime(1e-4,i+.35),this.stopLoop())}toggle(){return this.setEnabled(!this.enabled),this.enabled}startLoop(){this.loopTimer===null&&(this.tickMusic(),this.loopTimer=window.setInterval(()=>this.tickMusic(),720))}stopLoop(){this.loopTimer!==null&&(window.clearInterval(this.loopTimer),this.loopTimer=null)}tickMusic(){if(!this.enabled||!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;if(this.step%4===0){const i=Math.floor(this.step/4)%rd.length;rd[i].forEach((r,o)=>{this.playTone(r,"sine",t+o*.03,2.7,.065)})}const e=od[this.step%od.length];this.playTone(e,"triangle",t+.02,1.15,.055),this.playTone(e*2,"sine",t+.02,.65,.015),this.step=(this.step+1)%16}playTone(t,e,i,s,r){if(!this.ctx||!this.masterGain)return;const o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type=e,o.frequency.setValueAtTime(t,i),a.gain.setValueAtTime(1e-4,i),a.gain.linearRampToValueAtTime(r,i+.04),a.gain.exponentialRampToValueAtTime(1e-4,i+s),o.connect(a),a.connect(this.masterGain),o.start(i),o.stop(i+s+.05)}playChime(t){if(!this.enabled)return;const e=this.ensureContext();if(!e||!this.masterGain)return;const i=e.currentTime;t==="explosion"?[523.25,659.25,783.99,1046.5,1318.5].forEach((s,r)=>{this.playTone(s,"sine",i+r*.055,.9,.06)}):t==="gather"?[1046.5,783.99,659.25,523.25].forEach((s,r)=>{this.playTone(s,"sine",i+r*.05,.7,.05)}):t==="memory"?(this.playTone(659.25,"triangle",i,.6,.06),this.playTone(987.77,"sine",i+.06,.8,.05)):t==="greeting"?[587.33,739.99,880,1174.66].forEach((s,r)=>{this.playTone(s,"sine",i+r*.07,1.1,.055)}):t==="swipe"&&this.playTone(783.99,"sine",i,.25,.045)}}var _r=typeof self<"u"?self:{};function bp(n,t){t:{for(var e=["CLOSURE_FLAGS"],i=_r,s=0;s<e.length;s++)if((i=i[e[s]])==null){e=null;break t}e=i}return(n=e&&e[n])!=null?n:t}function as(){throw Error("Invalid UTF8")}function ad(n,t){return t=String.fromCharCode.apply(null,t),n==null?t:n+t}let Yo,Pl;const C0=typeof TextDecoder<"u";let R0;const P0=typeof TextEncoder<"u";function Tp(n){if(P0)n=(R0||(R0=new TextEncoder)).encode(n);else{let e=0;const i=new Uint8Array(3*n.length);for(let s=0;s<n.length;s++){var t=n.charCodeAt(s);if(t<128)i[e++]=t;else{if(t<2048)i[e++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<n.length){const r=n.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[e++]=t>>18|240,i[e++]=t>>12&63|128,i[e++]=t>>6&63|128,i[e++]=63&t|128;continue}s--}t=65533}i[e++]=t>>12|224,i[e++]=t>>6&63|128}i[e++]=63&t|128}}n=e===i.length?i:i.subarray(0,e)}return n}function wp(n){_r.setTimeout((()=>{throw n}),0)}var yc,L0=bp(610401301,!1),ld=bp(748402147,!0);function cd(){var n=_r.navigator;return n&&(n=n.userAgent)?n:""}const hd=_r.navigator;function Ja(n){return Ja[" "](n),n}yc=hd&&hd.userAgentData||null,Ja[" "]=function(){};const Ap={};let uo=null;function D0(n){const t=n.length;let e=3*t/4;e%3?e=Math.floor(e):"=.".indexOf(n[t-1])!=-1&&(e="=.".indexOf(n[t-2])!=-1?e-2:e-1);const i=new Uint8Array(e);let s=0;return(function(r,o){function a(c){for(;l<r.length;){const h=r.charAt(l++),u=uo[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}Cp();let l=0;for(;;){const c=a(-1),h=a(0),u=a(64),d=a(64);if(d===64&&c===-1)break;o(c<<2|h>>4),u!=64&&(o(h<<4&240|u>>2),d!=64&&o(u<<6&192|d))}})(n,(function(r){i[s++]=r})),s!==e?i.subarray(0,s):i}function Cp(){if(!uo){uo={};var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let e=0;e<5;e++){const i=n.concat(t[e].split(""));Ap[e]=i;for(let s=0;s<i.length;s++){const r=i[s];uo[r]===void 0&&(uo[r]=s)}}}}var I0=typeof Uint8Array<"u",Rp=!(!(L0&&yc&&yc.brands.length>0)&&(cd().indexOf("Trident")!=-1||cd().indexOf("MSIE")!=-1))&&typeof btoa=="function";const ud=/[-_.]/g,U0={"-":"+",_:"/",".":"="};function N0(n){return U0[n]||""}function Pp(n){if(!Rp)return D0(n);n=ud.test(n)?n.replace(ud,N0):n,n=atob(n);const t=new Uint8Array(n.length);for(let e=0;e<n.length;e++)t[e]=n.charCodeAt(e);return t}function Ph(n){return I0&&n!=null&&n instanceof Uint8Array}var vr={};function Ls(){return F0||(F0=new di(null,vr))}function Lh(n){Lp(vr);var t=n.g;return(t=t==null||Ph(t)?t:typeof t=="string"?Pp(t):null)==null?t:n.g=t}var di=class{h(){return new Uint8Array(Lh(this)||0)}constructor(n,t){if(Lp(t),this.g=n,n!=null&&n.length===0)throw Error("ByteString should be constructed with non-empty values")}};let F0,O0;function Lp(n){if(n!==vr)throw Error("illegal external caller")}function Dp(n,t){n.__closure__error__context__984382||(n.__closure__error__context__984382={}),n.__closure__error__context__984382.severity=t}function Mc(n){return Dp(n=Error(n),"warning"),n}function xr(n,t){if(n!=null){var e=O0??(O0={}),i=e[n]||0;i>=t||(e[n]=i+1,Dp(n=Error(),"incident"),wp(n))}}function Fr(){return typeof BigInt=="function"}var Or=typeof Symbol=="function"&&typeof Symbol()=="symbol";function mi(n,t,e=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?e&&Symbol.for&&n?Symbol.for(n):n!=null?Symbol(n):Symbol():t}var B0=mi("jas",void 0,!0),dd=mi(void 0,"0di"),eo=mi(void 0,"1oa"),wn=mi(void 0,Symbol()),k0=mi(void 0,"0ub"),z0=mi(void 0,"0ubs"),Sc=mi(void 0,"0ubsb"),G0=mi(void 0,"0actk"),yr=mi("m_m","Pa",!0),fd=mi();const Ip={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},Up=Object.defineProperties,Ct=Or?B0:"Ga";var Os;const pd=[];function Fo(n,t){Or||Ct in n||Up(n,Ip),n[Ct]|=t}function Xe(n,t){Or||Ct in n||Up(n,Ip),n[Ct]=t}function Oo(n){return Fo(n,34),n}function Eo(n){return Fo(n,8192),n}Xe(pd,7),Os=Object.freeze(pd);var Mr={};function Cn(n,t){return t===void 0?n.h!==Ds&&!!(2&(0|n.v[Ct])):!!(2&t)&&n.h!==Ds}const Ds={};function Dh(n,t){if(n!=null){if(typeof n=="string")n=n?new di(n,vr):Ls();else if(n.constructor!==di)if(Ph(n))n=n.length?new di(new Uint8Array(n),vr):Ls();else{if(!t)throw Error();n=void 0}}return n}class md{constructor(t,e,i){this.g=t,this.h=e,this.l=i}next(){const t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}}var V0=Object.freeze({});function Np(n,t,e){const i=128&t?0:-1,s=n.length;var r;(r=!!s)&&(r=(r=n[s-1])!=null&&typeof r=="object"&&r.constructor===Object);const o=s+(r?-1:0);for(t=128&t?1:0;t<o;t++)e(t-i,n[t]);if(r){n=n[s-1];for(const a in n)!isNaN(a)&&e(+a,n[a])}}var Fp={};function Br(n){return 128&n?Fp:void 0}function Qa(n){return n.Na=!0,n}var H0=Qa((n=>typeof n=="number")),gd=Qa((n=>typeof n=="string")),W0=Qa((n=>typeof n=="boolean")),tl=typeof _r.BigInt=="function"&&typeof _r.BigInt(0)=="bigint";function An(n){var t=n;if(gd(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(H0(t)&&!Number.isSafeInteger(t))throw Error(String(t));return tl?BigInt(n):n=W0(n)?n?"1":"0":gd(n)?n.trim()||"0":String(n)}var Ec=Qa((n=>tl?n>=q0&&n<=j0:n[0]==="-"?_d(n,X0):_d(n,Y0)));const X0=Number.MIN_SAFE_INTEGER.toString(),q0=tl?BigInt(Number.MIN_SAFE_INTEGER):void 0,Y0=Number.MAX_SAFE_INTEGER.toString(),j0=tl?BigInt(Number.MAX_SAFE_INTEGER):void 0;function _d(n,t){if(n.length>t.length)return!1;if(n.length<t.length||n===t)return!0;for(let e=0;e<n.length;e++){const i=n[e],s=t[e];if(i>s)return!1;if(i<s)return!0}}const K0=typeof Uint8Array.prototype.slice=="function";let Z0,Ee=0,Oe=0;function vd(n){const t=n>>>0;Ee=t,Oe=(n-t)/4294967296>>>0}function Sr(n){if(n<0){vd(-n);const[t,e]=Nh(Ee,Oe);Ee=t>>>0,Oe=e>>>0}else vd(n)}function Ih(n){const t=Z0||(Z0=new DataView(new ArrayBuffer(8)));t.setFloat32(0,+n,!0),Oe=0,Ee=t.getUint32(0,!0)}function Op(n,t){const e=4294967296*t+(n>>>0);return Number.isSafeInteger(e)?e:bo(n,t)}function $0(n,t){return An(Fr()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(n>>>0)):bo(n,t))}function Bp(n,t){return Fr()?An(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(n)))):An(Uh(n,t))}function bo(n,t){if(n>>>=0,(t>>>=0)<=2097151)var e=""+(4294967296*t+n);else Fr()?e=""+(BigInt(t)<<BigInt(32)|BigInt(n)):(n=(16777215&n)+6777216*(e=16777215&(n>>>24|t<<8))+6710656*(t=t>>16&65535),e+=8147497*t,t*=2,n>=1e7&&(e+=n/1e7>>>0,n%=1e7),e>=1e7&&(t+=e/1e7>>>0,e%=1e7),e=t+xd(e)+xd(n));return e}function xd(n){return n=String(n),"0000000".slice(n.length)+n}function Uh(n,t){if(2147483648&t)if(Fr())n=""+(BigInt(0|t)<<BigInt(32)|BigInt(n>>>0));else{const[e,i]=Nh(n,t);n="-"+bo(e,i)}else n=bo(n,t);return n}function el(n){if(n.length<16)Sr(Number(n));else if(Fr())n=BigInt(n),Ee=Number(n&BigInt(4294967295))>>>0,Oe=Number(n>>BigInt(32)&BigInt(4294967295));else{const t=+(n[0]==="-");Oe=Ee=0;const e=n.length;for(let i=t,s=(e-t)%6+t;s<=e;i=s,s+=6){const r=Number(n.slice(i,s));Oe*=1e6,Ee=1e6*Ee+r,Ee>=4294967296&&(Oe+=Math.trunc(Ee/4294967296),Oe>>>=0,Ee>>>=0)}if(t){const[i,s]=Nh(Ee,Oe);Ee=i,Oe=s}}}function Nh(n,t){return t=~t,n?n=1+~n:t+=1,[n,t]}function Qn(n){return Array.prototype.slice.call(n)}const Bo=typeof BigInt=="function"?BigInt.asIntN:void 0,J0=typeof BigInt=="function"?BigInt.asUintN:void 0,Is=Number.isSafeInteger,nl=Number.isFinite,Er=Math.trunc,Q0=An(0);function fo(n){if(n!=null&&typeof n!="number")throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);return n}function hi(n){return n==null||typeof n=="number"?n:n==="NaN"||n==="Infinity"||n==="-Infinity"?Number(n):void 0}function To(n){if(n!=null&&typeof n!="boolean"){var t=typeof n;throw Error(`Expected boolean but got ${t!="object"?t:n?Array.isArray(n)?"array":t:"null"}: ${n}`)}return n}function kp(n){return n==null||typeof n=="boolean"?n:typeof n=="number"?!!n:void 0}const t_=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function ko(n){switch(typeof n){case"bigint":return!0;case"number":return nl(n);case"string":return t_.test(n);default:return!1}}function kr(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return nl(n)?0|n:void 0}function zp(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return nl(n)?n>>>0:void 0}function Gp(n){const t=n.length;return(n[0]==="-"?t<20||t===20&&n<="-9223372036854775808":t<19||t===19&&n<="9223372036854775807")?n:(el(n),Uh(Ee,Oe))}function Fh(n){if(n=Er(n),!Is(n)){Sr(n);var t=Ee,e=Oe;(n=2147483648&e)&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),n=typeof(t=Op(t,e))=="number"?n?-t:t:n?"-"+t:t}return n}function Vp(n){var t=Er(Number(n));return Is(t)?String(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),Gp(n))}function Hp(n){var t=Er(Number(n));return Is(t)?An(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),Fr()?An(Bo(64,BigInt(n))):An(Gp(n)))}function Wp(n){return Is(n)?n=An(Fh(n)):(n=Er(n),Is(n)?n=String(n):(Sr(n),n=Uh(Ee,Oe)),n=An(n)),n}function Ga(n){const t=typeof n;return n==null?n:t==="bigint"?An(Bo(64,n)):ko(n)?t==="string"?Hp(n):Wp(n):void 0}function Xp(n){if(typeof n!="string")throw Error();return n}function zo(n){if(n!=null&&typeof n!="string")throw Error();return n}function Qe(n){return n==null||typeof n=="string"?n:void 0}function Oh(n,t,e,i){return n!=null&&n[yr]===Mr?n:Array.isArray(n)?((i=(e=0|n[Ct])|32&i|2&i)!==e&&Xe(n,i),new t(n)):(e?2&i?((n=t[dd])||(Oo((n=new t).v),n=t[dd]=n),t=n):t=new t:t=void 0,t)}function e_(n,t,e){if(t)t:{if(!ko(t=n))throw Mc("int64");switch(typeof t){case"string":t=Hp(t);break t;case"bigint":t=An(Bo(64,t));break t;default:t=Wp(t)}}else t=Ga(n);return(n=t)==null?e?Q0:void 0:n}const n_={};let i_=(function(){try{return Ja(new class extends Map{constructor(){super()}}),!1}catch{return!0}})();class Ll{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,e){return this.g.set(t,e),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,e){return this.g.forEach(t,e)}[Symbol.iterator](){return this.entries()}}const s_=i_?(Object.setPrototypeOf(Ll.prototype,Map.prototype),Object.defineProperties(Ll.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Ll):class extends Map{constructor(){super()}};function yd(n){return n}function Dl(n){if(2&n.J)throw Error("Cannot mutate an immutable Map")}var Ni=class extends s_{constructor(n,t,e=yd,i=yd){super(),this.J=0|n[Ct],this.K=t,this.S=e,this.fa=this.K?r_:i;for(let s=0;s<n.length;s++){const r=n[s],o=e(r[0],!1,!0);let a=r[1];t?a===void 0&&(a=null):a=i(r[1],!1,!0,void 0,void 0,this.J),super.set(o,a)}}V(n){return Eo(Array.from(super.entries(),n))}clear(){Dl(this),super.clear()}delete(n){return Dl(this),super.delete(this.S(n,!0,!1))}entries(){if(this.K){var n=super.keys();n=new md(n,o_,this)}else n=super.entries();return n}values(){if(this.K){var n=super.keys();n=new md(n,Ni.prototype.get,this)}else n=super.values();return n}forEach(n,t){this.K?super.forEach(((e,i,s)=>{n.call(t,s.get(i),i,s)})):super.forEach(n,t)}set(n,t){return Dl(this),(n=this.S(n,!0,!1))==null?this:t==null?(super.delete(n),this):super.set(n,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(n){const t=this.S(n[0],!1,!0);n=n[1],n=this.K?n===void 0?null:n:this.fa(n,!1,!0,void 0,!1,this.J),super.set(t,n)}has(n){return super.has(this.S(n,!1,!1))}get(n){n=this.S(n,!1,!1);const t=super.get(n);if(t!==void 0){var e=this.K;return e?((e=this.fa(t,!1,!0,e,this.ra,this.J))!==t&&super.set(n,e),e):t}}[Symbol.iterator](){return this.entries()}};function r_(n,t,e,i,s,r){return n=Oh(n,i,e,r),s&&(n=kh(n)),n}function o_(n){return[n,this.get(n)]}let a_;function Md(){return a_||(a_=new Ni(Oo([]),void 0,void 0,void 0,n_))}function il(n){return wn?n[wn]:void 0}function Va(n,t){for(const e in n)!isNaN(e)&&t(n,+e,n[e])}Ni.prototype.toJSON=void 0;var bc=class{};const l_={Ka:!0};function c_(n,t){t<100||xr(z0,1)}function sl(n,t,e,i){const s=i!==void 0;i=!!i;var r,o=wn;!s&&Or&&o&&(r=n[o])&&Va(r,c_),o=[];var a=n.length;let l;r=4294967295;let c=!1;const h=!!(64&t),u=h?128&t?0:-1:void 0;1&t||(l=a&&n[a-1],l!=null&&typeof l=="object"&&l.constructor===Object?r=--a:l=void 0,!h||128&t||s||(c=!0,r=r-u+u)),t=void 0;for(var d=0;d<a;d++){let f=n[d];if(f!=null&&(f=e(f,i))!=null)if(h&&d>=r){const g=d-u;(t??(t={}))[g]=f}else o[d]=f}if(l)for(let f in l){if((a=l[f])==null||(a=e(a,i))==null)continue;let g;d=+f,h&&!Number.isNaN(d)&&(g=d+u)<r?o[g]=a:(t??(t={}))[f]=a}return t&&(c?o.push(t):o[r]=t),s&&wn&&(n=il(n))&&n instanceof bc&&(o[wn]=(function(f){const g=new bc;return Va(f,((_,m,p)=>{g[m]=Qn(p)})),g.da=f.da,g})(n)),o}function h_(n){return n[0]=wo(n[0]),n[1]=wo(n[1]),n}function wo(n){switch(typeof n){case"number":return Number.isFinite(n)?n:""+n;case"bigint":return Ec(n)?Number(n):""+n;case"boolean":return n?1:0;case"object":if(Array.isArray(n)){var t=0|n[Ct];return n.length===0&&1&t?void 0:sl(n,t,wo)}if(n!=null&&n[yr]===Mr)return qp(n);if(n instanceof di){if((t=n.g)==null)n="";else if(typeof t=="string")n=t;else{if(Rp){for(var e="",i=0,s=t.length-10240;i<s;)e+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));e+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(e)}else{e===void 0&&(e=0),Cp(),e=Ap[e],i=Array(Math.floor(t.length/3)),s=e[64]||"";let c=0,h=0;for(;c<t.length-2;c+=3){var r=t[c],o=t[c+1],a=t[c+2],l=e[r>>2];r=e[(3&r)<<4|o>>4],o=e[(15&o)<<2|a>>6],a=e[63&a],i[h++]=l+r+o+a}switch(l=0,a=s,t.length-c){case 2:a=e[(15&(l=t[c+1]))<<2]||s;case 1:t=t[c],i[h]=e[t>>2]+e[(3&t)<<4|l>>4]+a+s}t=i.join("")}n=n.g=t}return n}return n instanceof Ni?n=n.size!==0?n.V(h_):void 0:void 0}return n}let u_,d_;function qp(n){return sl(n=n.v,0|n[Ct],wo)}function Ts(n,t){return Yp(n,t[0],t[1])}function Yp(n,t,e,i=0){if(n==null){var s=32;e?(n=[e],s|=128):n=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(n))throw Error("narr");if(s=0|n[Ct],ld&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(ld)throw Error("carr");xr(G0,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&Xe(n,s|i),n;if(e&&(s|=128,e!==n[0]))throw Error("mid");t:{s|=64;var r=(e=n).length;if(r){var o=r-1;const l=e[o];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((o-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var a in l)(r=+a)<o&&(e[r+t]=l[a],delete l[a]);s=-16760833&s|(1023&o)<<14;break t}}if(t){if((a=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&a)<<14}}}return Xe(n,64|s|i),n}function f_(n,t){if(typeof n!="object")return n;if(Array.isArray(n)){var e=0|n[Ct];return n.length===0&&1&e?void 0:Sd(n,e,t)}if(n!=null&&n[yr]===Mr)return Ed(n);if(n instanceof Ni){if(2&(t=n.J))return n;if(!n.size)return;if(e=Oo(n.V()),n.K)for(n=0;n<e.length;n++){const i=e[n];let s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[yr]===Mr?Ed(s):Array.isArray(s)?Sd(s,0|s[Ct],!!(32&t)):void 0,i[1]=s}return e}return n instanceof di?n:void 0}function Sd(n,t,e){return 2&t||(!e||4096&t||16&t?n=zr(n,t,!1,e&&!(16&t)):(Fo(n,34),4&t&&Object.freeze(n))),n}function Bh(n,t,e){return n=new n.constructor(t),e&&(n.h=Ds),n.m=Ds,n}function Ed(n){const t=n.v,e=0|t[Ct];return Cn(n,e)?n:zh(n,t,e)?Bh(n,t):zr(t,e)}function zr(n,t,e,i){return i??(i=!!(34&t)),n=sl(n,t,f_,i),i=32,e&&(i|=2),Xe(n,t=16769217&t|i),n}function kh(n){const t=n.v,e=0|t[Ct];return Cn(n,e)?zh(n,t,e)?Bh(n,t,!0):new n.constructor(zr(t,e,!1)):n}function Gr(n){if(n.h!==Ds)return!1;var t=n.v;return Fo(t=zr(t,0|t[Ct]),2048),n.v=t,n.h=void 0,n.m=void 0,!0}function Vr(n){if(!Gr(n)&&Cn(n,0|n.v[Ct]))throw Error()}function Bs(n,t){t===void 0&&(t=0|n[Ct]),32&t&&!(4096&t)&&Xe(n,4096|t)}function zh(n,t,e){return!!(2&e)||!(!(32&e)||4096&e)&&(Xe(t,2|e),n.h=Ds,!0)}const jp=An(0),Gi={};function Te(n,t,e,i,s){if((t=Fi(n.v,t,e,s))!==null||i&&n.m!==Ds)return t}function Fi(n,t,e,i){if(t===-1)return null;const s=t+(e?0:-1),r=n.length-1;let o,a;if(!(r<1+(e?0:-1))){if(s>=r)if(o=n[r],o!=null&&typeof o=="object"&&o.constructor===Object)e=o[t],a=!0;else{if(s!==r)return;e=o}else e=n[s];if(i&&e!=null){if((i=i(e))==null)return i;if(!Object.is(i,e))return a?o[t]=i:n[s]=i,i}return e}}function fe(n,t,e,i){Vr(n),Ve(n=n.v,0|n[Ct],t,e,i)}function Ve(n,t,e,i,s){const r=e+(s?0:-1);var o=n.length-1;if(o>=1+(s?0:-1)&&r>=o){const a=n[o];if(a!=null&&typeof a=="object"&&a.constructor===Object)return a[e]=i,t}return r<=o?(n[r]=i,t):(i!==void 0&&(e>=(o=(t??(t=0|n[Ct]))>>14&1023||536870912)?i!=null&&(n[o+(s?0:-1)]={[e]:i}):n[r]=i),t)}function Ms(){return V0===void 0?2:4}function Ss(n,t,e,i,s){let r=n.v,o=0|r[Ct];i=Cn(n,o)?1:i,s=!!s||i===3,i===2&&Gr(n)&&(r=n.v,o=0|r[Ct]);let a=(n=Gh(r,t))===Os?7:0|n[Ct],l=Vh(a,o);var c=!(4&l);if(c){4&l&&(n=Qn(n),a=0,l=As(l,o),o=Ve(r,o,t,n));let h=0,u=0;for(;h<n.length;h++){const d=e(n[h]);d!=null&&(n[u++]=d)}u<h&&(n.length=u),e=-513&(4|l),l=e&=-1025,l&=-4097}return l!==a&&(Xe(n,l),2&l&&Object.freeze(n)),Kp(n,l,r,o,t,i,c,s)}function Kp(n,t,e,i,s,r,o,a){let l=t;return r===1||r===4&&(2&t||!(16&t)&&32&i)?ws(t)||((t|=!n.length||o&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==l&&Xe(n,t),Object.freeze(n)):(r===2&&ws(t)&&(n=Qn(n),l=0,t=As(t,i),i=Ve(e,i,s,n)),ws(t)||(a||(t|=16),t!==l&&Xe(n,t))),2&t||!(4096&t||16&t)||Bs(e,i),n}function Gh(n,t,e){return n=Fi(n,t,e),Array.isArray(n)?n:Os}function Vh(n,t){return 2&t&&(n|=2),1|n}function ws(n){return!!(2&n)&&!!(4&n)||!!(256&n)}function Zp(n){return Dh(n,!0)}function $p(n){n=Qn(n);for(let t=0;t<n.length;t++){const e=n[t]=Qn(n[t]);Array.isArray(e[1])&&(e[1]=Oo(e[1]))}return Eo(n)}function Ki(n,t,e,i){Vr(n),Ve(n=n.v,0|n[Ct],t,(i==="0"?Number(e)===0:e===i)?void 0:e)}function Hr(n,t,e){if(2&t)throw Error();const i=Br(t);let s=Gh(n,e,i),r=s===Os?7:0|s[Ct],o=Vh(r,t);return(2&o||ws(o)||16&o)&&(o===r||ws(o)||Xe(s,o),s=Qn(s),r=0,o=As(o,t),Ve(n,t,e,s,i)),o&=-13,o!==r&&Xe(s,o),s}function Il(n,t){var e=Vm;return Wh(Hh(n=n.v),n,void 0,e)===t?t:-1}function Hh(n){if(Or)return n[eo]??(n[eo]=new Map);if(eo in n)return n[eo];const t=new Map;return Object.defineProperty(n,eo,{value:t}),t}function Jp(n,t,e,i,s){const r=Hh(n),o=Wh(r,n,t,e,s);return o!==i&&(o&&(t=Ve(n,t,o,void 0,s)),r.set(e,i)),t}function Wh(n,t,e,i,s){let r=n.get(i);if(r!=null)return r;r=0;for(let o=0;o<i.length;o++){const a=i[o];Fi(t,a,s)!=null&&(r!==0&&(e=Ve(t,e,r,void 0,s)),r=a)}return n.set(i,r),r}function Xh(n,t,e){let i=0|n[Ct];const s=Br(i),r=Fi(n,e,s);let o;if(r!=null&&r[yr]===Mr){if(!Cn(r))return Gr(r),r.v;o=r.v}else Array.isArray(r)&&(o=r);if(o){const a=0|o[Ct];2&a&&(o=zr(o,a))}return o=Ts(o,t),o!==r&&Ve(n,i,e,o,s),o}function Qp(n,t,e,i,s){let r=!1;if((i=Fi(n,i,s,(o=>{const a=Oh(o,e,!1,t);return r=a!==o&&a!=null,a})))!=null)return r&&!Cn(i)&&Bs(n,t),i}function ie(n,t,e,i){let s=n.v,r=0|s[Ct];if((t=Qp(s,r,t,e,i))==null)return t;if(r=0|s[Ct],!Cn(n,r)){const o=kh(t);o!==t&&(Gr(n)&&(s=n.v,r=0|s[Ct]),r=Ve(s,r,e,t=o,i),Bs(s,r))}return t}function tm(n,t,e,i,s,r,o,a){var l=Cn(n,e);r=l?1:r,o=!!o||r===3,l=a&&!l,(r===2||l)&&Gr(n)&&(e=0|(t=n.v)[Ct]);var c=(n=Gh(t,s))===Os?7:0|n[Ct],h=Vh(c,e);if(a=!(4&h)){var u=n,d=e;const f=!!(2&h);f&&(d|=2);let g=!f,_=!0,m=0,p=0;for(;m<u.length;m++){const A=Oh(u[m],i,!1,d);if(A instanceof i){if(!f){const E=Cn(A);g&&(g=!E),_&&(_=E)}u[p++]=A}}p<m&&(u.length=p),h|=4,h=_?-4097&h:4096|h,h=g?8|h:-9&h}if(h!==c&&(Xe(n,h),2&h&&Object.freeze(n)),l&&!(8&h||!n.length&&(r===1||r===4&&(2&h||!(16&h)&&32&e)))){for(ws(h)&&(n=Qn(n),h=As(h,e),e=Ve(t,e,s,n)),i=n,l=h,c=0;c<i.length;c++)(u=i[c])!==(h=kh(u))&&(i[c]=h);l|=8,Xe(n,h=l=i.length?4096|l:-4097&l)}return Kp(n,h,t,e,s,r,a,o)}function Oi(n,t,e){const i=n.v;return tm(n,i,0|i[Ct],t,e,Ms(),!1,!0)}function em(n){return n==null&&(n=void 0),n}function Ot(n,t,e,i,s){return fe(n,e,i=em(i),s),i&&!Cn(i)&&Bs(n.v),n}function mo(n,t,e,i){t:{var s=i=em(i);Vr(n);const r=n.v;let o=0|r[Ct];if(s==null){const a=Hh(r);if(Wh(a,r,o,e)!==t)break t;a.set(e,0)}else o=Jp(r,o,e,t);Ve(r,o,t,s)}i&&!Cn(i)&&Bs(n.v)}function As(n,t){return-273&(2&t?2|n:-3&n)}function qh(n,t,e,i){var s=i;Vr(n),n=tm(n,i=n.v,0|i[Ct],e,t,2,!0),s=s??new e,n.push(s),t=e=n===Os?7:0|n[Ct],(s=Cn(s))?(e&=-9,n.length===1&&(e&=-4097)):e|=4096,e!==t&&Xe(n,e),s||Bs(i)}function Gn(n,t,e){return kr(Te(n,t,void 0,e))}function Ie(n,t){return Te(n,t,void 0,void 0,hi)??0}function Bi(n,t,e){if(e!=null){if(typeof e!="number"||!nl(e))throw Mc("int32");e|=0}fe(n,t,e)}function It(n,t,e){fe(n,t,fo(e))}function Rn(n,t,e){Ki(n,t,zo(e),"")}function Ha(n,t,e){{Vr(n);const o=n.v;let a=0|o[Ct];if(e==null)Ve(o,a,t);else{var i=n=e===Os?7:0|e[Ct],s=ws(n),r=s||Object.isFrozen(e);for(s||(n=0),r||(e=Qn(e),i=0,n=As(n,a),r=!1),n|=5,n|=(4&n?512&n?512:1024&n?1024:0:void 0)??1024,s=0;s<e.length;s++){const l=e[s],c=Xp(l);Object.is(l,c)||(r&&(e=Qn(e),i=0,n=As(n,a),r=!1),e[s]=c)}n!==i&&(r&&(e=Qn(e),n=As(n,a)),Xe(e,n)),Ve(o,a,t,e)}}}function rl(n,t,e){Vr(n),Ss(n,t,Qe,2,!0).push(Xp(e))}var Vs=class{constructor(n,t,e){if(this.buffer=n,e&&!t)throw Error();this.g=t}};function Yh(n,t){if(typeof n=="string")return new Vs(Pp(n),t);if(Array.isArray(n))return new Vs(new Uint8Array(n),t);if(n.constructor===Uint8Array)return new Vs(n,!1);if(n.constructor===ArrayBuffer)return n=new Uint8Array(n),new Vs(n,!1);if(n.constructor===di)return t=Lh(n)||new Uint8Array(0),new Vs(t,!0,n);if(n instanceof Uint8Array)return n=n.constructor===Uint8Array?n:new Uint8Array(n.buffer,n.byteOffset,n.byteLength),new Vs(n,!1);throw Error()}function jh(n,t){let e,i=0,s=0,r=0;const o=n.h;let a=n.g;do e=o[a++],i|=(127&e)<<r,r+=7;while(r<32&&128&e);if(r>32)for(s|=(127&e)>>4,r=3;r<32&&128&e;r+=7)e=o[a++],s|=(127&e)<<r;if(Cs(n,a),!(128&e))return t(i>>>0,s>>>0);throw Error()}function Kh(n){let t=0,e=n.g;const i=e+10,s=n.h;for(;e<i;){const r=s[e++];if(t|=r,(128&r)==0)return Cs(n,e),!!(127&t)}throw Error()}function es(n){const t=n.h;let e=n.g,i=t[e++],s=127&i;if(128&i&&(i=t[e++],s|=(127&i)<<7,128&i&&(i=t[e++],s|=(127&i)<<14,128&i&&(i=t[e++],s|=(127&i)<<21,128&i&&(i=t[e++],s|=i<<28,128&i&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++])))))throw Error();return Cs(n,e),s}function pi(n){return es(n)>>>0}function Wa(n){var t=n.h;const e=n.g;var i=t[e],s=t[e+1];const r=t[e+2];return t=t[e+3],Cs(n,n.g+4),n=2*((s=(i<<0|s<<8|r<<16|t<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:n*(1/0):i==0?1401298464324817e-60*n*s:n*Math.pow(2,i-150)*(s+8388608)}function p_(n){return es(n)}function Cs(n,t){if(n.g=t,t>n.l)throw Error()}function nm(n,t){if(t<0)throw Error();const e=n.g;if((t=e+t)>n.l)throw Error();return n.g=t,e}function im(n,t){if(t==0)return Ls();var e=nm(n,t);return n.Y&&n.j?e=n.h.subarray(e,e+t):(n=n.h,e=e===(t=e+t)?new Uint8Array(0):K0?n.slice(e,t):new Uint8Array(n.subarray(e,t))),e.length==0?Ls():new di(e,vr)}var bd=[];function sm(n,t,e,i){if(Xa.length){const s=Xa.pop();return s.o(i),s.g.init(n,t,e,i),s}return new m_(n,t,e,i)}function rm(n){n.g.clear(),n.l=-1,n.h=-1,Xa.length<100&&Xa.push(n)}function om(n){var t=n.g;if(t.g==t.l)return!1;n.m=n.g.g;var e=pi(n.g);if(t=e>>>3,!((e&=7)>=0&&e<=5)||t<1)throw Error();return n.l=t,n.h=e,!0}function Ia(n){switch(n.h){case 0:n.h!=0?Ia(n):Kh(n.g);break;case 1:Cs(n=n.g,n.g+8);break;case 2:if(n.h!=2)Ia(n);else{var t=pi(n.g);Cs(n=n.g,n.g+t)}break;case 5:Cs(n=n.g,n.g+4);break;case 3:for(t=n.l;;){if(!om(n))throw Error();if(n.h==4){if(n.l!=t)throw Error();break}Ia(n)}break;default:throw Error()}}function Go(n,t,e){const i=n.g.l;var s=pi(n.g);let r=(s=n.g.g+s)-i;if(r<=0&&(n.g.l=s,e(t,n,void 0,void 0,void 0),r=s-n.g.g),r)throw Error();return n.g.g=s,n.g.l=i,t}function Zh(n){var t=pi(n.g),e=nm(n=n.g,t);if(n=n.h,C0){var i,s=n;(i=Pl)||(i=Pl=new TextDecoder("utf-8",{fatal:!0})),t=e+t,s=e===0&&t===s.length?s:s.subarray(e,t);try{var r=i.decode(s)}catch(a){if(Yo===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Yo=!0}catch{Yo=!1}}throw!Yo&&(Pl=void 0),a}}else{t=(r=e)+t,e=[];let a,l=null;for(;r<t;){var o=n[r++];o<128?e.push(o):o<224?r>=t?as():(a=n[r++],o<194||(192&a)!=128?(r--,as()):e.push((31&o)<<6|63&a)):o<240?r>=t-1?as():(a=n[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=n[r++]))!=128?(r--,as()):e.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=t-2?as():(a=n[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=n[r++]))!=128||(192&(s=n[r++]))!=128?(r--,as()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,e.push(55296+(o>>10&1023),56320+(1023&o)))):as(),e.length>=8192&&(l=ad(l,e),e.length=0)}r=ad(l,e)}return r}function am(n){const t=pi(n.g);return im(n.g,t)}function ol(n,t,e){var i=pi(n.g);for(i=n.g.g+i;n.g.g<i;)e.push(t(n.g))}var m_=class{constructor(n,t,e,i){if(bd.length){const s=bd.pop();s.init(n,t,e,i),n=s}else n=new class{constructor(s,r,o,a){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,o,a)}init(s,r,o,{Y:a=!1,ea:l=!1}={}){this.Y=a,this.ea=l,s&&(s=Yh(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=o!==void 0?this.m+o:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(n,t,e,i);this.g=n,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:n=!1}={}){this.ha=n}},Xa=[];function Td(n){return n?/^\d+$/.test(n)?(el(n),new Tc(Ee,Oe)):null:g_||(g_=new Tc(0,0))}var Tc=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}};let g_;function wd(n){return n?/^-?\d+$/.test(n)?(el(n),new wc(Ee,Oe)):null:__||(__=new wc(0,0))}var wc=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}};let __;function fr(n,t,e){for(;e>0||t>127;)n.g.push(127&t|128),t=(t>>>7|e<<25)>>>0,e>>>=7;n.g.push(t)}function Wr(n,t){for(;t>127;)n.g.push(127&t|128),t>>>=7;n.g.push(t)}function al(n,t){if(t>=0)Wr(n,t);else{for(let e=0;e<9;e++)n.g.push(127&t|128),t>>=7;n.g.push(1)}}function $h(n){var t=Ee;n.g.push(t>>>0&255),n.g.push(t>>>8&255),n.g.push(t>>>16&255),n.g.push(t>>>24&255)}function br(n,t){t.length!==0&&(n.l.push(t),n.h+=t.length)}function Vn(n,t,e){Wr(n.g,8*t+e)}function Jh(n,t){return Vn(n,t,2),t=n.g.end(),br(n,t),t.push(n.h),t}function Qh(n,t){var e=t.pop();for(e=n.h+n.g.length()-e;e>127;)t.push(127&e|128),e>>>=7,n.h++;t.push(e),n.h++}function ll(n,t,e){Vn(n,t,2),Wr(n.g,e.length),br(n,n.g.end()),br(n,e)}function qa(n,t,e,i){e!=null&&(t=Jh(n,t),i(e,n),Qh(n,t))}function gi(){const n=class{constructor(){throw Error()}};return Object.setPrototypeOf(n,n.prototype),n}var tu=gi(),lm=gi(),eu=gi(),nu=gi(),iu=gi(),cm=gi(),v_=gi(),cl=gi(),hm=gi(),um=gi();function _i(n,t,e){var i=n.v;wn&&wn in i&&(i=i[wn])&&delete i[t.g],t.h?t.j(n,t.h,t.g,e,t.l):t.j(n,t.g,e,t.l)}var Rt=class{constructor(n,t){this.v=Yp(n,t,void 0,2048)}toJSON(){return qp(this)}j(){var s;var n=Q_,t=this.v,e=n.g,i=wn;if(Or&&i&&((s=t[i])==null?void 0:s[e])!=null&&xr(k0,3),t=n.g,fd&&wn&&fd===void 0&&(i=(e=this.v)[wn])&&(i=i.da))try{i(e,t,l_)}catch(r){wp(r)}return n.h?n.m(this,n.h,n.g,n.l):n.m(this,n.g,n.defaultValue,n.l)}clone(){const n=this.v,t=0|n[Ct];return zh(this,n,t)?Bh(this,n,!0):new this.constructor(zr(n,t,!1))}};Rt.prototype[yr]=Mr,Rt.prototype.toString=function(){return this.v.toString()};var Xr=class{constructor(n,t,e){this.g=n,this.h=t,n=tu,this.l=!!n&&e===n||!1}};function hl(n,t){return new Xr(n,t,tu)}function dm(n,t,e,i,s){qa(n,e,gm(t,i),s)}const x_=hl((function(n,t,e,i,s){return n.h===2&&(Go(n,Xh(t,i,e),s),!0)}),dm),y_=hl((function(n,t,e,i,s){return n.h===2&&(Go(n,Xh(t,i,e),s),!0)}),dm);var ul=Symbol(),dl=Symbol(),Ac=Symbol(),Ad=Symbol(),Cd=Symbol();let fm,pm;function ks(n,t,e,i){var s=i[n];if(s)return s;(s={}).qa=i,s.T=(function(u){switch(typeof u){case"boolean":return u_||(u_=[0,void 0,!0]);case"number":return u>0?void 0:u===0?d_||(d_=[0,void 0]):[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var r=i[1];let o=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++o])=="function"&&(s.ma=!0,fm??(fm=r),pm??(pm=i[o+1]),r=i[o+=2]));const a={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)a[r[l]]=r;r=i[++o]}for(l=1;r!==void 0;){let u;typeof r=="number"&&(l+=r,r=i[++o]);var c=void 0;if(r instanceof Xr?u=r:(u=x_,o--),u==null?void 0:u.l){r=i[++o],c=i;var h=o;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++o])=="number"&&r<0&&(h-=r,r=i[++o]);l<h;l++){const d=a[l];c?e(s,l,u,c,d):t(s,l,u,d)}}return i[n]=s}function mm(n){return Array.isArray(n)?n[0]instanceof Xr?n:[y_,n]:[n,void 0]}function gm(n,t){return n instanceof Rt?n.v:Array.isArray(n)?Ts(n,t):void 0}function su(n,t,e,i){const s=e.g;n[t]=i?(r,o,a)=>s(r,o,a,i):s}function ru(n,t,e,i,s){const r=e.g;let o,a;n[t]=(l,c,h)=>r(l,c,h,a||(a=ks(dl,su,ru,i).T),o||(o=ou(i)),s)}function ou(n){let t=n[Ac];if(t!=null)return t;const e=ks(dl,su,ru,n);return t=e.ma?(i,s)=>fm(i,s,e):(i,s)=>{for(;om(s)&&s.h!=4;){var r=s.l,o=e[r];if(o==null){var a=e.ba;a&&(a=a[r])&&(a=S_(a))!=null&&(o=e[r]=a)}if(o==null||!o(s,i,r)){if(o=(a=s).m,Ia(a),a.ha)var l=void 0;else l=a.g.g-o,a.g.g=o,l=im(a.g,l);o=void 0,a=i,l&&((o=a[wn]??(a[wn]=new bc))[r]??(o[r]=[])).push(l)}}return(i=il(i))&&(i.da=e.qa[Cd]),!0},n[Ac]=t,n[Cd]=M_.bind(n),t}function M_(n,t,e,i){var s=this[dl];const r=this[Ac],o=Ts(void 0,s.T),a=il(n);if(a){var l=!1,c=s.ba;if(c){if(s=(h,u,d)=>{if(d.length!==0)if(c[u])for(const f of d){h=sm(f);try{l=!0,r(o,h)}finally{rm(h)}}else i==null||i(n,u,d)},t==null)Va(a,s);else if(a!=null){const h=a[t];h&&s(a,t,h)}if(l){let h=0|n[Ct];if(2&h&&2048&h&&!(e!=null&&e.Ka))throw Error();const u=Br(h),d=(f,g)=>{if(Fi(n,f,u)!=null){if((e==null?void 0:e.Qa)===1)return;throw Error()}g!=null&&(h=Ve(n,h,f,g,u)),delete a[f]};t==null?Np(o,0|o[Ct],((f,g)=>{d(f,g)})):d(t,Fi(o,t,u))}}}}function S_(n){const t=(n=mm(n))[0].g;if(n=n[1]){const e=ou(n),i=ks(dl,su,ru,n).T;return(s,r,o)=>t(s,r,o,i,e)}return t}function fl(n,t,e){n[t]=e.h}function pl(n,t,e,i){let s,r;const o=e.h;n[t]=(a,l,c)=>o(a,l,c,r||(r=ks(ul,fl,pl,i).T),s||(s=_m(i)))}function _m(n){let t=n[Ad];if(!t){const e=ks(ul,fl,pl,n);t=(i,s)=>vm(i,s,e),n[Ad]=t}return t}function vm(n,t,e){Np(n,0|n[Ct],((i,s)=>{if(s!=null){var r=(function(o,a){var l=o[a];if(l)return l;if((l=o.ba)&&(l=l[a])){var c=(l=mm(l))[0].h;if(l=l[1]){const h=_m(l),u=ks(ul,fl,pl,l).T;l=o.ma?pm(u,h):(d,f,g)=>c(d,f,g,u,h)}else l=c;return o[a]=l}})(e,i);r?r(t,s,i):i<500||xr(Sc,3)}})),(n=il(n))&&Va(n,((i,s,r)=>{for(br(t,t.g.end()),i=0;i<r.length;i++)br(t,Lh(r[i])||new Uint8Array(0))}))}const E_=An(0);function qr(n,t){if(Array.isArray(t)){var e=0|t[Ct];if(4&e)return t;for(var i=0,s=0;i<t.length;i++){const r=n(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),(n=-1537&(5|e))!==e&&Xe(t,n),2&n&&Object.freeze(t),t}}function ln(n,t,e){return new Xr(n,t,e)}function Yr(n,t,e){return new Xr(n,t,e)}function cn(n,t,e){Ve(n,0|n[Ct],t,e,Br(0|n[Ct]))}var b_=hl((function(n,t,e,i,s){if(n.h!==2)return!1;if(n=Qn(n=Go(n,Ts([void 0,void 0],i),s)),s=Br(i=0|t[Ct]),2&i)throw Error();let r=Fi(t,e,s);if(r instanceof Ni)(2&r.J)!=0?(r=r.V(),r.push(n),Ve(t,i,e,r,s)):r.Ma(n);else if(Array.isArray(r)){var o=0|r[Ct];8192&o||Xe(r,o|=8192),2&o&&(r=$p(r),Ve(t,i,e,r,s)),r.push(n)}else Ve(t,i,e,Eo([n]),s);return!0}),(function(n,t,e,i,s){if(t instanceof Ni)t.forEach(((r,o)=>{qa(n,e,Ts([o,r],i),s)}));else if(Array.isArray(t)){for(let r=0;r<t.length;r++){const o=t[r];Array.isArray(o)&&qa(n,e,Ts(o,i),s)}Eo(t)}}));function xm(n,t,e){(t=hi(t))!=null&&(Vn(n,e,5),n=n.g,Ih(t),$h(n))}function ym(n,t,e){if(t=(function(i){if(i==null)return i;const s=typeof i;if(s==="bigint")return String(Bo(64,i));if(ko(i)){if(s==="string")return Vp(i);if(s==="number")return Fh(i)}})(t),t!=null&&(typeof t=="string"&&wd(t),t!=null))switch(Vn(n,e,0),typeof t){case"number":n=n.g,Sr(t),fr(n,Ee,Oe);break;case"bigint":e=BigInt.asUintN(64,t),e=new wc(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),fr(n.g,e.h,e.g);break;default:e=wd(t),fr(n.g,e.h,e.g)}}function Mm(n,t,e){(t=kr(t))!=null&&t!=null&&(Vn(n,e,0),al(n.g,t))}function Sm(n,t,e){(t=kp(t))!=null&&(Vn(n,e,0),n.g.g.push(t?1:0))}function Em(n,t,e){(t=Qe(t))!=null&&ll(n,e,Tp(t))}function bm(n,t,e,i,s){qa(n,e,gm(t,i),s)}function Tm(n,t,e){(t=t==null||typeof t=="string"||t instanceof di?t:void 0)!=null&&ll(n,e,Yh(t,!0).buffer)}function wm(n,t,e){(t=zp(t))!=null&&t!=null&&(Vn(n,e,0),Wr(n.g,t))}function Am(n,t,e){return(n.h===5||n.h===2)&&(t=Hr(t,0|t[Ct],e),n.h==2?ol(n,Wa,t):t.push(Wa(n.g)),!0)}var ke=ln((function(n,t,e){return n.h===5&&(cn(t,e,Wa(n.g)),!0)}),xm,cl),T_=Yr(Am,(function(n,t,e){if((t=qr(hi,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&(Vn(i,s,5),i=i.g,Ih(r),$h(i))}}),cl),au=Yr(Am,(function(n,t,e){if((t=qr(hi,t))!=null&&t.length){Vn(n,e,2),Wr(n.g,4*t.length);for(let i=0;i<t.length;i++)e=n.g,Ih(t[i]),$h(e)}}),cl),w_=ln((function(n,t,e){return n.h===5&&(cn(t,e,(n=Wa(n.g))===0?void 0:n),!0)}),xm,cl),ns=ln((function(n,t,e){return n.h!==0?n=!1:(cn(t,e,jh(n.g,Bp)),n=!0),n}),ym,cm),Ul=ln((function(n,t,e){return n.h!==0?t=!1:(cn(t,e,(n=jh(n.g,Bp))===E_?void 0:n),t=!0),t}),ym,cm),A_=ln((function(n,t,e){return n.h!==0?n=!1:(cn(t,e,jh(n.g,$0)),n=!0),n}),(function(n,t,e){if(t=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(J0(64,i));if(ko(i)){if(s==="string")return s=Er(Number(i)),Is(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||(el(i),i=bo(Ee,Oe))),i;if(s==="number")return(i=Er(i))>=0&&Is(i)||(Sr(i),i=Op(Ee,Oe)),i}})(t),t!=null&&(typeof t=="string"&&Td(t),t!=null))switch(Vn(n,e,0),typeof t){case"number":n=n.g,Sr(t),fr(n,Ee,Oe);break;case"bigint":e=BigInt.asUintN(64,t),e=new Tc(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),fr(n.g,e.h,e.g);break;default:e=Td(t),fr(n.g,e.h,e.g)}}),v_),Ge=ln((function(n,t,e){return n.h===0&&(cn(t,e,es(n.g)),!0)}),Mm,nu),Vo=Yr((function(n,t,e){return(n.h===0||n.h===2)&&(t=Hr(t,0|t[Ct],e),n.h==2?ol(n,es,t):t.push(es(n.g)),!0)}),(function(n,t,e){if((t=qr(kr,t))!=null&&t.length){e=Jh(n,e);for(let i=0;i<t.length;i++)al(n.g,t[i]);Qh(n,e)}}),nu),hr=ln((function(n,t,e){return n.h===0&&(cn(t,e,(n=es(n.g))===0?void 0:n),!0)}),Mm,nu),we=ln((function(n,t,e){return n.h===0&&(cn(t,e,Kh(n.g)),!0)}),Sm,lm),Rs=ln((function(n,t,e){return n.h===0&&(cn(t,e,(n=Kh(n.g))===!1?void 0:n),!0)}),Sm,lm),sn=Yr((function(n,t,e){return n.h===2&&(n=Zh(n),Hr(t,0|t[Ct],e).push(n),!0)}),(function(n,t,e){if((t=qr(Qe,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&ll(i,s,Tp(r))}}),eu),Zi=ln((function(n,t,e){return n.h===2&&(cn(t,e,(n=Zh(n))===""?void 0:n),!0)}),Em,eu),me=ln((function(n,t,e){return n.h===2&&(cn(t,e,Zh(n)),!0)}),Em,eu),$e=(function(n,t,e=tu){return new Xr(n,t,e)})((function(n,t,e,i,s){return n.h===2&&(i=Ts(void 0,i),Hr(t,0|t[Ct],e).push(i),Go(n,i,s),!0)}),(function(n,t,e,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)bm(n,t[r],e,i,s);1&(n=0|t[Ct])||Xe(t,1|n)}})),Me=hl((function(n,t,e,i,s,r){if(n.h!==2)return!1;let o=0|t[Ct];return Jp(t,o,r,e,Br(o)),Go(n,t=Xh(t,i,e),s),!0}),bm),Cm=ln((function(n,t,e){return n.h===2&&(cn(t,e,am(n)),!0)}),Tm,hm),C_=Yr((function(n,t,e){return(n.h===0||n.h===2)&&(t=Hr(t,0|t[Ct],e),n.h==2?ol(n,pi,t):t.push(pi(n.g)),!0)}),(function(n,t,e){if((t=qr(zp,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&(Vn(i,s,0),Wr(i.g,r))}}),iu),R_=ln((function(n,t,e){return n.h===0&&(cn(t,e,(n=pi(n.g))===0?void 0:n),!0)}),wm,iu),rn=ln((function(n,t,e){return n.h===0&&(cn(t,e,es(n.g)),!0)}),(function(n,t,e){(t=kr(t))!=null&&(t=parseInt(t,10),Vn(n,e,0),al(n.g,t))}),um);class P_{constructor(t,e){var i=Ln;this.g=t,this.h=e,this.m=ie,this.j=Ot,this.defaultValue=void 0,this.l=i.Oa!=null?Fp:void 0}register(){Ja(this)}}function vi(n,t){return new P_(n,t)}function ss(n,t){return(e,i)=>{{const r={ea:!0};i&&Object.assign(r,i),e=sm(e,void 0,void 0,r);try{const o=new n,a=o.v;ou(t)(a,e);var s=o}finally{rm(e)}}return s}}function ml(n){return function(){const t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const o=this.g;return this.g=[],o}}}};vm(this.v,t,ks(ul,fl,pl,n)),br(t,t.g.end());const e=new Uint8Array(t.h),i=t.l,s=i.length;let r=0;for(let o=0;o<s;o++){const a=i[o];e.set(a,r),r+=a.length}return t.l=[e],e}}var Rd=class extends Rt{constructor(n){super(n)}},Pd=[0,Zi,ln((function(n,t,e){return n.h===2&&(cn(t,e,(n=am(n))===Ls()?void 0:n),!0)}),(function(n,t,e){if(t!=null){if(t instanceof Rt){const i=t.Ra;return void(i?(t=i(t),t!=null&&ll(n,e,Yh(t,!0).buffer)):xr(Sc,3))}if(Array.isArray(t))return void xr(Sc,3)}Tm(n,t,e)}),hm)];let Nl,Ld=globalThis.trustedTypes;function Dd(n){var t;return Nl===void 0&&(Nl=(function(){let e=null;if(!Ld)return e;try{const i=s=>s;e=Ld.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return e})()),n=(t=Nl)?t.createScriptURL(n):n,new class{constructor(e){this.g=e}toString(){return this.g+""}}(n)}function jo(n,...t){if(t.length===0)return Dd(n[0]);let e=n[0];for(let i=0;i<t.length;i++)e+=encodeURIComponent(t[i])+n[i+1];return Dd(e)}var Rm=[0,Ge,rn,we,-1,Vo,rn,-1,we],L_=class extends Rt{constructor(n){super(n)}},Pm=[0,we,me,we,rn,-1,Yr((function(n,t,e){return(n.h===0||n.h===2)&&(t=Hr(t,0|t[Ct],e),n.h==2?ol(n,p_,t):t.push(es(n.g)),!0)}),(function(n,t,e){if((t=qr(kr,t))!=null&&t.length){e=Jh(n,e);for(let i=0;i<t.length;i++)al(n.g,t[i]);Qh(n,e)}}),um),me,-1,[0,we,-1],rn,we,-1],Lm=[0,3,we,-1,2,[0,[2],Ge,Me,[0,ln((function(n,t,e){return n.h===0&&(cn(t,e,pi(n.g)),!0)}),wm,iu)]],[0,rn,we,rn,we,rn,we,me,-1],[0,[3,4],me,-1,Me,[0,Ge],Me,[0,rn]],[0]],Dm=[0,me,-2],Id=class extends Rt{constructor(n){super(n)}},Im=[0],Um=[0,Ge,we,1,we,-4],Ln=class extends Rt{constructor(n){super(n,2)}},He={};He[336783863]=[0,me,we,-1,Ge,[0,[1,2,3,4,5,6,7,8,9],Me,Im,Me,Pm,Me,Dm,Me,Um,Me,Rm,Me,[0,me,-2],Me,[0,me,rn],Me,Lm,Me,[0,rn,-1,we]],[0,me],we,[0,[1,3],[2,4],Me,[0,Vo],-1,Me,[0,sn],-1,$e,[0,me,-1]],me];var Ud=[0,Ul,-1,Rs,-3,Ul,Vo,Zi,hr,Ul,-1,Rs,hr,Rs,-2,Zi];function Se(n,t){rl(n,3,t)}function Jt(n,t){rl(n,4,t)}var vn=class extends Rt{constructor(n){super(n,500)}o(n){return Ot(this,0,7,n)}},go=[-1,{}],Nd=[0,me,1,go],Fd=[0,me,sn,go];function Hn(n,t){qh(n,1,vn,t)}function Ae(n,t){rl(n,10,t)}function re(n,t){rl(n,15,t)}var Dn=class extends Rt{constructor(n){super(n,500)}o(n){return Ot(this,0,1001,n)}},Nm=[-500,$e,[-500,Zi,-1,sn,-3,[-2,He,we],$e,Pd,hr,-1,Nd,Fd,$e,[0,Zi,Rs],Zi,Ud,hr,sn,987,sn],4,$e,[-500,me,-1,[-1,{}],998,me],$e,[-500,me,sn,-1,[-2,{},we],997,sn,-1],hr,$e,[-500,me,sn,go,998,sn],sn,hr,Nd,Fd,$e,[0,Zi,-1,go],sn,-2,Ud,Zi,-1,Rs,[0,Rs,R_],978,go,$e,Pd];Dn.prototype.g=ml(Nm);var D_=ss(Dn,Nm),I_=class extends Rt{constructor(n){super(n)}},Fm=class extends Rt{constructor(n){super(n)}g(){return Oi(this,I_,1)}},Om=[0,$e,[0,Ge,ke,me,-1]],gl=ss(Fm,Om),U_=class extends Rt{constructor(n){super(n)}},N_=class extends Rt{constructor(n){super(n)}},Fl=class extends Rt{constructor(n){super(n)}l(){return ie(this,U_,2)}g(){return Oi(this,N_,5)}},Bm=ss(class extends Rt{constructor(n){super(n)}},[0,sn,Vo,au,[0,rn,[0,Ge,-3],[0,ke,-3],[0,Ge,-1,[0,$e,[0,Ge,-2]]],$e,[0,ke,-1,me,ke]],me,-1,ns,$e,[0,Ge,ke],sn,ns]),km=class extends Rt{constructor(n){super(n)}},pr=ss(class extends Rt{constructor(n){super(n)}},[0,$e,[0,ke,-4]]),zm=class extends Rt{constructor(n){super(n)}},Ho=ss(class extends Rt{constructor(n){super(n)}},[0,$e,[0,ke,-4]]),F_=class extends Rt{constructor(n){super(n)}},O_=[0,Ge,-1,au,rn],Gm=class extends Rt{constructor(n){super(n)}};Gm.prototype.g=ml([0,ke,-4,ns]);var B_=class extends Rt{constructor(n){super(n)}},k_=ss(class extends Rt{constructor(n){super(n)}},[0,$e,[0,1,Ge,me,Om],ns]),Od=class extends Rt{constructor(n){super(n)}},z_=class extends Rt{constructor(n){super(n)}na(){const n=Te(this,1,void 0,void 0,Zp);return n??Ls()}},G_=class extends Rt{constructor(n){super(n)}},Vm=[1,2],V_=ss(class extends Rt{constructor(n){super(n)}},[0,$e,[0,Vm,Me,[0,au],Me,[0,Cm],Ge,me],ns]),lu=class extends Rt{constructor(n){super(n)}},Hm=[0,me,Ge,ke,sn,-1],Bd=class extends Rt{constructor(n){super(n)}},H_=[0,we,-1],kd=class extends Rt{constructor(n){super(n)}},Ua=[1,2,3,4,5,6],Ya=class extends Rt{constructor(n){super(n)}g(){return Te(this,1,void 0,void 0,Zp)!=null}l(){return Qe(Te(this,2))!=null}},De=class extends Rt{constructor(n){super(n)}g(){return kp(Te(this,2))??!1}},Wm=[0,Cm,me,[0,Ge,ns,-1],[0,A_,ns]],ze=[0,Wm,we,[0,Ua,Me,Um,Me,Pm,Me,Rm,Me,Im,Me,Dm,Me,Lm],rn],_l=class extends Rt{constructor(n){super(n)}},cu=[0,ze,ke,-1,Ge],W_=vi(502141897,_l);He[502141897]=cu;var X_=ss(class extends Rt{constructor(n){super(n)}},[0,[0,rn,-1,T_,C_],O_]),Xm=class extends Rt{constructor(n){super(n)}},qm=class extends Rt{constructor(n){super(n)}},Cc=[0,ze,ke,[0,ze],we],q_=vi(508968150,qm);He[508968150]=[0,ze,cu,Cc,ke,[0,[0,Wm]]],He[508968149]=Cc;var Hs=class extends Rt{constructor(n){super(n)}l(){return ie(this,lu,2)}g(){fe(this,2)}},Ym=[0,ze,Hm];He[478825465]=Ym;var Y_=class extends Rt{constructor(n){super(n)}},jm=class extends Rt{constructor(n){super(n)}},hu=class extends Rt{constructor(n){super(n)}},uu=class extends Rt{constructor(n){super(n)}},Km=class extends Rt{constructor(n){super(n)}},zd=[0,ze,[0,ze],Ym,-1],Zm=[0,ze,ke,Ge],du=[0,ze,ke],$m=[0,ze,Zm,du,ke],j_=vi(479097054,Km);He[479097054]=[0,ze,$m,zd],He[463370452]=zd,He[464864288]=Zm;var K_=vi(462713202,uu);He[462713202]=$m,He[474472470]=du;var Z_=class extends Rt{constructor(n){super(n)}},Jm=class extends Rt{constructor(n){super(n)}},Qm=class extends Rt{constructor(n){super(n)}},tg=class extends Rt{constructor(n){super(n)}},fu=[0,ze,ke,-1,Ge],Rc=[0,ze,ke,we];tg.prototype.g=ml([0,ze,du,[0,ze],cu,Cc,fu,Rc]);var eg=class extends Rt{constructor(n){super(n)}},$_=vi(456383383,eg);He[456383383]=[0,ze,Hm];var ng=class extends Rt{constructor(n){super(n)}},J_=vi(476348187,ng);He[476348187]=[0,ze,H_];var ig=class extends Rt{constructor(n){super(n)}},Gd=class extends Rt{constructor(n){super(n)}},sg=[0,rn,-1],Q_=vi(458105876,class extends Rt{constructor(n){super(n)}g(){let n;var t=this.v;const e=0|t[Ct];return n=Cn(this,e),t=(function(i,s,r,o){var a=Gd;!o&&Gr(i)&&(r=0|(s=i.v)[Ct]);var l=Fi(s,2);if(i=!1,l==null){if(o)return Md();l=[]}else if(l.constructor===Ni){if(!(2&l.J)||o)return l;l=l.V()}else Array.isArray(l)?i=!!(2&(0|l[Ct])):l=[];if(o){if(!l.length)return Md();i||(i=!0,Oo(l))}else i&&(i=!1,Eo(l),l=$p(l));return!i&&32&r&&Fo(l,32),r=Ve(s,r,2,o=new Ni(l,a,e_,void 0)),i||Bs(s,r),o})(this,t,e,n),!n&&Gd&&(t.ra=!0),t}});He[458105876]=[0,sg,b_,[!0,ns,[0,me,-1,sn]],[0,Vo,we,rn]];var pu=class extends Rt{constructor(n){super(n)}},rg=vi(458105758,pu);He[458105758]=[0,ze,me,sg];var Ol=class extends Rt{constructor(n){super(n)}},Vd=[0,w_,-1,Rs],t1=class extends Rt{constructor(n){super(n)}},og=class extends Rt{constructor(n){super(n)}},Pc=[1,2];og.prototype.g=ml([0,Pc,Me,Vd,Me,[0,$e,Vd]]);var ag=class extends Rt{constructor(n){super(n)}},e1=vi(443442058,ag);He[443442058]=[0,ze,me,Ge,ke,sn,-1,we,ke],He[514774813]=fu;var lg=class extends Rt{constructor(n){super(n)}},n1=vi(516587230,lg);function Lc(n,t){return t=t?t.clone():new lu,n.displayNamesLocale!==void 0?fe(t,1,zo(n.displayNamesLocale)):n.displayNamesLocale===void 0&&fe(t,1),n.maxResults!==void 0?Bi(t,2,n.maxResults):"maxResults"in n&&fe(t,2),n.scoreThreshold!==void 0?It(t,3,n.scoreThreshold):"scoreThreshold"in n&&fe(t,3),n.categoryAllowlist!==void 0?Ha(t,4,n.categoryAllowlist):"categoryAllowlist"in n&&fe(t,4),n.categoryDenylist!==void 0?Ha(t,5,n.categoryDenylist):"categoryDenylist"in n&&fe(t,5),t}function cg(n){const t=Number(n);return Number.isSafeInteger(t)?t:String(n)}function mu(n,t=-1,e=""){return{categories:n.map((i=>({index:Gn(i,1)??0??-1,score:Ie(i,2)??0,categoryName:Qe(Te(i,3))??""??"",displayName:Qe(Te(i,4))??""??""}))),headIndex:t,headName:e}}function i1(n){const t={classifications:Oi(n,B_,1).map((e=>{var i;return mu(((i=ie(e,Fm,4))==null?void 0:i.g())??[],Gn(e,2)??0,Qe(Te(e,3))??"")}))};return(function(e){return e==null?e:typeof e=="bigint"?(Ec(e)?e=Number(e):(e=Bo(64,e),e=Ec(e)?Number(e):String(e)),e):ko(e)?typeof e=="number"?Fh(e):Vp(e):void 0})(Te(n,2,void 0,void 0,Ga))!=null&&(t.timestampMs=cg(Te(n,2,void 0,void 0,Ga)??jp)),t}function hg(n){var o,a;var t=Ss(n,3,hi,Ms()),e=Ss(n,2,kr,Ms()),i=Ss(n,1,Qe,Ms()),s=Ss(n,9,Qe,Ms());const r={categories:[],keypoints:[]};for(let l=0;l<t.length;l++)r.categories.push({score:t[l],index:e[l]??-1,categoryName:i[l]??"",displayName:s[l]??""});if((t=(o=ie(n,Fl,4))==null?void 0:o.l())&&(r.boundingBox={originX:Gn(t,1,Gi)??0,originY:Gn(t,2,Gi)??0,width:Gn(t,3,Gi)??0,height:Gn(t,4,Gi)??0,angle:0}),(a=ie(n,Fl,4))==null?void 0:a.g().length)for(const l of ie(n,Fl,4).g())r.keypoints.push({x:Te(l,1,void 0,Gi,hi)??0,y:Te(l,2,void 0,Gi,hi)??0,score:Te(l,4,void 0,Gi,hi)??0,label:Qe(Te(l,3,void 0,Gi))??""});return r}function vl(n){const t=[];for(const e of Oi(n,zm,1))t.push({x:Ie(e,1)??0,y:Ie(e,2)??0,z:Ie(e,3)??0,visibility:Ie(e,4)??0});return t}function _o(n){const t=[];for(const e of Oi(n,km,1))t.push({x:Ie(e,1)??0,y:Ie(e,2)??0,z:Ie(e,3)??0,visibility:Ie(e,4)??0});return t}function Hd(n){return Array.from(n,(t=>t>127?t-256:t))}function Wd(n,t){if(n.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${n.length} vs. ${t.length}).`);let e=0,i=0,s=0;for(let r=0;r<n.length;r++)e+=n[r]*t[r],i+=n[r]*n[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return e/Math.sqrt(i*s)}let Ko;He[516587230]=[0,ze,fu,Rc,ke],He[518928384]=Rc;const s1=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function ug(n){if(n)return!0;if(Ko===void 0)try{await WebAssembly.instantiate(s1),Ko=!0}catch{Ko=!1}return Ko}async function Zo(n,t,e){return{wasmLoaderPath:`${t}/${n}_${e=`wasm${e?"_module":""}${await ug(e)?"":"_nosimd"}_internal`}.js`,wasmBinaryPath:`${t}/${n}_${e}.wasm`}}var cr=class{};function dg(){var n=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(n)||!!((n=n.userAgent.match(/Version\/([\d]+).*Safari/))&&n.length>=1&&Number(n[1])>=17))}async function Xd(n){if(typeof importScripts!="function"){const t=document.createElement("script");return t.src=n.toString(),t.crossOrigin="anonymous",new Promise(((e,i)=>{t.addEventListener("load",(()=>{e()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}try{importScripts(n.toString())}catch(t){if(!(t instanceof TypeError))throw t;{const e=self.import;e?await e(n.toString()):await import(n.toString())}}}function fg(n){return n.videoWidth!==void 0?[n.videoWidth,n.videoHeight]:n.naturalWidth!==void 0?[n.naturalWidth,n.naturalHeight]:n.displayWidth!==void 0?[n.displayWidth,n.displayHeight]:[n.width,n.height]}function Lt(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),e(t=n.i.stringToNewUTF8(t)),n.i._free(t)}function qd(n,t,e){if(!n.i.canvas)throw Error("No OpenGL canvas configured.");if(e?n.i._bindTextureToStream(e):n.i._bindTextureToCanvas(),!(e=n.i.canvas.getContext("webgl2")||n.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1);const[i,s]=fg(t);return!n.l||i===n.i.canvas.width&&s===n.i.canvas.height||(n.i.canvas.width=i,n.i.canvas.height=s),[i,s]}function Yd(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=n.i.stringToNewUTF8(t[s]);t=n.i._malloc(4*i.length),n.i.HEAPU32.set(i,t>>2),e(t);for(const s of i)n.i._free(s);n.i._free(t)}function oi(n,t,e){n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=e}function Vi(n,t,e){let i=[];n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=(s,r,o)=>{r?(e(i,o),i=[]):i.push(s)}}cr.forVisionTasks=function(n,t=!1){return Zo("vision",n??jo``,t)},cr.forTextTasks=function(n,t=!1){return Zo("text",n??jo``,t)},cr.forGenAiTasks=function(n,t=!1){return Zo("genai",n??jo``,t)},cr.forAudioTasks=function(n,t=!1){return Zo("audio",n??jo``,t)},cr.isSimdSupported=function(n=!1){return ug(n)};async function r1(n,t,e,i){return n=await(async(s,r,o,a,l)=>{if(r&&await Xd(r),!self.ModuleFactory||o&&(await Xd(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((r=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new s(l,a)})(n,e.wasmLoaderPath,e.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?e.wasmBinaryPath.toString():e.assetBinaryPath&&s.endsWith(".data")?e.assetBinaryPath.toString():s}),await n.o(i),n}function Bl(n,t){const e=ie(n.baseOptions,Ya,1)||new Ya;typeof t=="string"?(fe(e,2,zo(t)),fe(e,1)):t instanceof Uint8Array&&(fe(e,1,Dh(t,!1)),fe(e,2)),Ot(n.baseOptions,0,1,e)}function jd(n){try{const t=n.H.length;if(t===1)throw Error(n.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+n.H.map((e=>e.message)).join(", "))}finally{n.H=[]}}function Mt(n,t){n.C=Math.max(n.C,t)}function xl(n,t){n.B=new vn,Rn(n.B,2,"PassThroughCalculator"),Se(n.B,"free_memory"),Jt(n.B,"free_memory_unused_out"),Ae(t,"free_memory"),Hn(t,n.B)}function Tr(n,t){Se(n.B,t),Jt(n.B,t+"_unused_out")}function yl(n){n.g.addBoolToStream(!0,"free_memory",n.C)}var Dc=class{constructor(n){this.g=n,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(n,t=!0){var e,i,s,r,o,a;if(t){const l=n.baseOptions||{};if((e=n.baseOptions)!=null&&e.modelAssetBuffer&&((i=n.baseOptions)!=null&&i.modelAssetPath))throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!((s=ie(this.baseOptions,Ya,1))!=null&&s.g()||(r=ie(this.baseOptions,Ya,1))!=null&&r.l()||(o=n.baseOptions)!=null&&o.modelAssetBuffer||(a=n.baseOptions)!=null&&a.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(c,h){let u=ie(c.baseOptions,kd,3);if(!u){var d=u=new kd,f=new Id;mo(d,4,Ua,f)}"delegate"in h&&(h.delegate==="GPU"?(h=u,d=new L_,mo(h,2,Ua,d)):(h=u,d=new Id,mo(h,4,Ua,d))),Ot(c.baseOptions,0,3,u)})(this,l),l.modelAssetPath)return fetch(l.modelAssetPath.toString()).then((c=>{if(c.ok)return c.arrayBuffer();throw Error(`Failed to fetch model: ${l.modelAssetPath} (${c.status})`)})).then((c=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(c),!0,!1,!1),Bl(this,"/model.dat"),this.m(),this.L()}));if(l.modelAssetBuffer instanceof Uint8Array)Bl(this,l.modelAssetBuffer);else if(l.modelAssetBuffer)return(async function(c){const h=[];for(var u=0;;){const{done:d,value:f}=await c.read();if(d)break;h.push(f),u+=f.length}if(h.length===0)return new Uint8Array(0);if(h.length===1)return h[0];c=new Uint8Array(u),u=0;for(const d of h)c.set(d,u),u+=d.length;return c})(l.modelAssetBuffer).then((c=>{Bl(this,c),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let n;if(this.g.ca((t=>{n=D_(t)})),!n)throw Error("Failed to retrieve CalculatorGraphConfig");return n}setGraph(n,t){this.g.attachErrorListener(((e,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(n,t),this.B=void 0,jd(this)}finishProcessing(){this.g.finishProcessing(),jd(this)}close(){this.B=void 0,this.g.closeGraph()}};function Ji(n,t){if(!n)throw Error(`Unable to obtain required WebGL resource: ${t}`);return n}Dc.prototype.close=Dc.prototype.close;class o1{constructor(t,e,i,s){this.g=t,this.h=e,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function Kd(n,t,e){const i=n.g;if(e=Ji(i.createShader(e),"Failed to create WebGL shader"),i.shaderSource(e,t),i.compileShader(e),!i.getShaderParameter(e,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(e)}`);return i.attachShader(n.h,e),e}function Zd(n,t){const e=n.g,i=Ji(e.createVertexArray(),"Failed to create vertex array");e.bindVertexArray(i);const s=Ji(e.createBuffer(),"Failed to create buffer");e.bindBuffer(e.ARRAY_BUFFER,s),e.enableVertexAttribArray(n.O),e.vertexAttribPointer(n.O,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),e.STATIC_DRAW);const r=Ji(e.createBuffer(),"Failed to create buffer");return e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(n.L),e.vertexAttribPointer(n.L,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null),e.bindVertexArray(null),new o1(e,i,s,r)}function gu(n,t){if(n.g){if(t!==n.g)throw Error("Cannot change GL context once initialized")}else n.g=t}function a1(n,t,e,i){return gu(n,t),n.h||(n.m(),n.D()),e?(n.u||(n.u=Zd(n,!0)),e=n.u):(n.A||(n.A=Zd(n,!1)),e=n.A),t.useProgram(n.h),e.bind(),n.l(),n=i(),e.g.bindVertexArray(null),n}function pg(n,t,e){return gu(n,t),n=Ji(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,n),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,e??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),n}function mg(n,t,e){gu(n,t),n.B||(n.B=Ji(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,n.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0)}function l1(n){var t;(t=n.g)==null||t.bindFramebuffer(n.g.FRAMEBUFFER,null)}var gg=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const n=this.g;if(this.h=Ji(n.createProgram(),"Failed to create WebGL program"),this.X=Kd(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,n.VERTEX_SHADER),this.W=Kd(this,this.H(),n.FRAGMENT_SHADER),n.linkProgram(this.h),!n.getProgramParameter(this.h,n.LINK_STATUS))throw Error(`Error during program linking: ${n.getProgramInfoLog(this.h)}`);this.O=n.getAttribLocation(this.h,"aVertex"),this.L=n.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){const n=this.g;n.deleteProgram(this.h),n.deleteShader(this.X),n.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}};function Ci(n,t){switch(t){case 0:return n.g.find((e=>e instanceof Uint8Array));case 1:return n.g.find((e=>e instanceof Float32Array));case 2:return n.g.find((e=>typeof WebGLTexture<"u"&&e instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Ic(n){var t=Ci(n,1);if(!t){if(t=Ci(n,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(n.width*n.height);const i=wr(n);var e=_u(n);if(mg(e,i,_g(n)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){e=new Float32Array(n.width*n.height*4),i.readPixels(0,0,n.width,n.height,i.RGBA,i.FLOAT,e);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=e[r]}else i.readPixels(0,0,n.width,n.height,i.RED,i.FLOAT,t)}n.g.push(t)}return t}function _g(n){let t=Ci(n,2);if(!t){const e=wr(n);t=xg(n);const i=Ic(n),s=vg(n);e.texImage2D(e.TEXTURE_2D,0,s,n.width,n.height,0,e.RED,e.FLOAT,i),Uc(n)}return t}function wr(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return n.h||(n.h=Ji(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function vg(n){if(n=wr(n),!$o)if(n.getExtension("EXT_color_buffer_float")&&n.getExtension("OES_texture_float_linear")&&n.getExtension("EXT_float_blend"))$o=n.R32F;else{if(!n.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");$o=n.R16F}return $o}function _u(n){return n.l||(n.l=new gg),n.l}function xg(n){const t=wr(n);t.viewport(0,0,n.width,n.height),t.activeTexture(t.TEXTURE0);let e=Ci(n,2);return e||(e=pg(_u(n),t,n.m?t.LINEAR:t.NEAREST),n.g.push(e),n.j=!0),t.bindTexture(t.TEXTURE_2D,e),e}function Uc(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}var $o,Ke=class{constructor(n,t,e,i,s,r,o){this.g=n,this.m=t,this.j=e,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--$d===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!Ci(this,0)}ka(){return!!Ci(this,1)}R(){return!!Ci(this,2)}ja(){return(t=Ci(n=this,0))||(t=Ic(n),t=new Uint8Array(t.map((e=>Math.round(255*e)))),n.g.push(t)),t;var n,t}ia(){return Ic(this)}N(){return _g(this)}clone(){const n=[];for(const t of this.g){let e;if(t instanceof Uint8Array)e=new Uint8Array(t);else if(t instanceof Float32Array)e=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{const i=wr(this),s=_u(this);i.activeTexture(i.TEXTURE1),e=pg(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,e);const r=vg(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),mg(s,i,e),a1(s,i,!1,(()=>{xg(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Uc(this)})),l1(s),Uc(this)}}n.push(e)}return new Ke(n,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&wr(this).deleteTexture(Ci(this,2)),$d=-1}};Ke.prototype.close=Ke.prototype.close,Ke.prototype.clone=Ke.prototype.clone,Ke.prototype.getAsWebGLTexture=Ke.prototype.N,Ke.prototype.getAsFloat32Array=Ke.prototype.ia,Ke.prototype.getAsUint8Array=Ke.prototype.ja,Ke.prototype.hasWebGLTexture=Ke.prototype.R,Ke.prototype.hasFloat32Array=Ke.prototype.ka,Ke.prototype.hasUint8Array=Ke.prototype.Fa;var $d=250;function ii(...n){return n.map((([t,e])=>({start:t,end:e})))}const c1=(function(n){return class extends n{Ja(){this.i._registerModelResourcesGraphService()}}})((Jd=class{constructor(n,t){this.l=!0,this.i=n,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:dg()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(n){const t=await(await fetch(n)).arrayBuffer();n=!(n.endsWith(".pbtxt")||n.endsWith(".textproto")),this.setGraph(new Uint8Array(t),n)}setGraphFromString(n){this.setGraph(new TextEncoder().encode(n),!1)}setGraph(n,t){const e=n.length,i=this.i._malloc(e);this.i.HEAPU8.set(n,i),t?this.i._changeBinaryGraph(e,i):this.i._changeTextGraph(e,i),this.i._free(i)}configureAudio(n,t,e,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Lt(this,i||"input_audio",(r=>{Lt(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,n,t??0,e)}))}))}setAutoResizeCanvas(n){this.l=n}setAutoRenderToScreen(n){this.i._setAutoRenderToScreen(n)}setGpuBufferVerticalFlip(n){this.i.gpuOriginForWebTexturesIsBottomLeft=n}ca(n){oi(this,"__graph_config__",(t=>{n(t)})),Lt(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(n){this.i.errorListener=n}attachEmptyPacketListener(n,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[n]=t}addAudioToStream(n,t,e){this.addAudioToStreamWithShape(n,0,0,t,e)}addAudioToStreamWithShape(n,t,e,i,s){const r=4*n.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(n,this.g/4),Lt(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,e,o,s)}))}addGpuBufferToStream(n,t,e){Lt(this,t,(i=>{const[s,r]=qd(this,n,i);this.i._addBoundTextureToStream(i,s,r,e)}))}addBoolToStream(n,t,e){Lt(this,t,(i=>{this.i._addBoolToInputStream(n,i,e)}))}addDoubleToStream(n,t,e){Lt(this,t,(i=>{this.i._addDoubleToInputStream(n,i,e)}))}addFloatToStream(n,t,e){Lt(this,t,(i=>{this.i._addFloatToInputStream(n,i,e)}))}addIntToStream(n,t,e){Lt(this,t,(i=>{this.i._addIntToInputStream(n,i,e)}))}addUintToStream(n,t,e){Lt(this,t,(i=>{this.i._addUintToInputStream(n,i,e)}))}addStringToStream(n,t,e){Lt(this,t,(i=>{Lt(this,n,(s=>{this.i._addStringToInputStream(s,i,e)}))}))}addStringRecordToStream(n,t,e){Lt(this,t,(i=>{Yd(this,Object.keys(n),(s=>{Yd(this,Object.values(n),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(n).length,i,e)}))}))}))}addProtoToStream(n,t,e,i){Lt(this,e,(s=>{Lt(this,t,(r=>{const o=this.i._malloc(n.length);this.i.HEAPU8.set(n,o),this.i._addProtoToInputStream(o,n.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(n,t){Lt(this,n,(e=>{this.i._addEmptyPacketToInputStream(e,t)}))}addBoolVectorToStream(n,t,e){Lt(this,t,(i=>{const s=this.i._allocateBoolVector(n.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(const r of n)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,e)}))}addDoubleVectorToStream(n,t,e){Lt(this,t,(i=>{const s=this.i._allocateDoubleVector(n.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(const r of n)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,e)}))}addFloatVectorToStream(n,t,e){Lt(this,t,(i=>{const s=this.i._allocateFloatVector(n.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(const r of n)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,e)}))}addIntVectorToStream(n,t,e){Lt(this,t,(i=>{const s=this.i._allocateIntVector(n.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(const r of n)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,e)}))}addUintVectorToStream(n,t,e){Lt(this,t,(i=>{const s=this.i._allocateUintVector(n.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(const r of n)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,e)}))}addStringVectorToStream(n,t,e){Lt(this,t,(i=>{const s=this.i._allocateStringVector(n.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(const r of n)Lt(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,e)}))}addBoolToInputSidePacket(n,t){Lt(this,t,(e=>{this.i._addBoolToInputSidePacket(n,e)}))}addDoubleToInputSidePacket(n,t){Lt(this,t,(e=>{this.i._addDoubleToInputSidePacket(n,e)}))}addFloatToInputSidePacket(n,t){Lt(this,t,(e=>{this.i._addFloatToInputSidePacket(n,e)}))}addIntToInputSidePacket(n,t){Lt(this,t,(e=>{this.i._addIntToInputSidePacket(n,e)}))}addUintToInputSidePacket(n,t){Lt(this,t,(e=>{this.i._addUintToInputSidePacket(n,e)}))}addStringToInputSidePacket(n,t){Lt(this,t,(e=>{Lt(this,n,(i=>{this.i._addStringToInputSidePacket(i,e)}))}))}addProtoToInputSidePacket(n,t,e){Lt(this,e,(i=>{Lt(this,t,(s=>{const r=this.i._malloc(n.length);this.i.HEAPU8.set(n,r),this.i._addProtoToInputSidePacket(r,n.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(n,t){Lt(this,t,(e=>{const i=this.i._allocateBoolVector(n.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(const s of n)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,e)}))}addDoubleVectorToInputSidePacket(n,t){Lt(this,t,(e=>{const i=this.i._allocateDoubleVector(n.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(const s of n)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,e)}))}addFloatVectorToInputSidePacket(n,t){Lt(this,t,(e=>{const i=this.i._allocateFloatVector(n.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(const s of n)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,e)}))}addIntVectorToInputSidePacket(n,t){Lt(this,t,(e=>{const i=this.i._allocateIntVector(n.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(const s of n)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,e)}))}addUintVectorToInputSidePacket(n,t){Lt(this,t,(e=>{const i=this.i._allocateUintVector(n.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(const s of n)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,e)}))}addStringVectorToInputSidePacket(n,t){Lt(this,t,(e=>{const i=this.i._allocateStringVector(n.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(const s of n)Lt(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,e)}))}attachBoolListener(n,t){oi(this,n,t),Lt(this,n,(e=>{this.i._attachBoolListener(e)}))}attachBoolVectorListener(n,t){Vi(this,n,t),Lt(this,n,(e=>{this.i._attachBoolVectorListener(e)}))}attachIntListener(n,t){oi(this,n,t),Lt(this,n,(e=>{this.i._attachIntListener(e)}))}attachIntVectorListener(n,t){Vi(this,n,t),Lt(this,n,(e=>{this.i._attachIntVectorListener(e)}))}attachUintListener(n,t){oi(this,n,t),Lt(this,n,(e=>{this.i._attachUintListener(e)}))}attachUintVectorListener(n,t){Vi(this,n,t),Lt(this,n,(e=>{this.i._attachUintVectorListener(e)}))}attachDoubleListener(n,t){oi(this,n,t),Lt(this,n,(e=>{this.i._attachDoubleListener(e)}))}attachDoubleVectorListener(n,t){Vi(this,n,t),Lt(this,n,(e=>{this.i._attachDoubleVectorListener(e)}))}attachFloatListener(n,t){oi(this,n,t),Lt(this,n,(e=>{this.i._attachFloatListener(e)}))}attachFloatVectorListener(n,t){Vi(this,n,t),Lt(this,n,(e=>{this.i._attachFloatVectorListener(e)}))}attachStringListener(n,t){oi(this,n,t),Lt(this,n,(e=>{this.i._attachStringListener(e)}))}attachStringVectorListener(n,t){Vi(this,n,t),Lt(this,n,(e=>{this.i._attachStringVectorListener(e)}))}attachProtoListener(n,t,e){oi(this,n,t),Lt(this,n,(i=>{this.i._attachProtoListener(i,e||!1)}))}attachProtoVectorListener(n,t,e){Vi(this,n,t),Lt(this,n,(i=>{this.i._attachProtoVectorListener(i,e||!1)}))}attachAudioListener(n,t,e){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),oi(this,n,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),Lt(this,n,(i=>{this.i._attachAudioListener(i,e||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends Jd{get ga(){return this.i}pa(n,t,e){Lt(this,t,(i=>{const[s,r]=qd(this,n,i);this.ga._addBoundTextureAsImageToStream(i,s,r,e)}))}Z(n,t){oi(this,n,t),Lt(this,n,(e=>{this.ga._attachImageListener(e)}))}aa(n,t){Vi(this,n,t),Lt(this,n,(e=>{this.ga._attachImageVectorListener(e)}))}}));var Jd,si=class extends c1{};async function ee(n,t,e){return(async function(i,s,r,o){return r1(i,s,r,o)})(n,e.canvas??(dg()?void 0:document.createElement("canvas")),t,e)}function yg(n,t,e,i){if(n.U){const r=new Gm;if(e!=null&&e.regionOfInterest){if(!n.oa)throw Error("This task doesn't support region-of-interest.");var s=e.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");It(r,1,(s.left+s.right)/2),It(r,2,(s.top+s.bottom)/2),It(r,4,s.right-s.left),It(r,3,s.bottom-s.top)}else It(r,1,.5),It(r,2,.5),It(r,4,1),It(r,3,1);if(e!=null&&e.rotationDegrees){if((e==null?void 0:e.rotationDegrees)%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(It(r,5,-Math.PI*e.rotationDegrees/180),(e==null?void 0:e.rotationDegrees)%180!=0){const[o,a]=fg(t);e=Ie(r,3)*a/o,s=Ie(r,4)*o/a,It(r,4,e),It(r,3,s)}}n.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",n.U,i)}n.g.pa(t,n.X,i??performance.now()),n.finishProcessing()}function ri(n,t,e){var i;if((i=n.baseOptions)!=null&&i.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");yg(n,t,e,n.C+1)}function xi(n,t,e,i){var s;if(!((s=n.baseOptions)!=null&&s.g()))throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");yg(n,t,e,i)}function Ar(n,t,e,i){var s=t.data;const r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return n=new Ke([s],e,!1,n.g.i.canvas,n.P,r,t),i?n.clone():n}var Pn=class extends Dc{constructor(n,t,e,i){super(n),this.g=n,this.X=t,this.U=e,this.oa=i,this.P=new gg}l(n,t=!0){if("runningMode"in n&&fe(this.baseOptions,2,To(!!n.runningMode&&n.runningMode!=="IMAGE")),n.canvas!==void 0&&this.g.i.canvas!==n.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(n,t)}close(){this.P.close(),super.close()}};Pn.prototype.close=Pn.prototype.close;var Nn=class extends Pn{constructor(n,t){super(new si(n,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Ot(n=this.h=new _l,0,1,t=new De),It(this.h,2,.5),It(this.h,3,.3)}get baseOptions(){return ie(this.h,De,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return"minDetectionConfidence"in n&&It(this.h,2,n.minDetectionConfidence??.5),"minSuppressionThreshold"in n&&It(this.h,3,n.minSuppressionThreshold??.3),this.l(n)}F(n,t){return this.j={detections:[]},ri(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},xi(this,n,e,t),this.j}m(){var n=new Dn;Ae(n,"image_in"),Ae(n,"norm_rect_in"),re(n,"detections");const t=new Ln;_i(t,W_,this.h);const e=new vn;Rn(e,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Se(e,"IMAGE:image_in"),Se(e,"NORM_RECT:norm_rect_in"),Jt(e,"DETECTIONS:detections"),e.o(t),Hn(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=Bm(r),this.j.detections.push(hg(i));Mt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Nn.prototype.detectForVideo=Nn.prototype.G,Nn.prototype.detect=Nn.prototype.F,Nn.prototype.setOptions=Nn.prototype.o,Nn.createFromModelPath=async function(n,t){return ee(Nn,n,{baseOptions:{modelAssetPath:t}})},Nn.createFromModelBuffer=function(n,t){return ee(Nn,n,{baseOptions:{modelAssetBuffer:t}})},Nn.createFromOptions=function(n,t){return ee(Nn,n,t)};var vu=ii([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),xu=ii([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),yu=ii([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),Mg=ii([474,475],[475,476],[476,477],[477,474]),Mu=ii([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Su=ii([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),Sg=ii([469,470],[470,471],[471,472],[472,469]),Eu=ii([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),Eg=[...vu,...xu,...yu,...Mu,...Su,...Eu],bg=ii([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function Qd(n){n.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Le=class extends Pn{constructor(n,t){super(new si(n,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Ot(n=this.h=new qm,0,1,t=new De),this.A=new Xm,Ot(this.h,0,3,this.A),this.u=new _l,Ot(this.h,0,2,this.u),Bi(this.u,4,1),It(this.u,2,.5),It(this.A,2,.5),It(this.h,4,.5)}get baseOptions(){return ie(this.h,De,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return"numFaces"in n&&Bi(this.u,4,n.numFaces??1),"minFaceDetectionConfidence"in n&&It(this.u,2,n.minFaceDetectionConfidence??.5),"minTrackingConfidence"in n&&It(this.h,4,n.minTrackingConfidence??.5),"minFacePresenceConfidence"in n&&It(this.A,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in n&&(this.outputFacialTransformationMatrixes=!!n.outputFacialTransformationMatrixes),this.l(n)}F(n,t){return Qd(this),ri(this,n,t),this.j}G(n,t,e){return Qd(this),xi(this,n,e,t),this.j}m(){var n=new Dn;Ae(n,"image_in"),Ae(n,"norm_rect"),re(n,"face_landmarks");const t=new Ln;_i(t,q_,this.h);const e=new vn;Rn(e,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Se(e,"IMAGE:image_in"),Se(e,"NORM_RECT:norm_rect"),Jt(e,"NORM_LANDMARKS:face_landmarks"),e.o(t),Hn(n,e),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(const r of i)i=Ho(r),this.j.faceLandmarks.push(vl(i));Mt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{Mt(this,i)})),this.outputFaceBlendshapes&&(re(n,"blendshapes"),Jt(e,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(const r of i)i=gl(r),this.j.faceBlendshapes.push(mu(i.g()??[]));Mt(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{Mt(this,i)}))),this.outputFacialTransformationMatrixes&&(re(n,"face_geometry"),Jt(e,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(const r of i)(i=ie(i=X_(r),F_,2))&&this.j.facialTransformationMatrixes.push({rows:Gn(i,1)??0??0,columns:Gn(i,2)??0??0,data:Ss(i,3,hi,Ms()).slice()??[]});Mt(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{Mt(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Le.prototype.detectForVideo=Le.prototype.G,Le.prototype.detect=Le.prototype.F,Le.prototype.setOptions=Le.prototype.o,Le.createFromModelPath=function(n,t){return ee(Le,n,{baseOptions:{modelAssetPath:t}})},Le.createFromModelBuffer=function(n,t){return ee(Le,n,{baseOptions:{modelAssetBuffer:t}})},Le.createFromOptions=function(n,t){return ee(Le,n,t)},Le.FACE_LANDMARKS_LIPS=vu,Le.FACE_LANDMARKS_LEFT_EYE=xu,Le.FACE_LANDMARKS_LEFT_EYEBROW=yu,Le.FACE_LANDMARKS_LEFT_IRIS=Mg,Le.FACE_LANDMARKS_RIGHT_EYE=Mu,Le.FACE_LANDMARKS_RIGHT_EYEBROW=Su,Le.FACE_LANDMARKS_RIGHT_IRIS=Sg,Le.FACE_LANDMARKS_FACE_OVAL=Eu,Le.FACE_LANDMARKS_CONTOURS=Eg,Le.FACE_LANDMARKS_TESSELATION=bg;var bu=ii([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function tf(n){n.gestures=[],n.landmarks=[],n.worldLandmarks=[],n.handedness=[]}function ef(n){return n.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:n.gestures,landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handedness:n.handedness,handednesses:n.handedness}}function nf(n,t=!0){const e=[];for(const s of n){var i=gl(s);n=[];for(const r of i.g())i=t&&Gn(r,1)!=null?Gn(r,1)??0:-1,n.push({score:Ie(r,2)??0,index:i,categoryName:Qe(Te(r,3))??""??"",displayName:Qe(Te(r,4))??""??""});e.push(n)}return e}var yn=class extends Pn{constructor(n,t){super(new si(n,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ot(n=this.j=new Km,0,1,t=new De),this.u=new uu,Ot(this.j,0,2,this.u),this.D=new hu,Ot(this.u,0,3,this.D),this.A=new jm,Ot(this.u,0,2,this.A),this.h=new Y_,Ot(this.j,0,3,this.h),It(this.A,2,.5),It(this.u,4,.5),It(this.D,2,.5)}get baseOptions(){return ie(this.j,De,1)}set baseOptions(n){Ot(this.j,0,1,n)}o(n){var s,r,o,a;if(Bi(this.A,3,n.numHands??1),"minHandDetectionConfidence"in n&&It(this.A,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&It(this.u,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&It(this.D,2,n.minHandPresenceConfidence??.5),n.cannedGesturesClassifierOptions){var t=new Hs,e=t,i=Lc(n.cannedGesturesClassifierOptions,(s=ie(this.h,Hs,3))==null?void 0:s.l());Ot(e,0,2,i),Ot(this.h,0,3,t)}else n.cannedGesturesClassifierOptions===void 0&&((r=ie(this.h,Hs,3))==null||r.g());return n.customGesturesClassifierOptions?(Ot(e=t=new Hs,0,2,i=Lc(n.customGesturesClassifierOptions,(o=ie(this.h,Hs,4))==null?void 0:o.l())),Ot(this.h,0,4,t)):n.customGesturesClassifierOptions===void 0&&((a=ie(this.h,Hs,4))==null||a.g()),this.l(n)}Ha(n,t){return tf(this),ri(this,n,t),ef(this)}Ia(n,t,e){return tf(this),xi(this,n,e,t),ef(this)}m(){var n=new Dn;Ae(n,"image_in"),Ae(n,"norm_rect"),re(n,"hand_gestures"),re(n,"hand_landmarks"),re(n,"world_hand_landmarks"),re(n,"handedness");const t=new Ln;_i(t,j_,this.j);const e=new vn;Rn(e,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Se(e,"IMAGE:image_in"),Se(e,"NORM_RECT:norm_rect"),Jt(e,"HAND_GESTURES:hand_gestures"),Jt(e,"LANDMARKS:hand_landmarks"),Jt(e,"WORLD_LANDMARKS:world_hand_landmarks"),Jt(e,"HANDEDNESS:handedness"),e.o(t),Hn(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i){i=Ho(r);const o=[];for(const a of Oi(i,zm,1))o.push({x:Ie(a,1)??0,y:Ie(a,2)??0,z:Ie(a,3)??0,visibility:Ie(a,4)??0});this.landmarks.push(o)}Mt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i){i=pr(r);const o=[];for(const a of Oi(i,km,1))o.push({x:Ie(a,1)??0,y:Ie(a,2)??0,z:Ie(a,3)??0,visibility:Ie(a,4)??0});this.worldLandmarks.push(o)}Mt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...nf(i,!1)),Mt(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...nf(i)),Mt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};function sf(n){return{landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handednesses:n.handedness,handedness:n.handedness}}yn.prototype.recognizeForVideo=yn.prototype.Ia,yn.prototype.recognize=yn.prototype.Ha,yn.prototype.setOptions=yn.prototype.o,yn.createFromModelPath=function(n,t){return ee(yn,n,{baseOptions:{modelAssetPath:t}})},yn.createFromModelBuffer=function(n,t){return ee(yn,n,{baseOptions:{modelAssetBuffer:t}})},yn.createFromOptions=function(n,t){return ee(yn,n,t)},yn.HAND_CONNECTIONS=bu;var dn=class extends Pn{constructor(n,t){super(new si(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ot(n=this.h=new uu,0,1,t=new De),this.u=new hu,Ot(this.h,0,3,this.u),this.j=new jm,Ot(this.h,0,2,this.j),Bi(this.j,3,1),It(this.j,2,.5),It(this.u,2,.5),It(this.h,4,.5)}get baseOptions(){return ie(this.h,De,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return"numHands"in n&&Bi(this.j,3,n.numHands??1),"minHandDetectionConfidence"in n&&It(this.j,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&It(this.h,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&It(this.u,2,n.minHandPresenceConfidence??.5),this.l(n)}F(n,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ri(this,n,t),sf(this)}G(n,t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],xi(this,n,e,t),sf(this)}m(){var n=new Dn;Ae(n,"image_in"),Ae(n,"norm_rect"),re(n,"hand_landmarks"),re(n,"world_hand_landmarks"),re(n,"handedness");const t=new Ln;_i(t,K_,this.h);const e=new vn;Rn(e,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Se(e,"IMAGE:image_in"),Se(e,"NORM_RECT:norm_rect"),Jt(e,"LANDMARKS:hand_landmarks"),Jt(e,"WORLD_LANDMARKS:world_hand_landmarks"),Jt(e,"HANDEDNESS:handedness"),e.o(t),Hn(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i)i=Ho(r),this.landmarks.push(vl(i));Mt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i)i=pr(r),this.worldLandmarks.push(_o(i));Mt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;const a=[];for(const l of i){i=gl(l);const c=[];for(const h of i.g())c.push({score:Ie(h,2)??0,index:Gn(h,1)??0??-1,categoryName:Qe(Te(h,3))??""??"",displayName:Qe(Te(h,4))??""??""});a.push(c)}o.call(r,...a),Mt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};dn.prototype.detectForVideo=dn.prototype.G,dn.prototype.detect=dn.prototype.F,dn.prototype.setOptions=dn.prototype.o,dn.createFromModelPath=function(n,t){return ee(dn,n,{baseOptions:{modelAssetPath:t}})},dn.createFromModelBuffer=function(n,t){return ee(dn,n,{baseOptions:{modelAssetBuffer:t}})},dn.createFromOptions=function(n,t){return ee(dn,n,t)},dn.HAND_CONNECTIONS=bu;var Tg=ii([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function rf(n){n.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function of(n){try{if(!n.D)return n.h;n.D(n.h)}finally{yl(n)}}function Jo(n,t){n=Ho(n),t.push(vl(n))}var ye=class extends Pn{constructor(n,t){super(new si(n,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Ot(n=this.j=new tg,0,1,t=new De),this.I=new hu,Ot(this.j,0,2,this.I),this.W=new Z_,Ot(this.j,0,3,this.W),this.u=new _l,Ot(this.j,0,4,this.u),this.O=new Xm,Ot(this.j,0,5,this.O),this.A=new Jm,Ot(this.j,0,6,this.A),this.M=new Qm,Ot(this.j,0,7,this.M),It(this.u,2,.5),It(this.u,3,.3),It(this.O,2,.5),It(this.A,2,.5),It(this.A,3,.3),It(this.M,2,.5),It(this.I,2,.5)}get baseOptions(){return ie(this.j,De,1)}set baseOptions(n){Ot(this.j,0,1,n)}o(n){return"minFaceDetectionConfidence"in n&&It(this.u,2,n.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in n&&It(this.u,3,n.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in n&&It(this.O,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"minPoseDetectionConfidence"in n&&It(this.A,2,n.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in n&&It(this.A,3,n.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in n&&It(this.M,2,n.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in n&&(this.outputPoseSegmentationMasks=!!n.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in n&&It(this.I,2,n.minHandLandmarksConfidence??.5),this.l(n)}F(n,t,e){const i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:e,rf(this),ri(this,n,i),of(this)}G(n,t,e,i){const s=typeof e!="function"?e:{};return this.D=typeof e=="function"?e:i,rf(this),xi(this,n,s,t),of(this)}m(){var n=new Dn;Ae(n,"input_frames_image"),re(n,"pose_landmarks"),re(n,"pose_world_landmarks"),re(n,"face_landmarks"),re(n,"left_hand_landmarks"),re(n,"left_hand_world_landmarks"),re(n,"right_hand_landmarks"),re(n,"right_hand_world_landmarks");const t=new Ln,e=new Rd;Rn(e,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))fe(s,2,sl(r,0,wo));else{if(!(typeof r=="string"||r instanceof di||Ph(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Ki(s,2,Dh(r,!1),Ls())}})(e,this.j.g());const i=new vn;Rn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),qh(i,8,Rd,e),Se(i,"IMAGE:input_frames_image"),Jt(i,"POSE_LANDMARKS:pose_landmarks"),Jt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),Jt(i,"FACE_LANDMARKS:face_landmarks"),Jt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),Jt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),Jt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),Jt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),Hn(n,i),xl(this,n),this.g.attachProtoListener("pose_landmarks",((s,r)=>{Jo(s,this.h.poseLandmarks),Mt(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{Mt(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=pr(s),o.push(_o(s)),Mt(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{Mt(this,s)})),this.outputPoseSegmentationMasks&&(Jt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Tr(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[Ar(this,s,!0,!this.D)],Mt(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],Mt(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{Jo(s,this.h.faceLandmarks),Mt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{Mt(this,s)})),this.outputFaceBlendshapes&&(re(n,"extra_blendshapes"),Jt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=gl(s),o.push(mu(s.g()??[]))),Mt(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{Mt(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{Jo(s,this.h.leftHandLandmarks),Mt(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{Mt(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=pr(s),o.push(_o(s)),Mt(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{Mt(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{Jo(s,this.h.rightHandLandmarks),Mt(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{Mt(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=pr(s),o.push(_o(s)),Mt(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{Mt(this,s)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};ye.prototype.detectForVideo=ye.prototype.G,ye.prototype.detect=ye.prototype.F,ye.prototype.setOptions=ye.prototype.o,ye.createFromModelPath=function(n,t){return ee(ye,n,{baseOptions:{modelAssetPath:t}})},ye.createFromModelBuffer=function(n,t){return ee(ye,n,{baseOptions:{modelAssetBuffer:t}})},ye.createFromOptions=function(n,t){return ee(ye,n,t)},ye.HAND_CONNECTIONS=bu,ye.POSE_CONNECTIONS=Tg,ye.FACE_LANDMARKS_LIPS=vu,ye.FACE_LANDMARKS_LEFT_EYE=xu,ye.FACE_LANDMARKS_LEFT_EYEBROW=yu,ye.FACE_LANDMARKS_LEFT_IRIS=Mg,ye.FACE_LANDMARKS_RIGHT_EYE=Mu,ye.FACE_LANDMARKS_RIGHT_EYEBROW=Su,ye.FACE_LANDMARKS_RIGHT_IRIS=Sg,ye.FACE_LANDMARKS_FACE_OVAL=Eu,ye.FACE_LANDMARKS_CONTOURS=Eg,ye.FACE_LANDMARKS_TESSELATION=bg;var Fn=class extends Pn{constructor(n,t){super(new si(n,t),"input_image","norm_rect",!0),this.j={classifications:[]},Ot(n=this.h=new eg,0,1,t=new De)}get baseOptions(){return ie(this.h,De,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return Ot(this.h,0,2,Lc(n,ie(this.h,lu,2))),this.l(n)}sa(n,t){return this.j={classifications:[]},ri(this,n,t),this.j}ta(n,t,e){return this.j={classifications:[]},xi(this,n,e,t),this.j}m(){var n=new Dn;Ae(n,"input_image"),Ae(n,"norm_rect"),re(n,"classifications");const t=new Ln;_i(t,$_,this.h);const e=new vn;Rn(e,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Se(e,"IMAGE:input_image"),Se(e,"NORM_RECT:norm_rect"),Jt(e,"CLASSIFICATIONS:classifications"),e.o(t),Hn(n,e),this.g.attachProtoListener("classifications",((i,s)=>{this.j=i1(k_(i)),Mt(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Fn.prototype.classifyForVideo=Fn.prototype.ta,Fn.prototype.classify=Fn.prototype.sa,Fn.prototype.setOptions=Fn.prototype.o,Fn.createFromModelPath=function(n,t){return ee(Fn,n,{baseOptions:{modelAssetPath:t}})},Fn.createFromModelBuffer=function(n,t){return ee(Fn,n,{baseOptions:{modelAssetBuffer:t}})},Fn.createFromOptions=function(n,t){return ee(Fn,n,t)};var Mn=class extends Pn{constructor(n,t){super(new si(n,t),"image_in","norm_rect",!0),this.h=new ng,this.embeddings={embeddings:[]},Ot(n=this.h,0,1,t=new De)}get baseOptions(){return ie(this.h,De,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){var t=this.h,e=ie(this.h,Bd,2);return e=e?e.clone():new Bd,n.l2Normalize!==void 0?fe(e,1,To(n.l2Normalize)):"l2Normalize"in n&&fe(e,1),n.quantize!==void 0?fe(e,2,To(n.quantize)):"quantize"in n&&fe(e,2),Ot(t,0,2,e),this.l(n)}za(n,t){return ri(this,n,t),this.embeddings}Aa(n,t,e){return xi(this,n,e,t),this.embeddings}m(){var n=new Dn;Ae(n,"image_in"),Ae(n,"norm_rect"),re(n,"embeddings_out");const t=new Ln;_i(t,J_,this.h);const e=new vn;Rn(e,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Se(e,"IMAGE:image_in"),Se(e,"NORM_RECT:norm_rect"),Jt(e,"EMBEDDINGS:embeddings_out"),e.o(t),Hn(n,e),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=V_(i),this.embeddings=(function(r){return{embeddings:Oi(r,G_,1).map((o=>{var c,h;const a={headIndex:Gn(o,3)??0??-1,headName:Qe(Te(o,4))??""??""};var l=o.v;return Qp(l,0|l[Ct],Od,Il(o,1))!==void 0?(o=Ss(o=ie(o,Od,Il(o,1),void 0),1,hi,Ms()),a.floatEmbedding=o.slice()):(l=new Uint8Array(0),a.quantizedEmbedding=((h=(c=ie(o,z_,Il(o,2),void 0))==null?void 0:c.na())==null?void 0:h.h())??l),a})),timestampMs:cg(Te(r,2,void 0,void 0,Ga)??jp)}})(i),Mt(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Mn.cosineSimilarity=function(n,t){if(n.floatEmbedding&&t.floatEmbedding)n=Wd(n.floatEmbedding,t.floatEmbedding);else{if(!n.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");n=Wd(Hd(n.quantizedEmbedding),Hd(t.quantizedEmbedding))}return n},Mn.prototype.embedForVideo=Mn.prototype.Aa,Mn.prototype.embed=Mn.prototype.za,Mn.prototype.setOptions=Mn.prototype.o,Mn.createFromModelPath=function(n,t){return ee(Mn,n,{baseOptions:{modelAssetPath:t}})},Mn.createFromModelBuffer=function(n,t){return ee(Mn,n,{baseOptions:{modelAssetBuffer:t}})},Mn.createFromOptions=function(n,t){return ee(Mn,n,t)};var Nc=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){var n,t;(n=this.confidenceMasks)==null||n.forEach((e=>{e.close()})),(t=this.categoryMask)==null||t.close()}};function h1(n){var e,i;const t=(function(s){return Oi(s,vn,1)})(n.ca()).filter((s=>(Qe(Te(s,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(n.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(((i=(e=ie(t[0],Ln,7))==null?void 0:e.j())==null?void 0:i.g())??new Map).forEach(((s,r)=>{n.u[Number(r)]=Qe(Te(s,1))??""}))}function af(n){n.categoryMask=void 0,n.confidenceMasks=void 0,n.qualityScores=void 0}function lf(n){try{const t=new Nc(n.confidenceMasks,n.categoryMask,n.qualityScores);if(!n.j)return t;n.j(t)}finally{yl(n)}}Nc.prototype.close=Nc.prototype.close;var gn=class extends Pn{constructor(n,t){super(new si(n,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new pu,this.A=new ig,Ot(this.h,0,3,this.A),Ot(n=this.h,0,1,t=new De)}get baseOptions(){return ie(this.h,De,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?fe(this.h,2,zo(n.displayNamesLocale)):"displayNamesLocale"in n&&fe(this.h,2),"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}L(){h1(this)}segment(n,t,e){const i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:e,af(this),ri(this,n,i),lf(this)}La(n,t,e,i){const s=typeof e!="function"?e:{};return this.j=typeof e=="function"?e:i,af(this),xi(this,n,s,t),lf(this)}Da(){return this.u}m(){var n=new Dn;Ae(n,"image_in"),Ae(n,"norm_rect");const t=new Ln;_i(t,rg,this.h);const e=new vn;Rn(e,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Se(e,"IMAGE:image_in"),Se(e,"NORM_RECT:norm_rect"),e.o(t),Hn(n,e),xl(this,n),this.outputConfidenceMasks&&(re(n,"confidence_masks"),Jt(e,"CONFIDENCE_MASKS:confidence_masks"),Tr(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Ar(this,r,!0,!this.j))),Mt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Mt(this,i)}))),this.outputCategoryMask&&(re(n,"category_mask"),Jt(e,"CATEGORY_MASK:category_mask"),Tr(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Ar(this,i,!1,!this.j),Mt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Mt(this,i)}))),re(n,"quality_scores"),Jt(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Mt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};gn.prototype.getLabels=gn.prototype.Da,gn.prototype.segmentForVideo=gn.prototype.La,gn.prototype.segment=gn.prototype.segment,gn.prototype.setOptions=gn.prototype.o,gn.createFromModelPath=function(n,t){return ee(gn,n,{baseOptions:{modelAssetPath:t}})},gn.createFromModelBuffer=function(n,t){return ee(gn,n,{baseOptions:{modelAssetBuffer:t}})},gn.createFromOptions=function(n,t){return ee(gn,n,t)};var Fc=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){var n,t;(n=this.confidenceMasks)==null||n.forEach((e=>{e.close()})),(t=this.categoryMask)==null||t.close()}};Fc.prototype.close=Fc.prototype.close;var ai=class extends Pn{constructor(n,t){super(new si(n,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new pu,this.u=new ig,Ot(this.h,0,3,this.u),Ot(n=this.h,0,1,t=new De)}get baseOptions(){return ie(this.h,De,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}segment(n,t,e,i){const s=typeof e!="function"?e:{};if(this.j=typeof e=="function"?e:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,e=this.C+1,i=new og,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new Ol;Ki(r,3,To(!0),!1),Ki(r,1,fo(t.keypoint.x),0),Ki(r,2,fo(t.keypoint.y),0),mo(i,1,Pc,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{const a=new t1;for(r of t.scribble)Ki(t=new Ol,3,To(!0),!1),Ki(t,1,fo(r.x),0),Ki(t,2,fo(r.y),0),qh(a,1,Ol,t);mo(i,2,Pc,a)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",e),ri(this,n,s);t:{try{const a=new Fc(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var o=a;break t}this.j(a)}finally{yl(this)}o=void 0}return o}m(){var n=new Dn;Ae(n,"image_in"),Ae(n,"roi_in"),Ae(n,"norm_rect_in");const t=new Ln;_i(t,rg,this.h);const e=new vn;Rn(e,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),Se(e,"IMAGE:image_in"),Se(e,"ROI:roi_in"),Se(e,"NORM_RECT:norm_rect_in"),e.o(t),Hn(n,e),xl(this,n),this.outputConfidenceMasks&&(re(n,"confidence_masks"),Jt(e,"CONFIDENCE_MASKS:confidence_masks"),Tr(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Ar(this,r,!0,!this.j))),Mt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Mt(this,i)}))),this.outputCategoryMask&&(re(n,"category_mask"),Jt(e,"CATEGORY_MASK:category_mask"),Tr(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Ar(this,i,!1,!this.j),Mt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Mt(this,i)}))),re(n,"quality_scores"),Jt(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Mt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};ai.prototype.segment=ai.prototype.segment,ai.prototype.setOptions=ai.prototype.o,ai.createFromModelPath=function(n,t){return ee(ai,n,{baseOptions:{modelAssetPath:t}})},ai.createFromModelBuffer=function(n,t){return ee(ai,n,{baseOptions:{modelAssetBuffer:t}})},ai.createFromOptions=function(n,t){return ee(ai,n,t)};var On=class extends Pn{constructor(n,t){super(new si(n,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Ot(n=this.h=new ag,0,1,t=new De)}get baseOptions(){return ie(this.h,De,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?fe(this.h,2,zo(n.displayNamesLocale)):"displayNamesLocale"in n&&fe(this.h,2),n.maxResults!==void 0?Bi(this.h,3,n.maxResults):"maxResults"in n&&fe(this.h,3),n.scoreThreshold!==void 0?It(this.h,4,n.scoreThreshold):"scoreThreshold"in n&&fe(this.h,4),n.categoryAllowlist!==void 0?Ha(this.h,5,n.categoryAllowlist):"categoryAllowlist"in n&&fe(this.h,5),n.categoryDenylist!==void 0?Ha(this.h,6,n.categoryDenylist):"categoryDenylist"in n&&fe(this.h,6),this.l(n)}F(n,t){return this.j={detections:[]},ri(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},xi(this,n,e,t),this.j}m(){var n=new Dn;Ae(n,"input_frame_gpu"),Ae(n,"norm_rect"),re(n,"detections");const t=new Ln;_i(t,e1,this.h);const e=new vn;Rn(e,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),Se(e,"IMAGE:input_frame_gpu"),Se(e,"NORM_RECT:norm_rect"),Jt(e,"DETECTIONS:detections"),e.o(t),Hn(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=Bm(r),this.j.detections.push(hg(i));Mt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};On.prototype.detectForVideo=On.prototype.G,On.prototype.detect=On.prototype.F,On.prototype.setOptions=On.prototype.o,On.createFromModelPath=async function(n,t){return ee(On,n,{baseOptions:{modelAssetPath:t}})},On.createFromModelBuffer=function(n,t){return ee(On,n,{baseOptions:{modelAssetBuffer:t}})},On.createFromOptions=function(n,t){return ee(On,n,t)};var Oc=class{constructor(n,t,e){this.landmarks=n,this.worldLandmarks=t,this.segmentationMasks=e}close(){var n;(n=this.segmentationMasks)==null||n.forEach((t=>{t.close()}))}};function cf(n){n.landmarks=[],n.worldLandmarks=[],n.segmentationMasks=void 0}function hf(n){try{const t=new Oc(n.landmarks,n.worldLandmarks,n.segmentationMasks);if(!n.u)return t;n.u(t)}finally{yl(n)}}Oc.prototype.close=Oc.prototype.close;var Sn=class extends Pn{constructor(n,t){super(new si(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Ot(n=this.h=new lg,0,1,t=new De),this.A=new Qm,Ot(this.h,0,3,this.A),this.j=new Jm,Ot(this.h,0,2,this.j),Bi(this.j,4,1),It(this.j,2,.5),It(this.A,2,.5),It(this.h,4,.5)}get baseOptions(){return ie(this.h,De,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return"numPoses"in n&&Bi(this.j,4,n.numPoses??1),"minPoseDetectionConfidence"in n&&It(this.j,2,n.minPoseDetectionConfidence??.5),"minTrackingConfidence"in n&&It(this.h,4,n.minTrackingConfidence??.5),"minPosePresenceConfidence"in n&&It(this.A,2,n.minPosePresenceConfidence??.5),"outputSegmentationMasks"in n&&(this.outputSegmentationMasks=n.outputSegmentationMasks??!1),this.l(n)}F(n,t,e){const i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:e,cf(this),ri(this,n,i),hf(this)}G(n,t,e,i){const s=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:i,cf(this),xi(this,n,s,t),hf(this)}m(){var n=new Dn;Ae(n,"image_in"),Ae(n,"norm_rect"),re(n,"normalized_landmarks"),re(n,"world_landmarks"),re(n,"segmentation_masks");const t=new Ln;_i(t,n1,this.h);const e=new vn;Rn(e,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Se(e,"IMAGE:image_in"),Se(e,"NORM_RECT:norm_rect"),Jt(e,"NORM_LANDMARKS:normalized_landmarks"),Jt(e,"WORLD_LANDMARKS:world_landmarks"),e.o(t),Hn(n,e),xl(this,n),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(const r of i)i=Ho(r),this.landmarks.push(vl(i));Mt(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],Mt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(const r of i)i=pr(r),this.worldLandmarks.push(_o(i));Mt(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],Mt(this,i)})),this.outputSegmentationMasks&&(Jt(e,"SEGMENTATION_MASK:segmentation_masks"),Tr(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>Ar(this,r,!0,!this.u))),Mt(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],Mt(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Sn.prototype.detectForVideo=Sn.prototype.G,Sn.prototype.detect=Sn.prototype.F,Sn.prototype.setOptions=Sn.prototype.o,Sn.createFromModelPath=function(n,t){return ee(Sn,n,{baseOptions:{modelAssetPath:t}})},Sn.createFromModelBuffer=function(n,t){return ee(Sn,n,{baseOptions:{modelAssetBuffer:t}})},Sn.createFromOptions=function(n,t){return ee(Sn,n,t)},Sn.POSE_CONNECTIONS=Tg;function Qi(n,t){const e=n.x-t.x,i=n.y-t.y;return Math.hypot(e,i)}function Qo(n,t,e,i,s){const r=n[0],o=Qi(n[t],r),a=Qi(n[e],r),l=Qi(n[i],r);return o>a*1.08&&o>l+s*.25}function ta(n,t,e){const i=n[0];return Qi(n[t],i)<Qi(n[e],i)*1.02}class u1{constructor(){B(this,"mirrorHandedness",!1);B(this,"stableCandidate","none");B(this,"stableCount",0);B(this,"activeGesture","none");B(this,"pinchLocked",!1);B(this,"swipeHistory",[]);B(this,"lastSwipeTime",0)}setMirrorHandedness(t){this.mirrorHandedness=t}reset(){this.stableCandidate="none",this.stableCount=0,this.activeGesture="none",this.pinchLocked=!1,this.swipeHistory=[]}classify(t,e,i){if(!t||t.length<21)return this.stableCandidate="none",this.stableCount=0,this.activeGesture="none",this.pinchLocked=!1,this.swipeHistory=[],{handDetected:!1,gesture:"none",triggered:"none",handX:.5,handY:.5,confidence:0};const s=Math.max(Qi(t[0],t[9]),.04),r=1-t[9].x,o=t[9].y;for(this.swipeHistory.push({x:r,t:i});this.swipeHistory.length>0&&i-this.swipeHistory[0].t>260;)this.swipeHistory.shift();let a="none";if(i-this.lastSwipeTime>650&&this.swipeHistory.length>=4){const q=this.swipeHistory[0],V=r-q.x;Math.abs(V)>.17&&(a=V>0?"swipe_right":"swipe_left",this.lastSwipeTime=i,this.swipeHistory=[])}if(a!=="none")return{handDetected:!0,gesture:a,triggered:a,handX:r,handY:o,confidence:.95};const l=Qo(t,8,6,5,s),c=Qo(t,12,10,9,s),h=Qo(t,16,14,13,s),u=Qo(t,20,18,17,s),d=ta(t,8,6),f=ta(t,12,10),g=ta(t,16,14),_=ta(t,20,18),m=[l,c,h,u].filter(Boolean).length,p=[d,f,g,_].filter(Boolean).length,A=Qi(t[4],t[8])/s;this.pinchLocked&&A>.48&&(this.pinchLocked=!1);const E=t[0],y=t[5],D=t[17],w=y.x-E.x,C=y.y-E.y,L=D.x-E.x,S=D.y-E.y,x=(w*S-C*L)/(s*s);let z=e==="Left"?x:-x;this.mirrorHandedness&&(z=-z);let F="none";A<.34&&!(f&&g&&_)?F="pinch":l&&c&&g&&_&&Qi(t[8],t[12])/s>.28?F="v_sign":p===4?F="fist":m>=3&&(F=z>=0?"open_palm":"back_of_hand"),F===this.stableCandidate?this.stableCount++:(this.stableCandidate=F,this.stableCount=1);let H="none";return this.stableCount>=4&&this.stableCandidate!==this.activeGesture&&(this.activeGesture=this.stableCandidate,this.activeGesture==="pinch"?this.pinchLocked||(this.pinchLocked=!0,H="pinch"):this.activeGesture!=="none"&&(H=this.activeGesture)),{handDetected:!0,gesture:this.activeGesture,triggered:H,handX:r,handY:o,confidence:.9}}}const d1=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];class f1{constructor(t,e){B(this,"video");B(this,"overlay");B(this,"ctx");B(this,"classifier",new u1);B(this,"landmarker",null);B(this,"stream",null);B(this,"status","off");B(this,"rafId",0);B(this,"lastVideoTime",-1);B(this,"onStatusChange",null);B(this,"onFrame",null);B(this,"loop",()=>{var o,a,l,c,h;if(this.rafId=requestAnimationFrame(this.loop),this.status!=="on"||!this.landmarker||this.video.readyState<2||this.video.currentTime===this.lastVideoTime)return;this.lastVideoTime=this.video.currentTime;const t=performance.now(),e=this.landmarker.detectForVideo(this.video,t),i=(o=e.landmarks)==null?void 0:o[0],s=(c=(l=(a=e.handedness)==null?void 0:a[0])==null?void 0:l[0])==null?void 0:c.categoryName;this.drawOverlay(i);const r=this.classifier.classify(i,s,t);(h=this.onFrame)==null||h.call(this,r)});this.video=t,this.overlay=e,this.ctx=e.getContext("2d")}setCallbacks(t){this.onStatusChange=t.onStatusChange,this.onFrame=t.onFrame}setMirrorHandedness(t){this.classifier.setMirrorHandedness(t)}getStatus(){return this.status}async ensureModel(){if(this.landmarker)return this.landmarker;const t=await cr.forVisionTasks("./mediapipe/wasm");try{this.landmarker=await dn.createFromOptions(t,{baseOptions:{modelAssetPath:"./mediapipe/hand_landmarker.task",delegate:"GPU"},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.55})}catch{this.landmarker=await dn.createFromOptions(t,{baseOptions:{modelAssetPath:"./mediapipe/hand_landmarker.task",delegate:"CPU"},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.55})}return this.landmarker}async start(){var t,e,i,s;if(!(this.status==="starting"||this.status==="on")){this.status="starting",(t=this.onStatusChange)==null||t.call(this,"starting");try{if(!((e=navigator.mediaDevices)!=null&&e.getUserMedia))throw window.isSecureContext?new Error("Camera API unavailable in this browser."):new Error("Camera requires HTTPS on phone/LAN. Open the https:// link.");const[r]=await Promise.all([navigator.mediaDevices.getUserMedia({video:{width:{ideal:640},height:{ideal:480},facingMode:"user"},audio:!1}),this.ensureModel()]);this.stream=r,this.video.srcObject=r,await this.video.play(),this.overlay.width=this.video.videoWidth||320,this.overlay.height=this.video.videoHeight||240,this.status="on",(i=this.onStatusChange)==null||i.call(this,"on"),this.loop()}catch(r){this.stopStream(),this.status="error";const o=r instanceof Error?r.message:"Unable to access webcam";(s=this.onStatusChange)==null||s.call(this,"error",o)}}}stop(){var t,e;cancelAnimationFrame(this.rafId),this.stopStream(),this.classifier.reset(),this.ctx.clearRect(0,0,this.overlay.width,this.overlay.height),this.status="off",(t=this.onStatusChange)==null||t.call(this,"off"),(e=this.onFrame)==null||e.call(this,{handDetected:!1,gesture:"none",triggered:"none",handX:.5,handY:.5,confidence:0})}toggle(){this.status==="on"||this.status==="starting"?this.stop():this.start()}stopStream(){if(this.stream){for(const t of this.stream.getTracks())t.stop();this.stream=null}this.video.srcObject=null}drawOverlay(t){const e=this.overlay.width,i=this.overlay.height;if(this.ctx.clearRect(0,0,e,i),!!t){this.ctx.strokeStyle="rgba(240, 200, 118, 0.85)",this.ctx.lineWidth=2;for(const[s,r]of d1){const o=t[s],a=t[r];this.ctx.beginPath(),this.ctx.moveTo((1-o.x)*e,o.y*i),this.ctx.lineTo((1-a.x)*e,a.y*i),this.ctx.stroke()}for(let s=0;s<t.length;s++){const r=t[s],o=s===4||s===8||s===12||s===16||s===20;this.ctx.fillStyle=o?"#fff2c9":"#63d2b0",this.ctx.beginPath(),this.ctx.arc((1-r.x)*e,r.y*i,o?4:2.6,0,Math.PI*2),this.ctx.fill()}}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Tu="174",p1=0,uf=1,m1=2,wg=1,g1=2,Ai=3,is=0,_n=1,kn=2,Li=0,Ps=1,Di=2,df=3,ff=4,_1=5,xs=100,v1=101,x1=102,y1=103,M1=104,S1=200,E1=201,b1=202,T1=203,Bc=204,kc=205,w1=206,A1=207,C1=208,R1=209,P1=210,L1=211,D1=212,I1=213,U1=214,zc=0,Gc=1,Vc=2,Cr=3,Hc=4,Wc=5,Xc=6,qc=7,Ag=0,N1=1,F1=2,ts=0,Cg=1,Rg=2,Pg=3,wu=4,Lg=5,Dg=6,Ig=7,Ug=300,Rr=301,Pr=302,Yc=303,jc=304,Ml=306,Kc=1e3,Es=1001,Zc=1002,ti=1003,O1=1004,ea=1005,ui=1006,kl=1007,bs=1008,ki=1009,Ng=1010,Fg=1011,Ao=1012,Au=1013,Us=1014,Ri=1015,Ii=1016,Cu=1017,Ru=1018,Lr=1020,Og=35902,Bg=1021,kg=1022,$n=1023,zg=1024,Gg=1025,mr=1026,Dr=1027,Vg=1028,Pu=1029,Hg=1030,Lu=1031,Du=1033,Na=33776,Fa=33777,Oa=33778,Ba=33779,$c=35840,Jc=35841,Qc=35842,th=35843,eh=36196,nh=37492,ih=37496,sh=37808,rh=37809,oh=37810,ah=37811,lh=37812,ch=37813,hh=37814,uh=37815,dh=37816,fh=37817,ph=37818,mh=37819,gh=37820,_h=37821,ka=36492,vh=36494,xh=36495,Wg=36283,yh=36284,Mh=36285,Sh=36286,B1=3200,k1=3201,Xg=0,z1=1,$i="",Be="srgb",Ir="srgb-linear",ja="linear",ue="srgb",Ws=7680,pf=519,G1=512,V1=513,H1=514,qg=515,W1=516,X1=517,q1=518,Y1=519,Eh=35044,mf="300 es",Pi=2e3,Ka=2001;class jr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let gf=1234567;const vo=Math.PI/180,Co=180/Math.PI;function fi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function jt(n,t,e){return Math.max(t,Math.min(e,n))}function Iu(n,t){return(n%t+t)%t}function j1(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function K1(n,t,e){return n!==t?(e-n)/(t-n):0}function xo(n,t,e){return(1-e)*n+e*t}function Z1(n,t,e,i){return xo(n,t,1-Math.exp(-e*i))}function $1(n,t=1){return t-Math.abs(Iu(n,t*2)-t)}function J1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Q1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function tv(n,t){return n+Math.floor(Math.random()*(t-n+1))}function ev(n,t){return n+Math.random()*(t-n)}function nv(n){return n*(.5-Math.random())}function iv(n){n!==void 0&&(gf=n);let t=gf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sv(n){return n*vo}function rv(n){return n*Co}function ov(n){return(n&n-1)===0&&n!==0}function av(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function lv(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function cv(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function de(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ze={DEG2RAD:vo,RAD2DEG:Co,generateUUID:fi,clamp:jt,euclideanModulo:Iu,mapLinear:j1,inverseLerp:K1,lerp:xo,damp:Z1,pingpong:$1,smoothstep:J1,smootherstep:Q1,randInt:tv,randFloat:ev,randFloatSpread:nv,seededRandom:iv,degToRad:sv,radToDeg:rv,isPowerOfTwo:ov,ceilPowerOfTwo:av,floorPowerOfTwo:lv,setQuaternionFromProperEuler:cv,normalize:de,denormalize:Zn};class nt{constructor(t=0,e=0){nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xt{constructor(t,e,i,s,r,o,a,l,c){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],A=s[1],E=s[4],y=s[7],D=s[2],w=s[5],C=s[8];return r[0]=o*_+a*A+l*D,r[3]=o*m+a*E+l*w,r[6]=o*p+a*y+l*C,r[1]=c*_+h*A+u*D,r[4]=c*m+h*E+u*w,r[7]=c*p+h*y+u*C,r[2]=d*_+f*A+g*D,r[5]=d*m+f*E+g*w,r[8]=d*p+f*y+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(zl.makeScale(t,e)),this}rotate(t){return this.premultiply(zl.makeRotation(-t)),this}translate(t,e){return this.premultiply(zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const zl=new Xt;function Yg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ro(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hv(){const n=Ro("canvas");return n.style.display="block",n}const _f={};function gs(n){n in _f||(_f[n]=!0,console.warn(n))}function uv(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function dv(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function fv(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const vf=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xf=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pv(){const n={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?ja:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ir]:{primaries:t,whitePoint:i,transfer:ja,toXYZ:vf,fromXYZ:xf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:vf,fromXYZ:xf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),n}const $t=pv();function Ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function gr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Xs;class mv{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Xs===void 0&&(Xs=Ro("canvas")),Xs.width=t.width,Xs.height=t.height;const i=Xs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Xs}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ro("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ui(e[i]/255)*255):e[i]=Ui(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gv=0;class Uu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=fi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gl(s[o].image)):r.push(Gl(s[o]))}else r=Gl(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Gl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?mv.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let _v=0;class an extends jr{constructor(t=an.DEFAULT_IMAGE,e=an.DEFAULT_MAPPING,i=Es,s=Es,r=ui,o=bs,a=$n,l=ki,c=an.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_v++}),this.uuid=fi(),this.name="",this.source=new Uu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ug)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kc:t.x=t.x-Math.floor(t.x);break;case Es:t.x=t.x<0?0:1;break;case Zc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kc:t.y=t.y-Math.floor(t.y);break;case Es:t.y=t.y<0?0:1;break;case Zc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Ug;an.DEFAULT_ANISOTROPY=1;class pe{constructor(t=0,e=0,i=0,s=1){pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(c+1)/2,y=(f+1)/2,D=(p+1)/2,w=(h+d)/4,C=(u+_)/4,L=(g+m)/4;return E>y&&E>D?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=w/i,r=C/i):y>D?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=w/s,r=L/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=C/r,s=L/r),this.set(i,s,r,e),this}let A=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(u-_)/A,this.z=(d-h)/A,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vv extends jr{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new an(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Uu(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ei extends vv{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class jg extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class xv extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kr{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*_,A=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const D=Math.sqrt(E),w=Math.atan2(D,p*A);m=Math.sin(m*w)/D,a=Math.sin(a*w)/D}const y=a*A;if(l=l*m+d*y,c=c*m+f*y,h=h*m+g*y,u=u*m+_*y,m===1-a){const D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,i=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yf.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Vl.copy(this).projectOnVector(t),this.sub(Vl)}reflect(t){return this.sub(Vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vl=new P,yf=new Kr;class Wo{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),na.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),na.copy(i.boundingBox)),na.applyMatrix4(t.matrixWorld),this.union(na)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(no),ia.subVectors(this.max,no),qs.subVectors(t.a,no),Ys.subVectors(t.b,no),js.subVectors(t.c,no),Hi.subVectors(Ys,qs),Wi.subVectors(js,Ys),ls.subVectors(qs,js);let e=[0,-Hi.z,Hi.y,0,-Wi.z,Wi.y,0,-ls.z,ls.y,Hi.z,0,-Hi.x,Wi.z,0,-Wi.x,ls.z,0,-ls.x,-Hi.y,Hi.x,0,-Wi.y,Wi.x,0,-ls.y,ls.x,0];return!Hl(e,qs,Ys,js,ia)||(e=[1,0,0,0,1,0,0,0,1],!Hl(e,qs,Ys,js,ia))?!1:(sa.crossVectors(Hi,Wi),e=[sa.x,sa.y,sa.z],Hl(e,qs,Ys,js,ia))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Si=[new P,new P,new P,new P,new P,new P,new P,new P],qn=new P,na=new Wo,qs=new P,Ys=new P,js=new P,Hi=new P,Wi=new P,ls=new P,no=new P,ia=new P,sa=new P,cs=new P;function Hl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){cs.fromArray(n,r);const a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),l=t.dot(cs),c=e.dot(cs),h=i.dot(cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const yv=new Wo,io=new P,Wl=new P;class Sl{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):yv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;io.subVectors(t,this.center);const e=io.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(io,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(io.copy(t.center).add(Wl)),this.expandByPoint(io.copy(t.center).sub(Wl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ei=new P,Xl=new P,ra=new P,Xi=new P,ql=new P,oa=new P,Yl=new P;class Nu{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Xl.copy(t).add(e).multiplyScalar(.5),ra.copy(e).sub(t).normalize(),Xi.copy(this.origin).sub(Xl);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ra),a=Xi.dot(this.direction),l=-Xi.dot(ra),c=Xi.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xl).addScaledVector(ra,d),f}intersectSphere(t,e){Ei.subVectors(t.center,this.origin);const i=Ei.dot(this.direction),s=Ei.dot(Ei)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,i,s,r){ql.subVectors(e,t),oa.subVectors(i,t),Yl.crossVectors(ql,oa);let o=this.direction.dot(Yl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xi.subVectors(this.origin,t);const l=a*this.direction.dot(oa.crossVectors(Xi,oa));if(l<0)return null;const c=a*this.direction.dot(ql.cross(Xi));if(c<0||l+c>o)return null;const h=-a*Xi.dot(Yl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,g,_,m){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,_,m)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Ks.setFromMatrixColumn(t,0).length(),r=1/Ks.setFromMatrixColumn(t,1).length(),o=1/Ks.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mv,t,Sv)}lookAt(t,e,i){const s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),qi.crossVectors(i,En),qi.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),qi.crossVectors(i,En)),qi.normalize(),aa.crossVectors(En,qi),s[0]=qi.x,s[4]=aa.x,s[8]=En.x,s[1]=qi.y,s[5]=aa.y,s[9]=En.y,s[2]=qi.z,s[6]=aa.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],A=i[3],E=i[7],y=i[11],D=i[15],w=s[0],C=s[4],L=s[8],S=s[12],x=s[1],R=s[5],z=s[9],F=s[13],H=s[2],q=s[6],V=s[10],$=s[14],W=s[3],lt=s[7],ft=s[11],Tt=s[15];return r[0]=o*w+a*x+l*H+c*W,r[4]=o*C+a*R+l*q+c*lt,r[8]=o*L+a*z+l*V+c*ft,r[12]=o*S+a*F+l*$+c*Tt,r[1]=h*w+u*x+d*H+f*W,r[5]=h*C+u*R+d*q+f*lt,r[9]=h*L+u*z+d*V+f*ft,r[13]=h*S+u*F+d*$+f*Tt,r[2]=g*w+_*x+m*H+p*W,r[6]=g*C+_*R+m*q+p*lt,r[10]=g*L+_*z+m*V+p*ft,r[14]=g*S+_*F+m*$+p*Tt,r[3]=A*w+E*x+y*H+D*W,r[7]=A*C+E*R+y*q+D*lt,r[11]=A*L+E*z+y*V+D*ft,r[15]=A*S+E*F+y*$+D*Tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+_*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],A=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,E=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,y=h*_*c-g*u*c+g*a*f-o*_*f-h*a*p+o*u*p,D=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,w=e*A+i*E+s*y+r*D;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/w;return t[0]=A*C,t[1]=(_*d*r-u*m*r-_*s*f+i*m*f+u*s*p-i*d*p)*C,t[2]=(a*m*r-_*l*r+_*s*c-i*m*c-a*s*p+i*l*p)*C,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*C,t[4]=E*C,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*C,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*C,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*C,t[8]=y*C,t[9]=(g*u*r-h*_*r-g*i*f+e*_*f+h*i*p-e*u*p)*C,t[10]=(o*_*r-g*a*r+g*i*c-e*_*c-o*i*p+e*a*p)*C,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*C,t[12]=D*C,t[13]=(h*_*s-g*u*s+g*i*d-e*_*d-h*i*m+e*u*m)*C,t[14]=(g*a*s-o*_*s-g*i*l+e*_*l+o*i*m-e*a*m)*C,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*C,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,A=l*c,E=l*h,y=l*u,D=i.x,w=i.y,C=i.z;return s[0]=(1-(_+p))*D,s[1]=(f+y)*D,s[2]=(g-E)*D,s[3]=0,s[4]=(f-y)*w,s[5]=(1-(d+p))*w,s[6]=(m+A)*w,s[7]=0,s[8]=(g+E)*C,s[9]=(m-A)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Ks.set(s[0],s[1],s[2]).length();const o=Ks.set(s[4],s[5],s[6]).length(),a=Ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Yn.copy(this);const c=1/r,h=1/o,u=1/a;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,e.setFromRotationMatrix(Yn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Pi){const l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s);let f,g;if(a===Pi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ka)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Pi){const l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*c,f=(i+s)*h;let g,_;if(a===Pi)g=(o+r)*u,_=-2*u;else if(a===Ka)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ks=new P,Yn=new ge,Mv=new P(0,0,0),Sv=new P(1,1,1),qi=new P,aa=new P,En=new P,Mf=new ge,Sf=new Kr;class ni{constructor(t=0,e=0,i=0,s=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Mf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sf.setFromEuler(this),this.setFromQuaternion(Sf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class Fu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ev=0;const Ef=new P,Zs=new Kr,bi=new ge,la=new P,so=new P,bv=new P,Tv=new Kr,bf=new P(1,0,0),Tf=new P(0,1,0),wf=new P(0,0,1),Af={type:"added"},wv={type:"removed"},$s={type:"childadded",child:null},jl={type:"childremoved",child:null};class We extends jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ev++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=We.DEFAULT_UP.clone();const t=new P,e=new ni,i=new Kr,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new Xt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=We.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.premultiply(Zs),this}rotateX(t){return this.rotateOnAxis(bf,t)}rotateY(t){return this.rotateOnAxis(Tf,t)}rotateZ(t){return this.rotateOnAxis(wf,t)}translateOnAxis(t,e){return Ef.copy(t).applyQuaternion(this.quaternion),this.position.add(Ef.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bf,t)}translateY(t){return this.translateOnAxis(Tf,t)}translateZ(t){return this.translateOnAxis(wf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?la.copy(t):la.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(so,la,this.up):bi.lookAt(la,so,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(bi),this.quaternion.premultiply(Zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Af),$s.child=t,this.dispatchEvent($s),$s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wv),jl.child=t,this.dispatchEvent(jl),jl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Af),$s.child=t,this.dispatchEvent($s),$s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,t,bv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,Tv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}We.DEFAULT_UP=new P(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const jn=new P,Ti=new P,Kl=new P,wi=new P,Js=new P,Qs=new P,Cf=new P,Zl=new P,$l=new P,Jl=new P,Ql=new pe,tc=new pe,ec=new pe;class zn{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),jn.subVectors(t,e),s.cross(jn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){jn.subVectors(s,e),Ti.subVectors(i,e),Kl.subVectors(t,e);const o=jn.dot(jn),a=jn.dot(Ti),l=jn.dot(Kl),c=Ti.dot(Ti),h=Ti.dot(Kl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(a,wi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ql.setScalar(0),tc.setScalar(0),ec.setScalar(0),Ql.fromBufferAttribute(t,e),tc.fromBufferAttribute(t,i),ec.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ql,r.x),o.addScaledVector(tc,r.y),o.addScaledVector(ec,r.z),o}static isFrontFacing(t,e,i,s){return jn.subVectors(i,e),Ti.subVectors(t,e),jn.cross(Ti).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),jn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return zn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return zn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return zn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return zn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return zn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Js.subVectors(s,i),Qs.subVectors(r,i),Zl.subVectors(t,i);const l=Js.dot(Zl),c=Qs.dot(Zl);if(l<=0&&c<=0)return e.copy(i);$l.subVectors(t,s);const h=Js.dot($l),u=Qs.dot($l);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Js,o);Jl.subVectors(t,r);const f=Js.dot(Jl),g=Qs.dot(Jl);if(g>=0&&f<=g)return e.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Qs,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Cf.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Cf,a);const p=1/(m+_+d);return o=_*p,a=d*p,e.copy(i).addScaledVector(Js,o).addScaledVector(Qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Kg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},ca={h:0,s:0,l:0};function nc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class _t{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=i,$t.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=$t.workingColorSpace){if(t=Iu(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=nc(o,r,t+1/3),this.g=nc(o,r,t),this.b=nc(o,r,t-1/3)}return $t.toWorkingColorSpace(this,s),this}setStyle(t,e=Be){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){const i=Kg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=gr(t.r),this.g=gr(t.g),this.b=gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return $t.fromWorkingColorSpace(nn.copy(this),t),Math.round(jt(nn.r*255,0,255))*65536+Math.round(jt(nn.g*255,0,255))*256+Math.round(jt(nn.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.fromWorkingColorSpace(nn.copy(this),e);const i=nn.r,s=nn.g,r=nn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.fromWorkingColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=Be){$t.fromWorkingColorSpace(nn.copy(this),t);const e=nn.r,i=nn.g,s=nn.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(ca);const i=xo(Yi.h,ca.h,e),s=xo(Yi.s,ca.s,e),r=xo(Yi.l,ca.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new _t;_t.NAMES=Kg;let Av=0;class zs extends jr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Av++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=Ps,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bc,this.blendDst=kc,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(i.blending=this.blending),this.side!==is&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Bc&&(i.blendSrc=this.blendSrc),this.blendDst!==kc&&(i.blendDst=this.blendDst),this.blendEquation!==xs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Cr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ws&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ws&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ws&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Zr extends zs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Ag,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fe=new P,ha=new nt;let Cv=0;class ve{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Eh,this.updateRanges=[],this.gpuType=Ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ha.fromBufferAttribute(this,e),ha.applyMatrix3(t),this.setXY(e,ha.x,ha.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Zn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=de(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zn(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zn(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zn(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Eh&&(t.usage=this.usage),t}}class Zg extends ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class $g extends ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Ce extends ve{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Rv=0;const Bn=new ge,ic=new We,tr=new P,bn=new Wo,ro=new Wo,je=new P;class Ue extends jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rv++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yg(t)?$g:Zg)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,i){return Bn.makeTranslation(t,e,i),this.applyMatrix4(Bn),this}scale(t,e,i){return Bn.makeScale(t,e,i),this.applyMatrix4(Bn),this}lookAt(t){return ic.lookAt(t),ic.updateMatrix(),this.applyMatrix4(ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ce(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sl);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const i=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ro.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(bn.min,ro.min),bn.expandByPoint(je),je.addVectors(bn.max,ro.max),bn.expandByPoint(je)):(bn.expandByPoint(ro.min),bn.expandByPoint(ro.max))}bn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)je.fromBufferAttribute(a,c),l&&(tr.fromBufferAttribute(t,c),je.add(tr)),s=Math.max(s,i.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<i.count;L++)a[L]=new P,l[L]=new P;const c=new P,h=new P,u=new P,d=new nt,f=new nt,g=new nt,_=new P,m=new P;function p(L,S,x){c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,x),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,x),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),a[L].add(_),a[S].add(_),a[x].add(_),l[L].add(m),l[S].add(m),l[x].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let L=0,S=A.length;L<S;++L){const x=A[L],R=x.start,z=x.count;for(let F=R,H=R+z;F<H;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const E=new P,y=new P,D=new P,w=new P;function C(L){D.fromBufferAttribute(s,L),w.copy(D);const S=a[L];E.copy(S),E.sub(D.multiplyScalar(D.dot(S))).normalize(),y.crossVectors(w,S);const R=y.dot(l[L])<0?-1:1;o.setXYZW(L,E.x,E.y,E.z,R)}for(let L=0,S=A.length;L<S;++L){const x=A[L],R=x.start,z=x.count;for(let F=R,H=R+z;F<H;F+=3)C(t.getX(F+0)),C(t.getX(F+1)),C(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new ve(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ue,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rf=new ge,hs=new Nu,ua=new Sl,Pf=new P,da=new P,fa=new P,pa=new P,sc=new P,ma=new P,Lf=new P,ga=new P;class ce extends We{constructor(t=new Ue,e=new Zr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){ma.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(sc.fromBufferAttribute(u,t),o?ma.addScaledVector(sc,h):ma.addScaledVector(sc.sub(e),h))}e.add(ma)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ua.copy(i.boundingSphere),ua.applyMatrix4(r),hs.copy(t.ray).recast(t.near),!(ua.containsPoint(hs.origin)===!1&&(hs.intersectSphere(ua,Pf)===null||hs.origin.distanceToSquared(Pf)>(t.far-t.near)**2))&&(Rf.copy(r).invert(),hs.copy(t.ray).applyMatrix4(Rf),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],A=Math.max(m.start,f.start),E=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=A,D=E;y<D;y+=3){const w=a.getX(y),C=a.getX(y+1),L=a.getX(y+2);s=_a(this,p,t,i,c,h,u,w,C,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const A=a.getX(m),E=a.getX(m+1),y=a.getX(m+2);s=_a(this,o,t,i,c,h,u,A,E,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],A=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=A,D=E;y<D;y+=3){const w=y,C=y+1,L=y+2;s=_a(this,p,t,i,c,h,u,w,C,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const A=m,E=m+1,y=m+2;s=_a(this,o,t,i,c,h,u,A,E,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Pv(n,t,e,i,s,r,o,a){let l;if(t.side===_n?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===is,a),l===null)return null;ga.copy(a),ga.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(ga);return c<e.near||c>e.far?null:{distance:c,point:ga.clone(),object:n}}function _a(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,da),n.getVertexPosition(l,fa),n.getVertexPosition(c,pa);const h=Pv(n,t,e,i,da,fa,pa,Lf);if(h){const u=new P;zn.getBarycoord(Lf,da,fa,pa,u),s&&(h.uv=zn.getInterpolatedAttribute(s,a,l,c,u,new nt)),r&&(h.uv1=zn.getInterpolatedAttribute(r,a,l,c,u,new nt)),o&&(h.normal=zn.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new P,materialIndex:0};zn.getNormal(da,fa,pa,d.normal),h.face=d,h.barycoord=u}return h}class Jn extends Ue{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(u,2));function g(_,m,p,A,E,y,D,w,C,L,S){const x=y/C,R=D/L,z=y/2,F=D/2,H=w/2,q=C+1,V=L+1;let $=0,W=0;const lt=new P;for(let ft=0;ft<V;ft++){const Tt=ft*R-F;for(let Ht=0;Ht<q;Ht++){const oe=Ht*x-z;lt[_]=oe*A,lt[m]=Tt*E,lt[p]=H,c.push(lt.x,lt.y,lt.z),lt[_]=0,lt[m]=0,lt[p]=w>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(Ht/C),u.push(1-ft/L),$+=1}}for(let ft=0;ft<L;ft++)for(let Tt=0;Tt<C;Tt++){const Ht=d+Tt+q*ft,oe=d+Tt+q*(ft+1),K=d+(Tt+1)+q*(ft+1),ot=d+(Tt+1)+q*ft;l.push(Ht,oe,ot),l.push(oe,K,ot),W+=6}a.addGroup(f,W,S),f+=W,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ur(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function fn(n){const t={};for(let e=0;e<n.length;e++){const i=Ur(n[e]);for(const s in i)t[s]=i[s]}return t}function Lv(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Jg(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const Po={clone:Ur,merge:fn};var Dv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Iv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class on extends zs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dv,this.fragmentShader=Iv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ur(t.uniforms),this.uniformsGroups=Lv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Qg extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ji=new P,Df=new nt,If=new nt;class Tn extends Qg{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Co*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Co*2*Math.atan(Math.tan(vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,Df,If),e.subVectors(If,Df)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(vo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const er=-90,nr=1;class Uv extends We{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Tn(er,nr,t,e);s.layers=this.layers,this.add(s);const r=new Tn(er,nr,t,e);r.layers=this.layers,this.add(r);const o=new Tn(er,nr,t,e);o.layers=this.layers,this.add(o);const a=new Tn(er,nr,t,e);a.layers=this.layers,this.add(a);const l=new Tn(er,nr,t,e);l.layers=this.layers,this.add(l);const c=new Tn(er,nr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ka)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class t0 extends an{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Rr,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Nv extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new t0(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ui}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jn(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:Ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:Li});r.uniforms.tEquirect.value=e;const o=new ce(s,r),a=e.minFilter;return e.minFilter===bs&&(e.minFilter=ui),new Uv(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class pn extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Fv={type:"move"};class rc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new pn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Ou{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new _t(t),this.density=e}clone(){return new Ou(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ov extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Bv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Eh,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const un=new P;class Za{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Zn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=de(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Zn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Zn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Zn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Zn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Za(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class El extends zs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ir;const oo=new P,sr=new P,rr=new P,or=new nt,ao=new nt,e0=new ge,va=new P,lo=new P,xa=new P,Uf=new nt,oc=new nt,Nf=new nt;class Bu extends We{constructor(t=new El){if(super(),this.isSprite=!0,this.type="Sprite",ir===void 0){ir=new Ue;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Bv(e,5);ir.setIndex([0,1,2,0,2,3]),ir.setAttribute("position",new Za(i,3,0,!1)),ir.setAttribute("uv",new Za(i,2,3,!1))}this.geometry=ir,this.material=t,this.center=new nt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sr.setFromMatrixScale(this.matrixWorld),e0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),rr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sr.multiplyScalar(-rr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;ya(va.set(-.5,-.5,0),rr,o,sr,s,r),ya(lo.set(.5,-.5,0),rr,o,sr,s,r),ya(xa.set(.5,.5,0),rr,o,sr,s,r),Uf.set(0,0),oc.set(1,0),Nf.set(1,1);let a=t.ray.intersectTriangle(va,lo,xa,!1,oo);if(a===null&&(ya(lo.set(-.5,.5,0),rr,o,sr,s,r),oc.set(0,1),a=t.ray.intersectTriangle(va,xa,lo,!1,oo),a===null))return;const l=t.ray.origin.distanceTo(oo);l<t.near||l>t.far||e.push({distance:l,point:oo.clone(),uv:zn.getInterpolation(oo,va,lo,xa,Uf,oc,Nf,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ya(n,t,e,i,s,r){or.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ao.x=r*or.x-s*or.y,ao.y=s*or.x+r*or.y):ao.copy(or),n.copy(t),n.x+=ao.x,n.y+=ao.y,n.applyMatrix4(e0)}const ac=new P,kv=new P,zv=new Xt;class _s{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=ac.subVectors(i,e).cross(kv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ac),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||zv.getNormalMatrix(t),s=this.coplanarPoint(ac).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const us=new Sl,Ma=new P;class ku{constructor(t=new _s,e=new _s,i=new _s,s=new _s,r=new _s,o=new _s){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Pi){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],A=s[13],E=s[14],y=s[15];if(i[0].setComponents(l-r,d-c,m-f,y-p).normalize(),i[1].setComponents(l+r,d+c,m+f,y+p).normalize(),i[2].setComponents(l+o,d+h,m+g,y+A).normalize(),i[3].setComponents(l-o,d-h,m-g,y-A).normalize(),i[4].setComponents(l-a,d-u,m-_,y-E).normalize(),e===Pi)i[5].setComponents(l+a,d+u,m+_,y+E).normalize();else if(e===Ka)i[5].setComponents(a,u,_,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(t){return us.center.set(0,0,0),us.radius=.7071067811865476,us.applyMatrix4(t.matrixWorld),this.intersectsSphere(us)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Ma.x=s.normal.x>0?t.max.x:t.min.x,Ma.y=s.normal.y>0?t.max.y:t.min.y,Ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Lo extends zs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ff=new ge,bh=new Nu,Sa=new Sl,Ea=new P;class Do extends We{constructor(t=new Ue,e=new Lo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sa.copy(i.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,t.ray.intersectsSphere(Sa)===!1)return;Ff.copy(s).invert(),bh.copy(t.ray).applyMatrix4(Ff);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const m=c.getX(g);Ea.fromBufferAttribute(u,m),Of(Ea,m,l,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Ea.fromBufferAttribute(u,g),Of(Ea,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Of(n,t,e,i,s,r,o){const a=bh.distanceSqToPoint(n);if(a<e){const l=new P;bh.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class $r extends an{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class n0 extends an{constructor(t,e,i,s,r,o,a,l,c,h=mr){if(h!==mr&&h!==Dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===mr&&(i=Us),i===void 0&&h===Dr&&(i=Lr),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ti,this.minFilter=l!==void 0?l:ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Uu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class yi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new nt:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new P,s=[],r=[],o=[],a=new P,l=new ge;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(jt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(jt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class zu extends yi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new nt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Gv extends zu{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Gu(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const ba=new P,lc=new Gu,cc=new Gu,hc=new Gu;class Vv extends yi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new P){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ba.subVectors(s[0],s[1]).add(s[0]),c=ba);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ba.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ba),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),lc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),cc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),hc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(lc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),cc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),hc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(lc.calc(l),cc.calc(l),hc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Bf(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Hv(n,t){const e=1-n;return e*e*t}function Wv(n,t){return 2*(1-n)*n*t}function Xv(n,t){return n*n*t}function yo(n,t,e,i){return Hv(n,t)+Wv(n,e)+Xv(n,i)}function qv(n,t){const e=1-n;return e*e*e*t}function Yv(n,t){const e=1-n;return 3*e*e*n*t}function jv(n,t){return 3*(1-n)*n*n*t}function Kv(n,t){return n*n*n*t}function Mo(n,t,e,i,s){return qv(n,t)+Yv(n,e)+jv(n,i)+Kv(n,s)}class i0 extends yi{constructor(t=new nt,e=new nt,i=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new nt){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Mo(t,s.x,r.x,o.x,a.x),Mo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zv extends yi{constructor(t=new P,e=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new P){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Mo(t,s.x,r.x,o.x,a.x),Mo(t,s.y,r.y,o.y,a.y),Mo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class s0 extends yi{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $v extends yi{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class r0 extends yi{constructor(t=new nt,e=new nt,i=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new nt){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(yo(t,s.x,r.x,o.x),yo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jv extends yi{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(yo(t,s.x,r.x,o.x),yo(t,s.y,r.y,o.y),yo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class o0 extends yi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Bf(a,l.x,c.x,h.x,u.x),Bf(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new nt().fromArray(s))}return this}}var Th=Object.freeze({__proto__:null,ArcCurve:Gv,CatmullRomCurve3:Vv,CubicBezierCurve:i0,CubicBezierCurve3:Zv,EllipseCurve:zu,LineCurve:s0,LineCurve3:$v,QuadraticBezierCurve:r0,QuadraticBezierCurve3:Jv,SplineCurve:o0});class Qv extends yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Th[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Th[s.type]().fromJSON(s))}return this}}class kf extends Qv{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new s0(this.currentPoint.clone(),new nt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new r0(this.currentPoint.clone(),new nt(t,e),new nt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new i0(this.currentPoint.clone(),new nt(t,e),new nt(i,s),new nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new o0(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const c=new zu(t,e,i,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class bl extends Ue{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=i/2;let p=0;A(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(d,3)),this.setAttribute("uv",new Ce(f,2));function A(){const y=new P,D=new P;let w=0;const C=(e-t)/i;for(let L=0;L<=r;L++){const S=[],x=L/r,R=x*(e-t)+t;for(let z=0;z<=s;z++){const F=z/s,H=F*l+a,q=Math.sin(H),V=Math.cos(H);D.x=R*q,D.y=-x*i+m,D.z=R*V,u.push(D.x,D.y,D.z),y.set(q,C,V).normalize(),d.push(y.x,y.y,y.z),f.push(F,1-x),S.push(g++)}_.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){const x=_[S][L],R=_[S+1][L],z=_[S+1][L+1],F=_[S][L+1];(t>0||S!==0)&&(h.push(x,R,F),w+=3),(e>0||S!==r-1)&&(h.push(R,z,F),w+=3)}c.addGroup(p,w,0),p+=w}function E(y){const D=g,w=new nt,C=new P;let L=0;const S=y===!0?t:e,x=y===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*x,0),d.push(0,x,0),f.push(.5,.5),g++;const R=g;for(let z=0;z<=s;z++){const H=z/s*l+a,q=Math.cos(H),V=Math.sin(H);C.x=S*V,C.y=m*x,C.z=S*q,u.push(C.x,C.y,C.z),d.push(0,x,0),w.x=q*.5+.5,w.y=V*.5*x+.5,f.push(w.x,w.y),g++}for(let z=0;z<s;z++){const F=D+z,H=R+z;y===!0?h.push(H,H+1,F):h.push(H+1,H,F),L+=3}c.addGroup(p,L,y===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bl(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vu extends bl{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Vu(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class a0 extends kf{constructor(t){super(t),this.uuid=fi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new kf().fromJSON(s))}return this}}class t2{static triangulate(t,e,i=2){const s=e&&e.length,r=s?e[0]*i:t.length;let o=l0(t,0,r,i,!0);const a=[];if(!o||o.next===o.prev)return a;let l,c,h,u,d,f,g;if(s&&(o=r2(t,e,o,i)),t.length>80*i){l=h=t[0],c=u=t[1];for(let _=i;_<r;_+=i)d=t[_],f=t[_+1],d<l&&(l=d),f<c&&(c=f),d>h&&(h=d),f>u&&(u=f);g=Math.max(h-l,u-c),g=g!==0?32767/g:0}return Io(o,a,i,l,c,g,0),a}}function l0(n,t,e,i,s){let r,o;if(s===g2(n,t,e,i)>0)for(r=t;r<e;r+=i)o=zf(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=zf(r,n[r],n[r+1],o);return o&&Tl(o,o.next)&&(No(o),o=o.next),o}function Ns(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Tl(e,e.next)||be(e.prev,e,e.next)===0)){if(No(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Io(n,t,e,i,s,r,o){if(!n)return;!o&&r&&h2(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?n2(n,i,s,r):e2(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),No(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=i2(Ns(n),t,e),Io(n,t,e,i,s,r,2)):o===2&&s2(n,t,e,i,s,r):Io(Ns(n),t,e,i,s,r,1);break}}}function e2(n){const t=n.prev,e=n,i=n.next;if(be(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&ur(s,a,r,l,o,c,g.x,g.y)&&be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function n2(n,t,e,i){const s=n.prev,r=n,o=n.next;if(be(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=wh(f,g,t,e,i),A=wh(_,m,t,e,i);let E=n.prevZ,y=n.nextZ;for(;E&&E.z>=p&&y&&y.z<=A;){if(E.x>=f&&E.x<=_&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&ur(a,h,l,u,c,d,E.x,E.y)&&be(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ur(a,h,l,u,c,d,y.x,y.y)&&be(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=p;){if(E.x>=f&&E.x<=_&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&ur(a,h,l,u,c,d,E.x,E.y)&&be(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=A;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ur(a,h,l,u,c,d,y.x,y.y)&&be(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function i2(n,t,e){let i=n;do{const s=i.prev,r=i.next.next;!Tl(s,r)&&c0(s,i,i.next,r)&&Uo(s,r)&&Uo(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),No(i),No(i.next),i=n=r),i=i.next}while(i!==n);return Ns(i)}function s2(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&f2(o,a)){let l=h0(o,a);o=Ns(o,o.next),l=Ns(l,l.next),Io(o,t,e,i,s,r,0),Io(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function r2(n,t,e,i){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=l0(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(d2(c));for(s.sort(o2),r=0;r<s.length;r++)e=a2(s[r],e);return e}function o2(n,t){return n.x-t.x}function a2(n,t){const e=l2(n,t);if(!e)return t;const i=h0(e,n);return Ns(i,i.next),Ns(e,e.next)}function l2(n,t){let e=t,i=-1/0,s;const r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ur(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Uo(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&c2(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function c2(n,t){return be(n.prev,n,t.prev)<0&&be(t.next,n,n.next)<0}function h2(n,t,e,i){let s=n;do s.z===0&&(s.z=wh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,u2(s)}function u2(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function wh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function d2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ur(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function f2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!p2(n,t)&&(Uo(n,t)&&Uo(t,n)&&m2(n,t)&&(be(n.prev,n,t.prev)||be(n,t.prev,t))||Tl(n,t)&&be(n.prev,n,n.next)>0&&be(t.prev,t,t.next)>0)}function be(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Tl(n,t){return n.x===t.x&&n.y===t.y}function c0(n,t,e,i){const s=wa(be(n,t,e)),r=wa(be(n,t,i)),o=wa(be(e,i,n)),a=wa(be(e,i,t));return!!(s!==r&&o!==a||s===0&&Ta(n,e,t)||r===0&&Ta(n,i,t)||o===0&&Ta(e,n,i)||a===0&&Ta(e,t,i))}function Ta(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function wa(n){return n>0?1:n<0?-1:0}function p2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&c0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Uo(n,t){return be(n.prev,n,n.next)<0?be(n,t,n.next)>=0&&be(n,n.prev,t)>=0:be(n,t,n.prev)<0||be(n,n.next,t)<0}function m2(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function h0(n,t){const e=new Ah(n.i,n.x,n.y),i=new Ah(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function zf(n,t,e,i){const s=new Ah(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function No(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ah(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function g2(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class So{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return So.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Gf(t),Vf(i,t);let o=t.length;e.forEach(Gf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Vf(i,e[l]);const a=t2.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Gf(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Vf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Hu extends Ue{constructor(t=new a0([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Ce(s,3)),this.setAttribute("uv",new Ce(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:_2;let E,y=!1,D,w,C,L;p&&(E=p.getSpacedPoints(h),y=!0,d=!1,D=p.computeFrenetFrames(h,!1),w=new P,C=new P,L=new P),d||(m=0,f=0,g=0,_=0);const S=a.extractPoints(c);let x=S.shape;const R=S.holes;if(!So.isClockWise(x)){x=x.reverse();for(let tt=0,Q=R.length;tt<Q;tt++){const T=R[tt];So.isClockWise(T)&&(R[tt]=T.reverse())}}const F=So.triangulateShape(x,R),H=x;for(let tt=0,Q=R.length;tt<Q;tt++){const T=R[tt];x=x.concat(T)}function q(tt,Q,T){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(Q,T)}const V=x.length,$=F.length;function W(tt,Q,T){let Pt,et,xt;const rt=tt.x-Q.x,Bt=tt.y-Q.y,pt=T.x-tt.x,b=T.y-tt.y,v=rt*rt+Bt*Bt,O=rt*b-Bt*pt;if(Math.abs(O)>Number.EPSILON){const Y=Math.sqrt(v),J=Math.sqrt(pt*pt+b*b),j=Q.x-Bt/Y,At=Q.y+rt/Y,ht=T.x-b/J,vt=T.y+pt/J,Kt=((ht-j)*b-(vt-At)*pt)/(rt*b-Bt*pt);Pt=j+rt*Kt-tt.x,et=At+Bt*Kt-tt.y;const st=Pt*Pt+et*et;if(st<=2)return new nt(Pt,et);xt=Math.sqrt(st/2)}else{let Y=!1;rt>Number.EPSILON?pt>Number.EPSILON&&(Y=!0):rt<-Number.EPSILON?pt<-Number.EPSILON&&(Y=!0):Math.sign(Bt)===Math.sign(b)&&(Y=!0),Y?(Pt=-Bt,et=rt,xt=Math.sqrt(v)):(Pt=rt,et=Bt,xt=Math.sqrt(v/2))}return new nt(Pt/xt,et/xt)}const lt=[];for(let tt=0,Q=H.length,T=Q-1,Pt=tt+1;tt<Q;tt++,T++,Pt++)T===Q&&(T=0),Pt===Q&&(Pt=0),lt[tt]=W(H[tt],H[T],H[Pt]);const ft=[];let Tt,Ht=lt.concat();for(let tt=0,Q=R.length;tt<Q;tt++){const T=R[tt];Tt=[];for(let Pt=0,et=T.length,xt=et-1,rt=Pt+1;Pt<et;Pt++,xt++,rt++)xt===et&&(xt=0),rt===et&&(rt=0),Tt[Pt]=W(T[Pt],T[xt],T[rt]);ft.push(Tt),Ht=Ht.concat(Tt)}for(let tt=0;tt<m;tt++){const Q=tt/m,T=f*Math.cos(Q*Math.PI/2),Pt=g*Math.sin(Q*Math.PI/2)+_;for(let et=0,xt=H.length;et<xt;et++){const rt=q(H[et],lt[et],Pt);at(rt.x,rt.y,-T)}for(let et=0,xt=R.length;et<xt;et++){const rt=R[et];Tt=ft[et];for(let Bt=0,pt=rt.length;Bt<pt;Bt++){const b=q(rt[Bt],Tt[Bt],Pt);at(b.x,b.y,-T)}}}const oe=g+_;for(let tt=0;tt<V;tt++){const Q=d?q(x[tt],Ht[tt],oe):x[tt];y?(C.copy(D.normals[0]).multiplyScalar(Q.x),w.copy(D.binormals[0]).multiplyScalar(Q.y),L.copy(E[0]).add(C).add(w),at(L.x,L.y,L.z)):at(Q.x,Q.y,0)}for(let tt=1;tt<=h;tt++)for(let Q=0;Q<V;Q++){const T=d?q(x[Q],Ht[Q],oe):x[Q];y?(C.copy(D.normals[tt]).multiplyScalar(T.x),w.copy(D.binormals[tt]).multiplyScalar(T.y),L.copy(E[tt]).add(C).add(w),at(L.x,L.y,L.z)):at(T.x,T.y,u/h*tt)}for(let tt=m-1;tt>=0;tt--){const Q=tt/m,T=f*Math.cos(Q*Math.PI/2),Pt=g*Math.sin(Q*Math.PI/2)+_;for(let et=0,xt=H.length;et<xt;et++){const rt=q(H[et],lt[et],Pt);at(rt.x,rt.y,u+T)}for(let et=0,xt=R.length;et<xt;et++){const rt=R[et];Tt=ft[et];for(let Bt=0,pt=rt.length;Bt<pt;Bt++){const b=q(rt[Bt],Tt[Bt],Pt);y?at(b.x,b.y+E[h-1].y,E[h-1].x+T):at(b.x,b.y,u+T)}}}K(),ot();function K(){const tt=s.length/3;if(d){let Q=0,T=V*Q;for(let Pt=0;Pt<$;Pt++){const et=F[Pt];Ut(et[2]+T,et[1]+T,et[0]+T)}Q=h+m*2,T=V*Q;for(let Pt=0;Pt<$;Pt++){const et=F[Pt];Ut(et[0]+T,et[1]+T,et[2]+T)}}else{for(let Q=0;Q<$;Q++){const T=F[Q];Ut(T[2],T[1],T[0])}for(let Q=0;Q<$;Q++){const T=F[Q];Ut(T[0]+V*h,T[1]+V*h,T[2]+V*h)}}i.addGroup(tt,s.length/3-tt,0)}function ot(){const tt=s.length/3;let Q=0;wt(H,Q),Q+=H.length;for(let T=0,Pt=R.length;T<Pt;T++){const et=R[T];wt(et,Q),Q+=et.length}i.addGroup(tt,s.length/3-tt,1)}function wt(tt,Q){let T=tt.length;for(;--T>=0;){const Pt=T;let et=T-1;et<0&&(et=tt.length-1);for(let xt=0,rt=h+m*2;xt<rt;xt++){const Bt=V*xt,pt=V*(xt+1),b=Q+Pt+Bt,v=Q+et+Bt,O=Q+et+pt,Y=Q+Pt+pt;Qt(b,v,O,Y)}}}function at(tt,Q,T){l.push(tt),l.push(Q),l.push(T)}function Ut(tt,Q,T){Dt(tt),Dt(Q),Dt(T);const Pt=s.length/3,et=A.generateTopUV(i,s,Pt-3,Pt-2,Pt-1);se(et[0]),se(et[1]),se(et[2])}function Qt(tt,Q,T,Pt){Dt(tt),Dt(Q),Dt(Pt),Dt(Q),Dt(T),Dt(Pt);const et=s.length/3,xt=A.generateSideWallUV(i,s,et-6,et-3,et-2,et-1);se(xt[0]),se(xt[1]),se(xt[3]),se(xt[1]),se(xt[2]),se(xt[3])}function Dt(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function se(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return v2(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Th[s.type]().fromJSON(s)),new Hu(i,t.options)}}const _2={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new nt(r,o),new nt(a,l),new nt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new nt(o,1-l),new nt(c,1-u),new nt(d,1-g),new nt(_,1-p)]:[new nt(a,1-l),new nt(h,1-u),new nt(f,1-g),new nt(m,1-p)]}};function v2(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Fs extends Ue{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const A=p*d-o;for(let E=0;E<c;E++){const y=E*u-r;g.push(y,-A,0),_.push(0,0,1),m.push(E/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let A=0;A<a;A++){const E=A+c*p,y=A+c*(p+1),D=A+1+c*(p+1),w=A+1+c*p;f.push(E,y,w),f.push(y,D,w)}this.setIndex(f),this.setAttribute("position",new Ce(g,3)),this.setAttribute("normal",new Ce(_,3)),this.setAttribute("uv",new Ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fs(t.width,t.height,t.widthSegments,t.heightSegments)}}class wl extends Ue{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new P,d=new P,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const A=[],E=p/i;let y=0;p===0&&o===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let D=0;D<=e;D++){const w=D/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+E*a),u.y=t*Math.cos(o+E*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+E*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(w+y,1-E),A.push(c++)}h.push(A)}for(let p=0;p<i;p++)for(let A=0;A<e;A++){const E=h[p][A+1],y=h[p][A],D=h[p+1][A],w=h[p+1][A+1];(p!==0||o>0)&&f.push(E,y,w),(p!==i-1||l<Math.PI)&&f.push(y,D,w)}this.setIndex(f),this.setAttribute("position",new Ce(g,3)),this.setAttribute("normal",new Ce(_,3)),this.setAttribute("uv",new Ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Wu extends Ue{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new P,u=new P,d=new P;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){const _=g/s*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,A=(s+1)*f+g;o.push(_,m,A),o.push(m,p,A)}this.setIndex(o),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wu(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Xu extends Ue{constructor(t=1,e=.4,i=64,s=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:s,p:r,q:o},i=Math.floor(i),s=Math.floor(s);const a=[],l=[],c=[],h=[],u=new P,d=new P,f=new P,g=new P,_=new P,m=new P,p=new P;for(let E=0;E<=i;++E){const y=E/i*r*Math.PI*2;A(y,r,o,t,f),A(y+.01,r,o,t,g),m.subVectors(g,f),p.addVectors(g,f),_.crossVectors(m,p),p.crossVectors(_,m),_.normalize(),p.normalize();for(let D=0;D<=s;++D){const w=D/s*Math.PI*2,C=-e*Math.cos(w),L=e*Math.sin(w);u.x=f.x+(C*p.x+L*_.x),u.y=f.y+(C*p.y+L*_.y),u.z=f.z+(C*p.z+L*_.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(E/i),h.push(D/s)}}for(let E=1;E<=i;E++)for(let y=1;y<=s;y++){const D=(s+1)*(E-1)+(y-1),w=(s+1)*E+(y-1),C=(s+1)*E+y,L=(s+1)*(E-1)+y;a.push(D,w,L),a.push(w,C,L)}this.setIndex(a),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2));function A(E,y,D,w,C){const L=Math.cos(E),S=Math.sin(E),x=D/y*E,R=Math.cos(x);C.x=w*(2+R)*.5*L,C.y=w*(2+R)*S*.5,C.z=w*Math.sin(x)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xu(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class x2 extends on{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class zi extends zs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xg,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class y2 extends zs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=B1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class M2 extends zs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Hf={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class S2{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const E2=new S2;class qu{constructor(t){this.manager=t!==void 0?t:E2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}qu.DEFAULT_MATERIAL_NAME="__DEFAULT";class b2 extends qu{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Hf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=Ro("img");function l(){h(),Hf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class T2 extends qu{constructor(t){super(t)}load(t,e,i,s){const r=new an,o=new b2(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class Yu extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class w2 extends Yu{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const uc=new ge,Wf=new P,Xf=new P;class u0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ku,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Wf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wf),Xf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xf),e.updateMatrixWorld(),uc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(uc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const qf=new ge,co=new P,dc=new P;class A2 extends u0{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),co.setFromMatrixPosition(t.matrixWorld),i.position.copy(co),dc.copy(i.position),dc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(dc),i.updateMatrixWorld(),s.makeTranslation(-co.x,-co.y,-co.z),qf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qf)}}class C2 extends Yu{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new A2}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ju extends Qg{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class R2 extends u0{constructor(){super(new ju(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yf extends Yu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new R2}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class P2 extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class d0{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=jf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=jf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function jf(){return performance.now()}const Kf=new ge;class L2{constructor(t,e,i=0,s=1/0){this.ray=new Nu(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Fu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Kf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kf),this}intersectObject(t,e=!0,i=[]){return Ch(t,this,i,e),i.sort(Zf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Ch(t[s],this,i,e);return i.sort(Zf),i}}function Zf(n,t){return n.distance-t.distance}function Ch(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Ch(r[o],t,e,!0)}}function $f(n,t,e,i){const s=D2(i);switch(e){case Bg:return n*t;case zg:return n*t;case Gg:return n*t*2;case Vg:return n*t/s.components*s.byteLength;case Pu:return n*t/s.components*s.byteLength;case Hg:return n*t*2/s.components*s.byteLength;case Lu:return n*t*2/s.components*s.byteLength;case kg:return n*t*3/s.components*s.byteLength;case $n:return n*t*4/s.components*s.byteLength;case Du:return n*t*4/s.components*s.byteLength;case Na:case Fa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Oa:case Ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jc:case th:return Math.max(n,16)*Math.max(t,8)/4;case $c:case Qc:return Math.max(n,8)*Math.max(t,8)/2;case eh:case nh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ih:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case oh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ah:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case lh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ch:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case hh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case uh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case dh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case fh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ph:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case mh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case gh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case _h:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ka:case vh:case xh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Wg:case yh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Mh:case Sh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function D2(n){switch(n){case ki:case Ng:return{byteLength:1,components:1};case Ao:case Fg:case Ii:return{byteLength:2,components:1};case Cu:case Ru:return{byteLength:2,components:4};case Us:case Au:case Ri:return{byteLength:4,components:1};case Og:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tu);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function f0(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function I2(n){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var U2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N2=`#ifdef USE_ALPHAHASH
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
#endif`,F2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z2=`#ifdef USE_AOMAP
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
#endif`,G2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V2=`#ifdef USE_BATCHING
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
#endif`,H2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,W2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,q2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Y2=`#ifdef USE_IRIDESCENCE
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
#endif`,j2=`#ifdef USE_BUMPMAP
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
#endif`,K2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ex=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ix=`#define PI 3.141592653589793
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
} // validated`,sx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rx=`vec3 transformedNormal = objectNormal;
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
#endif`,ox=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ax=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ux=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dx=`#ifdef USE_ENVMAP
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
#endif`,fx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gx=`#ifdef USE_ENVMAP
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
#endif`,_x=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mx=`#ifdef USE_GRADIENTMAP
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
}`,Sx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tx=`uniform bool receiveShadow;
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
#endif`,wx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lx=`PhysicalMaterial material;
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
#endif`,Dx=`struct PhysicalMaterial {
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
}`,Ix=`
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
#endif`,Ux=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ox=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hx=`#if defined( USE_POINTS_UV )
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
#endif`,Wx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kx=`#ifdef USE_MORPHTARGETS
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
#endif`,Zx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$x=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ey=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ny=`#ifdef USE_NORMALMAP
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
#endif`,iy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ry=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ay=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ly=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,py=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,my=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_y=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vy=`float getShadowMask() {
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
}`,xy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yy=`#ifdef USE_SKINNING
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
#endif`,My=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sy=`#ifdef USE_SKINNING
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
#endif`,Ey=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,by=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ty=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ay=`#ifdef USE_TRANSMISSION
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
#endif`,Cy=`#ifdef USE_TRANSMISSION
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
#endif`,Ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Iy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Uy=`uniform sampler2D t2D;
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
}`,Ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,By=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ky=`#include <common>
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
}`,zy=`#if DEPTH_PACKING == 3200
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
}`,Gy=`#define DISTANCE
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
}`,Vy=`#define DISTANCE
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
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xy=`uniform float scale;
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
}`,qy=`uniform vec3 diffuse;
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
}`,Yy=`#include <common>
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
}`,jy=`uniform vec3 diffuse;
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
}`,Ky=`#define LAMBERT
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
}`,Zy=`#define LAMBERT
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
}`,$y=`#define MATCAP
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
}`,Jy=`#define MATCAP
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
}`,Qy=`#define NORMAL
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
}`,tM=`#define NORMAL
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
}`,eM=`#define PHONG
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
}`,nM=`#define PHONG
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
}`,iM=`#define STANDARD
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
}`,sM=`#define STANDARD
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
}`,rM=`#define TOON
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
}`,oM=`#define TOON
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
}`,aM=`uniform float size;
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
}`,lM=`uniform vec3 diffuse;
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
}`,cM=`#include <common>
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
}`,hM=`uniform vec3 color;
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
}`,uM=`uniform float rotation;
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
}`,dM=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:U2,alphahash_pars_fragment:N2,alphamap_fragment:F2,alphamap_pars_fragment:O2,alphatest_fragment:B2,alphatest_pars_fragment:k2,aomap_fragment:z2,aomap_pars_fragment:G2,batching_pars_vertex:V2,batching_vertex:H2,begin_vertex:W2,beginnormal_vertex:X2,bsdfs:q2,iridescence_fragment:Y2,bumpmap_pars_fragment:j2,clipping_planes_fragment:K2,clipping_planes_pars_fragment:Z2,clipping_planes_pars_vertex:$2,clipping_planes_vertex:J2,color_fragment:Q2,color_pars_fragment:tx,color_pars_vertex:ex,color_vertex:nx,common:ix,cube_uv_reflection_fragment:sx,defaultnormal_vertex:rx,displacementmap_pars_vertex:ox,displacementmap_vertex:ax,emissivemap_fragment:lx,emissivemap_pars_fragment:cx,colorspace_fragment:hx,colorspace_pars_fragment:ux,envmap_fragment:dx,envmap_common_pars_fragment:fx,envmap_pars_fragment:px,envmap_pars_vertex:mx,envmap_physical_pars_fragment:wx,envmap_vertex:gx,fog_vertex:_x,fog_pars_vertex:vx,fog_fragment:xx,fog_pars_fragment:yx,gradientmap_pars_fragment:Mx,lightmap_pars_fragment:Sx,lights_lambert_fragment:Ex,lights_lambert_pars_fragment:bx,lights_pars_begin:Tx,lights_toon_fragment:Ax,lights_toon_pars_fragment:Cx,lights_phong_fragment:Rx,lights_phong_pars_fragment:Px,lights_physical_fragment:Lx,lights_physical_pars_fragment:Dx,lights_fragment_begin:Ix,lights_fragment_maps:Ux,lights_fragment_end:Nx,logdepthbuf_fragment:Fx,logdepthbuf_pars_fragment:Ox,logdepthbuf_pars_vertex:Bx,logdepthbuf_vertex:kx,map_fragment:zx,map_pars_fragment:Gx,map_particle_fragment:Vx,map_particle_pars_fragment:Hx,metalnessmap_fragment:Wx,metalnessmap_pars_fragment:Xx,morphinstance_vertex:qx,morphcolor_vertex:Yx,morphnormal_vertex:jx,morphtarget_pars_vertex:Kx,morphtarget_vertex:Zx,normal_fragment_begin:$x,normal_fragment_maps:Jx,normal_pars_fragment:Qx,normal_pars_vertex:ty,normal_vertex:ey,normalmap_pars_fragment:ny,clearcoat_normal_fragment_begin:iy,clearcoat_normal_fragment_maps:sy,clearcoat_pars_fragment:ry,iridescence_pars_fragment:oy,opaque_fragment:ay,packing:ly,premultiplied_alpha_fragment:cy,project_vertex:hy,dithering_fragment:uy,dithering_pars_fragment:dy,roughnessmap_fragment:fy,roughnessmap_pars_fragment:py,shadowmap_pars_fragment:my,shadowmap_pars_vertex:gy,shadowmap_vertex:_y,shadowmask_pars_fragment:vy,skinbase_vertex:xy,skinning_pars_vertex:yy,skinning_vertex:My,skinnormal_vertex:Sy,specularmap_fragment:Ey,specularmap_pars_fragment:by,tonemapping_fragment:Ty,tonemapping_pars_fragment:wy,transmission_fragment:Ay,transmission_pars_fragment:Cy,uv_pars_fragment:Ry,uv_pars_vertex:Py,uv_vertex:Ly,worldpos_vertex:Dy,background_vert:Iy,background_frag:Uy,backgroundCube_vert:Ny,backgroundCube_frag:Fy,cube_vert:Oy,cube_frag:By,depth_vert:ky,depth_frag:zy,distanceRGBA_vert:Gy,distanceRGBA_frag:Vy,equirect_vert:Hy,equirect_frag:Wy,linedashed_vert:Xy,linedashed_frag:qy,meshbasic_vert:Yy,meshbasic_frag:jy,meshlambert_vert:Ky,meshlambert_frag:Zy,meshmatcap_vert:$y,meshmatcap_frag:Jy,meshnormal_vert:Qy,meshnormal_frag:tM,meshphong_vert:eM,meshphong_frag:nM,meshphysical_vert:iM,meshphysical_frag:sM,meshtoon_vert:rM,meshtoon_frag:oM,points_vert:aM,points_frag:lM,shadow_vert:cM,shadow_frag:hM,sprite_vert:uM,sprite_frag:dM},ct={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},ci={basic:{uniforms:fn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:fn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new _t(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:fn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:fn([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:fn([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new _t(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:fn([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:fn([ct.points,ct.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:fn([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:fn([ct.common,ct.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:fn([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:fn([ct.sprite,ct.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:fn([ct.common,ct.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:fn([ct.lights,ct.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};ci.physical={uniforms:fn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const Aa={r:0,b:0,g:0},ds=new ni,fM=new ge;function pM(n,t,e,i,s,r,o){const a=new _t(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?e:t).get(y)),y}function _(E){let y=!1;const D=g(E);D===null?p(a,l):D&&D.isColor&&(p(D,1),y=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,y){const D=g(y);D&&(D.isCubeTexture||D.mapping===Ml)?(h===void 0&&(h=new ce(new Jn(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Ur(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ds.copy(y.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),h.material.uniforms.envMap.value=D,h.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fM.makeRotationFromEuler(ds)),h.material.toneMapped=$t.getTransfer(D.colorSpace)!==ue,(u!==D||d!==D.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=D,d=D.version,f=n.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):D&&D.isTexture&&(c===void 0&&(c=new ce(new Fs(2,2),new on({name:"BackgroundMaterial",uniforms:Ur(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=D,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=$t.getTransfer(D.colorSpace)!==ue,D.matrixAutoUpdate===!0&&D.updateMatrix(),c.material.uniforms.uvTransform.value.copy(D.matrix),(u!==D||d!==D.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=D,d=D.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,y){E.getRGB(Aa,Jg(n)),i.buffers.color.setClear(Aa.r,Aa.g,Aa.b,y,o)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,y=1){a.set(E),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(a,l)},render:_,addToRenderList:m,dispose:A}}function mM(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(x,R,z,F,H){let q=!1;const V=u(F,z,R);r!==V&&(r=V,c(r.object)),q=f(x,F,z,H),q&&g(x,F,z,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,y(x,R,z,F),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function h(x){return n.deleteVertexArray(x)}function u(x,R,z){const F=z.wireframe===!0;let H=i[x.id];H===void 0&&(H={},i[x.id]=H);let q=H[R.id];q===void 0&&(q={},H[R.id]=q);let V=q[F];return V===void 0&&(V=d(l()),q[F]=V),V}function d(x){const R=[],z=[],F=[];for(let H=0;H<e;H++)R[H]=0,z[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:z,attributeDivisors:F,object:x,attributes:{},index:null}}function f(x,R,z,F){const H=r.attributes,q=R.attributes;let V=0;const $=z.getAttributes();for(const W in $)if($[W].location>=0){const ft=H[W];let Tt=q[W];if(Tt===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(Tt=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(Tt=x.instanceColor)),ft===void 0||ft.attribute!==Tt||Tt&&ft.data!==Tt.data)return!0;V++}return r.attributesNum!==V||r.index!==F}function g(x,R,z,F){const H={},q=R.attributes;let V=0;const $=z.getAttributes();for(const W in $)if($[W].location>=0){let ft=q[W];ft===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(ft=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(ft=x.instanceColor));const Tt={};Tt.attribute=ft,ft&&ft.data&&(Tt.data=ft.data),H[W]=Tt,V++}r.attributes=H,r.attributesNum=V,r.index=F}function _(){const x=r.newAttributes;for(let R=0,z=x.length;R<z;R++)x[R]=0}function m(x){p(x,0)}function p(x,R){const z=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;z[x]=1,F[x]===0&&(n.enableVertexAttribArray(x),F[x]=1),H[x]!==R&&(n.vertexAttribDivisor(x,R),H[x]=R)}function A(){const x=r.newAttributes,R=r.enabledAttributes;for(let z=0,F=R.length;z<F;z++)R[z]!==x[z]&&(n.disableVertexAttribArray(z),R[z]=0)}function E(x,R,z,F,H,q,V){V===!0?n.vertexAttribIPointer(x,R,z,H,q):n.vertexAttribPointer(x,R,z,F,H,q)}function y(x,R,z,F){_();const H=F.attributes,q=z.getAttributes(),V=R.defaultAttributeValues;for(const $ in q){const W=q[$];if(W.location>=0){let lt=H[$];if(lt===void 0&&($==="instanceMatrix"&&x.instanceMatrix&&(lt=x.instanceMatrix),$==="instanceColor"&&x.instanceColor&&(lt=x.instanceColor)),lt!==void 0){const ft=lt.normalized,Tt=lt.itemSize,Ht=t.get(lt);if(Ht===void 0)continue;const oe=Ht.buffer,K=Ht.type,ot=Ht.bytesPerElement,wt=K===n.INT||K===n.UNSIGNED_INT||lt.gpuType===Au;if(lt.isInterleavedBufferAttribute){const at=lt.data,Ut=at.stride,Qt=lt.offset;if(at.isInstancedInterleavedBuffer){for(let Dt=0;Dt<W.locationSize;Dt++)p(W.location+Dt,at.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Dt=0;Dt<W.locationSize;Dt++)m(W.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let Dt=0;Dt<W.locationSize;Dt++)E(W.location+Dt,Tt/W.locationSize,K,ft,Ut*ot,(Qt+Tt/W.locationSize*Dt)*ot,wt)}else{if(lt.isInstancedBufferAttribute){for(let at=0;at<W.locationSize;at++)p(W.location+at,lt.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let at=0;at<W.locationSize;at++)m(W.location+at);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let at=0;at<W.locationSize;at++)E(W.location+at,Tt/W.locationSize,K,ft,Tt*ot,Tt/W.locationSize*at*ot,wt)}}else if(V!==void 0){const ft=V[$];if(ft!==void 0)switch(ft.length){case 2:n.vertexAttrib2fv(W.location,ft);break;case 3:n.vertexAttrib3fv(W.location,ft);break;case 4:n.vertexAttrib4fv(W.location,ft);break;default:n.vertexAttrib1fv(W.location,ft)}}}}A()}function D(){L();for(const x in i){const R=i[x];for(const z in R){const F=R[z];for(const H in F)h(F[H].object),delete F[H];delete R[z]}delete i[x]}}function w(x){if(i[x.id]===void 0)return;const R=i[x.id];for(const z in R){const F=R[z];for(const H in F)h(F[H].object),delete F[H];delete R[z]}delete i[x.id]}function C(x){for(const R in i){const z=i[R];if(z[x.id]===void 0)continue;const F=z[x.id];for(const H in F)h(F[H].object),delete F[H];delete z[x.id]}}function L(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:S,dispose:D,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:A}}function gM(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function _M(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==$n&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const L=C===Ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ki&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ri&&!L)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:A,maxVaryings:E,maxFragmentUniforms:y,vertexTextures:D,maxSamples:w}}function vM(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new _s,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const A=r?0:i,E=A*4;let y=p.clippingState||null;l.value=y,y=h(g,d,E,f);for(let D=0;D!==E;++D)y[D]=e[D];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,A=d.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,y=f;E!==_;++E,y+=4)o.copy(u[E]).applyMatrix4(A,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function xM(n){let t=new WeakMap;function e(o,a){return a===Yc?o.mapping=Rr:a===jc&&(o.mapping=Pr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Yc||a===jc)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Nv(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const dr=4,Jf=[.125,.215,.35,.446,.526,.582],ys=20,fc=new ju,Qf=new _t;let pc=null,mc=0,gc=0,_c=!1;const vs=(1+Math.sqrt(5))/2,ar=1/vs,tp=[new P(-vs,ar,0),new P(vs,ar,0),new P(-ar,0,vs),new P(ar,0,vs),new P(0,vs,-ar),new P(0,vs,ar),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],yM=new P;class ep{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=yM}=r;pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),gc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(pc,mc,gc),this._renderer.xr.enabled=_c,t.scissorTest=!1,Ca(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rr||t.mapping===Pr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),gc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:Ii,format:$n,colorSpace:Ir,depthBuffer:!1},s=np(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=np(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=MM(r)),this._blurMaterial=SM(r,t,e)}return s}_compileMaterial(t){const e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,fc)}_sceneToCubeUV(t,e,i,s,r){const l=new Tn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Qf),u.toneMapping=ts,u.autoClear=!1;const g=new Zr({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),_=new ce(new Jn,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(Qf),m=!0);for(let A=0;A<6;A++){const E=A%3;E===0?(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[A],r.y,r.z)):E===1?(l.up.set(0,0,c[A]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[A],r.z)):(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[A]));const y=this._cubeSize;Ca(s,E*y,A>2?y:0,y,y),u.setRenderTarget(s),m&&u.render(_,l),u.render(t,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Rr||t.mapping===Pr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ip());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Ca(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,fc)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=tp[(s-r-1)%tp.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ce(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ys-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):ys;m>ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ys}`);const p=[];let A=0;for(let C=0;C<ys;++C){const L=C/_,S=Math.exp(-L*L/2);p.push(S),C===0?A+=S:C<m&&(A+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/A;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:E}=this;d.dTheta.value=g,d.mipInt.value=E-i;const y=this._sizeLods[s],D=3*y*(s>E-dr?s-E+dr:0),w=4*(this._cubeSize-y);Ca(e,D,w,3*y,2*y),l.setRenderTarget(e),l.render(u,fc)}}function MM(n){const t=[],e=[],i=[];let s=n;const r=n-dr+1+Jf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-dr?l=Jf[o-n+dr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,A=new Float32Array(_*g*f),E=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let w=0;w<f;w++){const C=w%3*2/3-1,L=w>2?0:-1,S=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];A.set(S,_*g*w),E.set(d,m*g*w);const x=[w,w,w,w,w,w];y.set(x,p*g*w)}const D=new Ue;D.setAttribute("position",new ve(A,_)),D.setAttribute("uv",new ve(E,m)),D.setAttribute("faceIndex",new ve(y,p)),t.push(D),s>dr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function np(n,t,e){const i=new ei(n,t,e);return i.texture.mapping=Ml,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ca(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function SM(n,t,e){const i=new Float32Array(ys),s=new P(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ku(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function ip(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ku(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function sp(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ku(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Ku(){return`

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
	`}function EM(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Yc||l===jc,h=l===Rr||l===Pr;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ep(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new ep(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function bM(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&gs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function TM(n,t,e,i){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],n.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const A=f.array;_=f.version;for(let E=0,y=A.length;E<y;E+=3){const D=A[E+0],w=A[E+1],C=A[E+2];d.push(D,w,w,C,C,D)}}else if(g!==void 0){const A=g.array;_=g.version;for(let E=0,y=A.length/3-1;E<y;E+=3){const D=E+0,w=E+1,C=E+2;d.push(D,w,w,C,C,D)}}else return;const m=new(Yg(d)?$g:Zg)(d,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function wM(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,g);let p=0;for(let A=0;A<g;A++)p+=f[A]*_[A];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function AM(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function CM(n,t,e){const i=new WeakMap,s=new pe;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let x=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",x)};var f=x;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],A=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let D=a.attributes.position.count*y,w=1;D>t.maxTextureSize&&(w=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const C=new Float32Array(D*w*4*u),L=new jg(C,D,w,u);L.type=Ri,L.needsUpdate=!0;const S=y*4;for(let R=0;R<u;R++){const z=p[R],F=A[R],H=E[R],q=D*w*4*R;for(let V=0;V<z.count;V++){const $=V*S;g===!0&&(s.fromBufferAttribute(z,V),C[q+$+0]=s.x,C[q+$+1]=s.y,C[q+$+2]=s.z,C[q+$+3]=0),_===!0&&(s.fromBufferAttribute(F,V),C[q+$+4]=s.x,C[q+$+5]=s.y,C[q+$+6]=s.z,C[q+$+7]=0),m===!0&&(s.fromBufferAttribute(H,V),C[q+$+8]=s.x,C[q+$+9]=s.y,C[q+$+10]=s.z,C[q+$+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:L,size:new nt(D,w)},i.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function RM(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const p0=new an,rp=new n0(1,1),m0=new jg,g0=new xv,_0=new t0,op=[],ap=[],lp=new Float32Array(16),cp=new Float32Array(9),hp=new Float32Array(4);function Jr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=op[s];if(r===void 0&&(r=new Float32Array(s),op[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ye(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Al(n,t){let e=ap[t];e===void 0&&(e=new Int32Array(t),ap[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function PM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function LM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2fv(this.addr,t),Ye(e,t)}}function DM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;n.uniform3fv(this.addr,t),Ye(e,t)}}function IM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4fv(this.addr,t),Ye(e,t)}}function UM(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;hp.set(i),n.uniformMatrix2fv(this.addr,!1,hp),Ye(e,i)}}function NM(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;cp.set(i),n.uniformMatrix3fv(this.addr,!1,cp),Ye(e,i)}}function FM(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;lp.set(i),n.uniformMatrix4fv(this.addr,!1,lp),Ye(e,i)}}function OM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function BM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2iv(this.addr,t),Ye(e,t)}}function kM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3iv(this.addr,t),Ye(e,t)}}function zM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4iv(this.addr,t),Ye(e,t)}}function GM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function VM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2uiv(this.addr,t),Ye(e,t)}}function HM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3uiv(this.addr,t),Ye(e,t)}}function WM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4uiv(this.addr,t),Ye(e,t)}}function XM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(rp.compareFunction=qg,r=rp):r=p0,e.setTexture2D(t||r,s)}function qM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||g0,s)}function YM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||_0,s)}function jM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||m0,s)}function KM(n){switch(n){case 5126:return PM;case 35664:return LM;case 35665:return DM;case 35666:return IM;case 35674:return UM;case 35675:return NM;case 35676:return FM;case 5124:case 35670:return OM;case 35667:case 35671:return BM;case 35668:case 35672:return kM;case 35669:case 35673:return zM;case 5125:return GM;case 36294:return VM;case 36295:return HM;case 36296:return WM;case 35678:case 36198:case 36298:case 36306:case 35682:return XM;case 35679:case 36299:case 36307:return qM;case 35680:case 36300:case 36308:case 36293:return YM;case 36289:case 36303:case 36311:case 36292:return jM}}function ZM(n,t){n.uniform1fv(this.addr,t)}function $M(n,t){const e=Jr(t,this.size,2);n.uniform2fv(this.addr,e)}function JM(n,t){const e=Jr(t,this.size,3);n.uniform3fv(this.addr,e)}function QM(n,t){const e=Jr(t,this.size,4);n.uniform4fv(this.addr,e)}function t3(n,t){const e=Jr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function e3(n,t){const e=Jr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function n3(n,t){const e=Jr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function i3(n,t){n.uniform1iv(this.addr,t)}function s3(n,t){n.uniform2iv(this.addr,t)}function r3(n,t){n.uniform3iv(this.addr,t)}function o3(n,t){n.uniform4iv(this.addr,t)}function a3(n,t){n.uniform1uiv(this.addr,t)}function l3(n,t){n.uniform2uiv(this.addr,t)}function c3(n,t){n.uniform3uiv(this.addr,t)}function h3(n,t){n.uniform4uiv(this.addr,t)}function u3(n,t,e){const i=this.cache,s=t.length,r=Al(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||p0,r[o])}function d3(n,t,e){const i=this.cache,s=t.length,r=Al(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||g0,r[o])}function f3(n,t,e){const i=this.cache,s=t.length,r=Al(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||_0,r[o])}function p3(n,t,e){const i=this.cache,s=t.length,r=Al(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||m0,r[o])}function m3(n){switch(n){case 5126:return ZM;case 35664:return $M;case 35665:return JM;case 35666:return QM;case 35674:return t3;case 35675:return e3;case 35676:return n3;case 5124:case 35670:return i3;case 35667:case 35671:return s3;case 35668:case 35672:return r3;case 35669:case 35673:return o3;case 5125:return a3;case 36294:return l3;case 36295:return c3;case 36296:return h3;case 35678:case 36198:case 36298:case 36306:case 35682:return u3;case 35679:case 36299:case 36307:return d3;case 35680:case 36300:case 36308:case 36293:return f3;case 36289:case 36303:case 36311:case 36292:return p3}}class g3{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=KM(e.type)}}class _3{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=m3(e.type)}}class v3{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const vc=/(\w+)(\])?(\[|\.)?/g;function up(n,t){n.seq.push(t),n.map[t.id]=t}function x3(n,t,e){const i=n.name,s=i.length;for(vc.lastIndex=0;;){const r=vc.exec(i),o=vc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){up(e,c===void 0?new g3(a,n,t):new _3(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new v3(a),up(e,u)),e=u}}}class za{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);x3(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function dp(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const y3=37297;let M3=0;function S3(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const fp=new Xt;function E3(n){$t._getMatrix(fp,$t.workingColorSpace,n);const t=`mat3( ${fp.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(n)){case ja:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function pp(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+S3(n.getShaderSource(t),o)}else return s}function b3(n,t){const e=E3(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function T3(n,t){let e;switch(t){case Cg:e="Linear";break;case Rg:e="Reinhard";break;case Pg:e="Cineon";break;case wu:e="ACESFilmic";break;case Dg:e="AgX";break;case Ig:e="Neutral";break;case Lg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ra=new P;function w3(){$t.getLuminanceCoefficients(Ra);const n=Ra.x.toFixed(4),t=Ra.y.toFixed(4),e=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function C3(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function R3(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function po(n){return n!==""}function mp(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const P3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(n){return n.replace(P3,D3)}const L3=new Map;function D3(n,t){let e=Yt[t];if(e===void 0){const i=L3.get(t);if(i!==void 0)e=Yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Rh(e)}const I3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _p(n){return n.replace(I3,U3)}function U3(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function N3(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===wg?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===g1?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ai&&(t="SHADOWMAP_TYPE_VSM"),t}function F3(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Rr:case Pr:t="ENVMAP_TYPE_CUBE";break;case Ml:t="ENVMAP_TYPE_CUBE_UV";break}return t}function O3(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Pr:t="ENVMAP_MODE_REFRACTION";break}return t}function B3(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ag:t="ENVMAP_BLENDING_MULTIPLY";break;case N1:t="ENVMAP_BLENDING_MIX";break;case F1:t="ENVMAP_BLENDING_ADD";break}return t}function k3(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function z3(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=N3(e),c=F3(e),h=O3(e),u=B3(e),d=k3(e),f=A3(e),g=C3(r),_=s.createProgram();let m,p,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(po).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(po).join(`
`),p.length>0&&(p+=`
`)):(m=[vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),p=[vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ts?"#define TONE_MAPPING":"",e.toneMapping!==ts?Yt.tonemapping_pars_fragment:"",e.toneMapping!==ts?T3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,b3("linearToOutputTexel",e.outputColorSpace),w3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(po).join(`
`)),o=Rh(o),o=mp(o,e),o=gp(o,e),a=Rh(a),a=mp(a,e),a=gp(a,e),o=_p(o),a=_p(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===mf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=A+m+o,y=A+p+a,D=dp(s,s.VERTEX_SHADER,E),w=dp(s,s.FRAGMENT_SHADER,y);s.attachShader(_,D),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(R){if(n.debug.checkShaderErrors){const z=s.getProgramInfoLog(_).trim(),F=s.getShaderInfoLog(D).trim(),H=s.getShaderInfoLog(w).trim();let q=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,D,w);else{const $=pp(s,D,"vertex"),W=pp(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+$+`
`+W)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(F===""||H==="")&&(V=!1);V&&(R.diagnostics={runnable:q,programLog:z,vertexShader:{log:F,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(D),s.deleteShader(w),L=new za(s,_),S=R3(s,_)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,y3)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=M3++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=w,this}let G3=0;class V3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new H3(t),e.set(t,i)),i}}class H3{constructor(t){this.id=G3++,this.code=t,this.usedTimes=0}}function W3(n,t,e,i,s,r,o){const a=new Fu,l=new V3,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,x,R,z,F){const H=z.fog,q=F.geometry,V=S.isMeshStandardMaterial?z.environment:null,$=(S.isMeshStandardMaterial?e:t).get(S.envMap||V),W=$&&$.mapping===Ml?$.image.height:null,lt=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const ft=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Tt=ft!==void 0?ft.length:0;let Ht=0;q.morphAttributes.position!==void 0&&(Ht=1),q.morphAttributes.normal!==void 0&&(Ht=2),q.morphAttributes.color!==void 0&&(Ht=3);let oe,K,ot,wt;if(lt){const he=ci[lt];oe=he.vertexShader,K=he.fragmentShader}else oe=S.vertexShader,K=S.fragmentShader,l.update(S),ot=l.getVertexShaderID(S),wt=l.getFragmentShaderID(S);const at=n.getRenderTarget(),Ut=n.state.buffers.depth.getReversed(),Qt=F.isInstancedMesh===!0,Dt=F.isBatchedMesh===!0,se=!!S.map,tt=!!S.matcap,Q=!!$,T=!!S.aoMap,Pt=!!S.lightMap,et=!!S.bumpMap,xt=!!S.normalMap,rt=!!S.displacementMap,Bt=!!S.emissiveMap,pt=!!S.metalnessMap,b=!!S.roughnessMap,v=S.anisotropy>0,O=S.clearcoat>0,Y=S.dispersion>0,J=S.iridescence>0,j=S.sheen>0,At=S.transmission>0,ht=v&&!!S.anisotropyMap,vt=O&&!!S.clearcoatMap,Kt=O&&!!S.clearcoatNormalMap,st=O&&!!S.clearcoatRoughnessMap,St=J&&!!S.iridescenceMap,kt=J&&!!S.iridescenceThicknessMap,zt=j&&!!S.sheenColorMap,Et=j&&!!S.sheenRoughnessMap,Zt=!!S.specularMap,qt=!!S.specularColorMap,_e=!!S.specularIntensityMap,I=At&&!!S.transmissionMap,ut=At&&!!S.thicknessMap,X=!!S.gradientMap,Z=!!S.alphaMap,gt=S.alphaTest>0,mt=!!S.alphaHash,Wt=!!S.extensions;let Re=ts;S.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Re=n.toneMapping);const tn={shaderID:lt,shaderType:S.type,shaderName:S.name,vertexShader:oe,fragmentShader:K,defines:S.defines,customVertexShaderID:ot,customFragmentShaderID:wt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Dt,batchingColor:Dt&&F._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&F.instanceColor!==null,instancingMorph:Qt&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:at===null?n.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Ir,alphaToCoverage:!!S.alphaToCoverage,map:se,matcap:tt,envMap:Q,envMapMode:Q&&$.mapping,envMapCubeUVHeight:W,aoMap:T,lightMap:Pt,bumpMap:et,normalMap:xt,displacementMap:d&&rt,emissiveMap:Bt,normalMapObjectSpace:xt&&S.normalMapType===z1,normalMapTangentSpace:xt&&S.normalMapType===Xg,metalnessMap:pt,roughnessMap:b,anisotropy:v,anisotropyMap:ht,clearcoat:O,clearcoatMap:vt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:st,dispersion:Y,iridescence:J,iridescenceMap:St,iridescenceThicknessMap:kt,sheen:j,sheenColorMap:zt,sheenRoughnessMap:Et,specularMap:Zt,specularColorMap:qt,specularIntensityMap:_e,transmission:At,transmissionMap:I,thicknessMap:ut,gradientMap:X,opaque:S.transparent===!1&&S.blending===Ps&&S.alphaToCoverage===!1,alphaMap:Z,alphaTest:gt,alphaHash:mt,combine:S.combine,mapUv:se&&_(S.map.channel),aoMapUv:T&&_(S.aoMap.channel),lightMapUv:Pt&&_(S.lightMap.channel),bumpMapUv:et&&_(S.bumpMap.channel),normalMapUv:xt&&_(S.normalMap.channel),displacementMapUv:rt&&_(S.displacementMap.channel),emissiveMapUv:Bt&&_(S.emissiveMap.channel),metalnessMapUv:pt&&_(S.metalnessMap.channel),roughnessMapUv:b&&_(S.roughnessMap.channel),anisotropyMapUv:ht&&_(S.anisotropyMap.channel),clearcoatMapUv:vt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Et&&_(S.sheenRoughnessMap.channel),specularMapUv:Zt&&_(S.specularMap.channel),specularColorMapUv:qt&&_(S.specularColorMap.channel),specularIntensityMapUv:_e&&_(S.specularIntensityMap.channel),transmissionMapUv:I&&_(S.transmissionMap.channel),thicknessMapUv:ut&&_(S.thicknessMap.channel),alphaMapUv:Z&&_(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(xt||v),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!q.attributes.uv&&(se||Z),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ut,skinning:F.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Ht,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Re,decodeVideoTexture:se&&S.map.isVideoTexture===!0&&$t.getTransfer(S.map.colorSpace)===ue,decodeVideoTextureEmissive:Bt&&S.emissiveMap.isVideoTexture===!0&&$t.getTransfer(S.emissiveMap.colorSpace)===ue,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===kn,flipSided:S.side===_n,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Wt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&S.extensions.multiDraw===!0||Dt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return tn.vertexUv1s=c.has(1),tn.vertexUv2s=c.has(2),tn.vertexUv3s=c.has(3),c.clear(),tn}function p(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)x.push(R),x.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(A(x,S),E(x,S),x.push(n.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function A(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function E(S,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){const x=g[S.type];let R;if(x){const z=ci[x];R=Po.clone(z.uniforms)}else R=S.uniforms;return R}function D(S,x){let R;for(let z=0,F=h.length;z<F;z++){const H=h[z];if(H.cacheKey===x){R=H,++R.usedTimes;break}}return R===void 0&&(R=new z3(n,x,S,r),h.push(R)),R}function w(S){if(--S.usedTimes===0){const x=h.indexOf(S);h[x]=h[h.length-1],h.pop(),S.destroy()}}function C(S){l.remove(S)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:D,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:L}}function X3(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function q3(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function xp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function yp(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,g,_,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||q3),i.length>1&&i.sort(d||xp),s.length>1&&s.sort(d||xp)}function h(){for(let u=t,d=n.length;u<d;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Y3(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new yp,n.set(i,[o])):s>=r.length?(o=new yp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function j3(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new _t};break;case"SpotLight":e={position:new P,direction:new P,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new _t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":e={color:new _t,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function K3(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Z3=0;function $3(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function J3(n){const t=new j3,e=K3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);const s=new P,r=new ge,o=new ge;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,A=0,E=0,y=0,D=0,w=0,C=0;c.sort($3);for(let S=0,x=c.length;S<x;S++){const R=c[S],z=R.color,F=R.intensity,H=R.distance,q=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=z.r*F,u+=z.g*F,d+=z.b*F;else if(R.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(R.sh.coefficients[V],F);C++}else if(R.isDirectionalLight){const V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const $=R.shadow,W=e.get(R);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=q,i.directionalShadowMatrix[f]=R.shadow.matrix,A++}i.directional[f]=V,f++}else if(R.isSpotLight){const V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(z).multiplyScalar(F),V.distance=H,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,i.spot[_]=V;const $=R.shadow;if(R.map&&(i.spotLightMap[D]=R.map,D++,$.updateMatrices(R),R.castShadow&&w++),i.spotLightMatrix[_]=$.matrix,R.castShadow){const W=e.get(R);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=q,y++}_++}else if(R.isRectAreaLight){const V=t.get(R);V.color.copy(z).multiplyScalar(F),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=V,m++}else if(R.isPointLight){const V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){const $=R.shadow,W=e.get(R);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,W.shadowCameraNear=$.camera.near,W.shadowCameraFar=$.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=R.shadow.matrix,E++}i.point[g]=V,g++}else if(R.isHemisphereLight){const V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(F),V.groundColor.copy(R.groundColor).multiplyScalar(F),i.hemi[p]=V,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ct.LTC_FLOAT_1,i.rectAreaLTC2=ct.LTC_FLOAT_2):(i.rectAreaLTC1=ct.LTC_HALF_1,i.rectAreaLTC2=ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const L=i.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==A||L.numPointShadows!==E||L.numSpotShadows!==y||L.numSpotMaps!==D||L.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=y+D-w,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=C,L.directionalLength=f,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=A,L.numPointShadows=E,L.numSpotShadows=y,L.numSpotMaps=D,L.numLightProbes=C,i.version=Z3++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,A=c.length;p<A;p++){const E=c[p];if(E.isDirectionalLight){const y=i.directional[u];y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(E.isSpotLight){const y=i.spot[f];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(E.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){const y=i.point[d];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function Mp(n){const t=new J3(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Q3(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Mp(n),t.set(s,[a])):r>=o.length?(a=new Mp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const tS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eS=`uniform sampler2D shadow_pass;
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
}`;function nS(n,t,e){let i=new ku;const s=new nt,r=new nt,o=new pe,a=new y2({depthPacking:k1}),l=new M2,c={},h=e.maxTextureSize,u={[is]:_n,[_n]:is,[kn]:kn},d=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:tS,fragmentShader:eS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ue;g.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ce(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wg;let p=this.type;this.render=function(w,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const S=n.getRenderTarget(),x=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Li),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const F=p!==Ai&&this.type===Ai,H=p===Ai&&this.type!==Ai;for(let q=0,V=w.length;q<V;q++){const $=w[q],W=$.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const lt=W.getFrameExtents();if(s.multiply(lt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,W.mapSize.y=r.y)),W.map===null||F===!0||H===!0){const Tt=this.type!==Ai?{minFilter:ti,magFilter:ti}:{};W.map!==null&&W.map.dispose(),W.map=new ei(s.x,s.y,Tt),W.map.texture.name=$.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const ft=W.getViewportCount();for(let Tt=0;Tt<ft;Tt++){const Ht=W.getViewport(Tt);o.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),z.viewport(o),W.updateMatrices($,Tt),i=W.getFrustum(),y(C,L,W.camera,$,this.type)}W.isPointLightShadow!==!0&&this.type===Ai&&A(W,L),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,x,R)};function A(w,C){const L=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ei(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(C,null,L,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(C,null,L,f,_,null)}function E(w,C,L,S){let x=null;const R=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)x=R;else if(x=L.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const z=x.uuid,F=C.uuid;let H=c[z];H===void 0&&(H={},c[z]=H);let q=H[F];q===void 0&&(q=x.clone(),H[F]=q,C.addEventListener("dispose",D)),x=q}if(x.visible=C.visible,x.wireframe=C.wireframe,S===Ai?x.side=C.shadowSide!==null?C.shadowSide:C.side:x.side=C.shadowSide!==null?C.shadowSide:u[C.side],x.alphaMap=C.alphaMap,x.alphaTest=C.alphaTest,x.map=C.map,x.clipShadows=C.clipShadows,x.clippingPlanes=C.clippingPlanes,x.clipIntersection=C.clipIntersection,x.displacementMap=C.displacementMap,x.displacementScale=C.displacementScale,x.displacementBias=C.displacementBias,x.wireframeLinewidth=C.wireframeLinewidth,x.linewidth=C.linewidth,L.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const z=n.properties.get(x);z.light=L}return x}function y(w,C,L,S,x){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===Ai)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);const F=t.update(w),H=w.material;if(Array.isArray(H)){const q=F.groups;for(let V=0,$=q.length;V<$;V++){const W=q[V],lt=H[W.materialIndex];if(lt&&lt.visible){const ft=E(w,lt,S,x);w.onBeforeShadow(n,w,C,L,F,ft,W),n.renderBufferDirect(L,null,F,ft,w,W),w.onAfterShadow(n,w,C,L,F,ft,W)}}}else if(H.visible){const q=E(w,H,S,x);w.onBeforeShadow(n,w,C,L,F,q,null),n.renderBufferDirect(L,null,F,q,w,null),w.onAfterShadow(n,w,C,L,F,q,null)}}const z=w.children;for(let F=0,H=z.length;F<H;F++)y(z[F],C,L,S,x)}function D(w){w.target.removeEventListener("dispose",D);for(const L in c){const S=c[L],x=w.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const iS={[zc]:Gc,[Vc]:Xc,[Hc]:qc,[Cr]:Wc,[Gc]:zc,[Xc]:Vc,[qc]:Hc,[Wc]:Cr};function sS(n,t){function e(){let I=!1;const ut=new pe;let X=null;const Z=new pe(0,0,0,0);return{setMask:function(gt){X!==gt&&!I&&(n.colorMask(gt,gt,gt,gt),X=gt)},setLocked:function(gt){I=gt},setClear:function(gt,mt,Wt,Re,tn){tn===!0&&(gt*=Re,mt*=Re,Wt*=Re),ut.set(gt,mt,Wt,Re),Z.equals(ut)===!1&&(n.clearColor(gt,mt,Wt,Re),Z.copy(ut))},reset:function(){I=!1,X=null,Z.set(-1,0,0,0)}}}function i(){let I=!1,ut=!1,X=null,Z=null,gt=null;return{setReversed:function(mt){if(ut!==mt){const Wt=t.get("EXT_clip_control");ut?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);const Re=gt;gt=null,this.setClear(Re)}ut=mt},getReversed:function(){return ut},setTest:function(mt){mt?at(n.DEPTH_TEST):Ut(n.DEPTH_TEST)},setMask:function(mt){X!==mt&&!I&&(n.depthMask(mt),X=mt)},setFunc:function(mt){if(ut&&(mt=iS[mt]),Z!==mt){switch(mt){case zc:n.depthFunc(n.NEVER);break;case Gc:n.depthFunc(n.ALWAYS);break;case Vc:n.depthFunc(n.LESS);break;case Cr:n.depthFunc(n.LEQUAL);break;case Hc:n.depthFunc(n.EQUAL);break;case Wc:n.depthFunc(n.GEQUAL);break;case Xc:n.depthFunc(n.GREATER);break;case qc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Z=mt}},setLocked:function(mt){I=mt},setClear:function(mt){gt!==mt&&(ut&&(mt=1-mt),n.clearDepth(mt),gt=mt)},reset:function(){I=!1,X=null,Z=null,gt=null,ut=!1}}}function s(){let I=!1,ut=null,X=null,Z=null,gt=null,mt=null,Wt=null,Re=null,tn=null;return{setTest:function(he){I||(he?at(n.STENCIL_TEST):Ut(n.STENCIL_TEST))},setMask:function(he){ut!==he&&!I&&(n.stencilMask(he),ut=he)},setFunc:function(he,Wn,Mi){(X!==he||Z!==Wn||gt!==Mi)&&(n.stencilFunc(he,Wn,Mi),X=he,Z=Wn,gt=Mi)},setOp:function(he,Wn,Mi){(mt!==he||Wt!==Wn||Re!==Mi)&&(n.stencilOp(he,Wn,Mi),mt=he,Wt=Wn,Re=Mi)},setLocked:function(he){I=he},setClear:function(he){tn!==he&&(n.clearStencil(he),tn=he)},reset:function(){I=!1,ut=null,X=null,Z=null,gt=null,mt=null,Wt=null,Re=null,tn=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,A=null,E=null,y=null,D=null,w=null,C=new _t(0,0,0),L=0,S=!1,x=null,R=null,z=null,F=null,H=null;const q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,$=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=$>=2);let lt=null,ft={};const Tt=n.getParameter(n.SCISSOR_BOX),Ht=n.getParameter(n.VIEWPORT),oe=new pe().fromArray(Tt),K=new pe().fromArray(Ht);function ot(I,ut,X,Z){const gt=new Uint8Array(4),mt=n.createTexture();n.bindTexture(I,mt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Wt=0;Wt<X;Wt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(ut,0,n.RGBA,1,1,Z,0,n.RGBA,n.UNSIGNED_BYTE,gt):n.texImage2D(ut+Wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,gt);return mt}const wt={};wt[n.TEXTURE_2D]=ot(n.TEXTURE_2D,n.TEXTURE_2D,1),wt[n.TEXTURE_CUBE_MAP]=ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[n.TEXTURE_2D_ARRAY]=ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),wt[n.TEXTURE_3D]=ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(n.DEPTH_TEST),o.setFunc(Cr),et(!1),xt(uf),at(n.CULL_FACE),T(Li);function at(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Ut(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Qt(I,ut){return u[I]!==ut?(n.bindFramebuffer(I,ut),u[I]=ut,I===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ut),I===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ut),!0):!1}function Dt(I,ut){let X=f,Z=!1;if(I){X=d.get(ut),X===void 0&&(X=[],d.set(ut,X));const gt=I.textures;if(X.length!==gt.length||X[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,Wt=gt.length;mt<Wt;mt++)X[mt]=n.COLOR_ATTACHMENT0+mt;X.length=gt.length,Z=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,Z=!0);Z&&n.drawBuffers(X)}function se(I){return g!==I?(n.useProgram(I),g=I,!0):!1}const tt={[xs]:n.FUNC_ADD,[v1]:n.FUNC_SUBTRACT,[x1]:n.FUNC_REVERSE_SUBTRACT};tt[y1]=n.MIN,tt[M1]=n.MAX;const Q={[S1]:n.ZERO,[E1]:n.ONE,[b1]:n.SRC_COLOR,[Bc]:n.SRC_ALPHA,[P1]:n.SRC_ALPHA_SATURATE,[C1]:n.DST_COLOR,[w1]:n.DST_ALPHA,[T1]:n.ONE_MINUS_SRC_COLOR,[kc]:n.ONE_MINUS_SRC_ALPHA,[R1]:n.ONE_MINUS_DST_COLOR,[A1]:n.ONE_MINUS_DST_ALPHA,[L1]:n.CONSTANT_COLOR,[D1]:n.ONE_MINUS_CONSTANT_COLOR,[I1]:n.CONSTANT_ALPHA,[U1]:n.ONE_MINUS_CONSTANT_ALPHA};function T(I,ut,X,Z,gt,mt,Wt,Re,tn,he){if(I===Li){_===!0&&(Ut(n.BLEND),_=!1);return}if(_===!1&&(at(n.BLEND),_=!0),I!==_1){if(I!==m||he!==S){if((p!==xs||y!==xs)&&(n.blendEquation(n.FUNC_ADD),p=xs,y=xs),he)switch(I){case Ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Di:n.blendFunc(n.ONE,n.ONE);break;case df:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ff:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Di:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case df:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ff:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}A=null,E=null,D=null,w=null,C.set(0,0,0),L=0,m=I,S=he}return}gt=gt||ut,mt=mt||X,Wt=Wt||Z,(ut!==p||gt!==y)&&(n.blendEquationSeparate(tt[ut],tt[gt]),p=ut,y=gt),(X!==A||Z!==E||mt!==D||Wt!==w)&&(n.blendFuncSeparate(Q[X],Q[Z],Q[mt],Q[Wt]),A=X,E=Z,D=mt,w=Wt),(Re.equals(C)===!1||tn!==L)&&(n.blendColor(Re.r,Re.g,Re.b,tn),C.copy(Re),L=tn),m=I,S=!1}function Pt(I,ut){I.side===kn?Ut(n.CULL_FACE):at(n.CULL_FACE);let X=I.side===_n;ut&&(X=!X),et(X),I.blending===Ps&&I.transparent===!1?T(Li):T(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);const Z=I.stencilWrite;a.setTest(Z),Z&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Bt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?at(n.SAMPLE_ALPHA_TO_COVERAGE):Ut(n.SAMPLE_ALPHA_TO_COVERAGE)}function et(I){x!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),x=I)}function xt(I){I!==p1?(at(n.CULL_FACE),I!==R&&(I===uf?n.cullFace(n.BACK):I===m1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ut(n.CULL_FACE),R=I}function rt(I){I!==z&&(V&&n.lineWidth(I),z=I)}function Bt(I,ut,X){I?(at(n.POLYGON_OFFSET_FILL),(F!==ut||H!==X)&&(n.polygonOffset(ut,X),F=ut,H=X)):Ut(n.POLYGON_OFFSET_FILL)}function pt(I){I?at(n.SCISSOR_TEST):Ut(n.SCISSOR_TEST)}function b(I){I===void 0&&(I=n.TEXTURE0+q-1),lt!==I&&(n.activeTexture(I),lt=I)}function v(I,ut,X){X===void 0&&(lt===null?X=n.TEXTURE0+q-1:X=lt);let Z=ft[X];Z===void 0&&(Z={type:void 0,texture:void 0},ft[X]=Z),(Z.type!==I||Z.texture!==ut)&&(lt!==X&&(n.activeTexture(X),lt=X),n.bindTexture(I,ut||wt[I]),Z.type=I,Z.texture=ut)}function O(){const I=ft[lt];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Y(){try{n.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function J(){try{n.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function j(){try{n.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function At(){try{n.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ht(){try{n.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function vt(){try{n.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Kt(){try{n.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function st(){try{n.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function St(){try{n.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function kt(){try{n.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function zt(I){oe.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),oe.copy(I))}function Et(I){K.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),K.copy(I))}function Zt(I,ut){let X=c.get(ut);X===void 0&&(X=new WeakMap,c.set(ut,X));let Z=X.get(I);Z===void 0&&(Z=n.getUniformBlockIndex(ut,I.name),X.set(I,Z))}function qt(I,ut){const Z=c.get(ut).get(I);l.get(ut)!==Z&&(n.uniformBlockBinding(ut,Z,I.__bindingPointIndex),l.set(ut,Z))}function _e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},lt=null,ft={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,A=null,E=null,y=null,D=null,w=null,C=new _t(0,0,0),L=0,S=!1,x=null,R=null,z=null,F=null,H=null,oe.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:Ut,bindFramebuffer:Qt,drawBuffers:Dt,useProgram:se,setBlending:T,setMaterial:Pt,setFlipSided:et,setCullFace:xt,setLineWidth:rt,setPolygonOffset:Bt,setScissorTest:pt,activeTexture:b,bindTexture:v,unbindTexture:O,compressedTexImage2D:Y,compressedTexImage3D:J,texImage2D:St,texImage3D:kt,updateUBOMapping:Zt,uniformBlockBinding:qt,texStorage2D:Kt,texStorage3D:st,texSubImage2D:j,texSubImage3D:At,compressedTexSubImage2D:ht,compressedTexSubImage3D:vt,scissor:zt,viewport:Et,reset:_e}}function rS(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,v){return f?new OffscreenCanvas(b,v):Ro("canvas")}function _(b,v,O){let Y=1;const J=pt(b);if((J.width>O||J.height>O)&&(Y=O/Math.max(J.width,J.height)),Y<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const j=Math.floor(Y*J.width),At=Math.floor(Y*J.height);u===void 0&&(u=g(j,At));const ht=v?g(j,At):u;return ht.width=j,ht.height=At,ht.getContext("2d").drawImage(b,0,0,j,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+j+"x"+At+")."),ht}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),b;return b}function m(b){return b.generateMipmaps}function p(b){n.generateMipmap(b)}function A(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(b,v,O,Y,J=!1){if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let j=v;if(v===n.RED&&(O===n.FLOAT&&(j=n.R32F),O===n.HALF_FLOAT&&(j=n.R16F),O===n.UNSIGNED_BYTE&&(j=n.R8)),v===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.R8UI),O===n.UNSIGNED_SHORT&&(j=n.R16UI),O===n.UNSIGNED_INT&&(j=n.R32UI),O===n.BYTE&&(j=n.R8I),O===n.SHORT&&(j=n.R16I),O===n.INT&&(j=n.R32I)),v===n.RG&&(O===n.FLOAT&&(j=n.RG32F),O===n.HALF_FLOAT&&(j=n.RG16F),O===n.UNSIGNED_BYTE&&(j=n.RG8)),v===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RG8UI),O===n.UNSIGNED_SHORT&&(j=n.RG16UI),O===n.UNSIGNED_INT&&(j=n.RG32UI),O===n.BYTE&&(j=n.RG8I),O===n.SHORT&&(j=n.RG16I),O===n.INT&&(j=n.RG32I)),v===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RGB8UI),O===n.UNSIGNED_SHORT&&(j=n.RGB16UI),O===n.UNSIGNED_INT&&(j=n.RGB32UI),O===n.BYTE&&(j=n.RGB8I),O===n.SHORT&&(j=n.RGB16I),O===n.INT&&(j=n.RGB32I)),v===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),O===n.UNSIGNED_INT&&(j=n.RGBA32UI),O===n.BYTE&&(j=n.RGBA8I),O===n.SHORT&&(j=n.RGBA16I),O===n.INT&&(j=n.RGBA32I)),v===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),v===n.RGBA){const At=J?ja:$t.getTransfer(Y);O===n.FLOAT&&(j=n.RGBA32F),O===n.HALF_FLOAT&&(j=n.RGBA16F),O===n.UNSIGNED_BYTE&&(j=At===ue?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function y(b,v){let O;return b?v===null||v===Us||v===Lr?O=n.DEPTH24_STENCIL8:v===Ri?O=n.DEPTH32F_STENCIL8:v===Ao&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Us||v===Lr?O=n.DEPTH_COMPONENT24:v===Ri?O=n.DEPTH_COMPONENT32F:v===Ao&&(O=n.DEPTH_COMPONENT16),O}function D(b,v){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==ti&&b.minFilter!==ui?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function w(b){const v=b.target;v.removeEventListener("dispose",w),L(v),v.isVideoTexture&&h.delete(v)}function C(b){const v=b.target;v.removeEventListener("dispose",C),x(v)}function L(b){const v=i.get(b);if(v.__webglInit===void 0)return;const O=b.source,Y=d.get(O);if(Y){const J=Y[v.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(b),Object.keys(Y).length===0&&d.delete(O)}i.remove(b)}function S(b){const v=i.get(b);n.deleteTexture(v.__webglTexture);const O=b.source,Y=d.get(O);delete Y[v.__cacheKey],o.memory.textures--}function x(b){const v=i.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),i.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(v.__webglFramebuffer[Y]))for(let J=0;J<v.__webglFramebuffer[Y].length;J++)n.deleteFramebuffer(v.__webglFramebuffer[Y][J]);else n.deleteFramebuffer(v.__webglFramebuffer[Y]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[Y])}else{if(Array.isArray(v.__webglFramebuffer))for(let Y=0;Y<v.__webglFramebuffer.length;Y++)n.deleteFramebuffer(v.__webglFramebuffer[Y]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Y=0;Y<v.__webglColorRenderbuffer.length;Y++)v.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[Y]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const O=b.textures;for(let Y=0,J=O.length;Y<J;Y++){const j=i.get(O[Y]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(O[Y])}i.remove(b)}let R=0;function z(){R=0}function F(){const b=R;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),R+=1,b}function H(b){const v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function q(b,v){const O=i.get(b);if(b.isVideoTexture&&rt(b),b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){const Y=b.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(O,b,v);return}}e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+v)}function V(b,v){const O=i.get(b);if(b.version>0&&O.__version!==b.version){K(O,b,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+v)}function $(b,v){const O=i.get(b);if(b.version>0&&O.__version!==b.version){K(O,b,v);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+v)}function W(b,v){const O=i.get(b);if(b.version>0&&O.__version!==b.version){ot(O,b,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+v)}const lt={[Kc]:n.REPEAT,[Es]:n.CLAMP_TO_EDGE,[Zc]:n.MIRRORED_REPEAT},ft={[ti]:n.NEAREST,[O1]:n.NEAREST_MIPMAP_NEAREST,[ea]:n.NEAREST_MIPMAP_LINEAR,[ui]:n.LINEAR,[kl]:n.LINEAR_MIPMAP_NEAREST,[bs]:n.LINEAR_MIPMAP_LINEAR},Tt={[G1]:n.NEVER,[Y1]:n.ALWAYS,[V1]:n.LESS,[qg]:n.LEQUAL,[H1]:n.EQUAL,[q1]:n.GEQUAL,[W1]:n.GREATER,[X1]:n.NOTEQUAL};function Ht(b,v){if(v.type===Ri&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===ui||v.magFilter===kl||v.magFilter===ea||v.magFilter===bs||v.minFilter===ui||v.minFilter===kl||v.minFilter===ea||v.minFilter===bs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,lt[v.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,lt[v.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,lt[v.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,ft[v.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,ft[v.minFilter]),v.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,Tt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===ti||v.minFilter!==ea&&v.minFilter!==bs||v.type===Ri&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");n.texParameterf(b,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function oe(b,v){let O=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",w));const Y=v.source;let J=d.get(Y);J===void 0&&(J={},d.set(Y,J));const j=H(v);if(j!==b.__cacheKey){J[j]===void 0&&(J[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),J[j].usedTimes++;const At=J[b.__cacheKey];At!==void 0&&(J[b.__cacheKey].usedTimes--,At.usedTimes===0&&S(v)),b.__cacheKey=j,b.__webglTexture=J[j].texture}return O}function K(b,v,O){let Y=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Y=n.TEXTURE_3D);const J=oe(b,v),j=v.source;e.bindTexture(Y,b.__webglTexture,n.TEXTURE0+O);const At=i.get(j);if(j.version!==At.__version||J===!0){e.activeTexture(n.TEXTURE0+O);const ht=$t.getPrimaries($t.workingColorSpace),vt=v.colorSpace===$i?null:$t.getPrimaries(v.colorSpace),Kt=v.colorSpace===$i||ht===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let st=_(v.image,!1,s.maxTextureSize);st=Bt(v,st);const St=r.convert(v.format,v.colorSpace),kt=r.convert(v.type);let zt=E(v.internalFormat,St,kt,v.colorSpace,v.isVideoTexture);Ht(Y,v);let Et;const Zt=v.mipmaps,qt=v.isVideoTexture!==!0,_e=At.__version===void 0||J===!0,I=j.dataReady,ut=D(v,st);if(v.isDepthTexture)zt=y(v.format===Dr,v.type),_e&&(qt?e.texStorage2D(n.TEXTURE_2D,1,zt,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,zt,st.width,st.height,0,St,kt,null));else if(v.isDataTexture)if(Zt.length>0){qt&&_e&&e.texStorage2D(n.TEXTURE_2D,ut,zt,Zt[0].width,Zt[0].height);for(let X=0,Z=Zt.length;X<Z;X++)Et=Zt[X],qt?I&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,Et.width,Et.height,St,kt,Et.data):e.texImage2D(n.TEXTURE_2D,X,zt,Et.width,Et.height,0,St,kt,Et.data);v.generateMipmaps=!1}else qt?(_e&&e.texStorage2D(n.TEXTURE_2D,ut,zt,st.width,st.height),I&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,st.width,st.height,St,kt,st.data)):e.texImage2D(n.TEXTURE_2D,0,zt,st.width,st.height,0,St,kt,st.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){qt&&_e&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ut,zt,Zt[0].width,Zt[0].height,st.depth);for(let X=0,Z=Zt.length;X<Z;X++)if(Et=Zt[X],v.format!==$n)if(St!==null)if(qt){if(I)if(v.layerUpdates.size>0){const gt=$f(Et.width,Et.height,v.format,v.type);for(const mt of v.layerUpdates){const Wt=Et.data.subarray(mt*gt/Et.data.BYTES_PER_ELEMENT,(mt+1)*gt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,mt,Et.width,Et.height,1,St,Wt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,Et.width,Et.height,st.depth,St,Et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,zt,Et.width,Et.height,st.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?I&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,Et.width,Et.height,st.depth,St,kt,Et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,X,zt,Et.width,Et.height,st.depth,0,St,kt,Et.data)}else{qt&&_e&&e.texStorage2D(n.TEXTURE_2D,ut,zt,Zt[0].width,Zt[0].height);for(let X=0,Z=Zt.length;X<Z;X++)Et=Zt[X],v.format!==$n?St!==null?qt?I&&e.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,Et.width,Et.height,St,Et.data):e.compressedTexImage2D(n.TEXTURE_2D,X,zt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?I&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,Et.width,Et.height,St,kt,Et.data):e.texImage2D(n.TEXTURE_2D,X,zt,Et.width,Et.height,0,St,kt,Et.data)}else if(v.isDataArrayTexture)if(qt){if(_e&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ut,zt,st.width,st.height,st.depth),I)if(v.layerUpdates.size>0){const X=$f(st.width,st.height,v.format,v.type);for(const Z of v.layerUpdates){const gt=st.data.subarray(Z*X/st.data.BYTES_PER_ELEMENT,(Z+1)*X/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,st.width,st.height,1,St,kt,gt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,St,kt,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,zt,st.width,st.height,st.depth,0,St,kt,st.data);else if(v.isData3DTexture)qt?(_e&&e.texStorage3D(n.TEXTURE_3D,ut,zt,st.width,st.height,st.depth),I&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,St,kt,st.data)):e.texImage3D(n.TEXTURE_3D,0,zt,st.width,st.height,st.depth,0,St,kt,st.data);else if(v.isFramebufferTexture){if(_e)if(qt)e.texStorage2D(n.TEXTURE_2D,ut,zt,st.width,st.height);else{let X=st.width,Z=st.height;for(let gt=0;gt<ut;gt++)e.texImage2D(n.TEXTURE_2D,gt,zt,X,Z,0,St,kt,null),X>>=1,Z>>=1}}else if(Zt.length>0){if(qt&&_e){const X=pt(Zt[0]);e.texStorage2D(n.TEXTURE_2D,ut,zt,X.width,X.height)}for(let X=0,Z=Zt.length;X<Z;X++)Et=Zt[X],qt?I&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,St,kt,Et):e.texImage2D(n.TEXTURE_2D,X,zt,St,kt,Et);v.generateMipmaps=!1}else if(qt){if(_e){const X=pt(st);e.texStorage2D(n.TEXTURE_2D,ut,zt,X.width,X.height)}I&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,St,kt,st)}else e.texImage2D(n.TEXTURE_2D,0,zt,St,kt,st);m(v)&&p(Y),At.__version=j.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function ot(b,v,O){if(v.image.length!==6)return;const Y=oe(b,v),J=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+O);const j=i.get(J);if(J.version!==j.__version||Y===!0){e.activeTexture(n.TEXTURE0+O);const At=$t.getPrimaries($t.workingColorSpace),ht=v.colorSpace===$i?null:$t.getPrimaries(v.colorSpace),vt=v.colorSpace===$i||At===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const Kt=v.isCompressedTexture||v.image[0].isCompressedTexture,st=v.image[0]&&v.image[0].isDataTexture,St=[];for(let Z=0;Z<6;Z++)!Kt&&!st?St[Z]=_(v.image[Z],!0,s.maxCubemapSize):St[Z]=st?v.image[Z].image:v.image[Z],St[Z]=Bt(v,St[Z]);const kt=St[0],zt=r.convert(v.format,v.colorSpace),Et=r.convert(v.type),Zt=E(v.internalFormat,zt,Et,v.colorSpace),qt=v.isVideoTexture!==!0,_e=j.__version===void 0||Y===!0,I=J.dataReady;let ut=D(v,kt);Ht(n.TEXTURE_CUBE_MAP,v);let X;if(Kt){qt&&_e&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ut,Zt,kt.width,kt.height);for(let Z=0;Z<6;Z++){X=St[Z].mipmaps;for(let gt=0;gt<X.length;gt++){const mt=X[gt];v.format!==$n?zt!==null?qt?I&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt,0,0,mt.width,mt.height,zt,mt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt,Zt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt,0,0,mt.width,mt.height,zt,Et,mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt,Zt,mt.width,mt.height,0,zt,Et,mt.data)}}}else{if(X=v.mipmaps,qt&&_e){X.length>0&&ut++;const Z=pt(St[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ut,Zt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(st){qt?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,St[Z].width,St[Z].height,zt,Et,St[Z].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Zt,St[Z].width,St[Z].height,0,zt,Et,St[Z].data);for(let gt=0;gt<X.length;gt++){const Wt=X[gt].image[Z].image;qt?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt+1,0,0,Wt.width,Wt.height,zt,Et,Wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt+1,Zt,Wt.width,Wt.height,0,zt,Et,Wt.data)}}else{qt?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,zt,Et,St[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Zt,zt,Et,St[Z]);for(let gt=0;gt<X.length;gt++){const mt=X[gt];qt?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt+1,0,0,zt,Et,mt.image[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt+1,Zt,zt,Et,mt.image[Z])}}}m(v)&&p(n.TEXTURE_CUBE_MAP),j.__version=J.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function wt(b,v,O,Y,J,j){const At=r.convert(O.format,O.colorSpace),ht=r.convert(O.type),vt=E(O.internalFormat,At,ht,O.colorSpace),Kt=i.get(v),st=i.get(O);if(st.__renderTarget=v,!Kt.__hasExternalTextures){const St=Math.max(1,v.width>>j),kt=Math.max(1,v.height>>j);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,j,vt,St,kt,v.depth,0,At,ht,null):e.texImage2D(J,j,vt,St,kt,0,At,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,b),xt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,J,st.__webglTexture,0,et(v)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,J,st.__webglTexture,j),e.bindFramebuffer(n.FRAMEBUFFER,null)}function at(b,v,O){if(n.bindRenderbuffer(n.RENDERBUFFER,b),v.depthBuffer){const Y=v.depthTexture,J=Y&&Y.isDepthTexture?Y.type:null,j=y(v.stencilBuffer,J),At=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=et(v);xt(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,j,v.width,v.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,j,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,j,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,b)}else{const Y=v.textures;for(let J=0;J<Y.length;J++){const j=Y[J],At=r.convert(j.format,j.colorSpace),ht=r.convert(j.type),vt=E(j.internalFormat,At,ht,j.colorSpace),Kt=et(v);O&&xt(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Kt,vt,v.width,v.height):xt(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Kt,vt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,vt,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ut(b,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(v.depthTexture);Y.__renderTarget=v,(!Y.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),q(v.depthTexture,0);const J=Y.__webglTexture,j=et(v);if(v.depthTexture.format===mr)xt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(v.depthTexture.format===Dr)xt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Qt(b){const v=i.get(b),O=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){const Y=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Y){const J=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Y.removeEventListener("dispose",J)};Y.addEventListener("dispose",J),v.__depthDisposeCallback=J}v.__boundDepthTexture=Y}if(b.depthTexture&&!v.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ut(v.__webglFramebuffer,b)}else if(O){v.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[Y]),v.__webglDepthbuffer[Y]===void 0)v.__webglDepthbuffer[Y]=n.createRenderbuffer(),at(v.__webglDepthbuffer[Y],b,!1);else{const J=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,j)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),at(v.__webglDepthbuffer,b,!1);else{const Y=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,J)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Dt(b,v,O){const Y=i.get(b);v!==void 0&&wt(Y.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Qt(b)}function se(b){const v=b.texture,O=i.get(b),Y=i.get(v);b.addEventListener("dispose",C);const J=b.textures,j=b.isWebGLCubeRenderTarget===!0,At=J.length>1;if(At||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=v.version,o.memory.textures++),j){O.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[ht]=[];for(let vt=0;vt<v.mipmaps.length;vt++)O.__webglFramebuffer[ht][vt]=n.createFramebuffer()}else O.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let ht=0;ht<v.mipmaps.length;ht++)O.__webglFramebuffer[ht]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(At)for(let ht=0,vt=J.length;ht<vt;ht++){const Kt=i.get(J[ht]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=n.createTexture(),o.memory.textures++)}if(b.samples>0&&xt(b)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ht=0;ht<J.length;ht++){const vt=J[ht];O.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[ht]);const Kt=r.convert(vt.format,vt.colorSpace),st=r.convert(vt.type),St=E(vt.internalFormat,Kt,st,vt.colorSpace,b.isXRRenderTarget===!0),kt=et(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,kt,St,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,O.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),at(O.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Ht(n.TEXTURE_CUBE_MAP,v);for(let ht=0;ht<6;ht++)if(v.mipmaps&&v.mipmaps.length>0)for(let vt=0;vt<v.mipmaps.length;vt++)wt(O.__webglFramebuffer[ht][vt],b,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,vt);else wt(O.__webglFramebuffer[ht],b,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(v)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let ht=0,vt=J.length;ht<vt;ht++){const Kt=J[ht],st=i.get(Kt);e.bindTexture(n.TEXTURE_2D,st.__webglTexture),Ht(n.TEXTURE_2D,Kt),wt(O.__webglFramebuffer,b,Kt,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,0),m(Kt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ht=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,Y.__webglTexture),Ht(ht,v),v.mipmaps&&v.mipmaps.length>0)for(let vt=0;vt<v.mipmaps.length;vt++)wt(O.__webglFramebuffer[vt],b,v,n.COLOR_ATTACHMENT0,ht,vt);else wt(O.__webglFramebuffer,b,v,n.COLOR_ATTACHMENT0,ht,0);m(v)&&p(ht),e.unbindTexture()}b.depthBuffer&&Qt(b)}function tt(b){const v=b.textures;for(let O=0,Y=v.length;O<Y;O++){const J=v[O];if(m(J)){const j=A(b),At=i.get(J).__webglTexture;e.bindTexture(j,At),p(j),e.unbindTexture()}}}const Q=[],T=[];function Pt(b){if(b.samples>0){if(xt(b)===!1){const v=b.textures,O=b.width,Y=b.height;let J=n.COLOR_BUFFER_BIT;const j=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(b),ht=v.length>1;if(ht)for(let vt=0;vt<v.length;vt++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let vt=0;vt<v.length;vt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[vt]);const Kt=i.get(v[vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Kt,0)}n.blitFramebuffer(0,0,O,Y,0,0,O,Y,J,n.NEAREST),l===!0&&(Q.length=0,T.length=0,Q.push(n.COLOR_ATTACHMENT0+vt),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Q.push(j),T.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,T)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let vt=0;vt<v.length;vt++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,At.__webglColorRenderbuffer[vt]);const Kt=i.get(v[vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,Kt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const v=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function et(b){return Math.min(s.maxSamples,b.samples)}function xt(b){const v=i.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function rt(b){const v=o.render.frame;h.get(b)!==v&&(h.set(b,v),b.update())}function Bt(b,v){const O=b.colorSpace,Y=b.format,J=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||O!==Ir&&O!==$i&&($t.getTransfer(O)===ue?(Y!==$n||J!==ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),v}function pt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=z,this.setTexture2D=q,this.setTexture2DArray=V,this.setTexture3D=$,this.setTextureCube=W,this.rebindTextures=Dt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=xt}function oS(n,t){function e(i,s=$i){let r;const o=$t.getTransfer(s);if(i===ki)return n.UNSIGNED_BYTE;if(i===Cu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ru)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Og)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ng)return n.BYTE;if(i===Fg)return n.SHORT;if(i===Ao)return n.UNSIGNED_SHORT;if(i===Au)return n.INT;if(i===Us)return n.UNSIGNED_INT;if(i===Ri)return n.FLOAT;if(i===Ii)return n.HALF_FLOAT;if(i===Bg)return n.ALPHA;if(i===kg)return n.RGB;if(i===$n)return n.RGBA;if(i===zg)return n.LUMINANCE;if(i===Gg)return n.LUMINANCE_ALPHA;if(i===mr)return n.DEPTH_COMPONENT;if(i===Dr)return n.DEPTH_STENCIL;if(i===Vg)return n.RED;if(i===Pu)return n.RED_INTEGER;if(i===Hg)return n.RG;if(i===Lu)return n.RG_INTEGER;if(i===Du)return n.RGBA_INTEGER;if(i===Na||i===Fa||i===Oa||i===Ba)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$c||i===Jc||i===Qc||i===th)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===th)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===eh||i===nh||i===ih)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===eh||i===nh)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ih)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===sh||i===rh||i===oh||i===ah||i===lh||i===ch||i===hh||i===uh||i===dh||i===fh||i===ph||i===mh||i===gh||i===_h)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===sh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===oh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ah)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ch)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ph)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_h)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ka||i===vh||i===xh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ka)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wg||i===yh||i===Mh||i===Sh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ka)return r.COMPRESSED_RED_RGTC1_EXT;if(i===yh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Lr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const aS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lS=`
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

}`;class cS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new an,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new on({vertexShader:aS,fragmentShader:lS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new Fs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hS extends jr{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=new cS,m=e.getContextAttributes();let p=null,A=null;const E=[],y=[],D=new nt;let w=null;const C=new Tn;C.viewport=new pe;const L=new Tn;L.viewport=new pe;const S=[C,L],x=new P2;let R=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ot=E[K];return ot===void 0&&(ot=new rc,E[K]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(K){let ot=E[K];return ot===void 0&&(ot=new rc,E[K]=ot),ot.getGripSpace()},this.getHand=function(K){let ot=E[K];return ot===void 0&&(ot=new rc,E[K]=ot),ot.getHandSpace()};function F(K){const ot=y.indexOf(K.inputSource);if(ot===-1)return;const wt=E[ot];wt!==void 0&&(wt.update(K.inputSource,K.frame,c||o),wt.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",q);for(let K=0;K<E.length;K++){const ot=y[K];ot!==null&&(y[K]=null,E[K].disconnect(ot))}R=null,z=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,A=null,oe.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",H),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(D),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,at=null,Ut=null;m.depth&&(Ut=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=m.stencil?Dr:mr,at=m.stencil?Lr:Us);const Qt={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Qt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new ei(d.textureWidth,d.textureHeight,{format:$n,type:ki,depthTexture:new n0(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const wt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new ei(f.framebufferWidth,f.framebufferHeight,{format:$n,type:ki,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),oe.setContext(s),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(K){for(let ot=0;ot<K.removed.length;ot++){const wt=K.removed[ot],at=y.indexOf(wt);at>=0&&(y[at]=null,E[at].disconnect(wt))}for(let ot=0;ot<K.added.length;ot++){const wt=K.added[ot];let at=y.indexOf(wt);if(at===-1){for(let Qt=0;Qt<E.length;Qt++)if(Qt>=y.length){y.push(wt),at=Qt;break}else if(y[Qt]===null){y[Qt]=wt,at=Qt;break}if(at===-1)break}const Ut=E[at];Ut&&Ut.connect(wt)}}const V=new P,$=new P;function W(K,ot,wt){V.setFromMatrixPosition(ot.matrixWorld),$.setFromMatrixPosition(wt.matrixWorld);const at=V.distanceTo($),Ut=ot.projectionMatrix.elements,Qt=wt.projectionMatrix.elements,Dt=Ut[14]/(Ut[10]-1),se=Ut[14]/(Ut[10]+1),tt=(Ut[9]+1)/Ut[5],Q=(Ut[9]-1)/Ut[5],T=(Ut[8]-1)/Ut[0],Pt=(Qt[8]+1)/Qt[0],et=Dt*T,xt=Dt*Pt,rt=at/(-T+Pt),Bt=rt*-T;if(ot.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Bt),K.translateZ(rt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ut[10]===-1)K.projectionMatrix.copy(ot.projectionMatrix),K.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const pt=Dt+rt,b=se+rt,v=et-Bt,O=xt+(at-Bt),Y=tt*se/b*pt,J=Q*se/b*pt;K.projectionMatrix.makePerspective(v,O,Y,J,pt,b),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function lt(K,ot){ot===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ot.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ot=K.near,wt=K.far;_.texture!==null&&(_.depthNear>0&&(ot=_.depthNear),_.depthFar>0&&(wt=_.depthFar)),x.near=L.near=C.near=ot,x.far=L.far=C.far=wt,(R!==x.near||z!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,z=x.far),C.layers.mask=K.layers.mask|2,L.layers.mask=K.layers.mask|4,x.layers.mask=C.layers.mask|L.layers.mask;const at=K.parent,Ut=x.cameras;lt(x,at);for(let Qt=0;Qt<Ut.length;Qt++)lt(Ut[Qt],at);Ut.length===2?W(x,C,L):x.projectionMatrix.copy(C.projectionMatrix),ft(K,x,at)};function ft(K,ot,wt){wt===null?K.matrix.copy(ot.matrixWorld):(K.matrix.copy(wt.matrixWorld),K.matrix.invert(),K.matrix.multiply(ot.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ot.projectionMatrix),K.projectionMatrixInverse.copy(ot.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Co*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let Tt=null;function Ht(K,ot){if(h=ot.getViewerPose(c||o),g=ot,h!==null){const wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(A,f.framebuffer),t.setRenderTarget(A));let at=!1;wt.length!==x.cameras.length&&(x.cameras.length=0,at=!0);for(let Dt=0;Dt<wt.length;Dt++){const se=wt[Dt];let tt=null;if(f!==null)tt=f.getViewport(se);else{const T=u.getViewSubImage(d,se);tt=T.viewport,Dt===0&&(t.setRenderTargetTextures(A,T.colorTexture,d.ignoreDepthValues?void 0:T.depthStencilTexture),t.setRenderTarget(A))}let Q=S[Dt];Q===void 0&&(Q=new Tn,Q.layers.enable(Dt),Q.viewport=new pe,S[Dt]=Q),Q.matrix.fromArray(se.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(se.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(tt.x,tt.y,tt.width,tt.height),Dt===0&&(x.matrix.copy(Q.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),at===!0&&x.cameras.push(Q)}const Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const Dt=u.getDepthInformation(wt[0]);Dt&&Dt.isValid&&Dt.texture&&_.init(t,Dt,s.renderState)}}for(let wt=0;wt<E.length;wt++){const at=y[wt],Ut=E[wt];at!==null&&Ut!==void 0&&Ut.update(at,ot,c||o)}Tt&&Tt(K,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),g=null}const oe=new f0;oe.setAnimationLoop(Ht),this.setAnimationLoop=function(K){Tt=K},this.dispose=function(){}}}const fs=new ni,uS=new ge;function dS(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Jg(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,A,E,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,A,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===_n&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===_n&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const A=t.get(p),E=A.envMap,y=A.envMapRotation;E&&(m.envMap.value=E,fs.copy(y),fs.x*=-1,fs.y*=-1,fs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),m.envMapRotation.value.setFromMatrix4(uS.makeRotationFromEuler(fs)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,A,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*A,m.scale.value=E*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,A){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const A=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function fS(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,E){const y=E.program;i.uniformBlockBinding(A,y)}function c(A,E){let y=s[A.id];y===void 0&&(g(A),y=h(A),s[A.id]=y,A.addEventListener("dispose",m));const D=E.program;i.updateUBOMapping(A,D);const w=t.render.frame;r[A.id]!==w&&(d(A),r[A.id]=w)}function h(A){const E=u();A.__bindingPointIndex=E;const y=n.createBuffer(),D=A.__size,w=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,D,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,y),y}function u(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){const E=s[A.id],y=A.uniforms,D=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let w=0,C=y.length;w<C;w++){const L=Array.isArray(y[w])?y[w]:[y[w]];for(let S=0,x=L.length;S<x;S++){const R=L[S];if(f(R,w,S,D)===!0){const z=R.__offset,F=Array.isArray(R.value)?R.value:[R.value];let H=0;for(let q=0;q<F.length;q++){const V=F[q],$=_(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,z+H,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,H),H+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(A,E,y,D){const w=A.value,C=E+"_"+y;if(D[C]===void 0)return typeof w=="number"||typeof w=="boolean"?D[C]=w:D[C]=w.clone(),!0;{const L=D[C];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return D[C]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(A){const E=A.uniforms;let y=0;const D=16;for(let C=0,L=E.length;C<L;C++){const S=Array.isArray(E[C])?E[C]:[E[C]];for(let x=0,R=S.length;x<R;x++){const z=S[x],F=Array.isArray(z.value)?z.value:[z.value];for(let H=0,q=F.length;H<q;H++){const V=F[H],$=_(V),W=y%D,lt=W%$.boundary,ft=W+lt;y+=lt,ft!==0&&D-ft<$.storage&&(y+=D-ft),z.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=$.storage}}}const w=y%D;return w>0&&(y+=D-w),A.__size=y,A.__cache={},this}function _(A){const E={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(E.boundary=4,E.storage=4):A.isVector2?(E.boundary=8,E.storage=8):A.isVector3||A.isColor?(E.boundary=16,E.storage=12):A.isVector4?(E.boundary=16,E.storage=16):A.isMatrix3?(E.boundary=48,E.storage=48):A.isMatrix4?(E.boundary=64,E.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),E}function m(A){const E=A.target;E.removeEventListener("dispose",m);const y=o.indexOf(E.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(const A in s)n.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class pS{constructor(t={}){const{canvas:e=hv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const A=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this.toneMapping=ts,this.toneMappingExposure=1;const y=this;let D=!1,w=0,C=0,L=null,S=-1,x=null;const R=new pe,z=new pe;let F=null;const H=new _t(0);let q=0,V=e.width,$=e.height,W=1,lt=null,ft=null;const Tt=new pe(0,0,V,$),Ht=new pe(0,0,V,$);let oe=!1;const K=new ku;let ot=!1,wt=!1;this.transmissionResolutionScale=1;const at=new ge,Ut=new ge,Qt=new P,Dt=new pe,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function Q(){return L===null?W:1}let T=i;function Pt(M,U){return e.getContext(M,U)}try{const M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Tu}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),T===null){const U="webgl2";if(T=Pt(U,M),T===null)throw Pt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let et,xt,rt,Bt,pt,b,v,O,Y,J,j,At,ht,vt,Kt,st,St,kt,zt,Et,Zt,qt,_e,I;function ut(){et=new bM(T),et.init(),qt=new oS(T,et),xt=new _M(T,et,t,qt),rt=new sS(T,et),xt.reverseDepthBuffer&&d&&rt.buffers.depth.setReversed(!0),Bt=new AM(T),pt=new X3,b=new rS(T,et,rt,pt,xt,qt,Bt),v=new xM(y),O=new EM(y),Y=new I2(T),_e=new mM(T,Y),J=new TM(T,Y,Bt,_e),j=new RM(T,J,Y,Bt),zt=new CM(T,xt,b),st=new vM(pt),At=new W3(y,v,O,et,xt,_e,st),ht=new dS(y,pt),vt=new Y3,Kt=new Q3(et),kt=new pM(y,v,O,rt,j,f,l),St=new nS(y,j,xt),I=new fS(T,Bt,xt,rt),Et=new gM(T,et,Bt),Zt=new wM(T,et,Bt),Bt.programs=At.programs,y.capabilities=xt,y.extensions=et,y.properties=pt,y.renderLists=vt,y.shadowMap=St,y.state=rt,y.info=Bt}ut();const X=new hS(y,T);this.xr=X,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const M=et.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=et.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(M){M!==void 0&&(W=M,this.setSize(V,$,!1))},this.getSize=function(M){return M.set(V,$)},this.setSize=function(M,U,k=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=M,$=U,e.width=Math.floor(M*W),e.height=Math.floor(U*W),k===!0&&(e.style.width=M+"px",e.style.height=U+"px"),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(V*W,$*W).floor()},this.setDrawingBufferSize=function(M,U,k){V=M,$=U,W=k,e.width=Math.floor(M*k),e.height=Math.floor(U*k),this.setViewport(0,0,M,U)},this.getCurrentViewport=function(M){return M.copy(R)},this.getViewport=function(M){return M.copy(Tt)},this.setViewport=function(M,U,k,G){M.isVector4?Tt.set(M.x,M.y,M.z,M.w):Tt.set(M,U,k,G),rt.viewport(R.copy(Tt).multiplyScalar(W).round())},this.getScissor=function(M){return M.copy(Ht)},this.setScissor=function(M,U,k,G){M.isVector4?Ht.set(M.x,M.y,M.z,M.w):Ht.set(M,U,k,G),rt.scissor(z.copy(Ht).multiplyScalar(W).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(M){rt.setScissorTest(oe=M)},this.setOpaqueSort=function(M){lt=M},this.setTransparentSort=function(M){ft=M},this.getClearColor=function(M){return M.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,k=!0){let G=0;if(M){let N=!1;if(L!==null){const it=L.texture.format;N=it===Du||it===Lu||it===Pu}if(N){const it=L.texture.type,dt=it===ki||it===Us||it===Ao||it===Lr||it===Cu||it===Ru,yt=kt.getClearColor(),bt=kt.getClearAlpha(),Gt=yt.r,Vt=yt.g,Nt=yt.b;dt?(g[0]=Gt,g[1]=Vt,g[2]=Nt,g[3]=bt,T.clearBufferuiv(T.COLOR,0,g)):(_[0]=Gt,_[1]=Vt,_[2]=Nt,_[3]=bt,T.clearBufferiv(T.COLOR,0,_))}else G|=T.COLOR_BUFFER_BIT}U&&(G|=T.DEPTH_BUFFER_BIT),k&&(G|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),kt.dispose(),vt.dispose(),Kt.dispose(),pt.dispose(),v.dispose(),O.dispose(),j.dispose(),_e.dispose(),I.dispose(),At.dispose(),X.dispose(),X.removeEventListener("sessionstart",$u),X.removeEventListener("sessionend",Ju),rs.stop()};function Z(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const M=Bt.autoReset,U=St.enabled,k=St.autoUpdate,G=St.needsUpdate,N=St.type;ut(),Bt.autoReset=M,St.enabled=U,St.autoUpdate=k,St.needsUpdate=G,St.type=N}function mt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Wt(M){const U=M.target;U.removeEventListener("dispose",Wt),Re(U)}function Re(M){tn(M),pt.remove(M)}function tn(M){const U=pt.get(M).programs;U!==void 0&&(U.forEach(function(k){At.releaseProgram(k)}),M.isShaderMaterial&&At.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,k,G,N,it){U===null&&(U=se);const dt=N.isMesh&&N.matrixWorld.determinant()<0,yt=x0(M,U,k,G,N);rt.setMaterial(G,dt);let bt=k.index,Gt=1;if(G.wireframe===!0){if(bt=J.getWireframeAttribute(k),bt===void 0)return;Gt=2}const Vt=k.drawRange,Nt=k.attributes.position;let te=Vt.start*Gt,ae=(Vt.start+Vt.count)*Gt;it!==null&&(te=Math.max(te,it.start*Gt),ae=Math.min(ae,(it.start+it.count)*Gt)),bt!==null?(te=Math.max(te,0),ae=Math.min(ae,bt.count)):Nt!=null&&(te=Math.max(te,0),ae=Math.min(ae,Nt.count));const Ne=ae-te;if(Ne<0||Ne===1/0)return;_e.setup(N,G,yt,k,bt);let Pe,ne=Et;if(bt!==null&&(Pe=Y.get(bt),ne=Zt,ne.setIndex(Pe)),N.isMesh)G.wireframe===!0?(rt.setLineWidth(G.wireframeLinewidth*Q()),ne.setMode(T.LINES)):ne.setMode(T.TRIANGLES);else if(N.isLine){let Ft=G.linewidth;Ft===void 0&&(Ft=1),rt.setLineWidth(Ft*Q()),N.isLineSegments?ne.setMode(T.LINES):N.isLineLoop?ne.setMode(T.LINE_LOOP):ne.setMode(T.LINE_STRIP)}else N.isPoints?ne.setMode(T.POINTS):N.isSprite&&ne.setMode(T.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)gs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ne.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ne.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ft=N._multiDrawStarts,Je=N._multiDrawCounts,le=N._multiDrawCount,Xn=bt?Y.get(bt).bytesPerElement:1,Gs=pt.get(G).currentProgram.getUniforms();for(let xn=0;xn<le;xn++)Gs.setValue(T,"_gl_DrawID",xn),ne.render(Ft[xn]/Xn,Je[xn])}else if(N.isInstancedMesh)ne.renderInstances(te,Ne,N.count);else if(k.isInstancedBufferGeometry){const Ft=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Je=Math.min(k.instanceCount,Ft);ne.renderInstances(te,Ne,Je)}else ne.render(te,Ne)};function he(M,U,k){M.transparent===!0&&M.side===kn&&M.forceSinglePass===!1?(M.side=_n,M.needsUpdate=!0,qo(M,U,k),M.side=is,M.needsUpdate=!0,qo(M,U,k),M.side=kn):qo(M,U,k)}this.compile=function(M,U,k=null){k===null&&(k=M),p=Kt.get(k),p.init(U),E.push(p),k.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),M!==k&&M.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const G=new Set;return M.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const it=N.material;if(it)if(Array.isArray(it))for(let dt=0;dt<it.length;dt++){const yt=it[dt];he(yt,k,N),G.add(yt)}else he(it,k,N),G.add(it)}),p=E.pop(),G},this.compileAsync=function(M,U,k=null){const G=this.compile(M,U,k);return new Promise(N=>{function it(){if(G.forEach(function(dt){pt.get(dt).currentProgram.isReady()&&G.delete(dt)}),G.size===0){N(M);return}setTimeout(it,10)}et.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let Wn=null;function Mi(M){Wn&&Wn(M)}function $u(){rs.stop()}function Ju(){rs.start()}const rs=new f0;rs.setAnimationLoop(Mi),typeof self<"u"&&rs.setContext(self),this.setAnimationLoop=function(M){Wn=M,X.setAnimationLoop(M),M===null?rs.stop():rs.start()},X.addEventListener("sessionstart",$u),X.addEventListener("sessionend",Ju),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,U,L),p=Kt.get(M,E.length),p.init(U),E.push(p),Ut.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),K.setFromProjectionMatrix(Ut),wt=this.localClippingEnabled,ot=st.init(this.clippingPlanes,wt),m=vt.get(M,A.length),m.init(),A.push(m),X.enabled===!0&&X.isPresenting===!0){const it=y.xr.getDepthSensingMesh();it!==null&&Cl(it,U,-1/0,y.sortObjects)}Cl(M,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(lt,ft),tt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,tt&&kt.addToRenderList(m,M),this.info.render.frame++,ot===!0&&st.beginShadows();const k=p.state.shadowsArray;St.render(k,M,U),ot===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){const it=U.cameras;if(N.length>0)for(let dt=0,yt=it.length;dt<yt;dt++){const bt=it[dt];td(G,N,M,bt)}tt&&kt.render(M);for(let dt=0,yt=it.length;dt<yt;dt++){const bt=it[dt];Qu(m,M,bt,bt.viewport)}}else N.length>0&&td(G,N,M,U),tt&&kt.render(M),Qu(m,M,U);L!==null&&C===0&&(b.updateMultisampleRenderTarget(L),b.updateRenderTargetMipmap(L)),M.isScene===!0&&M.onAfterRender(y,M,U),_e.resetDefaultState(),S=-1,x=null,E.pop(),E.length>0?(p=E[E.length-1],ot===!0&&st.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function Cl(M,U,k,G){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)k=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||K.intersectsSprite(M)){G&&Dt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ut);const dt=j.update(M),yt=M.material;yt.visible&&m.push(M,dt,yt,k,Dt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||K.intersectsObject(M))){const dt=j.update(M),yt=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Dt.copy(M.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Dt.copy(dt.boundingSphere.center)),Dt.applyMatrix4(M.matrixWorld).applyMatrix4(Ut)),Array.isArray(yt)){const bt=dt.groups;for(let Gt=0,Vt=bt.length;Gt<Vt;Gt++){const Nt=bt[Gt],te=yt[Nt.materialIndex];te&&te.visible&&m.push(M,dt,te,k,Dt.z,Nt)}}else yt.visible&&m.push(M,dt,yt,k,Dt.z,null)}}const it=M.children;for(let dt=0,yt=it.length;dt<yt;dt++)Cl(it[dt],U,k,G)}function Qu(M,U,k,G){const N=M.opaque,it=M.transmissive,dt=M.transparent;p.setupLightsView(k),ot===!0&&st.setGlobalState(y.clippingPlanes,k),G&&rt.viewport(R.copy(G)),N.length>0&&Xo(N,U,k),it.length>0&&Xo(it,U,k),dt.length>0&&Xo(dt,U,k),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function td(M,U,k,G){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new ei(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Ii:ki,minFilter:bs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const it=p.state.transmissionRenderTarget[G.id],dt=G.viewport||R;it.setSize(dt.z*y.transmissionResolutionScale,dt.w*y.transmissionResolutionScale);const yt=y.getRenderTarget();y.setRenderTarget(it),y.getClearColor(H),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),tt&&kt.render(k);const bt=y.toneMapping;y.toneMapping=ts;const Gt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),ot===!0&&st.setGlobalState(y.clippingPlanes,G),Xo(M,k,G),b.updateMultisampleRenderTarget(it),b.updateRenderTargetMipmap(it),et.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Nt=0,te=U.length;Nt<te;Nt++){const ae=U[Nt],Ne=ae.object,Pe=ae.geometry,ne=ae.material,Ft=ae.group;if(ne.side===kn&&Ne.layers.test(G.layers)){const Je=ne.side;ne.side=_n,ne.needsUpdate=!0,ed(Ne,k,G,Pe,ne,Ft),ne.side=Je,ne.needsUpdate=!0,Vt=!0}}Vt===!0&&(b.updateMultisampleRenderTarget(it),b.updateRenderTargetMipmap(it))}y.setRenderTarget(yt),y.setClearColor(H,q),Gt!==void 0&&(G.viewport=Gt),y.toneMapping=bt}function Xo(M,U,k){const G=U.isScene===!0?U.overrideMaterial:null;for(let N=0,it=M.length;N<it;N++){const dt=M[N],yt=dt.object,bt=dt.geometry,Gt=G===null?dt.material:G,Vt=dt.group;yt.layers.test(k.layers)&&ed(yt,U,k,bt,Gt,Vt)}}function ed(M,U,k,G,N,it){M.onBeforeRender(y,U,k,G,N,it),M.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),N.onBeforeRender(y,U,k,G,M,it),N.transparent===!0&&N.side===kn&&N.forceSinglePass===!1?(N.side=_n,N.needsUpdate=!0,y.renderBufferDirect(k,U,G,N,M,it),N.side=is,N.needsUpdate=!0,y.renderBufferDirect(k,U,G,N,M,it),N.side=kn):y.renderBufferDirect(k,U,G,N,M,it),M.onAfterRender(y,U,k,G,N,it)}function qo(M,U,k){U.isScene!==!0&&(U=se);const G=pt.get(M),N=p.state.lights,it=p.state.shadowsArray,dt=N.state.version,yt=At.getParameters(M,N.state,it,U,k),bt=At.getProgramCacheKey(yt);let Gt=G.programs;G.environment=M.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(M.isMeshStandardMaterial?O:v).get(M.envMap||G.environment),G.envMapRotation=G.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,Gt===void 0&&(M.addEventListener("dispose",Wt),Gt=new Map,G.programs=Gt);let Vt=Gt.get(bt);if(Vt!==void 0){if(G.currentProgram===Vt&&G.lightsStateVersion===dt)return id(M,yt),Vt}else yt.uniforms=At.getUniforms(M),M.onBeforeCompile(yt,y),Vt=At.acquireProgram(yt,bt),Gt.set(bt,Vt),G.uniforms=yt.uniforms;const Nt=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Nt.clippingPlanes=st.uniform),id(M,yt),G.needsLights=M0(M),G.lightsStateVersion=dt,G.needsLights&&(Nt.ambientLightColor.value=N.state.ambient,Nt.lightProbe.value=N.state.probe,Nt.directionalLights.value=N.state.directional,Nt.directionalLightShadows.value=N.state.directionalShadow,Nt.spotLights.value=N.state.spot,Nt.spotLightShadows.value=N.state.spotShadow,Nt.rectAreaLights.value=N.state.rectArea,Nt.ltc_1.value=N.state.rectAreaLTC1,Nt.ltc_2.value=N.state.rectAreaLTC2,Nt.pointLights.value=N.state.point,Nt.pointLightShadows.value=N.state.pointShadow,Nt.hemisphereLights.value=N.state.hemi,Nt.directionalShadowMap.value=N.state.directionalShadowMap,Nt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Nt.spotShadowMap.value=N.state.spotShadowMap,Nt.spotLightMatrix.value=N.state.spotLightMatrix,Nt.spotLightMap.value=N.state.spotLightMap,Nt.pointShadowMap.value=N.state.pointShadowMap,Nt.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=Vt,G.uniformsList=null,Vt}function nd(M){if(M.uniformsList===null){const U=M.currentProgram.getUniforms();M.uniformsList=za.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function id(M,U){const k=pt.get(M);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function x0(M,U,k,G,N){U.isScene!==!0&&(U=se),b.resetTextureUnits();const it=U.fog,dt=G.isMeshStandardMaterial?U.environment:null,yt=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ir,bt=(G.isMeshStandardMaterial?O:v).get(G.envMap||dt),Gt=G.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Vt=!!k.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Nt=!!k.morphAttributes.position,te=!!k.morphAttributes.normal,ae=!!k.morphAttributes.color;let Ne=ts;G.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ne=y.toneMapping);const Pe=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ne=Pe!==void 0?Pe.length:0,Ft=pt.get(G),Je=p.state.lights;if(ot===!0&&(wt===!0||M!==x)){const hn=M===x&&G.id===S;st.setState(G,M,hn)}let le=!1;G.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Je.state.version||Ft.outputColorSpace!==yt||N.isBatchedMesh&&Ft.batching===!1||!N.isBatchedMesh&&Ft.batching===!0||N.isBatchedMesh&&Ft.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ft.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ft.instancing===!1||!N.isInstancedMesh&&Ft.instancing===!0||N.isSkinnedMesh&&Ft.skinning===!1||!N.isSkinnedMesh&&Ft.skinning===!0||N.isInstancedMesh&&Ft.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ft.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ft.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ft.instancingMorph===!1&&N.morphTexture!==null||Ft.envMap!==bt||G.fog===!0&&Ft.fog!==it||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==st.numPlanes||Ft.numIntersection!==st.numIntersection)||Ft.vertexAlphas!==Gt||Ft.vertexTangents!==Vt||Ft.morphTargets!==Nt||Ft.morphNormals!==te||Ft.morphColors!==ae||Ft.toneMapping!==Ne||Ft.morphTargetsCount!==ne)&&(le=!0):(le=!0,Ft.__version=G.version);let Xn=Ft.currentProgram;le===!0&&(Xn=qo(G,U,N));let Gs=!1,xn=!1,to=!1;const xe=Xn.getUniforms(),In=Ft.uniforms;if(rt.useProgram(Xn.program)&&(Gs=!0,xn=!0,to=!0),G.id!==S&&(S=G.id,xn=!0),Gs||x!==M){rt.buffers.depth.getReversed()?(at.copy(M.projectionMatrix),dv(at),fv(at),xe.setValue(T,"projectionMatrix",at)):xe.setValue(T,"projectionMatrix",M.projectionMatrix),xe.setValue(T,"viewMatrix",M.matrixWorldInverse);const mn=xe.map.cameraPosition;mn!==void 0&&mn.setValue(T,Qt.setFromMatrixPosition(M.matrixWorld)),xt.logarithmicDepthBuffer&&xe.setValue(T,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&xe.setValue(T,"isOrthographic",M.isOrthographicCamera===!0),x!==M&&(x=M,xn=!0,to=!0)}if(N.isSkinnedMesh){xe.setOptional(T,N,"bindMatrix"),xe.setOptional(T,N,"bindMatrixInverse");const hn=N.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),xe.setValue(T,"boneTexture",hn.boneTexture,b))}N.isBatchedMesh&&(xe.setOptional(T,N,"batchingTexture"),xe.setValue(T,"batchingTexture",N._matricesTexture,b),xe.setOptional(T,N,"batchingIdTexture"),xe.setValue(T,"batchingIdTexture",N._indirectTexture,b),xe.setOptional(T,N,"batchingColorTexture"),N._colorsTexture!==null&&xe.setValue(T,"batchingColorTexture",N._colorsTexture,b));const Un=k.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&zt.update(N,k,Xn),(xn||Ft.receiveShadow!==N.receiveShadow)&&(Ft.receiveShadow=N.receiveShadow,xe.setValue(T,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(In.envMap.value=bt,In.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(In.envMapIntensity.value=U.environmentIntensity),xn&&(xe.setValue(T,"toneMappingExposure",y.toneMappingExposure),Ft.needsLights&&y0(In,to),it&&G.fog===!0&&ht.refreshFogUniforms(In,it),ht.refreshMaterialUniforms(In,G,W,$,p.state.transmissionRenderTarget[M.id]),za.upload(T,nd(Ft),In,b)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(za.upload(T,nd(Ft),In,b),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&xe.setValue(T,"center",N.center),xe.setValue(T,"modelViewMatrix",N.modelViewMatrix),xe.setValue(T,"normalMatrix",N.normalMatrix),xe.setValue(T,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const hn=G.uniformsGroups;for(let mn=0,Rl=hn.length;mn<Rl;mn++){const os=hn[mn];I.update(os,Xn),I.bind(os,Xn)}}return Xn}function y0(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function M0(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(M,U,k){pt.get(M.texture).__webglTexture=U,pt.get(M.depthTexture).__webglTexture=k;const G=pt.get(M);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=k===void 0,G.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,U){const k=pt.get(M);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0};const S0=T.createFramebuffer();this.setRenderTarget=function(M,U=0,k=0){L=M,w=U,C=k;let G=!0,N=null,it=!1,dt=!1;if(M){const bt=pt.get(M);if(bt.__useDefaultFramebuffer!==void 0)rt.bindFramebuffer(T.FRAMEBUFFER,null),G=!1;else if(bt.__webglFramebuffer===void 0)b.setupRenderTarget(M);else if(bt.__hasExternalTextures)b.rebindTextures(M,pt.get(M.texture).__webglTexture,pt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Nt=M.depthTexture;if(bt.__boundDepthTexture!==Nt){if(Nt!==null&&pt.has(Nt)&&(M.width!==Nt.image.width||M.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(M)}}const Gt=M.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(dt=!0);const Vt=pt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Vt[U])?N=Vt[U][k]:N=Vt[U],it=!0):M.samples>0&&b.useMultisampledRTT(M)===!1?N=pt.get(M).__webglMultisampledFramebuffer:Array.isArray(Vt)?N=Vt[k]:N=Vt,R.copy(M.viewport),z.copy(M.scissor),F=M.scissorTest}else R.copy(Tt).multiplyScalar(W).floor(),z.copy(Ht).multiplyScalar(W).floor(),F=oe;if(k!==0&&(N=S0),rt.bindFramebuffer(T.FRAMEBUFFER,N)&&G&&rt.drawBuffers(M,N),rt.viewport(R),rt.scissor(z),rt.setScissorTest(F),it){const bt=pt.get(M.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+U,bt.__webglTexture,k)}else if(dt){const bt=pt.get(M.texture),Gt=U;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,bt.__webglTexture,k,Gt)}else if(M!==null&&k!==0){const bt=pt.get(M.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,bt.__webglTexture,k)}S=-1},this.readRenderTargetPixels=function(M,U,k,G,N,it,dt){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=pt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&dt!==void 0&&(yt=yt[dt]),yt){rt.bindFramebuffer(T.FRAMEBUFFER,yt);try{const bt=M.texture,Gt=bt.format,Vt=bt.type;if(!xt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-G&&k>=0&&k<=M.height-N&&T.readPixels(U,k,G,N,qt.convert(Gt),qt.convert(Vt),it)}finally{const bt=L!==null?pt.get(L).__webglFramebuffer:null;rt.bindFramebuffer(T.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(M,U,k,G,N,it,dt){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=pt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&dt!==void 0&&(yt=yt[dt]),yt){const bt=M.texture,Gt=bt.format,Vt=bt.type;if(!xt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=M.width-G&&k>=0&&k<=M.height-N){rt.bindFramebuffer(T.FRAMEBUFFER,yt);const Nt=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Nt),T.bufferData(T.PIXEL_PACK_BUFFER,it.byteLength,T.STREAM_READ),T.readPixels(U,k,G,N,qt.convert(Gt),qt.convert(Vt),0);const te=L!==null?pt.get(L).__webglFramebuffer:null;rt.bindFramebuffer(T.FRAMEBUFFER,te);const ae=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await uv(T,ae,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Nt),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,it),T.deleteBuffer(Nt),T.deleteSync(ae),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,U=null,k=0){M.isTexture!==!0&&(gs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,M=arguments[1]);const G=Math.pow(2,-k),N=Math.floor(M.image.width*G),it=Math.floor(M.image.height*G),dt=U!==null?U.x:0,yt=U!==null?U.y:0;b.setTexture2D(M,0),T.copyTexSubImage2D(T.TEXTURE_2D,k,0,0,dt,yt,N,it),rt.unbindTexture()};const E0=T.createFramebuffer(),b0=T.createFramebuffer();this.copyTextureToTexture=function(M,U,k=null,G=null,N=0,it=null){M.isTexture!==!0&&(gs("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,M=arguments[1],U=arguments[2],it=arguments[3]||0,k=null),it===null&&(N!==0?(gs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=N,N=0):it=0);let dt,yt,bt,Gt,Vt,Nt,te,ae,Ne;const Pe=M.isCompressedTexture?M.mipmaps[it]:M.image;if(k!==null)dt=k.max.x-k.min.x,yt=k.max.y-k.min.y,bt=k.isBox3?k.max.z-k.min.z:1,Gt=k.min.x,Vt=k.min.y,Nt=k.isBox3?k.min.z:0;else{const Un=Math.pow(2,-N);dt=Math.floor(Pe.width*Un),yt=Math.floor(Pe.height*Un),M.isDataArrayTexture?bt=Pe.depth:M.isData3DTexture?bt=Math.floor(Pe.depth*Un):bt=1,Gt=0,Vt=0,Nt=0}G!==null?(te=G.x,ae=G.y,Ne=G.z):(te=0,ae=0,Ne=0);const ne=qt.convert(U.format),Ft=qt.convert(U.type);let Je;U.isData3DTexture?(b.setTexture3D(U,0),Je=T.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(b.setTexture2DArray(U,0),Je=T.TEXTURE_2D_ARRAY):(b.setTexture2D(U,0),Je=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,U.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,U.unpackAlignment);const le=T.getParameter(T.UNPACK_ROW_LENGTH),Xn=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Gs=T.getParameter(T.UNPACK_SKIP_PIXELS),xn=T.getParameter(T.UNPACK_SKIP_ROWS),to=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,Pe.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Pe.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Gt),T.pixelStorei(T.UNPACK_SKIP_ROWS,Vt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Nt);const xe=M.isDataArrayTexture||M.isData3DTexture,In=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){const Un=pt.get(M),hn=pt.get(U),mn=pt.get(Un.__renderTarget),Rl=pt.get(hn.__renderTarget);rt.bindFramebuffer(T.READ_FRAMEBUFFER,mn.__webglFramebuffer),rt.bindFramebuffer(T.DRAW_FRAMEBUFFER,Rl.__webglFramebuffer);for(let os=0;os<bt;os++)xe&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,pt.get(M).__webglTexture,N,Nt+os),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,pt.get(U).__webglTexture,it,Ne+os)),T.blitFramebuffer(Gt,Vt,dt,yt,te,ae,dt,yt,T.DEPTH_BUFFER_BIT,T.NEAREST);rt.bindFramebuffer(T.READ_FRAMEBUFFER,null),rt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(N!==0||M.isRenderTargetTexture||pt.has(M)){const Un=pt.get(M),hn=pt.get(U);rt.bindFramebuffer(T.READ_FRAMEBUFFER,E0),rt.bindFramebuffer(T.DRAW_FRAMEBUFFER,b0);for(let mn=0;mn<bt;mn++)xe?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Un.__webglTexture,N,Nt+mn):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Un.__webglTexture,N),In?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,hn.__webglTexture,it,Ne+mn):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,hn.__webglTexture,it),N!==0?T.blitFramebuffer(Gt,Vt,dt,yt,te,ae,dt,yt,T.COLOR_BUFFER_BIT,T.NEAREST):In?T.copyTexSubImage3D(Je,it,te,ae,Ne+mn,Gt,Vt,dt,yt):T.copyTexSubImage2D(Je,it,te,ae,Gt,Vt,dt,yt);rt.bindFramebuffer(T.READ_FRAMEBUFFER,null),rt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else In?M.isDataTexture||M.isData3DTexture?T.texSubImage3D(Je,it,te,ae,Ne,dt,yt,bt,ne,Ft,Pe.data):U.isCompressedArrayTexture?T.compressedTexSubImage3D(Je,it,te,ae,Ne,dt,yt,bt,ne,Pe.data):T.texSubImage3D(Je,it,te,ae,Ne,dt,yt,bt,ne,Ft,Pe):M.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,it,te,ae,dt,yt,ne,Ft,Pe.data):M.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,it,te,ae,Pe.width,Pe.height,ne,Pe.data):T.texSubImage2D(T.TEXTURE_2D,it,te,ae,dt,yt,ne,Ft,Pe);T.pixelStorei(T.UNPACK_ROW_LENGTH,le),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Xn),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Gs),T.pixelStorei(T.UNPACK_SKIP_ROWS,xn),T.pixelStorei(T.UNPACK_SKIP_IMAGES,to),it===0&&U.generateMipmaps&&T.generateMipmap(Je),rt.unbindTexture()},this.copyTextureToTexture3D=function(M,U,k=null,G=null,N=0){return M.isTexture!==!0&&(gs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,G=arguments[1]||null,M=arguments[2],U=arguments[3],N=arguments[4]||0),gs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,U,k,G,N)},this.initRenderTarget=function(M){pt.get(M).__webglFramebuffer===void 0&&b.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?b.setTextureCube(M,0):M.isData3DTexture?b.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?b.setTexture2DArray(M,0):b.setTexture2D(M,0),rt.unbindTexture()},this.resetState=function(){w=0,C=0,L=null,rt.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}const v0={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Qr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const mS=new ju(-1,1,1,-1,0,1);class gS extends Ue{constructor(){super(),this.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ce([0,2,0,0,2,0],2))}}const _S=new gS;class Zu{constructor(t){this._mesh=new ce(_S,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,mS)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class vS extends Qr{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof on?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Po.clone(t.uniforms),this.material=new on({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Zu(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Sp extends Qr{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class xS extends Qr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class yS{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new nt);this._width=i.width,this._height=i.height,e=new ei(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ii}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vS(v0),this.copyPass.material.blending=Li,this.clock=new d0}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Sp!==void 0&&(o instanceof Sp?i=!0:o instanceof xS&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class MS extends Qr{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new _t}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const SS={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _t(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Nr extends Qr{constructor(t,e,i,s){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new nt(t.x,t.y):new nt(256,256),this.clearColor=new _t(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ei(r,o,{type:Ii}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new ei(r,o,{type:Ii});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new ei(r,o,{type:Ii});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=SS;this.highPassUniforms=Po.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new on({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new nt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=v0;this.copyUniforms=Po.clone(h.uniforms),this.blendMaterial=new on({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Di,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new _t,this.oldClearAlpha=1,this.basic=new Zr,this.fsQuad=new Zu(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new nt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Nr.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Nr.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new on({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new nt(.5,.5)},direction:{value:new nt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new on({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Nr.BlurDirectionX=new nt(1,0);Nr.BlurDirectionY=new nt(0,1);const ES={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class bS extends Qr{constructor(){super();const t=ES;this.uniforms=Po.clone(t.uniforms),this.material=new x2({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Zu(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},$t.getTransfer(this._outputColorSpace)===ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Cg?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Rg?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Pg?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===wu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Dg?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ig?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Lg&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function $a(){const n=document.createElement("canvas");n.width=128,n.height=128;const t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,62);e.addColorStop(0,"rgba(255, 255, 255, 1)"),e.addColorStop(.28,"rgba(255, 252, 240, 0.85)"),e.addColorStop(.62,"rgba(230, 248, 242, 0.28)"),e.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const i=new $r(n);return i.colorSpace=Be,i}function TS(){const n=document.createElement("canvas");n.width=256,n.height=256;const t=n.getContext("2d"),e=128,i=128,s=t.createRadialGradient(e,i,0,e,i,120);s.addColorStop(0,"rgba(255, 248, 220, 1)"),s.addColorStop(.18,"rgba(255, 222, 130, 0.8)"),s.addColorStop(.45,"rgba(240, 185, 80, 0.25)"),s.addColorStop(1,"rgba(240, 185, 80, 0)"),t.fillStyle=s,t.fillRect(0,0,256,256),t.save(),t.translate(e,i);for(let o=0;o<2;o++){t.rotate(Math.PI/2);const a=t.createLinearGradient(-120,0,120,0);a.addColorStop(0,"rgba(255, 244, 200, 0)"),a.addColorStop(.5,"rgba(255, 248, 225, 0.92)"),a.addColorStop(1,"rgba(255, 244, 200, 0)"),t.fillStyle=a,t.beginPath(),t.ellipse(0,0,118,4.5,0,0,Math.PI*2),t.fill()}t.restore();const r=new $r(n);return r.colorSpace=Be,r}function Ep(n){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),i=128,s=128;e.clearRect(0,0,256,256),e.save(),e.translate(i,s),e.strokeStyle="rgba(240, 248, 255, 0.92)",e.lineCap="round",e.shadowColor="rgba(215, 245, 255, 0.65)",e.shadowBlur=8;for(let o=0;o<n;o++){e.save(),e.rotate(o*Math.PI*2/n),e.lineWidth=3.2,e.beginPath(),e.moveTo(0,0),e.lineTo(0,-96),e.stroke(),e.lineWidth=2.4;for(const[a,l]of[[-42,22],[-68,26],[-84,14]])e.beginPath(),e.moveTo(0,a),e.lineTo(-l*.72,a-l*.72),e.moveTo(0,a),e.lineTo(l*.72,a-l*.72),e.stroke();e.restore()}e.lineWidth=2.2,e.beginPath(),e.arc(0,0,12,0,Math.PI*2),e.stroke(),e.restore();const r=new $r(t);return r.colorSpace=Be,r}function wS(n){const t=document.createElement("canvas");t.width=512,t.height=160;const e=t.getContext("2d");e.clearRect(0,0,512,160),e.font='500 56px "Cormorant Garamond", "Playfair Display", Georgia, serif',e.textAlign="center",e.textBaseline="middle",e.shadowColor="rgba(245, 212, 130, 0.55)",e.shadowBlur=18,e.fillStyle="rgba(247, 232, 190, 0.95)",e.fillText(n,256,80);const i=new $r(t);return i.colorSpace=Be,i}function AS(){const n=document.createElement("canvas");n.width=512,n.height=512;const t=n.getContext("2d"),e=t.createRadialGradient(256,256,10,256,256,250);e.addColorStop(0,"rgba(245, 200, 110, 0.34)"),e.addColorStop(.35,"rgba(42, 118, 95, 0.22)"),e.addColorStop(.7,"rgba(10, 48, 42, 0.08)"),e.addColorStop(1,"rgba(4, 17, 18, 0)"),t.fillStyle=e,t.fillRect(0,0,512,512);const i=new $r(n);return i.colorSpace=Be,i}function CS(){const n=document.createElement("canvas");n.width=1024,n.height=1024;const t=n.getContext("2d"),e=t.createRadialGradient(512,490,20,512,490,620);e.addColorStop(0,"#184d44"),e.addColorStop(.42,"#103733"),e.addColorStop(.76,"#082020"),e.addColorStop(1,"#041112"),t.fillStyle=e,t.fillRect(0,0,1024,1024);const i=t.createRadialGradient(512,470,0,512,470,420);i.addColorStop(0,"rgba(255, 210, 118, 0.16)"),i.addColorStop(1,"rgba(255, 210, 118, 0)"),t.fillStyle=i,t.fillRect(0,0,1024,1024);const s=new $r(n);return s.colorSpace=Be,s}const ps=5600,ms=440,RS=`
  attribute vec3 aTarget;
  attribute float aSize;
  attribute float aSeed;
  attribute float aRole; // 0 = core tree, 1 = galaxy stardust disperser

  uniform float uExpansion;
  uniform float uTime;
  uniform float uDim;
  uniform float uPixelRatio;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float disperse = mix(0.14, 1.0, aRole);
    float e = clamp(uExpansion, 0.0, 1.0);

    vec3 pos = mix(position, aTarget, e * disperse);
    // Gentle organic breathing
    float wave = sin(uTime * 1.4 + aSeed * 12.0) * 0.035;
    pos.y += wave * (0.4 + e * 0.6);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float sizeScale = mix(1.0, mix(0.88, 1.15, aRole), e);
    gl_PointSize = aSize * sizeScale * uPixelRatio * (340.0 / max(-mvPosition.z, 1.0));

    vColor = color;
    float baseAlpha = mix(0.92, mix(0.68, 0.84, aRole), e);
    vAlpha = baseAlpha * uDim;
  }
`,PS=`
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    if (dist > 0.5) discard;
    float soft = smoothstep(0.5, 0.08, dist);
    gl_FragColor = vec4(vColor, soft * vAlpha);
  }
`;function LS(){const n=new a0,t=5,e=.48,i=.2;for(let o=0;o<t*2;o++){const a=o%2===0?e:i,l=o*Math.PI/t+Math.PI/2,c=Math.cos(l)*a,h=Math.sin(l)*a;o===0?n.moveTo(c,h):n.lineTo(c,h)}n.closePath();const s=new Hu(n,{depth:.1,bevelEnabled:!0,bevelThickness:.055,bevelSize:.045,bevelSegments:3});s.center();const r=new zi({color:new _t("#ffe08c"),emissive:new _t("#ffbd4a"),emissiveIntensity:1.55,metalness:.72,roughness:.2});return new ce(s,r)}class DS{constructor(){B(this,"group",new pn);B(this,"foliageUniforms");B(this,"coreConeMat");B(this,"fairyGeo");B(this,"fairyCompact");B(this,"fairyGalaxy");B(this,"fairySizes");B(this,"fairyMat");B(this,"starGroup",new pn);B(this,"starFlare");const t=new Float32Array(ps*3),e=new Float32Array(ps*3),i=new Float32Array(ps*3),s=new Float32Array(ps),r=new Float32Array(ps),o=new Float32Array(ps),a=new _t("#0c4835"),l=new _t("#1d7a55"),c=new _t("#3b9c72"),h=new _t("#f0c878"),u=new _t;for(let w=0;w<ps;w++){const C=Math.pow(Math.random(),.78),L=-2.75+C*5.85,S=.84+.22*Math.sin(C*Math.PI*7),x=(1-C*.93)*2.28*S,R=.22+.78*Math.pow(Math.random(),.55),z=x*R,F=Math.random()*Math.PI*2,H=Math.cos(F)*z,q=Math.sin(F)*z,V=L-R*.14;t[w*3]=H,t[w*3+1]=V,t[w*3+2]=q;const $=w%3===0?1:0;if(o[w]=$,$>.5){const W=F+(Math.random()-.5)*2.2,lt=2.6+Math.random()*4.4,ft=(Math.random()-.45)*4.6;e[w*3]=Math.cos(W)*lt,e[w*3+1]=ft,e[w*3+2]=Math.sin(W)*lt}else e[w*3]=H*1.15,e[w*3+1]=V*1.04,e[w*3+2]=q*1.15;R>.88&&Math.random()<.26?u.copy(h):R>.65?u.lerpColors(l,c,Math.random()*.8):u.lerpColors(a,l,R),i[w*3]=u.r,i[w*3+1]=u.g,i[w*3+2]=u.b,s[w]=.08+Math.random()*.11,r[w]=Math.random()}const d=new Ue;d.setAttribute("position",new ve(t,3)),d.setAttribute("aTarget",new ve(e,3)),d.setAttribute("color",new ve(i,3)),d.setAttribute("aSize",new ve(s,1)),d.setAttribute("aSeed",new ve(r,1)),d.setAttribute("aRole",new ve(o,1)),this.foliageUniforms={uExpansion:{value:0},uTime:{value:0},uDim:{value:1},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}};const f=new on({uniforms:this.foliageUniforms,vertexShader:RS,fragmentShader:PS,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ps}),g=new Do(d,f);this.group.add(g),this.coreConeMat=new Zr({color:new _t("#0b3d2c"),transparent:!0,opacity:.26,depthWrite:!1,side:kn});const _=new ce(new Vu(2.05,5.65,32,1,!0),this.coreConeMat);_.position.y=.12,this.group.add(_),this.fairyCompact=new Float32Array(ms*3),this.fairyGalaxy=new Float32Array(ms*3);const m=new Float32Array(ms*3),p=new Float32Array(ms*3);this.fairySizes=new Float32Array(ms);const A=[new _t("#fff2c4"),new _t("#ffd074"),new _t("#ffb866"),new _t("#ff8c7a")];for(let w=0;w<ms;w++){const C=Math.pow(Math.random(),.85),L=-2.65+C*5.75,S=.88+.18*Math.sin(C*Math.PI*7),x=(1-C*.92)*2.34*S*(.78+Math.random()*.25),R=Math.random()*Math.PI*2,z=Math.cos(R)*x,F=Math.sin(R)*x;this.fairyCompact[w*3]=z,this.fairyCompact[w*3+1]=L,this.fairyCompact[w*3+2]=F,m[w*3]=z,m[w*3+1]=L,m[w*3+2]=F;const H=2+Math.random()*5.2,q=R+(Math.random()-.5)*1.8;this.fairyGalaxy[w*3]=Math.cos(q)*H,this.fairyGalaxy[w*3+1]=(Math.random()-.45)*4.8,this.fairyGalaxy[w*3+2]=Math.sin(q)*H;const V=A[w%A.length];p[w*3]=V.r,p[w*3+1]=V.g,p[w*3+2]=V.b,this.fairySizes[w]=Math.random()}this.fairyGeo=new Ue,this.fairyGeo.setAttribute("position",new ve(m,3)),this.fairyGeo.setAttribute("color",new ve(p,3)),this.fairyMat=new Lo({size:.22,map:$a(),vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1,blending:Di});const E=new Do(this.fairyGeo,this.fairyMat);this.group.add(E);const y=LS();this.starGroup.add(y),this.starGroup.position.set(0,3.38,0);const D=new El({map:TS(),color:new _t("#ffeab0"),transparent:!0,opacity:.9,blending:Di,depthWrite:!1});this.starFlare=new Bu(D),this.starFlare.scale.set(2.3,2.3,1),this.starGroup.add(this.starFlare),this.group.add(this.starGroup)}update(t,e,i){this.foliageUniforms.uExpansion.value=e,this.foliageUniforms.uTime.value=t,this.foliageUniforms.uDim.value=i,this.coreConeMat.opacity=.26*(1-e*.75)*i;const s=this.fairyGeo.getAttribute("position"),r=s.array;for(let a=0;a<ms;a++){const l=a*3,c=.03*Math.sin(t*2.2+this.fairySizes[a]*25);r[l]=Ze.lerp(this.fairyCompact[l],this.fairyGalaxy[l],e),r[l+1]=Ze.lerp(this.fairyCompact[l+1],this.fairyGalaxy[l+1],e)+c,r[l+2]=Ze.lerp(this.fairyCompact[l+2],this.fairyGalaxy[l+2],e)}s.needsUpdate=!0,this.fairyMat.opacity=(.78+.2*Math.sin(t*2.8))*i,this.starGroup.rotation.y=Math.sin(t*.8)*.22,this.starGroup.position.y=3.38+Math.sin(t*1.6)*.04;const o=2.15+Math.sin(t*3)*.22;this.starFlare.scale.set(o,o,1),this.starFlare.material.opacity=.88*i}}const ho=240;function IS(n){const t=(n+1)*2,e=new Float32Array(t*3),i=new Float32Array(t*3),s=new Float32Array(t*2),r=[];for(let a=0;a<=n;a++){const l=a/n;if(s[a*4]=l,s[a*4+1]=0,s[a*4+2]=l,s[a*4+3]=1,a<n){const c=a*2,h=c+1,u=c+2,d=c+3;r.push(c,h,u,h,d,u)}}const o=new Ue;return o.setAttribute("position",new ve(e,3)),o.setAttribute("normal",new ve(i,3)),o.setAttribute("uv",new ve(s,2)),o.setIndex(r),o}class US{constructor(){B(this,"group",new pn);B(this,"ribbons",[]);B(this,"beadGeo");B(this,"beadCompact");B(this,"beadGalaxy");B(this,"beadMat");const t=[{turns:4.5,phaseOffset:0,width:.24,galaxyRadius:4.55,tiltX:.24,tiltZ:-.18,galaxyY:.15,color:"#e5bc68",emissive:"#8f6420",emissiveIntensity:.28,metalness:.68,roughness:.26},{turns:4.2,phaseOffset:Math.PI,width:.2,galaxyRadius:5.45,tiltX:-.2,tiltZ:.22,galaxyY:-.1,color:"#c41e33",emissive:"#590814",emissiveIntensity:.25,metalness:.28,roughness:.4},{turns:3.6,phaseOffset:Math.PI*.55,width:.085,galaxyRadius:6.1,tiltX:.12,tiltZ:.3,galaxyY:.25,color:"#f5d996",emissive:"#b8862d",emissiveIntensity:.45,metalness:.75,roughness:.2}];for(const r of t){const o=IS(ho),a=new zi({color:new _t(r.color),emissive:new _t(r.emissive),emissiveIntensity:r.emissiveIntensity,metalness:r.metalness,roughness:r.roughness,side:kn,transparent:!0,opacity:.96}),l=new ce(o,a);this.group.add(l),this.ribbons.push({spec:r,geo:o,mat:a,mesh:l})}const e=260;this.beadCompact=new Float32Array(e*3),this.beadGalaxy=new Float32Array(e*3);const i=new Float32Array(e*3);for(let r=0;r<e;r++){const o=r/(e-1),a=o*Math.PI*2*4.5+.35,l=(1-o*.91)*2.42,c=-2.65+o*5.7;this.beadCompact[r*3]=Math.cos(a)*l,this.beadCompact[r*3+1]=c,this.beadCompact[r*3+2]=Math.sin(a)*l,i[r*3]=this.beadCompact[r*3],i[r*3+1]=c,i[r*3+2]=this.beadCompact[r*3+2];const h=o*Math.PI*2*2+.5,u=4.9+Math.sin(o*Math.PI*6)*.45,d=Math.cos(h)*u,f=Math.sin(h)*u,g=Math.sin(h*1.5)*.85;this.beadGalaxy[r*3]=d,this.beadGalaxy[r*3+1]=g,this.beadGalaxy[r*3+2]=f}this.beadGeo=new Ue,this.beadGeo.setAttribute("position",new ve(i,3)),this.beadMat=new Lo({size:.14,map:$a(),color:new _t("#ffe4a3"),transparent:!0,opacity:.92,depthWrite:!1,blending:Di});const s=new Do(this.beadGeo,this.beadMat);this.group.add(s),this.update(0,0,1)}update(t,e,i){const s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new ni,d=new Kr;for(const{spec:m,geo:p,mat:A}of this.ribbons){const E=p.getAttribute("position"),y=E.array;u.set(m.tiltX,t*.08,m.tiltZ),d.setFromEuler(u);const D=(w,C)=>{const L=w*Math.PI*2*m.turns+m.phaseOffset,S=(1-w*.92)*2.48,x=-2.72+w*5.82;s.set(Math.cos(L)*S,x,Math.sin(L)*S);const R=w*Math.PI*2*1.65+m.phaseOffset,z=m.galaxyRadius,F=m.galaxyRadius*.86;r.set(Math.cos(R)*z,Math.sin(R*2)*.28+m.galaxyY,Math.sin(R)*F),r.applyQuaternion(d),C.lerpVectors(s,r,e)};for(let w=0;w<=ho;w++){const C=w/ho,L=Math.min(1,C+1/ho);D(C,o),D(L,a),w<ho&&l.subVectors(a,o).normalize(),c.set(o.x,0,o.z),c.lengthSq()<1e-4&&c.set(1,0,0),c.normalize(),h.crossVectors(l,c).normalize();const S=m.width*.5*(1-C*.28*(1-e)),x=w*6;y[x]=o.x-h.x*S,y[x+1]=o.y-h.y*S,y[x+2]=o.z-h.z*S,y[x+3]=o.x+h.x*S,y[x+4]=o.y+h.y*S,y[x+5]=o.z+h.z*S}E.needsUpdate=!0,p.computeVertexNormals(),A.opacity=.95*i}const f=this.beadGeo.getAttribute("position"),g=f.array,_=g.length/3;for(let m=0;m<_;m++){const p=m*3;g[p]=Ze.lerp(this.beadCompact[p],this.beadGalaxy[p],e),g[p+1]=Ze.lerp(this.beadCompact[p+1],this.beadGalaxy[p+1],e),g[p+2]=Ze.lerp(this.beadCompact[p+2],this.beadGalaxy[p+2],e)}f.needsUpdate=!0,this.beadMat.opacity=.9*i}}function NS(n,t,e,i,s=.16,r=.62){const o=new pn,a=new zi({color:new _t(e),roughness:s,metalness:r}),l=new ce(n,a);o.add(l);const c=new ce(t,i);return c.position.y=.17,o.add(c),o}function FS(n,t=.3){const e=new pn,i=new zi({color:new _t(n),roughness:.34,metalness:t,side:kn}),s=new Wu(.18,.055,12,24),r=new ce(s,i);r.position.set(-.18,.04,0),r.scale.set(1.15,.72,.65),r.rotation.z=.28,e.add(r);const o=new ce(s,i);o.position.set(.18,.04,0),o.scale.set(1.15,.72,.65),o.rotation.z=-.28,e.add(o);const a=new ce(new wl(.07,12,12),i);e.add(a);const l=new Jn(.065,.36,.02),c=new ce(l,i);c.position.set(-.08,-.2,.01),c.rotation.z=-.28,e.add(c);const h=new ce(l,i);return h.position.set(.08,-.2,-.01),h.rotation.z=.28,e.add(h),e}function OS(n,t){const e=new pn,i=new zi({color:new _t(n),roughness:.48,metalness:.12}),s=new zi({color:new _t(t),roughness:.28,metalness:.55}),r=new ce(new Jn(.54,.44,.54),i);e.add(r);const o=new ce(new Jn(.58,.1,.58),i);o.position.y=.24,e.add(o);const a=new ce(new Jn(.59,.49,.1),s);a.position.y=.04,e.add(a);const l=new ce(new Jn(.1,.49,.59),s);l.position.y=.04,e.add(l);const c=new ce(new Xu(.08,.024,36,8,2,3),s);return c.position.y=.33,c.rotation.x=Math.PI/2,e.add(c),e}class BS{constructor(){B(this,"group",new pn);B(this,"items",[]);B(this,"wordSprites",[]);const t=new wl(.16,20,20),e=new bl(.04,.05,.06,12),i=new zi({color:new _t("#efd080"),metalness:.85,roughness:.2}),s=[{color:"#f3ede0",rough:.18,metal:.35},{color:"#e8c468",rough:.2,metal:.75},{color:"#c42438",rough:.16,metal:.42},{color:"#d87a80",rough:.22,metal:.38},{color:"#78b095",rough:.22,metal:.35}];for(let a=0;a<66;a++){const l=s[a%s.length],c=NS(t,e,l.color,i,l.rough,l.metal),h=(a+.5)/66,u=Math.pow(h,.88),d=-2.55+u*5.35,f=a*2.39996,g=(1-u*.9)*2.28*(.88+a%3*.06),_=new P(Math.cos(f)*g,d,Math.sin(f)*g),m=3.2+a%7*.56,p=f+(a%2===0?.5:-.5),A=Math.sin(a*1.37)*2.2+.1,E=new P(Math.cos(p)*m,A,Math.sin(p)*m),y=a%11===0,D=y?1.15:.75+a%4*.12,w=y?2.15:.95+a%3*.22;c.position.copy(_),c.scale.setScalar(D),this.group.add(c),this.items.push({object:c,compactPos:_,galaxyPos:E,compactScale:D,galaxyScale:w,phase:a*.7,spinAxis:new P(0,1,0),spinSpeed:.3,bobAmp:.06})}for(let a=0;a<8;a++){const l=a%2===0,c=FS(l?"#f4ede0":"#e5c16c",l?.18:.55),h=(a+1)/9,u=a*1.9+.4,d=(1-h*.85)*2.32,f=new P(Math.cos(u)*d,-2.1+h*4.5,Math.sin(u)*d),g=a/8*Math.PI*2+.35,_=5.4+a%2*.8,m=new P(Math.cos(g)*_,Math.sin(a*2.1)*1.6,Math.sin(g)*_);c.position.copy(f),this.group.add(c),this.items.push({object:c,compactPos:f,galaxyPos:m,compactScale:.78,galaxyScale:1.35,phase:a*1.1,spinAxis:new P(.2,1,.1).normalize(),spinSpeed:.45,bobAmp:.09})}const r=[["#efe7d6","#c42438"],["#98cbb4","#f7f0e2"],["#d66a5e","#e7c169"],["#e5be67","#ffffff"],["#1b6248","#e5be67"]];for(let a=0;a<10;a++){const[l,c]=r[a%r.length],h=OS(l,c),u=a/10*Math.PI*2+.25,d=1.65+a%2*.52,f=new P(Math.cos(u)*d,-2.72+a%2*.08,Math.sin(u)*d);h.rotation.y=u+.4;const g=4.2+a%3*.95,_=u+.6,m=new P(Math.cos(_)*g,-1.9+a%4*1.15,Math.sin(_)*g);h.position.copy(f),this.group.add(h),this.items.push({object:h,compactPos:f,galaxyPos:m,compactScale:.85+a%3*.14,galaxyScale:1.05+a%2*.25,phase:a*.9,spinAxis:new P(.3,1,.2).normalize(),spinSpeed:.35,bobAmp:.1})}const o=["MAGIC","JOY","LOVE","MEMORIES"];o.forEach((a,l)=>{const c=new El({map:wS(a),transparent:!0,opacity:0,depthWrite:!1}),h=new Bu(c);h.scale.set(2.35,.74,1);const u=l/o.length*Math.PI*2+.55,d=3.9+l%2*.8,f=1.5-l%3*.95;h.position.set(Math.cos(u)*d,f,Math.sin(u)*d),this.group.add(h),this.wordSprites.push({sprite:h,baseAngle:u,radius:d,y:f})})}update(t,e,i){for(const r of this.items){r.object.position.lerpVectors(r.compactPos,r.galaxyPos,e),r.object.position.y+=Math.sin(t*1.5+r.phase)*r.bobAmp*e;const o=Ze.lerp(r.compactScale,r.galaxyScale,e);r.object.scale.setScalar(o),e>.05&&(r.object.rotation.y+=.004*r.spinSpeed*e)}const s=Ze.smoothstep(e,.35,.95)*.88*i;for(const r of this.wordSprites){const o=r.baseAngle+t*.08;r.sprite.position.set(Math.cos(o)*r.radius,r.y+Math.sin(t*1.1+r.baseAngle)*.16,Math.sin(o)*r.radius),r.sprite.material.opacity=s}}}const Pa=360,La=180;class kS{constructor(){B(this,"group",new pn);B(this,"snowGeo");B(this,"snowSeeds");B(this,"crystalSprites",[]);B(this,"burstGeo");B(this,"burstMat");B(this,"burstVelocities");B(this,"burstLife",0);const t=new Float32Array(Pa*3);this.snowSeeds=new Float32Array(Pa);for(let l=0;l<Pa;l++)t[l*3]=(Math.random()-.5)*18,t[l*3+1]=(Math.random()-.45)*12,t[l*3+2]=(Math.random()-.5)*14,this.snowSeeds[l]=Math.random()*10;this.snowGeo=new Ue,this.snowGeo.setAttribute("position",new ve(t,3));const e=new Lo({size:.14,map:$a(),color:new _t("#eef9f6"),transparent:!0,opacity:.65,depthWrite:!1,blending:Di});this.group.add(new Do(this.snowGeo,e));const i=Ep(6),s=Ep(8);for(let l=0;l<28;l++){const c=new El({map:l%2===0?i:s,color:new _t("#e6f4f1"),transparent:!0,opacity:.36+l%4*.1,depthWrite:!1}),h=new Bu(c),u=.24+l%5*.08;h.scale.set(u,u,1);const d=(Math.random()-.5)*15,f=(Math.random()-.45)*9.5,g=(Math.random()-.5)*9-1.5;h.position.set(d,f,g),this.group.add(h),this.crystalSprites.push({sprite:h,baseX:d,baseY:f,baseZ:g,speed:.18+Math.random()*.22,phase:Math.random()*Math.PI*2})}const r=new Zr({map:AS(),transparent:!0,opacity:.72,depthWrite:!1,blending:Di}),o=new ce(new Fs(10.5,10.5),r);o.rotation.x=-Math.PI/2,o.position.y=-3.08,this.group.add(o);const a=new Float32Array(La*3);this.burstVelocities=new Float32Array(La*3),this.burstGeo=new Ue,this.burstGeo.setAttribute("position",new ve(a,3)),this.burstMat=new Lo({size:.2,map:$a(),color:new _t("#ffe08c"),transparent:!0,opacity:0,depthWrite:!1,blending:Di}),this.group.add(new Do(this.burstGeo,this.burstMat))}triggerBurst(){this.burstLife=1;const t=this.burstGeo.getAttribute("position"),e=t.array;for(let i=0;i<La;i++){const s=Math.random()*Math.PI*2,r=Math.acos(2*Math.random()-1),o=2.6+Math.random()*4.5;e[i*3]=0,e[i*3+1]=.2,e[i*3+2]=0,this.burstVelocities[i*3]=Math.sin(r)*Math.cos(s)*o,this.burstVelocities[i*3+1]=Math.cos(r)*o*.65,this.burstVelocities[i*3+2]=Math.sin(r)*Math.sin(s)*o}t.needsUpdate=!0}update(t,e){const i=this.snowGeo.getAttribute("position"),s=i.array;for(let r=0;r<Pa;r++){const o=r*3,a=this.snowSeeds[r];s[o]+=Math.sin(e*.7+a)*.16*t,s[o+1]-=(.45+a%.45)*t,s[o+1]<-5.2&&(s[o+1]=6.2,s[o]=(Math.random()-.5)*18)}i.needsUpdate=!0;for(const r of this.crystalSprites)r.sprite.position.y-=r.speed*t,r.sprite.position.x=r.baseX+Math.sin(e*.55+r.phase)*.35,r.sprite.material.rotation=e*.22+r.phase,r.sprite.position.y<-4.8&&(r.sprite.position.y=5.2);if(this.burstLife>0){this.burstLife=Math.max(0,this.burstLife-t*.85);const r=this.burstGeo.getAttribute("position"),o=r.array;for(let a=0;a<La;a++){const l=a*3;o[l]+=this.burstVelocities[l]*t,o[l+1]+=this.burstVelocities[l+1]*t,o[l+2]+=this.burstVelocities[l+2]*t,this.burstVelocities[l]*=.965,this.burstVelocities[l+1]*=.965,this.burstVelocities[l+2]*=.965}r.needsUpdate=!0,this.burstMat.opacity=this.burstLife*.9}}}class zS{constructor(){B(this,"group",new pn);B(this,"frames",[]);B(this,"loader",new T2);B(this,"worldVec",new P);B(this,"frameBaseColor",new _t("#f7f0e2"));B(this,"trimBaseColor",new _t("#d9b466"));B(this,"frameMat",new zi({color:new _t("#f7f0e2"),roughness:.45,metalness:.08}));B(this,"trimMat",new zi({color:new _t("#d9b466"),roughness:.3,metalness:.72}))}setMemories(t){for(;this.group.children.length>0;)this.group.remove(this.group.children[0]);this.frames=[];const e=t.length;if(e===0)return;const i=new Jn(.92,.84,.032),s=new Fs(.84,.65),r=new Fs(.8,.61);t.forEach((o,a)=>{const l=new pn,c=new ce(i,this.frameMat);l.add(c);const h=new ce(s,this.trimMat);h.position.set(0,.045,.017),l.add(h);const u=new Zr({color:new _t("#ffffff")}),d=new ce(r,u);d.position.set(0,.045,.019),d.userData.memoryIndex=a,l.add(d);const f=new ce(r,u);f.position.set(0,.045,-.019),f.rotation.y=Math.PI,f.userData.memoryIndex=a,l.add(f),this.loader.load(o.src,C=>{C.colorSpace=Be,C.anisotropy=4,u.map=C,u.needsUpdate=!0});const g=(a+.5)/e,_=g*Math.PI*2*2.1+.35,m=(1-g*.78)*2.38,p=-1.95+g*4.1,A=new P(Math.cos(_)*m,p,Math.sin(_)*m),E=a/e*Math.PI*2+.2,y=3.55+a%3*.95,D=Math.sin(a*1.45)*1.45+.1,w=new P(Math.cos(E)*y,D,Math.sin(E)*y);l.position.copy(A),this.group.add(l),this.frames.push({index:a,root:l,photoMat:u,compactPos:A,galaxyPos:w,phase:a*.85})})}getHitTargets(){return this.frames.map(t=>t.root)}getFrontmostIndex(t){if(this.frames.length===0)return 0;let e=0,i=1/0;for(const s of this.frames){s.root.getWorldPosition(this.worldVec);const r=this.worldVec.distanceToSquared(t.position);r<i&&(i=r,e=s.index)}return e}update(t,e,i,s){this.frameMat.color.copy(this.frameBaseColor).multiplyScalar(s),this.trimMat.color.copy(this.trimBaseColor).multiplyScalar(s);for(const r of this.frames){r.photoMat.color.setScalar(s),r.root.position.lerpVectors(r.compactPos,r.galaxyPos,e),r.root.position.y+=Math.sin(t*1.3+r.phase)*.08*e;const o=Ze.lerp(.68,1.08,e);r.root.scale.setScalar(o),e<.25?r.root.rotation.set(0,Math.atan2(r.root.position.x,r.root.position.z),0):r.root.lookAt(i.position)}}}class GS{constructor(t){B(this,"canvas");B(this,"renderer");B(this,"scene");B(this,"camera");B(this,"composer");B(this,"bloomPass");B(this,"worldPivot",new pn);B(this,"tree",new DS);B(this,"ribbons",new US);B(this,"ornaments",new BS);B(this,"snow",new kS);B(this,"memoryFrames",new zS);B(this,"clock",new d0);B(this,"elapsed",0);B(this,"expansion",0);B(this,"targetExpansion",0);B(this,"spinVelocity",.18);B(this,"turboSpin",!1);B(this,"greetingDim",1);B(this,"targetGreetingDim",1);B(this,"dragActive",!1);B(this,"dragMoved",!1);B(this,"lastPointerX",0);B(this,"lastPointerY",0);B(this,"manualRotYVel",0);B(this,"cameraPitch",.08);B(this,"targetCameraPitch",.08);B(this,"cameraDistance",10.9);B(this,"targetCameraDistance",10.9);B(this,"handParallaxX",0);B(this,"handParallaxY",0);B(this,"raycaster",new L2);B(this,"pointerNdc",new nt);B(this,"onMemoryPick",null);B(this,"onExpansionChange",null);B(this,"lastReportedPct",-1);B(this,"rafId",0);B(this,"handleResize",()=>{const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.composer.setSize(t,e),this.bloomPass.setSize(t,e)});B(this,"animate",()=>{var a;this.rafId=requestAnimationFrame(this.animate);const t=Math.min(this.clock.getDelta(),.05);this.elapsed+=t;const e=1-Math.exp(-t*3.4);this.expansion=Ze.lerp(this.expansion,this.targetExpansion,e),this.greetingDim=Ze.lerp(this.greetingDim,this.targetGreetingDim,1-Math.exp(-t*4.5));const i=Math.round(this.expansion*100);i!==this.lastReportedPct&&(this.lastReportedPct=i,(a=this.onExpansionChange)==null||a.call(this,i));const s=this.turboSpin?2.45:Ze.lerp(.18,.28,this.expansion);this.spinVelocity=Ze.lerp(this.spinVelocity,s,1-Math.exp(-t*3.5)),this.worldPivot.rotation.y+=(this.spinVelocity+this.manualRotYVel)*t,this.manualRotYVel*=.92,this.cameraDistance=Ze.lerp(this.cameraDistance,this.targetCameraDistance,1-Math.exp(-t*5)),this.cameraPitch=Ze.lerp(this.cameraPitch,this.targetCameraPitch,1-Math.exp(-t*5));const r=this.handParallaxX,o=.55+this.cameraPitch*3.2-this.handParallaxY;this.camera.position.set(r,o,this.cameraDistance),this.camera.lookAt(0,.1,0),this.tree.update(this.elapsed,this.expansion,this.greetingDim),this.ribbons.update(this.elapsed,this.expansion,this.greetingDim),this.ornaments.update(this.elapsed,this.expansion,this.greetingDim),this.snow.update(t,this.elapsed),this.memoryFrames.update(this.elapsed,this.expansion,this.camera,this.greetingDim),this.composer.render()});this.canvas=t,$t.enabled=!0,this.renderer=new pS({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.outputColorSpace=Be,this.renderer.toneMapping=wu,this.renderer.toneMappingExposure=1.08,this.scene=new Ov,this.scene.background=CS(),this.scene.fog=new Ou("#0c2d2a",.022),this.camera=new Tn(45,window.innerWidth/window.innerHeight,.1,100),this.camera.position.set(0,.55,this.cameraDistance);const e=new w2("#d6f2ea","#0b2421",.9);this.scene.add(e);const i=new Yf("#ffe4b2",2.1);i.position.set(5,7,6),this.scene.add(i);const s=new Yf("#7fd1b9",1.15);s.position.set(-6,3,-5),this.scene.add(s);const r=new C2("#ffca6a",3.4,16,1.5);r.position.set(0,.6,1.4),this.scene.add(r),this.worldPivot.position.y=-.15,this.worldPivot.add(this.tree.group),this.worldPivot.add(this.ribbons.group),this.worldPivot.add(this.ornaments.group),this.worldPivot.add(this.memoryFrames.group),this.scene.add(this.worldPivot),this.scene.add(this.snow.group),this.composer=new yS(this.renderer),this.composer.addPass(new MS(this.scene,this.camera)),this.bloomPass=new Nr(new nt(window.innerWidth,window.innerHeight),.48,.52,.78),this.composer.addPass(this.bloomPass),this.composer.addPass(new bS),this.bindEvents(),this.animate()}setCallbacks(t){this.onMemoryPick=t.onMemoryPick,this.onExpansionChange=t.onExpansionChange}setMemories(t){this.memoryFrames.setMemories(t)}setExpanded(t,e=!1){this.targetExpansion=t?1:0,e&&this.snow.triggerBurst()}setTurboSpin(t){this.turboSpin=t,t&&this.snow.triggerBurst()}setGreetingDimmed(t){this.targetGreetingDim=t?.42:1}setHandParallax(t,e,i){if(!i){this.handParallaxX*=.92,this.handParallaxY*=.92;return}this.handParallaxX=(t-.5)*.85,this.handParallaxY=(e-.5)*.45}getFrontmostMemoryIndex(){return this.memoryFrames.getFrontmostIndex(this.camera)}getExpansion(){return this.expansion}bindEvents(){window.addEventListener("resize",this.handleResize),this.canvas.addEventListener("pointerdown",e=>{this.dragActive=!0,this.dragMoved=!1,this.lastPointerX=e.clientX,this.lastPointerY=e.clientY}),window.addEventListener("pointermove",e=>{if(!this.dragActive)return;const i=e.clientX-this.lastPointerX,s=e.clientY-this.lastPointerY;(Math.abs(i)>3||Math.abs(s)>3)&&(this.dragMoved=!0),this.manualRotYVel+=i*.0045,this.targetCameraPitch=Ze.clamp(this.targetCameraPitch+s*.0025,-.35,.55),this.lastPointerX=e.clientX,this.lastPointerY=e.clientY}),window.addEventListener("pointerup",e=>{this.dragActive&&!this.dragMoved&&this.tryPickMemory(e.clientX,e.clientY),this.dragActive=!1}),this.canvas.addEventListener("wheel",e=>{e.preventDefault(),this.targetCameraDistance=Ze.clamp(this.targetCameraDistance+e.deltaY*.004,7.2,15)},{passive:!1});let t=0;this.canvas.addEventListener("touchstart",e=>{if(e.touches.length===2){this.dragActive=!1;const i=e.touches[0].clientX-e.touches[1].clientX,s=e.touches[0].clientY-e.touches[1].clientY;t=Math.hypot(i,s)}},{passive:!0}),this.canvas.addEventListener("touchmove",e=>{if(e.touches.length===2){e.preventDefault();const i=e.touches[0].clientX-e.touches[1].clientX,s=e.touches[0].clientY-e.touches[1].clientY,r=Math.hypot(i,s);if(t>0){const o=t-r;this.targetCameraDistance=Ze.clamp(this.targetCameraDistance+o*.025,7.2,15)}t=r}},{passive:!1})}tryPickMemory(t,e){const i=this.canvas.getBoundingClientRect();this.pointerNdc.x=(t-i.left)/i.width*2-1,this.pointerNdc.y=-((e-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);const s=this.raycaster.intersectObjects(this.memoryFrames.getHitTargets(),!0);if(s.length>0){const r=s[0].object.userData.memoryIndex;typeof r=="number"&&this.onMemoryPick&&this.onMemoryPick(r)}}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.renderer.dispose()}}const VS="magic-christmas-db",HS=1,li="memories",xc=1400;function Da(){return new Promise((n,t)=>{const e=indexedDB.open(VS,HS);e.onupgradeneeded=()=>{const i=e.result;i.objectStoreNames.contains(li)||i.createObjectStore(li,{keyPath:"id"})},e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)})}function WS(n){return new Promise((t,e)=>{const i=new FileReader;i.onerror=()=>e(new Error("Failed to read image file")),i.onload=()=>{const s=new Image;s.onerror=()=>e(new Error("Invalid image format")),s.onload=()=>{let{width:r,height:o}=s;if(r>xc||o>xc){const c=xc/Math.max(r,o);r=Math.round(r*c),o=Math.round(o*c)}const a=document.createElement("canvas");a.width=r,a.height=o;const l=a.getContext("2d");if(!l){t(i.result);return}l.drawImage(s,0,0,r,o),t(a.toDataURL("image/jpeg",.9))},s.src=i.result},i.readAsDataURL(n)})}function XS(n){const e=n.replace(/\.[^/.]+$/,"").replace(/[_-]+/g," ").trim();return e.length>0?e.slice(0,42):"Holiday memory"}class qS{constructor(){B(this,"memoryCache",[])}async loadMemories(){try{const t=await Da(),e=await new Promise((i,s)=>{const a=t.transaction(li,"readonly").objectStore(li).getAll();a.onsuccess=()=>i(a.result??[]),a.onerror=()=>s(a.error)});return e.sort((i,s)=>i.createdAt-s.createdAt),this.memoryCache=e,[...e]}catch{return[...this.memoryCache]}}async addFiles(t){const e=Array.from(t).filter(a=>a.type.startsWith("image/"));if(e.length===0)return this.loadMemories();const i=await this.loadMemories(),s=[],r=Date.now();for(let a=0;a<e.length;a++){const l=e[a],c=await WS(l);s.push({id:`user-${r}-${a}-${Math.random().toString(36).slice(2,7)}`,title:XS(l.name),subtitle:"Personal memory",src:c,isDefault:!1,createdAt:r+a})}const o=[...i,...s];this.memoryCache=o;try{const a=await Da();await new Promise((l,c)=>{const h=a.transaction(li,"readwrite"),u=h.objectStore(li);for(const d of s)u.put(d);h.oncomplete=()=>l(),h.onerror=()=>c(h.error)})}catch{}return[...o]}async removeMemory(t){const i=(await this.loadMemories()).filter(s=>s.id!==t);this.memoryCache=i;try{const s=await Da();await new Promise((r,o)=>{const a=s.transaction(li,"readwrite");a.objectStore(li).delete(t),a.oncomplete=()=>r(),a.onerror=()=>o(a.error)})}catch{}return[...i]}async clearAll(){this.memoryCache=[];try{const t=await Da();await new Promise((e,i)=>{const s=t.transaction(li,"readwrite");s.objectStore(li).clear(),s.oncomplete=()=>e(),s.onerror=()=>i(s.error)})}catch{}return[]}}const lr={open_palm:'<svg class="gesture-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"/><path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>',fist:'<svg class="gesture-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 11V8a2 2 0 0 1 4 0v2"/><path d="M11 8V7a2 2 0 0 1 4 0v3"/><path d="M15 9V8a2 2 0 0 1 4 0v6a6 6 0 0 1-6 6h-2a5 5 0 0 1-5-5v-3a2 2 0 0 1 4 0"/></svg>',back_of_hand:'<svg class="gesture-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 12V6a1.5 1.5 0 0 1 3 0v5"/><path d="M9 11V4.5a1.5 1.5 0 0 1 3 0V11"/><path d="M12 11V5a1.5 1.5 0 0 1 3 0v6"/><path d="M15 11V7a1.5 1.5 0 0 1 3 0v7a6 6 0 0 1-6 6h-1a5 5 0 0 1-5-5v-3"/><path d="M19 4l2 2-2 2"/></svg>',v_sign:'<svg class="gesture-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12L7.5 4.5a1.5 1.5 0 0 1 3-.5L12 11"/><path d="M12 11l1.5-7a1.5 1.5 0 0 1 3 .5L15 12"/><path d="M15 12v1a2 2 0 0 1 4 0v2a6 6 0 0 1-6 6h-2a5 5 0 0 1-5-5v-2a2 2 0 0 1 3-1.7"/></svg>',pinch:'<svg class="gesture-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="2.2"/><path d="M11 8.5l4-3.5a1.5 1.5 0 0 1 2 2.2l-3.2 3.3"/><path d="M9 10.2V16a5 5 0 0 0 10 0v-3.5a1.5 1.5 0 0 0-3 0"/></svg>',swipe:'<svg class="gesture-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M9 8l-4 4 4 4"/><path d="M15 8l4 4-4 4"/></svg>'};class YS{constructor(t,e){B(this,"root");B(this,"handlers");B(this,"videoEl");B(this,"overlayCanvas");B(this,"cameraOffMask");B(this,"cameraOffText");B(this,"camDot");B(this,"camLabel");B(this,"handStateEl");B(this,"gestureBadgeEl");B(this,"modeDot");B(this,"modeText");B(this,"expansionPctEl");B(this,"expansionFillEl");B(this,"memoryCountEl");B(this,"centerActionsEl");B(this,"expandBtnEl");B(this,"musicBtnEl");B(this,"cameraBtnEl");B(this,"memoryViewerEl");B(this,"polaroidImgEl");B(this,"polaroidEmptyEl");B(this,"polaroidCaptionEl");B(this,"polaroidSubEl");B(this,"memoryCounterEl");B(this,"memPrevBtn");B(this,"memNextBtn");B(this,"memDeleteBtn");B(this,"memUploadBtn");B(this,"greetingOverlayEl");B(this,"greetingHeadlineEl");B(this,"greetingSubtitleEl");B(this,"greetingLangBtn");B(this,"greetingPresetBtns",[]);B(this,"floatingTagEls",[]);B(this,"modalBackdropEl");B(this,"dropzoneEl");B(this,"fileInputEl");B(this,"gestureCardEls",new Map);this.root=t,this.handlers=e,this.render(),this.bindEvents()}getVideoElement(){return this.videoEl}getOverlayCanvas(){return this.overlayCanvas}render(){const t=sd.map((e,i)=>`
      <div class="floating-greeting-card" data-tag-idx="${i}"
        style="${e.side}: ${e.offsetPx}px; top: ${e.topPct}%; --rot: ${e.rotateDeg}deg; animation-delay: ${e.delayMs}ms;">
        <div class="floating-card-star">✦</div>
        <div class="floating-card-label">${e.en}</div>
      </div>`).join("");this.root.innerHTML=`
      <!-- Top Bar -->
      <header class="top-bar">
        <div class="brand-title">
          <span class="brand-star">✦</span>
          <span>MAGIC CHRISTMAS</span>
        </div>
        <div class="top-tagline">A Little Magic, A Lot of Memories.</div>
        <div class="top-right-group interactive">
          <button type="button" class="pill-btn" id="btn-controls-modal">
            <span>⚙</span>
            <span>Controls &amp; privacy</span>
          </button>
          <div class="glass-panel memory-count-badge" id="memory-count-badge">0 memories</div>
        </div>
      </header>

      <!-- Top-Left Status Card -->
      <section class="glass-panel status-card">
        <div class="status-header">
          <span class="status-dot" id="mode-dot"></span>
          <span id="mode-text">COMPACT MODE</span>
        </div>
        <div class="expansion-row">
          <span>Expansion</span>
          <span id="expansion-pct">0%</span>
        </div>
        <div class="expansion-bar-track">
          <div class="expansion-bar-fill" id="expansion-fill"></div>
        </div>
      </section>

      <!-- Bottom-Left Camera PiP -->
      <section class="glass-panel camera-pip interactive">
        <div class="camera-viewport">
          <video class="camera-video" id="cam-video" playsinline muted></video>
          <canvas class="camera-overlay" id="cam-overlay"></canvas>
          <div class="camera-off-mask" id="cam-off-mask">
            <div class="camera-off-text" id="cam-off-text">Local hand tracking ready</div>
            <button type="button" class="camera-enable-btn" id="btn-enable-cam">Enable camera</button>
          </div>
        </div>
        <div class="camera-footer">
          <div class="camera-status-row">
            <span class="cam-indicator">
              <span class="cam-dot" id="cam-dot"></span>
              <span id="cam-label">Camera off</span>
            </span>
            <span class="hand-state" id="hand-state">No hand</span>
          </div>
          <div class="gesture-badge" id="gesture-badge">No gesture</div>
        </div>
      </section>

      <!-- Bottom-Center Floating Action Pills -->
      <div class="center-actions interactive" id="center-actions">
        <button type="button" class="glass-panel action-pill primary" id="btn-expand-toggle">
          <span>✦</span>
          <span>Expand tree</span>
        </button>
        <button type="button" class="glass-panel action-pill" id="btn-view-memory">
          <span>🖼</span>
          <span>View memory</span>
        </button>
      </div>

      <!-- Bottom-Right Controls -->
      <div class="bottom-right-controls interactive">
        <button type="button" class="pill-btn" id="btn-upload-photos">
          <span>⬆</span>
          <span>Upload photos</span>
        </button>
        <div class="upload-sub">Use your own memories</div>
        <div class="icon-btn-row">
          <button type="button" class="glass-panel circle-icon-btn" id="btn-music" title="Toggle music">🔇</button>
          <button type="button" class="glass-panel circle-icon-btn" id="btn-camera" title="Toggle camera">📷</button>
          <button type="button" class="glass-panel circle-icon-btn" id="btn-fullscreen" title="Toggle fullscreen">⛶</button>
        </div>
      </div>

      <!-- Bottom Gesture Guide Bar -->
      <footer class="glass-panel gesture-guide-bar interactive">
        <div class="gesture-guide-title">Gesture<br/>guide</div>
        <div class="gesture-cards-grid">
          <button type="button" class="gesture-card" data-gesture="open_palm">
            ${lr.open_palm}
            <div class="gesture-card-text">
              <div class="gesture-card-name">Open your hand</div>
              <div class="gesture-card-sub">Expand tree</div>
            </div>
          </button>
          <button type="button" class="gesture-card" data-gesture="fist">
            ${lr.fist}
            <div class="gesture-card-text">
              <div class="gesture-card-name">Make a fist</div>
              <div class="gesture-card-sub">Gather back</div>
            </div>
          </button>
          <button type="button" class="gesture-card" data-gesture="back_of_hand">
            ${lr.back_of_hand}
            <div class="gesture-card-text">
              <div class="gesture-card-name">Back of hand</div>
              <div class="gesture-card-sub">Turbo spin</div>
            </div>
          </button>
          <button type="button" class="gesture-card" data-gesture="v_sign">
            ${lr.v_sign}
            <div class="gesture-card-text">
              <div class="gesture-card-name">Show a V sign</div>
              <div class="gesture-card-sub">Christmas wish</div>
            </div>
          </button>
          <button type="button" class="gesture-card" data-gesture="pinch">
            ${lr.pinch}
            <div class="gesture-card-text">
              <div class="gesture-card-name">Pinch</div>
              <div class="gesture-card-sub">Select a memory</div>
            </div>
          </button>
          <button type="button" class="gesture-card" data-gesture="swipe">
            ${lr.swipe}
            <div class="gesture-card-text">
              <div class="gesture-card-name">Swipe</div>
              <div class="gesture-card-sub">Next / previous photo</div>
            </div>
          </button>
        </div>
      </footer>

      <!-- Polaroid Memory Viewer -->
      <div class="memory-viewer" id="memory-viewer">
        <div class="polaroid-card">
          <div class="polaroid-photo-wrap">
            <img class="polaroid-photo hidden" id="polaroid-img" alt="Memory photo" />
            <div class="polaroid-empty-slot" id="polaroid-empty">
              <div class="polaroid-empty-icon">✦</div>
              <div class="polaroid-empty-hint">No photos added yet.<br/>Upload your own photos to place them inside the tree.</div>
            </div>
          </div>
          <div class="polaroid-caption" id="polaroid-caption">No photos yet</div>
          <div class="polaroid-sub" id="polaroid-sub">Add photos from your computer</div>
        </div>
        <div class="glass-panel memory-nav-pill">
          <button type="button" class="nav-icon-btn" id="mem-prev" title="Previous photo">‹</button>
          <span class="memory-counter" id="memory-counter">0 / 0</span>
          <button type="button" class="nav-icon-btn" id="mem-next" title="Next photo">›</button>
          <button type="button" class="pill-btn" id="mem-upload-cta" style="padding: 4px 12px; font-size: 12px;">⬆ Upload photos</button>
          <button type="button" class="nav-icon-btn danger" id="mem-delete" title="Remove this photo">🗑</button>
          <button type="button" class="nav-icon-btn" id="mem-close" title="Close">✕</button>
        </div>
      </div>

      <!-- Greeting Mode Overlay -->
      <div class="greeting-overlay" id="greeting-overlay">
        ${t}
        <div class="greeting-hero">
          <h1 class="greeting-headline" id="greeting-headline"></h1>
          <p class="greeting-subtitle" id="greeting-subtitle"></p>
        </div>
        <div class="glass-panel greeting-controls-bar">
          ${Kn.map((e,i)=>`<button type="button" class="greeting-preset-btn" data-preset="${i}">${e.labelEn}</button>`).join("")}
          <button type="button" class="nav-icon-btn" id="greeting-lang-btn" style="width:auto; padding:0 10px; border-radius:999px; font-size:11.5px;">中文</button>
          <button type="button" class="greeting-exit-btn" id="greeting-exit-btn">Exit greeting</button>
        </div>
      </div>

      <!-- Controls & Privacy Modal -->
      <div class="modal-backdrop" id="controls-modal">
        <div class="modal-card">
          <div class="modal-header">
            <h2 class="modal-title">Controls &amp; Privacy</h2>
            <button type="button" class="nav-icon-btn" id="modal-close">✕</button>
          </div>
          <div class="modal-section">
            <h3>100% Local &amp; Private</h3>
            <p>All hand tracking runs locally in your browser using MediaPipe WebAssembly. Your webcam stream and uploaded photos never leave your computer — photos are stored locally in IndexedDB only.</p>
          </div>
          <div class="modal-section">
            <h3>Keyboard Shortcuts</h3>
            <div class="shortcut-grid">
              <div class="shortcut-item"><span>Expand / Gather tree</span><span class="kbd">Space</span></div>
              <div class="shortcut-item"><span>Turbo spin</span><span class="kbd">T</span></div>
              <div class="shortcut-item"><span>View memory</span><span class="kbd">M</span></div>
              <div class="shortcut-item"><span>Greeting mode</span><span class="kbd">V / G</span></div>
              <div class="shortcut-item"><span>Prev / Next photo</span><span class="kbd">← / →</span></div>
              <div class="shortcut-item"><span>Toggle music</span><span class="kbd">B</span></div>
              <div class="shortcut-item"><span>Fullscreen</span><span class="kbd">F</span></div>
              <div class="shortcut-item"><span>Close overlay</span><span class="kbd">Esc</span></div>
            </div>
          </div>
          <div class="modal-section">
            <h3>Camera &amp; Memory Options</h3>
            <label class="modal-toggle-row">
              <span>Flip palm / back-of-hand detection (for pre-mirrored virtual cameras)</span>
              <input type="checkbox" id="chk-mirror-handedness" />
            </label>
          </div>
          <div class="modal-footer-actions">
            <button type="button" class="pill-btn" id="btn-clear-memories" style="border-color: rgba(240,120,120,0.45); color: #ffb4b4;">Clear all photos</button>
            <button type="button" class="pill-btn" id="modal-done">Done</button>
          </div>
        </div>
      </div>

      <!-- Fullscreen Drag-and-Drop Overlay -->
      <div class="dropzone-overlay" id="dropzone-overlay">
        <div class="dropzone-title">Drop your holiday photos</div>
        <div class="dropzone-sub">They stay 100% private in your browser</div>
      </div>

      <input type="file" class="hidden-input" id="photo-file-input" accept="image/*" multiple />
    `,this.videoEl=this.root.querySelector("#cam-video"),this.overlayCanvas=this.root.querySelector("#cam-overlay"),this.cameraOffMask=this.root.querySelector("#cam-off-mask"),this.cameraOffText=this.root.querySelector("#cam-off-text"),this.camDot=this.root.querySelector("#cam-dot"),this.camLabel=this.root.querySelector("#cam-label"),this.handStateEl=this.root.querySelector("#hand-state"),this.gestureBadgeEl=this.root.querySelector("#gesture-badge"),this.modeDot=this.root.querySelector("#mode-dot"),this.modeText=this.root.querySelector("#mode-text"),this.expansionPctEl=this.root.querySelector("#expansion-pct"),this.expansionFillEl=this.root.querySelector("#expansion-fill"),this.memoryCountEl=this.root.querySelector("#memory-count-badge"),this.centerActionsEl=this.root.querySelector("#center-actions"),this.expandBtnEl=this.root.querySelector("#btn-expand-toggle"),this.musicBtnEl=this.root.querySelector("#btn-music"),this.cameraBtnEl=this.root.querySelector("#btn-camera"),this.memoryViewerEl=this.root.querySelector("#memory-viewer"),this.polaroidImgEl=this.root.querySelector("#polaroid-img"),this.polaroidEmptyEl=this.root.querySelector("#polaroid-empty"),this.polaroidCaptionEl=this.root.querySelector("#polaroid-caption"),this.polaroidSubEl=this.root.querySelector("#polaroid-sub"),this.memoryCounterEl=this.root.querySelector("#memory-counter"),this.memPrevBtn=this.root.querySelector("#mem-prev"),this.memNextBtn=this.root.querySelector("#mem-next"),this.memDeleteBtn=this.root.querySelector("#mem-delete"),this.memUploadBtn=this.root.querySelector("#mem-upload-cta"),this.greetingOverlayEl=this.root.querySelector("#greeting-overlay"),this.greetingHeadlineEl=this.root.querySelector("#greeting-headline"),this.greetingSubtitleEl=this.root.querySelector("#greeting-subtitle"),this.greetingLangBtn=this.root.querySelector("#greeting-lang-btn"),this.greetingPresetBtns=Array.from(this.root.querySelectorAll(".greeting-preset-btn")),this.floatingTagEls=Array.from(this.root.querySelectorAll(".floating-greeting-card")),this.modalBackdropEl=this.root.querySelector("#controls-modal"),this.dropzoneEl=this.root.querySelector("#dropzone-overlay"),this.fileInputEl=this.root.querySelector("#photo-file-input"),this.root.querySelectorAll(".gesture-card").forEach(e=>{const i=e.dataset.gesture;i&&this.gestureCardEls.set(i,e)})}bindEvents(){this.expandBtnEl.addEventListener("click",()=>this.handlers.onToggleExpand()),this.root.querySelector("#btn-view-memory").addEventListener("click",()=>this.handlers.onOpenMemory()),this.root.querySelector("#btn-enable-cam").addEventListener("click",()=>this.handlers.onToggleCamera()),this.cameraBtnEl.addEventListener("click",()=>this.handlers.onToggleCamera()),this.musicBtnEl.addEventListener("click",()=>this.handlers.onToggleMusic()),this.root.querySelector("#btn-fullscreen").addEventListener("click",()=>this.handlers.onToggleFullscreen());const t=()=>this.fileInputEl.click();this.root.querySelector("#btn-upload-photos").addEventListener("click",t),this.memUploadBtn.addEventListener("click",t),this.fileInputEl.addEventListener("change",()=>{this.fileInputEl.files&&this.fileInputEl.files.length>0&&(this.handlers.onUploadFiles(this.fileInputEl.files),this.fileInputEl.value="")}),this.memPrevBtn.addEventListener("click",()=>this.handlers.onMemoryPrev()),this.memNextBtn.addEventListener("click",()=>this.handlers.onMemoryNext()),this.memDeleteBtn.addEventListener("click",()=>this.handlers.onDeleteCurrentMemory()),this.root.querySelector("#mem-close").addEventListener("click",()=>this.handlers.onCloseMemory()),this.memoryViewerEl.addEventListener("click",s=>{s.target===this.memoryViewerEl&&this.handlers.onCloseMemory()}),this.greetingPresetBtns.forEach((s,r)=>{s.addEventListener("click",()=>this.handlers.onGreetingPresetChange(r))}),this.greetingLangBtn.addEventListener("click",()=>this.handlers.onToggleGreetingLang()),this.root.querySelector("#greeting-exit-btn").addEventListener("click",()=>this.handlers.onCloseGreeting()),this.root.querySelector("#btn-controls-modal").addEventListener("click",()=>{this.modalBackdropEl.classList.add("visible")});const e=()=>this.modalBackdropEl.classList.remove("visible");this.root.querySelector("#modal-close").addEventListener("click",e),this.root.querySelector("#modal-done").addEventListener("click",e),this.modalBackdropEl.addEventListener("click",s=>{s.target===this.modalBackdropEl&&e()}),this.root.querySelector("#btn-clear-memories").addEventListener("click",()=>{this.handlers.onClearAllMemories()}),this.root.querySelector("#chk-mirror-handedness").addEventListener("change",s=>{this.handlers.onMirrorHandednessChange(s.target.checked)}),this.gestureCardEls.forEach((s,r)=>{s.addEventListener("click",()=>{const o=r==="swipe"?"swipe_right":r;this.handlers.onGestureCardClick(o)})});let i=0;window.addEventListener("dragenter",s=>{var r;(r=s.dataTransfer)!=null&&r.types.includes("Files")&&(i++,this.dropzoneEl.classList.add("visible"))}),window.addEventListener("dragleave",()=>{i=Math.max(0,i-1),i===0&&this.dropzoneEl.classList.remove("visible")}),window.addEventListener("dragover",s=>s.preventDefault()),window.addEventListener("drop",s=>{var r;s.preventDefault(),i=0,this.dropzoneEl.classList.remove("visible"),(r=s.dataTransfer)!=null&&r.files&&s.dataTransfer.files.length>0&&this.handlers.onUploadFiles(s.dataTransfer.files)})}setModeDisplay(t,e,i=""){this.modeDot.className="status-dot",t==="compact"?this.modeText.textContent="COMPACT MODE":t==="galaxy"?(this.modeDot.classList.add("galaxy"),this.modeText.textContent="GALAXY MODE · Magic Explosion"):t==="turbo"?(this.modeDot.classList.add("turbo"),this.modeText.textContent="TURBO SPIN"):t==="memory"?(this.modeDot.classList.add("memory"),this.modeText.textContent="MEMORY MODE"):t==="greeting"&&(this.modeDot.classList.add("greeting"),this.modeText.textContent=`GREETING MODE · ${i}`),this.expandBtnEl.innerHTML=e?"<span>✦</span><span>Gather tree</span>":"<span>✦</span><span>Expand tree</span>",this.centerActionsEl.classList.toggle("hidden",t==="memory"||t==="greeting")}setExpansionPct(t){this.expansionPctEl.textContent=`${t}%`,this.expansionFillEl.style.width=`${t}%`}setMemoryCount(t){this.memoryCountEl.textContent=t===1?"1 memory":`${t} memories`}setMusicEnabled(t){this.musicBtnEl.textContent=t?"🔊":"🔇",this.musicBtnEl.classList.toggle("active",t)}setCameraStatus(t,e){this.camDot.className="cam-dot",this.cameraBtnEl.classList.toggle("active",t==="on"),t==="on"?(this.camDot.classList.add("on"),this.camLabel.textContent="Camera on",this.cameraOffMask.classList.add("hidden")):t==="starting"?(this.camLabel.textContent="Starting...",this.cameraOffText.textContent="Loading local hand tracker...",this.cameraOffMask.classList.remove("hidden")):t==="error"?(this.camDot.classList.add("error"),this.camLabel.textContent="Camera unavailable",this.cameraOffText.textContent=e||"Camera access denied",this.cameraOffMask.classList.remove("hidden")):(this.camLabel.textContent="Camera off",this.cameraOffText.textContent="Local hand tracking ready",this.cameraOffMask.classList.remove("hidden"))}setGestureFeedback(t,e){this.handStateEl.textContent=t?"Hand detected":"No hand";const i={none:"No gesture",open_palm:"Open palm",fist:"Fist",back_of_hand:"Back of hand",v_sign:"V SIGN DETECTED",pinch:"Pinch",swipe_left:"Swipe left",swipe_right:"Swipe right"};this.gestureBadgeEl.textContent=i[e],this.gestureBadgeEl.classList.toggle("active",e!=="none");const s=e==="swipe_left"||e==="swipe_right"?"swipe":e;this.gestureCardEls.forEach((r,o)=>{r.classList.toggle("active",o===s)})}updateMemoryViewer(t,e,i){if(this.memoryViewerEl.classList.toggle("visible",t),!t)return;if(e.length===0){this.polaroidImgEl.classList.add("hidden"),this.polaroidImgEl.removeAttribute("src"),this.polaroidEmptyEl.classList.remove("hidden"),this.polaroidCaptionEl.textContent="No photos yet",this.polaroidSubEl.textContent="Upload your own photos to fill your Christmas tree",this.memoryCounterEl.textContent="0 / 0",this.memPrevBtn.style.display="none",this.memNextBtn.style.display="none",this.memDeleteBtn.style.display="none",this.memUploadBtn.style.display="inline-flex";return}const s=(i%e.length+e.length)%e.length,r=e[s];this.polaroidEmptyEl.classList.add("hidden"),this.polaroidImgEl.classList.remove("hidden"),this.polaroidImgEl.src=r.src,this.polaroidCaptionEl.textContent=r.title,this.polaroidSubEl.textContent=r.subtitle,this.memoryCounterEl.textContent=`${s+1} / ${e.length}`,this.memPrevBtn.style.display=e.length>1?"inline-flex":"none",this.memNextBtn.style.display=e.length>1?"inline-flex":"none",this.memDeleteBtn.style.display="inline-flex",this.memUploadBtn.style.display="none"}updateGreetingOverlay(t,e,i){if(this.greetingOverlayEl.classList.toggle("visible",t),!t)return;const s=Kn[e%Kn.length];this.greetingHeadlineEl.textContent=i==="en"?s.headlineEn:s.headlineZh,this.greetingSubtitleEl.textContent=i==="en"?s.subtitleEn:s.subtitleZh,this.greetingLangBtn.textContent=i==="en"?"中文":"EN",this.greetingPresetBtns.forEach((r,o)=>{r.classList.toggle("active",o===e),r.textContent=i==="en"?Kn[o].labelEn:Kn[o].labelZh}),this.floatingTagEls.forEach((r,o)=>{const a=sd[o],l=r.querySelector(".floating-card-label");l&&a&&(l.textContent=i==="en"?a.en:a.zh)})}}class jS{constructor(){B(this,"scene");B(this,"audio",new A0);B(this,"store",new qS);B(this,"ui");B(this,"tracker");B(this,"memories",[]);B(this,"isExpanded",!1);B(this,"isTurbo",!1);B(this,"mode","compact");B(this,"activeMemoryIndex",0);B(this,"greetingPresetIdx",0);B(this,"greetingLang","en");B(this,"openPalmHoldStart",0);const t=document.getElementById("scene-canvas"),e=document.getElementById("hud-root");this.scene=new GS(t),this.ui=new YS(e,{onToggleExpand:()=>this.setExpanded(!this.isExpanded),onOpenMemory:()=>this.openMemoryViewer(),onCloseMemory:()=>this.closeMemoryViewer(),onMemoryPrev:()=>this.stepMemory(-1),onMemoryNext:()=>this.stepMemory(1),onDeleteCurrentMemory:()=>void this.deleteCurrentMemory(),onOpenGreeting:()=>this.openGreetingMode(),onCloseGreeting:()=>this.closeGreetingMode(),onGreetingPresetChange:i=>{this.greetingPresetIdx=i,this.syncUI()},onToggleGreetingLang:()=>{this.greetingLang=this.greetingLang==="en"?"zh":"en",this.syncUI()},onToggleTurbo:()=>{this.isExpanded||this.setExpanded(!0),this.setTurbo(!this.isTurbo)},onToggleCamera:()=>this.tracker.toggle(),onToggleMusic:()=>{const i=this.audio.toggle();this.ui.setMusicEnabled(i)},onToggleFullscreen:()=>this.toggleFullscreen(),onUploadFiles:i=>void this.handleUpload(i),onClearAllMemories:()=>void this.handleClearAll(),onMirrorHandednessChange:i=>this.tracker.setMirrorHandedness(i),onGestureCardClick:i=>this.handleGestureTrigger(i,!0)}),this.tracker=new f1(this.ui.getVideoElement(),this.ui.getOverlayCanvas()),this.scene.setCallbacks({onMemoryPick:i=>this.openMemoryViewer(i),onExpansionChange:i=>this.ui.setExpansionPct(i)}),this.tracker.setCallbacks({onStatusChange:(i,s)=>this.ui.setCameraStatus(i,s),onFrame:i=>{this.ui.setGestureFeedback(i.handDetected,i.gesture),this.scene.setHandParallax(i.handX,i.handY,i.handDetected),i.triggered!=="none"&&this.handleGestureTrigger(i.triggered,!1),this.isTurbo&&i.handDetected&&i.gesture!=="back_of_hand"?this.setTurbo(!1):this.isTurbo&&!i.handDetected&&this.setTurbo(!1),this.mode==="memory"&&i.gesture==="open_palm"?this.openPalmHoldStart===0?this.openPalmHoldStart=performance.now():performance.now()-this.openPalmHoldStart>450&&(this.openPalmHoldStart=0,this.closeMemoryViewer()):this.openPalmHoldStart=0}}),this.bindKeyboard(),this.initMemories(),this.syncUI()}async initMemories(){this.memories=await this.store.loadMemories(),this.scene.setMemories(this.memories),this.ui.setMemoryCount(this.memories.length)}async handleUpload(t){const e=this.memories.length;this.memories=await this.store.addFiles(t),this.scene.setMemories(this.memories),this.ui.setMemoryCount(this.memories.length),this.memories.length>e&&(this.activeMemoryIndex=e,this.audio.playChime("memory"),this.mode==="memory"&&this.syncUI())}async deleteCurrentMemory(){if(this.memories.length===0)return;const t=this.memories[this.activeMemoryIndex];t&&(this.memories=await this.store.removeMemory(t.id),this.scene.setMemories(this.memories),this.ui.setMemoryCount(this.memories.length),this.activeMemoryIndex>=this.memories.length&&(this.activeMemoryIndex=Math.max(0,this.memories.length-1)),this.syncUI())}async handleClearAll(){this.memories=await this.store.clearAll(),this.activeMemoryIndex=0,this.scene.setMemories(this.memories),this.ui.setMemoryCount(0),this.syncUI()}setExpanded(t){const e=this.isExpanded!==t;this.isExpanded=t,t||(this.isTurbo=!1,this.scene.setTurboSpin(!1)),this.scene.setExpanded(t,e&&t),e&&this.audio.playChime(t?"explosion":"gather"),this.mode!=="memory"&&this.mode!=="greeting"&&(this.mode=this.isTurbo?"turbo":t?"galaxy":"compact"),this.syncUI()}setTurbo(t){this.isTurbo=t,this.scene.setTurboSpin(t),this.mode!=="memory"&&this.mode!=="greeting"&&(this.mode=t?"turbo":this.isExpanded?"galaxy":"compact"),this.syncUI()}openMemoryViewer(t){this.mode==="greeting"&&this.scene.setGreetingDimmed(!1),typeof t=="number"?this.activeMemoryIndex=t:this.memories.length>0?this.activeMemoryIndex=this.scene.getFrontmostMemoryIndex():this.activeMemoryIndex=0,this.mode="memory",this.audio.playChime("memory"),this.syncUI()}closeMemoryViewer(){this.mode==="memory"&&(this.mode=this.isTurbo?"turbo":this.isExpanded?"galaxy":"compact",this.syncUI())}stepMemory(t){this.memories.length<=1||(this.activeMemoryIndex=(this.activeMemoryIndex+t+this.memories.length)%this.memories.length,this.audio.playChime("swipe"),this.syncUI())}openGreetingMode(){this.mode="greeting",this.scene.setGreetingDimmed(!0),this.audio.playChime("greeting"),this.syncUI()}closeGreetingMode(){this.mode==="greeting"&&(this.scene.setGreetingDimmed(!1),this.mode=this.isTurbo?"turbo":this.isExpanded?"galaxy":"compact",this.syncUI())}handleGestureTrigger(t,e){if(t==="open_palm")this.mode==="memory"&&this.closeMemoryViewer(),this.mode==="greeting"&&this.closeGreetingMode(),this.setExpanded(!0);else if(t==="fist")this.mode==="memory"&&this.closeMemoryViewer(),this.mode==="greeting"&&this.closeGreetingMode(),this.setExpanded(!1);else if(t==="back_of_hand")this.mode==="memory"&&this.closeMemoryViewer(),this.mode==="greeting"&&this.closeGreetingMode(),this.isExpanded||this.setExpanded(!0),this.setTurbo(e?!this.isTurbo:!0);else if(t==="v_sign")e&&this.mode==="greeting"?this.closeGreetingMode():this.openGreetingMode();else if(t==="pinch")e&&this.mode==="memory"?this.closeMemoryViewer():this.openMemoryViewer();else if(t==="swipe_left"||t==="swipe_right"){const i=t==="swipe_right"?1:-1;this.mode==="memory"?this.stepMemory(i):this.mode==="greeting"?(this.greetingPresetIdx=(this.greetingPresetIdx+i+Kn.length)%Kn.length,this.audio.playChime("swipe"),this.syncUI()):this.openMemoryViewer()}}toggleFullscreen(){var t,e,i;document.fullscreenElement?(i=document.exitFullscreen)==null||i.call(document):(e=(t=document.documentElement).requestFullscreen)==null||e.call(t)}bindKeyboard(){window.addEventListener("keydown",t=>{if(!(t.target instanceof HTMLInputElement||t.target instanceof HTMLTextAreaElement))if(t.code==="Space")t.preventDefault(),this.setExpanded(!this.isExpanded);else if(t.key==="t"||t.key==="T")this.isExpanded||this.setExpanded(!0),this.setTurbo(!this.isTurbo);else if(t.key==="m"||t.key==="M")this.mode==="memory"?this.closeMemoryViewer():this.openMemoryViewer();else if(t.key==="v"||t.key==="V"||t.key==="g"||t.key==="G")this.mode==="greeting"?this.closeGreetingMode():this.openGreetingMode();else if(t.key==="ArrowLeft")this.mode==="memory"?this.stepMemory(-1):this.mode==="greeting"&&(this.greetingPresetIdx=(this.greetingPresetIdx-1+Kn.length)%Kn.length,this.syncUI());else if(t.key==="ArrowRight")this.mode==="memory"?this.stepMemory(1):this.mode==="greeting"&&(this.greetingPresetIdx=(this.greetingPresetIdx+1)%Kn.length,this.syncUI());else if(t.key==="Escape")this.mode==="memory"&&this.closeMemoryViewer(),this.mode==="greeting"&&this.closeGreetingMode();else if(t.key==="b"||t.key==="B"){const e=this.audio.toggle();this.ui.setMusicEnabled(e)}else(t.key==="f"||t.key==="F")&&this.toggleFullscreen()})}syncUI(){const t=Kn[this.greetingPresetIdx],e=this.greetingLang==="en"?t.labelEn:t.labelZh;this.ui.setModeDisplay(this.mode,this.isExpanded,e),this.ui.updateMemoryViewer(this.mode==="memory",this.memories,this.activeMemoryIndex),this.ui.updateGreetingOverlay(this.mode==="greeting",this.greetingPresetIdx,this.greetingLang)}}new jS;
