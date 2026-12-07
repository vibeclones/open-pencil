import{c as e,l as t,s as n,u as r}from"./constants-ZM8gixXD.js";import{t as i}from"./preload-helper-BdWtUTC9.js";import{Qt as a,Xt as o,Zt as s,rn as c}from"./layout-wFXMNeFj.js";import{t as l}from"./groupBy-D2hoC06s.js";import{t as u}from"./partition-C6ajQGx4.js";import{a as d,i as f,r as p,t as m}from"./arrays-BCOu-Xh9.js";import{At as h,B as g,F as _,Nt as v,Ot as y,P as b,Pt as x,R as ee,at as S,c as C,ct as te,g as ne,h as w,m as re,n as ie,ot as ae,ut as oe,v as se,wt as ce,z as le}from"./paragraphs-BWttHo82.js";import{t as ue}from"./clamp-Dd1_o4QK.js";import{t as de}from"./invert-DeX_x2Mq.js";import{_ as fe,a as pe,f as me,g as he,p as ge,v as _e}from"./shows-C388_L59.js";import{t as ve}from"./omit-D6pUlkfa.js";import{$t as ye,C as be,D as xe,Dt as Se,F as Ce,Jt as we,Nt as Te,P as Ee,Rt as De,T as Oe,Tt as ke,Ut as Ae,V as je,Wt as Me,Zt as Ne,cn as Pe,ct as Fe,dt as Ie,fr as Le,it as Re,j as ze,k as Be,m as Ve,n as T,on as E,ot as He,qt as Ue,ut as We,v as Ge,vn as Ke}from"./fields-DWqaAmy4.js";import{t as qe}from"./pick-BIfRzfj9.js";import{p as Je}from"./sizing-CQdSpJXC.js";import{$ as Ye,A as D,C as Xe,D as Ze,F as Qe,G as $e,H as O,M as et,O as tt,P as nt,U as k,V as A,W as rt,X as j,Y as M,a as it,gt as at,h as ot,ht as st,i as N,k as ct,n as P,nt as F,ot as I,p as lt,r as ut}from"./dist-C9uZ3kJG.js";import{P as dt,R as ft}from"./model-QH9SHZP0.js";import{g as pt,h as mt,o as ht,r as gt,t as _t,v as vt}from"./timeline-D4aXhxsl.js";import{C as yt,E as bt,P as xt,ft as St,k as Ct,rt as wt}from"./nanoevents-C2fcSo5j.js";import{_ as Tt}from"./pieces-D-BMrtNF.js";import{J as Et,Y as Dt,c as Ot,j as kt,m as At,o as jt}from"./model-CPFThqIy.js";import{C as Mt,O as Nt,f as Pt,g as Ft,l as It,p as Lt,y as Rt}from"./bindings-B29RQmMd.js";import{c as zt,f as Bt,y as Vt}from"./value-CIltqdIe.js";import{t as Ht}from"./random-gYa_nnkk.js";import{l as Ut,o as Wt,t as Gt}from"./graph-ClrUjAmb.js";import{D as Kt,M as qt,k as Jt}from"./name-BC_WWi0G.js";import{c as Yt}from"./motion-CB-RtPeG.js";import{I as Xt,K as Zt,z as Qt}from"./tiles-iT_Mo1ZR.js";import{i as $t}from"./lists-NqanBuHD.js";import{r as en}from"./kinds-DObli5nU.js";import{a as tn,d as nn}from"./slides-TuGSJ3oM.js";import{_ as rn,a as an,g as L,h as R,i as on,m as sn,n as cn,o as ln,p as un,r as dn,s as fn,t as pn,u as mn,v as hn}from"./paint-JqWC-bvy.js";import{r as gn,t as _n}from"./source-metadata-0WXJVCfW.js";import{A as vn,C as yn,D as bn,E as xn,O as Sn,T as Cn,_ as wn,a as Tn,b as En,c as Dn,f as On,g as kn,h as An,i as jn,k as Mn,l as Nn,m as Pn,n as Fn,p as In,r as Ln,s as Rn,t as zn,u as Bn,v as Vn,w as Hn,x as Un,y as Wn}from"./bindings-DHzDACnu.js";import{a as Gn,i as Kn,n as qn,r as Jn,s as Yn,u as Xn}from"./browser-mWGoMIoz.js";var Zn=j(A(),ot()),Qn=N(),$n=I(),er=O({r:Zn,g:Zn,b:Zn,a:Zn});function tr(e,t){let n=t.get(e);if(n)return n;let r=e>0?j(O({operator:M(Ee),operands:j(P(tr(e-1,t)),nt(1),et(3))}),it(e=>e.operands.length===Bt(e.operator),`Wrong number of operands`)):void 0,i=Ze(e=>typeof e==`number`?Zn:typeof e==`boolean`?Qn:typeof e==`string`?$n:typeof e==`object`&&e&&`operator`in e&&r?r:typeof e==`object`&&e&&`aliasId`in e?Oe:er);return t.set(e,i),i}function nr(e){try{let t=zt(e.value);return t===void 0||t===e.type}catch{return!1}}var rr=j(O({expression:ct(`FORMULA`),type:M([`FLOAT`,`BOOLEAN`,`STRING`,`COLOR`]),value:tr(64,new Map)}),it(nr,`Formula operands do not fit their operators`)),ir=[`NONE`,`DISSOLVE`,`SLIDE_FROM_LEFT`,`SLIDE_FROM_RIGHT`,`SLIDE_FROM_BOTTOM`,`SLIDE_FROM_TOP`,`PUSH_FROM_LEFT`,`PUSH_FROM_RIGHT`,`PUSH_FROM_BOTTOM`,`PUSH_FROM_TOP`,`MOVE_FROM_LEFT`,`MOVE_FROM_RIGHT`,`MOVE_FROM_TOP`,`MOVE_FROM_BOTTOM`,`SLIDE_OUT_TO_LEFT`,`SLIDE_OUT_TO_RIGHT`,`SLIDE_OUT_TO_TOP`,`SLIDE_OUT_TO_BOTTOM`,`MOVE_OUT_TO_LEFT`,`MOVE_OUT_TO_RIGHT`,`MOVE_OUT_TO_TOP`,`MOVE_OUT_TO_BOTTOM`,`SMART_ANIMATE`],ar=[`FADE`,`SLIDE_FROM_LEFT`,`SLIDE_FROM_RIGHT`,`SLIDE_FROM_TOP`,`SLIDE_FROM_BOTTOM`],or={POLYGON:`REGULAR_POLYGON`,GROUP:`FRAME`,COMPONENT:`SYMBOL`,COMPONENT_SET:`FRAME`,SPEC:`FRAME`,CANVAS:`RECTANGLE`};function sr(e){return or[e]??e}function cr(e){let[t,n,r,i,a,o]=Tt(e);return{m00:t,m01:n,m02:r,m10:i,m11:a,m12:o}}function z(e){let t=Math.fround(e);for(let e=1;e<10;e++){let n=Number(t.toPrecision(e));if(Math.fround(n)===t)return n}return e}function lr(e){return e===`commandsBlob`||e===`vectorNetworkBlob`||e===`dataBlob`}function ur(e){let t=2166136261;for(let n of e)t=Math.imul(t^n,16777619);return t>>>0}function dr(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}var fr=class{blobs;byKey=new Map;constructor(e=[]){this.blobs=e}add(e){let t=ur(e),n=this.byKey.get(t),r=n?.find(t=>dr(this.blobs[t],e));if(r!==void 0)return r;let i=this.blobs.push(e)-1;return n?n.push(i):this.byKey.set(t,[i]),i}};function pr(e,t){return hr(e,t)}function mr(e,t){return gr(e,t)}function hr(e,t){return e instanceof Uint8Array?e:Array.isArray(e)?e.map(e=>hr(e,t)):!e||typeof e!=`object`?e:Object.fromEntries(Object.entries(e).map(([e,n])=>[e,lr(e)&&typeof n==`number`?t(n):hr(n,t)]))}function gr(e,t){if(e instanceof Uint8Array||!e||typeof e!=`object`)return e;if(Array.isArray(e)){let n;return e.forEach((r,i)=>{let a=gr(r,t);Object.is(a,r)||(n??=e.slice(),n[i]=a)}),n??e}let n;for(let[r,i]of Object.entries(e)){let a=lr(r)&&typeof i==`number`?t(i):gr(i,t);Object.is(a,i)||(n??={...e},n[r]=a)}return n??e}function _r(e){if(!e||typeof e!=`object`)return!1;let t=e;return Number.isFinite(t.sessionID)&&Number.isFinite(t.localID)}function vr(e,t){return e?`fig-guide:${e.sessionID}:${e.localID}`:`guide:${t}`}function yr(e){if(!Array.isArray(e))return[];let t=[];for(let[n,r]of e.entries()){if(!r||typeof r!=`object`)continue;let e=r;if(typeof e.offset!=`number`||!Number.isFinite(e.offset))continue;let i=_r(e.guid)?e.guid:void 0;e.axis===`X`?t.push({id:vr(i,n),axis:`x`,position:e.offset,...i?{figGuid:i}:{}}):e.axis===`Y`&&t.push({id:vr(i,n),axis:`y`,position:e.offset,...i?{figGuid:i}:{}})}return t}function br(e){return e.map(e=>({axis:e.axis===`x`?`X`:`Y`,offset:e.position,...e.figGuid?{guid:e.figGuid}:{}}))}function xr(e){let t={};for(let n of e.split(`,`).map(e=>e.trim())){let e=n.indexOf(`=`);e!==-1&&(t[n.slice(0,e).trim()]=n.slice(e+1).trim())}return t}function Sr(e){return Object.entries(e).map(([e,t])=>`${e}=${t}`).join(`, `)}function Cr(e,t){let n=e.baselines??[];if(e.logicalIndexToCharacterOffsetMap?.length!==t.length+1||n.length!==1)return!1;let r=n[0].position.y;return(e.glyphs??[]).every(e=>(e.rotation??0)===0&&e.position.y===r)}function wr(e){if(!e.emojiCodePoints?.length)return{};let t={emojiCodePoints:[...e.emojiCodePoints]};return e.emojiImageSet===`NOTO`&&(t.emojiImageSet=`NOTO`),t}function Tr(e,t,n){if(!e||Cr(e,n))return[];let r=[],i=e.truncationStartIndex??-1,a=e.glyphs??[];for(let e of i>=0?a.slice(0,i):a){let n=e.commandsBlob===void 0?void 0:t[e.commandsBlob];if(!n)return[];let i=e.advance*e.fontSize;r.push({commandsBlob:n,x:e.position.x,y:e.position.y,fontSize:e.fontSize,firstCharacter:e.firstCharacter,rotation:e.rotation,advance:Number.isFinite(i)?i:void 0,...wr(e)})}return r}var Er=new Int32Array(1),Dr=new Float32Array(Er.buffer),Or=new TextDecoder,B=class{_data;_index;length;constructor(e){if(e&&!(e instanceof Uint8Array))throw Error(`Must initialize a ByteBuffer with a Uint8Array`);this._data=e||new Uint8Array(256),this._index=0,this.length=e?e.length:0}get offset(){return this._index}set offset(e){this._index=e}get bytes(){return this._data}toUint8Array(){return this._data.subarray(0,this.length)}readByte(){return this._data[this._index++]}readByteArray(){let e=this.readVarUint(),t=this._index;return this._index=t+e,this._data.slice(t,t+e)}skipByteArray(){let e=this.readVarUint();this._index+=e}readVarFloat(){let e=this._index,t=this._data,n=t[e];if(n===0)return this._index=e+1,0;let r=n|t[e+1]<<8|t[e+2]<<16|t[e+3]<<24;return this._index=e+4,r=r<<23|r>>>9,Er[0]=r,Dr[0]}readVarUint(){let e=this._data,t=this._index,n=e[t++],r=n&127;return n<128||(n=e[t++],r|=(n&127)<<7,n<128)||(n=e[t++],r|=(n&127)<<14,n<128)||(n=e[t++],r|=(n&127)<<21,n<128)?(this._index=t,r):(n=e[t++],r|=(n&127)<<28,this._index=t,r>>>0)}readVarInt(){let e=this.readVarUint()|0;return e&1?~(e>>>1):e>>>1}readVarUint64(){let e=BigInt(0),t=BigInt(0),n=BigInt(7),r=this.readByte();for(;r&128&&t<56;)e|=BigInt(r&127)<<t,t+=n,r=this.readByte();return e|=BigInt(r)<<t,e}readVarInt64(){let e=this.readVarUint64(),t=BigInt(1),n=e&t;return e>>=t,n?~e:e}readString(){let e=this._index,t=this.findStringTerminator(e);return this._index=t+1,Or.decode(this._data.subarray(e,t))}skipString(){this._index=this.findStringTerminator(this._index)+1}findStringTerminator(e){let t=this._data,n=e;for(;n<t.length&&t[n]!==0;)n++;if(n>=t.length)throw Error(`Unterminated string in Kiwi message`);return n}_growBy(e){if(this.length+e>this._data.length){let t=new Uint8Array(this.length+e<<1);t.set(this._data),this._data=t}this.length+=e}writeByte(e){let t=this.length;this._growBy(1),this._data[t]=e}writeByteArray(e){if(!(e instanceof Uint8Array)&&!Array.isArray(e))throw TypeError(`Expected byte array`);this.writeVarUint(e.length);let t=this.length;this._growBy(e.length),this._data.set(e,t)}writeVarFloat(e){let t=this.length;Dr[0]=e;let n=Er[0];if(n=n>>>23|n<<9,!(n&255)){this.writeByte(0);return}this._growBy(4);let r=this._data;r[t]=n,r[t+1]=n>>8,r[t+2]=n>>16,r[t+3]=n>>24}writeVarUint(e){if(e<0||e>4294967295)throw Error(`Outside uint range: `+e);do{let t=e&127;e>>>=7,this.writeByte(e?t|128:t)}while(e)}writeVarInt(e){if(e<-2147483648||e>2147483647)throw Error(`Outside int range: `+e);this.writeVarUint((e<<1^e>>31)>>>0)}writeVarUint64(e){if(typeof e==`string`)e=BigInt(e);else if(typeof e!=`bigint`)throw Error(`Expected bigint but got ${typeof e}: ${String(e)}`);if(e<0||e>BigInt(`0xFFFFFFFFFFFFFFFF`))throw Error(`Outside uint64 range: `+e);let t=BigInt(127),n=BigInt(7);for(let r=0;e>t&&r<8;r++)this.writeByte(Number(e&t)|128),e>>=n;this.writeByte(Number(e))}writeVarInt64(e){if(typeof e==`string`)e=BigInt(e);else if(typeof e!=`bigint`)throw Error(`Expected bigint but got ${typeof e}: ${String(e)}`);if(e<-BigInt(`0x8000000000000000`)||e>BigInt(`0x7FFFFFFFFFFFFFFF`))throw Error(`Outside int64 range: `+e);let t=BigInt(1);this.writeVarUint64(e<0?~(e<<t):e<<t)}writeString(e){let t;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);if(n+1===e.length||r<55296||r>=56320)t=r;else{let i=e.charCodeAt(++n);t=(r<<10)+i+-56613888}if(t===0)throw Error(`Cannot encode a string containing the null character`);t<128?this.writeByte(t):(t<2048?this.writeByte(t>>6&31|192):(t<65536?this.writeByte(t>>12&15|224):(this.writeByte(t>>18&7|240),this.writeByte(t>>12&63|128)),this.writeByte(t>>6&63|128)),this.writeByte(t&63|128))}this.writeByte(0)}};function V(e){return JSON.stringify(e)}function H(e,t,n){var r=Error(e);throw r.line=t,r.column=n,r}var U={BOOL:0,BYTE:1,INT:2,UINT:3,FLOAT:4,STRING:5,INT64:6,UINT64:7,ENUM:8,STRUCT:9,MESSAGE:10},kr=new Map([[`bool`,U.BOOL],[`byte`,U.BYTE],[`int`,U.INT],[`uint`,U.UINT],[`float`,U.FLOAT],[`string`,U.STRING],[`int64`,U.INT64],[`uint64`,U.UINT64]]),Ar={ENUM:U.ENUM,STRUCT:U.STRUCT,MESSAGE:U.MESSAGE},jr=Symbol(`header bytes`),Mr=Symbol(`header start`),Nr=Symbol(`header whole decoder`);function Pr(e){let t=Reflect.get(e,jr),n=Reflect.get(e,Mr),r=Reflect.get(e,Nr);if(!(t instanceof Uint8Array)||typeof n!=`number`||typeof r!=`function`)return;let i=new B(t);return i.offset=n,r(i)}function Fr(e,t,n){Reflect.defineProperty(e,t,{value:n,enumerable:!1})}function Ir(){throw Error(`Attempted to parse invalid message`)}function Lr(e,t){let n=new Map;for(let t of e.definitions)n.set(t.name,t);let r=new Map,i=e.definitions.map(e=>{let n=[],i=[],a=[],o=new Map;if(e.kind===`ENUM`)for(let t of e.fields)a[t.value]=t.name,o.set(t.name,t.value);let s=t?.[e.name],c={name:e.name,kind:e.kind,fields:n,byId:i,names:a,values:o,header:e.kind===`MESSAGE`&&s!==void 0};return r.set(e.name,c),c});return e.definitions.forEach((e,a)=>{if(e.kind===`ENUM`)return;let o=i[a],s=o.fields,c=o.byId,l=t?.[e.name];for(let t of e.fields){let e=Rr(t,l,n,r);s.push(e),c[t.value]=e}}),i}function Rr(e,t,n,r){let i=e.type;i===null&&H(`Invalid type null for field `+V(e.name),e.line,e.column);let a=kr.get(i),o=a===void 0?n.get(i):void 0;return a===void 0&&!o&&H(`Invalid type `+V(i)+` for field `+V(e.name),e.line,e.column),{name:e.name,id:e.value,isArray:e.isArray,isDeprecated:e.isDeprecated,type:a??Ar[o.kind],definition:o?r.get(o.name)??null:null,kept:t===void 0||t.includes(e.name)}}function zr(e,t){let n=Lr(e,t),r=new Map(n.map(e=>[e.name,e])),i=0,a=new WeakMap,o=e=>{let t=r.get(e);return t||H(`Invalid type `+V(e),0,0),t},s=(e,t)=>{switch(e.type){case U.BOOL:return!!t.readByte();case U.BYTE:return t.readByte();case U.INT:return t.readVarInt();case U.UINT:return t.readVarUint();case U.FLOAT:return t.readVarFloat();case U.STRING:return t.readString();case U.INT64:return t.readVarInt64();case U.UINT64:return t.readVarUint64();case U.ENUM:return e.definition.names[t.readVarUint()];default:return f(e.definition,t)}},c=(e,t)=>{if(!e.isArray)return s(e,t);if(e.type===U.BYTE)return t.readByteArray();let n=t.readVarUint(),r=Array.from({length:n});for(let i=0;i<n;i++)r[i]=s(e,t);return r},l=(e,t)=>{switch(e.type){case U.BOOL:case U.BYTE:t.readByte();return;case U.INT:case U.UINT:case U.ENUM:t.readVarUint();return;case U.FLOAT:t.readVarFloat();return;case U.STRING:t.skipString();return;case U.INT64:case U.UINT64:t.readVarUint64();return;case U.STRUCT:for(let n of e.definition.fields)u(n,t);return;default:{let n=e.definition.byId;for(let e=t.readVarUint();e!==0;e=t.readVarUint())u(n[e]??Ir(),t)}}},u=(e,t)=>{if(!e.isArray){l(e,t);return}if(e.type===U.BYTE){t.skipByteArray();return}for(let n=t.readVarUint();n>0;n--)l(e,t)},d=(e,t,n)=>{e.isDeprecated?u(e,t):n[e.name]=c(e,t)},f=(e,t)=>{let n={};if(e.kind===`STRUCT`){for(let r of e.fields)d(r,t,n);return n}let r=e.header&&i===0;r&&(Fr(n,jr,t.bytes),Fr(n,Mr,t.offset),Fr(n,Nr,p(e)));let a=e.byId;for(let e=t.readVarUint();e!==0;e=t.readVarUint()){let i=a[e]??Ir();r&&!i.kept?u(i,t):d(i,t,n)}return n},p=e=>{let t=a.get(e);return t||(t=t=>{i++;try{return f(e,t)}finally{i--}},a.set(e,t)),t},m=(e,t,n)=>{switch(e.type){case U.BOOL:case U.BYTE:n.writeByte(t);return;case U.INT:n.writeVarInt(t);return;case U.UINT:n.writeVarUint(t);return;case U.FLOAT:n.writeVarFloat(t);return;case U.STRING:n.writeString(t);return;case U.INT64:n.writeVarInt64(t);return;case U.UINT64:n.writeVarUint64(t);return;case U.ENUM:{let r=e.definition,i=r.values.get(t);if(i===void 0)throw Error(`Invalid value `+JSON.stringify(t)+` for enum `+V(r.name));n.writeVarUint(i);return}default:g(e.definition,t,n)}},h=(e,t,n)=>{if(!e.isArray){m(e,t,n);return}if(e.type===U.BYTE){n.writeByteArray(t);return}let r=t;n.writeVarUint(r.length);for(let t of r)m(e,t,n)},g=(e,t,n)=>{let r=e.kind===`MESSAGE`;for(let i of e.fields){if(i.isDeprecated)continue;let e=t[i.name];if(e!=null)r&&n.writeVarUint(i.id),h(i,e,n);else if(!r)throw Error(`Missing required field `+V(i.name))}r&&n.writeVarUint(0)};return{definitions:n,definition:o,read:c,skip:u,write:h,decode:f,encode:g}}function Br(e,t){let n=zr(e,t),r={ByteBuffer:B,schema:n};for(let e of n.definitions){if(e.kind===`ENUM`){let t={};for(let[n,r]of e.values)t[n]=r,t[r]=n;r[e.name]=t;continue}r[`decode`+e.name]=t=>n.decode(e,t instanceof r.ByteBuffer?t:new r.ByteBuffer(t)),r[`encode`+e.name]=(t,i)=>{let a=i??new r.ByteBuffer;return n.encode(e,t,a),i?void 0:a.toUint8Array()}}return r}var Vr=[`bool`,`byte`,`int`,`uint`,`float`,`string`,`int64`,`uint64`],Hr=[`ENUM`,`STRUCT`,`MESSAGE`];function Ur(e){let t=e instanceof B?e:new B(e),n=t.readVarUint(),r=[];for(let e=0;e<n;e++){let e=t.readString(),n=t.readByte(),i=t.readVarUint(),a=[];for(let e=0;e<i;e++){let e=t.readString(),r=t.readVarInt(),i=!!(t.readByte()&1),o=t.readVarUint();a.push({name:e,line:0,column:0,type:Hr[n]===`ENUM`?null:r,isArray:i,isDeprecated:!1,value:o})}r.push({name:e,line:0,column:0,kind:Hr[n],fields:a})}for(let e=0;e<n;e++){let t=r[e].fields;for(let e=0;e<t.length;e++){let n=t[e],i=n.type;if(i!==null&&i<0){if(~i>=Vr.length)throw Error(`Invalid type `+i);n.type=Vr[~i]}else{if(i!==null&&i>=r.length)throw Error(`Invalid type `+i);n.type=i===null?null:r[i].name}}}return{package:null,definitions:r}}function Wr(e){let t=new B,n=e.definitions,r={};t.writeVarUint(n.length);for(let e=0;e<n.length;e++)r[n[e].name]=e;for(let e=0;e<n.length;e++){let i=n[e];t.writeString(i.name),t.writeByte(Hr.indexOf(i.kind)),t.writeVarUint(i.fields.length);for(let e=0;e<i.fields.length;e++){let n=i.fields[e],a=Vr.indexOf(n.type);t.writeString(n.name),t.writeVarInt(a===-1?r[n.type]:~a),t.writeByte(+!!n.isArray),t.writeVarUint(n.value)}}return t.toUint8Array()}var Gr=[`bool`,`byte`,`float`,`int`,`int64`,`string`,`uint`,`uint64`],Kr=[`ByteBuffer`,`package`],qr=/((?:-|\b)\d+\b|[=;{}]|\[\]|\[deprecated\]|\b[A-Za-z_][A-Za-z0-9_]*\b|\/\/.*|\s+)/g,Jr=/^[A-Za-z_][A-Za-z0-9_]*$/,Yr=/^\/\/.*|\s+$/,Xr=/^=$/,Zr=/^$/,Qr=/^;$/,$r=/^-?\d+$/,ei=/^\{$/,ti=/^\}$/,ni=/^\[\]$/,ri=/^enum$/,ii=/^struct$/,ai=/^message$/,oi=/^package$/,si=/^\[deprecated\]$/;function ci(e){let t=e.split(qr),n=[],r=0,i=0;for(let e=0;e<t.length;e++){let a=t[e];e&1?Yr.test(a)||n.push({text:a,line:i+1,column:r+1}):a!==``&&H(`Syntax error `+V(a),i+1,r+1);let o=a.split(`
`);o.length>1&&(r=0),i+=o.length-1,r+=o[o.length-1].length}return n.push({text:``,line:i,column:r}),n}function li(e){function t(){return e[s]}function n(e){return e.test(t().text)?(s++,!0):!1}function r(e,r){if(!n(e)){let e=t();H(`Expected `+r+` but found `+V(e.text),e.line,e.column)}}function i(){let e=t();H(`Unexpected token `+V(e.text),e.line,e.column)}let a=[],o=null,s=0;for(n(oi)&&(o=t().text,r(Jr,`identifier`),r(Qr,`";"`));s<e.length&&!n(Zr);){let e=[],o;n(ri)?o=`ENUM`:n(ii)?o=`STRUCT`:n(ai)?o=`MESSAGE`:i();let s=t();for(r(Jr,`identifier`),r(ei,`"{"`);!n(ti);){let i=null,a=!1,s=!1;o!==`ENUM`&&(i=t().text,r(Jr,`identifier`),a=n(ni));let c=t();r(Jr,`identifier`);let l=null;o!==`STRUCT`&&(r(Xr,`"="`),l=t(),r($r,`integer`),(l.text|0)+``!==l.text&&H(`Invalid integer `+V(l.text),l.line,l.column));let u=t();n(si)&&(o!==`MESSAGE`&&H(`Cannot deprecate this field`,u.line,u.column),s=!0),r(Qr,`";"`),e.push({name:c.text,line:c.line,column:c.column,type:i,isArray:a,isDeprecated:s,value:l===null?e.length+1:l.text|0})}a.push({name:s.text,line:s.line,column:s.column,kind:o,fields:e})}return{package:o,definitions:a}}function ui(e){let t=Gr.slice(),n={};for(let r=0;r<e.definitions.length;r++){let i=e.definitions[r];t.includes(i.name)&&H(`The type `+V(i.name)+` is defined twice`,i.line,i.column),Kr.includes(i.name)&&H(`The type name `+V(i.name)+` is reserved`,i.line,i.column),t.push(i.name),n[i.name]=i}for(let n=0;n<e.definitions.length;n++){let r=e.definitions[n],i=r.fields;if(r.kind===`ENUM`||i.length===0)continue;for(let e=0;e<i.length;e++){let n=i[e];t.includes(n.type)||H(`The type `+V(n.type)+` is not defined for field `+V(n.name),n.line,n.column)}let a=[];for(let e=0;e<i.length;e++){let t=i[e];a.includes(t.value)&&H(`The id for field `+V(t.name)+` is used twice`,t.line,t.column),t.value<=0&&H(`The id for field `+V(t.name)+` must be positive`,t.line,t.column),a.push(t.value)}}let r={},i=e=>{let t=n[e];if(t&&t.kind===`STRUCT`&&(r[e]===1&&H(`Recursive nesting of `+V(e)+` is not allowed`,t.line,t.column),r[e]!==2&&t)){r[e]=1;let n=t.fields;for(let e=0;e<n.length;e++){let t=n[e];t.isArray||i(t.type)}r[e]=2}return!0};for(let t=0;t<e.definitions.length;t++)i(e.definitions[t].name)}function di(e){let t=li(ci(e));return ui(t),t}function fi(e){for(let t of e.definitions)pi(t),t.kind===`ENUM`&&mi(t)}function pi(e){let t=new Set;for(let n of e.fields)t.has(n.name)&&H(`The field ${V(n.name)} is defined twice in ${V(e.name)}`,n.line,n.column),t.add(n.name)}function mi(e){let t=new Set;for(let n of e.fields)t.has(n.value)&&H(`The enum value ${n.value} is used twice in ${V(e.name)}`,n.line,n.column),t.add(n.value)}var hi=di(`enum MessageType {
  JOIN_START = 0;
  NODE_CHANGES = 1;
  USER_CHANGES = 2;
  JOIN_END = 3;
  SIGNAL = 4;
  STYLE = 5;
  STYLE_SET = 6;
  JOIN_START_SKIP_RELOAD = 7;
  NOTIFY_SHOULD_UPGRADE = 8;
  UPGRADE_DONE = 9;
  UPGRADE_REFRESH = 10;
  SCENE_GRAPH_QUERY = 11;
  SCENE_GRAPH_REPLY = 12;
  DIFF = 13;
  CLIENT_BROADCAST = 14;
  JOIN_START_JOURNALED = 15;
  STREAM_START = 16;
  STREAM_END = 17;
  INTERACTIVE_SLIDE_CHANGE = 18;
  RECONNECT_SCENE_GRAPH_QUERY = 19;
  RECONNECT_SCENE_GRAPH_REPLY = 20;
  JOIN_END_INCREMENTAL_RECONNECT = 21;
  NODE_STATUS_CHANGE = 22;
  CLIENT_RENDERED = 23;
  BUZZ_APPROVAL_CHANGE = 24;
}

enum Axis {
  X = 0;
  Y = 1;
}

enum Access {
  READ_ONLY = 0;
  READ_WRITE = 1;
}

enum NodePhase {
  CREATED = 0;
  REMOVED = 1;
}

enum FrameUnits {
  PIXELS = 0;
  INCHES = 1;
  MM = 2;
  CM = 3;
}

enum WindingRule {
  NONZERO = 0;
  ODD = 1;
}

enum NodeType {
  NONE = 0;
  DOCUMENT = 1;
  CANVAS = 2;
  GROUP = 3;
  FRAME = 4;
  BOOLEAN_OPERATION = 5;
  VECTOR = 6;
  STAR = 7;
  LINE = 8;
  ELLIPSE = 9;
  RECTANGLE = 10;
  REGULAR_POLYGON = 11;
  ROUNDED_RECTANGLE = 12;
  TEXT = 13;
  SLICE = 14;
  SYMBOL = 15;
  INSTANCE = 16;
  STICKY = 17;
  SHAPE_WITH_TEXT = 18;
  CONNECTOR = 19;
  CODE_BLOCK = 20;
  WIDGET = 21;
  STAMP = 22;
  MEDIA = 23;
  HIGHLIGHT = 24;
  SECTION = 25;
  SECTION_OVERLAY = 26;
  WASHI_TAPE = 27;
  VARIABLE = 28;
  TABLE = 29;
  TABLE_CELL = 30;
  VARIABLE_SET = 31;
  SLIDE = 32;
  ASSISTED_LAYOUT = 33;
  INTERACTIVE_SLIDE_ELEMENT = 34;
  VARIABLE_OVERRIDE = 35;
  MODULE = 36;
  SLIDE_GRID = 37;
  SLIDE_ROW = 38;
  RESPONSIVE_SET = 39;
  CODE_COMPONENT = 40;
  TEXT_PATH = 41;
  CODE_INSTANCE = 42;
  CODE_LIBRARY = 43;
  CODE_FILE = 44;
  CODE_LAYER = 45;
  BRUSH = 46;
  MANAGED_STRING = 47;
  TRANSFORM = 48;
  CMS_RICH_TEXT = 49;
  REPEATER = 50;
  JSX = 51;
  EMBEDDED_PROTOTYPE = 52;
  REACT_FIBER = 53;
  RESPONSIVE_NODE_SET = 54;
  WEBPAGE = 55;
  KEYFRAME = 56;
  KEYFRAME_TRACK = 57;
  ANIMATION_PRESET_INSTANCE = 58;
  CODE_EMBED = 59;
  BINARY_FILE = 60;
  SPEC_BLOCK = 61;
  TOOL_INSTANCE = 62;
  CUSTOM_EFFECT_INSTANCE = 63;
  NATIVE_CODE_LAYER_INSTANCE = 64;
}

enum ShapeWithTextType {
  SQUARE = 0;
  ELLIPSE = 1;
  DIAMOND = 2;
  TRIANGLE_UP = 3;
  TRIANGLE_DOWN = 4;
  ROUNDED_RECTANGLE = 5;
  PARALLELOGRAM_RIGHT = 6;
  PARALLELOGRAM_LEFT = 7;
  ENG_DATABASE = 8;
  ENG_QUEUE = 9;
  ENG_FILE = 10;
  ENG_FOLDER = 11;
  TRAPEZOID = 12;
  PREDEFINED_PROCESS = 13;
  SHIELD = 14;
  DOCUMENT_SINGLE = 15;
  DOCUMENT_MULTIPLE = 16;
  MANUAL_INPUT = 17;
  HEXAGON = 18;
  CHEVRON = 19;
  PENTAGON = 20;
  OCTAGON = 21;
  STAR = 22;
  PLUS = 23;
  ARROW_LEFT = 24;
  ARROW_RIGHT = 25;
  SUMMING_JUNCTION = 26;
  OR = 27;
  SPEECH_BUBBLE = 28;
  INTERNAL_STORAGE = 29;
}

enum BlendMode {
  PASS_THROUGH = 0;
  NORMAL = 1;
  DARKEN = 2;
  MULTIPLY = 3;
  LINEAR_BURN = 4;
  COLOR_BURN = 5;
  LIGHTEN = 6;
  SCREEN = 7;
  LINEAR_DODGE = 8;
  COLOR_DODGE = 9;
  OVERLAY = 10;
  SOFT_LIGHT = 11;
  HARD_LIGHT = 12;
  DIFFERENCE = 13;
  EXCLUSION = 14;
  HUE = 15;
  SATURATION = 16;
  COLOR = 17;
  LUMINOSITY = 18;
  UNSET = 19;
}

enum PaintType {
  SOLID = 0;
  GRADIENT_LINEAR = 1;
  GRADIENT_RADIAL = 2;
  GRADIENT_ANGULAR = 3;
  GRADIENT_DIAMOND = 4;
  IMAGE = 5;
  EMOJI = 6;
  VIDEO = 7;
  PATTERN = 8;
  NOISE = 9;
  CUSTOM = 10;
}

enum ImageScaleMode {
  STRETCH = 0;
  FIT = 1;
  FILL = 2;
  TILE = 3;
}

enum EffectType {
  INNER_SHADOW = 0;
  DROP_SHADOW = 1;
  FOREGROUND_BLUR = 2;
  BACKGROUND_BLUR = 3;
  REPEAT = 4;
  SYMMETRY = 5;
  GRAIN = 6;
  NOISE = 7;
  GLASS = 8;
  CUSTOM = 9;
}

enum TextCase {
  ORIGINAL = 0;
  UPPER = 1;
  LOWER = 2;
  TITLE = 3;
  SMALL_CAPS = 4;
  SMALL_CAPS_FORCED = 5;
}

enum TextDecoration {
  NONE = 0;
  UNDERLINE = 1;
  STRIKETHROUGH = 2;
}

enum TextDecorationStyle {
  SOLID = 0;
  DOTTED = 1;
  WAVY = 2;
}

enum LeadingTrim {
  NONE = 0;
  CAP_HEIGHT = 1;
}

enum NumberUnits {
  RAW = 0;
  PIXELS = 1;
  PERCENT = 2;
}

enum ConstraintType {
  MIN = 0;
  CENTER = 1;
  MAX = 2;
  STRETCH = 3;
  SCALE = 4;
  FIXED_MIN = 5;
  FIXED_MAX = 6;
}

enum StrokeAlign {
  CENTER = 0;
  INSIDE = 1;
  OUTSIDE = 2;
  OFFSET = 3;
}

enum StrokeCap {
  NONE = 0;
  ROUND = 1;
  SQUARE = 2;
  ARROW_LINES = 3;
  ARROW_EQUILATERAL = 4;
  DIAMOND_FILLED = 5;
  TRIANGLE_FILLED = 6;
  HIGHLIGHT = 7;
  WASHI_TAPE_1 = 8;
  WASHI_TAPE_2 = 9;
  WASHI_TAPE_3 = 10;
  WASHI_TAPE_4 = 11;
  WASHI_TAPE_5 = 12;
  WASHI_TAPE_6 = 13;
  CIRCLE_FILLED = 14;
  ERD_ZERO_OR_ONE = 15;
  ERD_EXACTLY_ONE = 16;
  ERD_ZERO_OR_MORE = 17;
  ERD_ONE_OR_MORE = 18;
  ERD_ONE = 19;
  ERD_MANY = 20;
}

enum StrokeJoin {
  MITER = 0;
  BEVEL = 1;
  ROUND = 2;
}

enum BooleanOperation {
  UNION = 0;
  INTERSECT = 1;
  SUBTRACT = 2;
  XOR = 3;
}

enum TextAlignHorizontal {
  LEFT = 0;
  CENTER = 1;
  RIGHT = 2;
  JUSTIFIED = 3;
}

enum TextAlignVertical {
  TOP = 0;
  CENTER = 1;
  BOTTOM = 2;
}

enum MouseCursor {
  DEFAULT = 0;
  CROSSHAIR = 1;
  EYEDROPPER = 2;
  HAND = 3;
  PAINT_BUCKET = 4;
  PEN = 5;
  PENCIL = 6;
  MARKER = 7;
  ERASER = 8;
  HIGHLIGHTER = 9;
  LASSO = 10;
}

enum VectorMirror {
  NONE = 0;
  ANGLE = 1;
  ANGLE_AND_LENGTH = 2;
}

enum DashMode {
  CLIP = 0;
  STRETCH = 1;
}

message GeoBundleParam {
  uint key = 1;
  float number = 2;
  Vector vector = 3;
  Color color = 4;
  GUID node = 5;
  float[] numbers = 6;
  uint integer = 7;
  uint64 big = 8;
  bool flag = 9;
  string text = 10;
}

message GeoBundleColumn {
  uint key = 1;
  float[] numbers = 2;
  uint[] integers = 3;
  GUID[] guids = 4;
}

message GeoBundleOpRow {
  uint kind = 1;
  uint[] inputs = 2;
  GUID id = 3;
  bool disabled = 4;
  GeoBundleParam[] params = 5;
  GeoBundleColumn[] columns = 6;
}

message GeoBundleHead {
  GUID id = 1;
  GeoBundleParam[] params = 2;
}

message GeoBundleLayerRow {
  uint kind = 1;
  GUID id = 2;
  uint geoIndex = 3;
  uint paintIndex = 4;
  GeoBundleParam[] params = 5;
  GeoBundleHead[] heads = 6;
  GeoBundleColumn[] records = 7;
}

message GeoBundleTable {
  uint kind = 1;
  GUID id = 2;
  GeoBundleColumn[] columns = 3;
}

message GeoBundle {
  GeoBundleOpRow[] ops = 1;
  GeoBundleLayerRow[] layers = 2;
  GeoBundleTable[] tables = 3;
}

message GeoBundleParamBinding {
  GUID targetId = 1;
  uint paramKey = 2;
  uint component = 3;
  VariableData varValue = 4;
}

enum ImageType {
  PNG = 0;
  JPEG = 1;
  SVG = 2;
  PDF = 3;
  MP4 = 4;
  GIF = 5;
  WEBM = 6;
  LOTTIE = 7;
  DOTLOTTIE = 8;
}

enum ExportConstraintType {
  CONTENT_SCALE = 0;
  CONTENT_WIDTH = 1;
  CONTENT_HEIGHT = 2;
}

enum LayoutGridType {
  MIN = 0;
  CENTER = 1;
  STRETCH = 2;
  MAX = 3;
}

enum LayoutGridPattern {
  STRIPES = 0;
  GRID = 1;
}

enum TextAutoResize {
  NONE = 0;
  WIDTH_AND_HEIGHT = 1;
  HEIGHT = 2;
}

enum TextTruncation {
  DISABLED = 0;
  ENDING = 1;
}

enum TextWrapStyle {
  AUTO = 0;
  BALANCE = 1;
  PRETTY = 2;
}

enum StyleSetType {
  PERSONAL = 0;
  TEAM = 1;
  CUSTOM = 2;
  FREQUENCY = 3;
  TEMPORARY = 4;
}

enum StyleSetContentType {
  SOLID = 0;
  GRADIENT = 1;
  IMAGE = 2;
}

enum StackMode {
  NONE = 0;
  HORIZONTAL = 1;
  VERTICAL = 2;
  GRID = 3;
}

enum StackAlign {
  MIN = 0;
  CENTER = 1;
  MAX = 2;
  BASELINE = 3;
}

enum StackCounterAlign {
  MIN = 0;
  CENTER = 1;
  MAX = 2;
  STRETCH = 3;
  AUTO = 4;
  BASELINE = 5;
}

enum StackJustify {
  MIN = 0;
  CENTER = 1;
  MAX = 2;
  SPACE_EVENLY = 3;
  SPACE_BETWEEN = 4;
  SPACE_AROUND = 5;
  SPACE_EVENLY_CSS = 6;
}

enum GridChildAlign {
  AUTO = 0;
  MIN = 1;
  CENTER = 2;
  MAX = 3;
}

enum GridAutoTracks {
  NONE = 0;
  ROWS = 1;
}

enum StackSize {
  FIXED = 0;
  RESIZE_TO_FIT = 1;
  RESIZE_TO_FIT_WITH_IMPLICIT_SIZE = 2;
}

enum StackPositioning {
  AUTO = 0;
  ABSOLUTE = 1;
}

enum StackWrap {
  NO_WRAP = 0;
  WRAP = 1;
}

enum StackCounterAlignContent {
  AUTO = 0;
  SPACE_BETWEEN = 1;
  STRETCH = 2;
}

enum ConnectionType {
  NONE = 0;
  INTERNAL_NODE = 1;
  URL = 2;
  BACK = 3;
  CLOSE = 4;
  SET_VARIABLE = 5;
  UPDATE_MEDIA_RUNTIME = 6;
  CONDITIONAL = 7;
  SET_VARIABLE_MODE = 8;
  OBJECT_ANIMATION = 9;
  UPDATE_ANIMATION_TIMELINE_STATE = 10;
}

enum InteractionType {
  ON_CLICK = 0;
  AFTER_TIMEOUT = 1;
  MOUSE_IN = 2;
  MOUSE_OUT = 3;
  ON_HOVER = 4;
  MOUSE_DOWN = 5;
  MOUSE_UP = 6;
  ON_PRESS = 7;
  NONE = 8;
  DRAG = 9;
  ON_KEY_DOWN = 10;
  ON_VOICE = 11;
  ON_MEDIA_HIT = 12;
  ON_MEDIA_END = 13;
  MOUSE_ENTER = 14;
  MOUSE_LEAVE = 15;
}

enum TransitionType {
  INSTANT_TRANSITION = 0;
  DISSOLVE = 1;
  FADE = 2;
  SLIDE_FROM_LEFT = 3;
  SLIDE_FROM_RIGHT = 4;
  SLIDE_FROM_TOP = 5;
  SLIDE_FROM_BOTTOM = 6;
  PUSH_FROM_LEFT = 7;
  PUSH_FROM_RIGHT = 8;
  PUSH_FROM_TOP = 9;
  PUSH_FROM_BOTTOM = 10;
  MOVE_FROM_LEFT = 11;
  MOVE_FROM_RIGHT = 12;
  MOVE_FROM_TOP = 13;
  MOVE_FROM_BOTTOM = 14;
  SLIDE_OUT_TO_LEFT = 15;
  SLIDE_OUT_TO_RIGHT = 16;
  SLIDE_OUT_TO_TOP = 17;
  SLIDE_OUT_TO_BOTTOM = 18;
  MOVE_OUT_TO_LEFT = 19;
  MOVE_OUT_TO_RIGHT = 20;
  MOVE_OUT_TO_TOP = 21;
  MOVE_OUT_TO_BOTTOM = 22;
  MAGIC_MOVE = 23;
  SMART_ANIMATE = 24;
  SCROLL_ANIMATE = 25;
}

enum EasingType {
  IN_CUBIC = 0;
  OUT_CUBIC = 1;
  INOUT_CUBIC = 2;
  LINEAR = 3;
  IN_BACK_CUBIC = 4;
  OUT_BACK_CUBIC = 5;
  INOUT_BACK_CUBIC = 6;
  CUSTOM_CUBIC = 7;
  SPRING = 8;
  GENTLE_SPRING = 9;
  CUSTOM_SPRING = 10;
  SPRING_PRESET_ONE = 11;
  SPRING_PRESET_TWO = 12;
  SPRING_PRESET_THREE = 13;
  HOLD = 14;
  EASE_IN = 15;
}

enum TextElementGrouping {
  CHARACTER = 0;
  CHARACTER_NO_WHITESPACE = 1;
  WORD = 2;
  LINE = 3;
  PARAGRAPH = 4;
}

enum TextElementDelayOrder {
  LEFT_RIGHT = 0;
  RIGHT_LEFT = 1;
  CENTER_OUT = 2;
  RANDOM = 3;
}

enum TextElementTransformOriginMode {
  MATCH = 0;
  CHARACTER = 1;
  WORD = 2;
  LINE = 3;
  PARAGRAPH = 4;
}

enum ScrollDirection {
  NONE = 0;
  HORIZONTAL = 1;
  VERTICAL = 2;
  BOTH = 3;
}

enum ScrollContractedState {
  EXPANDED = 0;
  CONTRACTED = 1;
}

struct GUID {
  uint sessionID;
  uint localID;
}

struct Color {
  float r;
  float g;
  float b;
  float a;
}

struct Vector {
  float x;
  float y;
}

struct Rect {
  float x;
  float y;
  float w;
  float h;
}

struct ColorStop {
  Color color;
  float position;
}

message ColorStopVar {
  Color color = 1;
  VariableData colorVar = 2;
  float position = 3;
  AuthoredColor authoredColor = 4;
}

enum ColorSpace {
  DEFAULT = 0;
  SRGB = 1;
  DISPLAY_P3 = 2;
  HSL = 3;
  HSB = 4;
  OKLAB = 5;
  OKLCH = 6;
  CMYK = 7;
}

message AuthoredColor {
  ColorSpace space = 1;
  float c0 = 2;
  float c1 = 3;
  float c2 = 4;
  float c3 = 5;
  float c4 = 6;
  AuthoredColor spotFallbackColor = 7;
}

message AuthoredColorStop {
  AuthoredColor authoredColor = 1;
  float position = 2;
}

struct Matrix {
  float m00;
  float m01;
  float m02;
  float m10;
  float m11;
  float m12;
}

struct ParentIndex {
  GUID guid;
  string position;
}

struct Number {
  float value;
  NumberUnits units;
}

struct FontName {
  string family;
  string style;
  string postscript;
}

enum FontVariantNumericFigure {
  NORMAL = 0;
  LINING = 1;
  OLDSTYLE = 2;
}

enum FontVariantNumericSpacing {
  NORMAL = 0;
  PROPORTIONAL = 1;
  TABULAR = 2;
}

enum FontVariantNumericFraction {
  NORMAL = 0;
  DIAGONAL = 1;
  STACKED = 2;
}

enum FontVariantCaps {
  NORMAL = 0;
  SMALL = 1;
  ALL_SMALL = 2;
  PETITE = 3;
  ALL_PETITE = 4;
  UNICASE = 5;
  TITLING = 6;
}

enum FontVariantPosition {
  NORMAL = 0;
  SUB = 1;
  SUPER = 2;
}

enum FontStyle {
  NORMAL = 0;
  ITALIC = 1;
}

enum SemanticWeight {
  NORMAL = 0;
  BOLD = 1;
}

enum SemanticItalic {
  NORMAL = 0;
  ITALIC = 1;
}

enum CodeSnapshotState {
  INITIAL = 0;
  SNAPSHOTTING = 1;
  OK = 2;
  SNAPSHOT_ERROR = 3;
  LLM_IN_PROGRESS = 4;
  STALE = 5;
  BUILD_ERROR = 6;
}

enum CachedPreviewStatus {
  UNKNOWN = 0;
  PENDING = 1;
  COMPLETE = 2;
  FAILED = 3;
  ERROR = 4;
}

enum SnapshotCaptureMode {
  FULL = 0;
  PARTIAL = 1;
}

message CodeSourceInfo {
  string originReferenceId = 1;
  GUID originNodeId = 2;
  GUID linkedSnapshotId = 3;
  SnapshotCaptureMode captureMode = 4;
  string sourceBlobRef = 5;
  string sourceElementId = 6;
}

enum CodeObjectType {
  WEB_LAYER = 0;
  WEB_INTERACTION = 1;
  NATIVE_LAYER = 2;
  ANIMATION_PRESET = 3;
  TOOL = 4;
  CUSTOM_EFFECT = 5;
  PLUGIN = 6;
  WEB_LAYER_GENERIC = 7;
  CUSTOM_FILL = 8;
}

message CustomToolArtifactRef {
  string customToolId = 1;
  string customToolVersion = 2;
  string publishedCustomToolId = 3;
  string publishedCustomToolVersionId = 4;
}

enum LockMode {
  NONE = 0;
  ALL = 1;
  BACKGROUND_ONLY = 2;
}

enum OpenTypeFeature {
  PCAP = 0;
  C2PC = 1;
  CASE = 2;
  CPSP = 3;
  TITL = 4;
  UNIC = 5;
  ZERO = 6;
  SINF = 7;
  ORDN = 8;
  AFRC = 9;
  DNOM = 10;
  NUMR = 11;
  LIGA = 12;
  CLIG = 13;
  DLIG = 14;
  HLIG = 15;
  RLIG = 16;
  AALT = 17;
  CALT = 18;
  RCLT = 19;
  SALT = 20;
  RVRN = 21;
  VERT = 22;
  SWSH = 23;
  CSWH = 24;
  NALT = 25;
  CCMP = 26;
  STCH = 27;
  HIST = 28;
  SIZE = 29;
  ORNM = 30;
  ITAL = 31;
  RAND = 32;
  DTLS = 33;
  FLAC = 34;
  MGRK = 35;
  SSTY = 36;
  KERN = 37;
  FWID = 38;
  HWID = 39;
  HALT = 40;
  TWID = 41;
  QWID = 42;
  PWID = 43;
  JUST = 44;
  LFBD = 45;
  OPBD = 46;
  RTBD = 47;
  PALT = 48;
  PKNA = 49;
  LTRA = 50;
  LTRM = 51;
  RTLA = 52;
  RTLM = 53;
  ABRV = 54;
  ABVM = 55;
  ABVS = 56;
  VALT = 57;
  VHAL = 58;
  BLWF = 59;
  BLWM = 60;
  BLWS = 61;
  AKHN = 62;
  CJCT = 63;
  CFAR = 64;
  CPCT = 65;
  CURS = 66;
  DIST = 67;
  EXPT = 68;
  FALT = 69;
  FINA = 70;
  FIN2 = 71;
  FIN3 = 72;
  HALF = 73;
  HALN = 74;
  HKNA = 75;
  HNGL = 76;
  HOJO = 77;
  INIT = 78;
  ISOL = 79;
  JP78 = 80;
  JP83 = 81;
  JP90 = 82;
  JP04 = 83;
  LJMO = 84;
  LOCL = 85;
  MARK = 86;
  MEDI = 87;
  MED2 = 88;
  MKMK = 89;
  NLCK = 90;
  NUKT = 91;
  PREF = 92;
  PRES = 93;
  VPAL = 94;
  PSTF = 95;
  PSTS = 96;
  RKRF = 97;
  RPHF = 98;
  RUBY = 99;
  SMPL = 100;
  TJMO = 101;
  TNAM = 102;
  TRAD = 103;
  VATU = 104;
  VJMO = 105;
  VKNA = 106;
  VKRN = 107;
  VRTR = 108;
  VRT2 = 109;
  SS01 = 110;
  SS02 = 111;
  SS03 = 112;
  SS04 = 113;
  SS05 = 114;
  SS06 = 115;
  SS07 = 116;
  SS08 = 117;
  SS09 = 118;
  SS10 = 119;
  SS11 = 120;
  SS12 = 121;
  SS13 = 122;
  SS14 = 123;
  SS15 = 124;
  SS16 = 125;
  SS17 = 126;
  SS18 = 127;
  SS19 = 128;
  SS20 = 129;
  CV01 = 130;
  CV02 = 131;
  CV03 = 132;
  CV04 = 133;
  CV05 = 134;
  CV06 = 135;
  CV07 = 136;
  CV08 = 137;
  CV09 = 138;
  CV10 = 139;
  CV11 = 140;
  CV12 = 141;
  CV13 = 142;
  CV14 = 143;
  CV15 = 144;
  CV16 = 145;
  CV17 = 146;
  CV18 = 147;
  CV19 = 148;
  CV20 = 149;
  CV21 = 150;
  CV22 = 151;
  CV23 = 152;
  CV24 = 153;
  CV25 = 154;
  CV26 = 155;
  CV27 = 156;
  CV28 = 157;
  CV29 = 158;
  CV30 = 159;
  CV31 = 160;
  CV32 = 161;
  CV33 = 162;
  CV34 = 163;
  CV35 = 164;
  CV36 = 165;
  CV37 = 166;
  CV38 = 167;
  CV39 = 168;
  CV40 = 169;
  CV41 = 170;
  CV42 = 171;
  CV43 = 172;
  CV44 = 173;
  CV45 = 174;
  CV46 = 175;
  CV47 = 176;
  CV48 = 177;
  CV49 = 178;
  CV50 = 179;
  CV51 = 180;
  CV52 = 181;
  CV53 = 182;
  CV54 = 183;
  CV55 = 184;
  CV56 = 185;
  CV57 = 186;
  CV58 = 187;
  CV59 = 188;
  CV60 = 189;
  CV61 = 190;
  CV62 = 191;
  CV63 = 192;
  CV64 = 193;
  CV65 = 194;
  CV66 = 195;
  CV67 = 196;
  CV68 = 197;
  CV69 = 198;
  CV70 = 199;
  CV71 = 200;
  CV72 = 201;
  CV73 = 202;
  CV74 = 203;
  CV75 = 204;
  CV76 = 205;
  CV77 = 206;
  CV78 = 207;
  CV79 = 208;
  CV80 = 209;
  CV81 = 210;
  CV82 = 211;
  CV83 = 212;
  CV84 = 213;
  CV85 = 214;
  CV86 = 215;
  CV87 = 216;
  CV88 = 217;
  CV89 = 218;
  CV90 = 219;
  CV91 = 220;
  CV92 = 221;
  CV93 = 222;
  CV94 = 223;
  CV95 = 224;
  CV96 = 225;
  CV97 = 226;
  CV98 = 227;
  CV99 = 228;
}

struct ExportConstraint {
  ExportConstraintType type;
  float value;
}

struct GUIDMapping {
  GUID from;
  GUID to;
}

struct Blob {
  byte[] bytes;
}

message Image {
  byte[] hash = 1;
  string name = 2;
  uint dataBlob = 3;
}

message Video {
  byte[] hash = 1;
  string s3Url = 2;
}

message PasteSource {
  string srcFile = 1;
  GUID srcNode = 2;
}

message WeaveConnection {
  string workflowId = 1;
  string nodeId = 2;
}

message WeaveLayerConnection {
  string weaveVariableId = 1;
  string paintId = 2;
}

struct FilterColorAdjust {
  float tint;
  float shadows;
  float highlights;
  float detail;
  float exposure;
  float vignette;
  float temperature;
  float vibrance;
}

message PaintFilterMessage {
  float tint = 1;
  float shadows = 2;
  float highlights = 3;
  float detail = 4;
  float exposure = 5;
  float vignette = 6;
  float temperature = 7;
  float vibrance = 8;
  float contrast = 9;
  float brightness = 10;
}

message Paint {
  PaintType type = 1;
  Color color = 2;
  float opacity = 3;
  bool visible = 4;
  BlendMode blendMode = 5;
  ColorStop[] stops = 6;
  Matrix transform = 7;
  Image image = 8;
  Image imageThumbnail = 9;
  Image animatedImage = 16;
  uint animationFrame = 17;
  ImageScaleMode imageScaleMode = 10;
  bool imageShouldColorManage = 22;
  float rotation = 11;
  float scale = 12;
  FilterColorAdjust filterColorAdjust = 13;
  PaintFilterMessage paintFilter = 14;
  uint[] emojiCodePoints = 15;
  Video video = 18;
  VideoFillPlayback videoFillPlayback = 47;
  uint originalImageWidth = 19;
  uint originalImageHeight = 20;
  VariableData opacityVar = 38;
  VariableData colorVar = 21;
  VariableData imageVar = 31;
  ColorStopVar[] stopsVar = 23;
  VariableData gradientVar = 43;
  VariableData paintVar = 46;
  string thumbHashBase64 = 24;
  byte[] thumbHash = 25;
  GUID sourceNodeId = 26;
  float spacing = 27;
  Vector patternSpacing = 37;
  PatternTileType patternTileType = 28;
  PatternAlignment verticalAlignment = 29;
  PatternAlignment horizontalAlignment = 30;
  GUID id = 32;
  string altText = 33;
  NoiseType noiseType = 34;
  float density = 35;
  Vector noiseSize = 36;
  CodeComponentId customEffectId = 39;
  ComponentPropAssignment[] componentPropAssignments = 40;
  TimingInfo timingInfo = 48;
  InterpolationColorSpace interpolationColorSpace = 41;
  InterpolationHueMethod interpolationHueMethod = 42;
  AuthoredColor authoredColor = 44;
  AuthoredColorStop[] authoredStops = 45;
}

enum InterpolationColorSpace {
  DEFAULT = 0;
  OKLAB = 1;
  OKLCH = 2;
  HSL = 3;
  SRGB_LINEAR = 4;
}

enum InterpolationHueMethod {
  SHORTER = 0;
  LONGER = 1;
  INCREASING = 2;
  DECREASING = 3;
}

enum NoiseType {
  MULTITONE = 0;
  MONOTONE = 1;
  DUOTONE = 2;
}

enum PatternTileType {
  RECTANGULAR = 0;
  HORIZONTAL_HEXAGONAL = 1;
  VERTICAL_HEXAGONAL = 2;
}

enum PatternAlignment {
  START = 0;
  CENTER = 1;
  END = 2;
}

message FontMetaData {
  FontName key = 1;
  float fontLineHeight = 2;
  byte[] fontDigest = 3;
  FontStyle fontStyle = 4;
  int fontWeight = 5;
}

message FontVariation {
  uint axisTag = 1;
  string axisName = 2;
  float value = 3;
}

message TextData {
  string characters = 1;
  uint[] characterStyleIDs = 2;
  NodeChange[] styleOverrideTable = 3;
  TextLineData[] lines = 12;
  uint layoutVersion = 8;
  FontName[] fallbackFonts = 10;
  float minContentHeight = 17;
  Vector layoutSize = 4;
  Baseline[] baselines = 5;
  Glyph[] glyphs = 6;
  Decoration[] decorations = 7;
  Blockquote[] blockquotes = 16;
  FontMetaData[] fontMetaData = 9;
  HyperlinkBox[] hyperlinkBoxes = 11;
  int truncationStartIndex = 13;
  float truncatedHeight = 14;
  float[] logicalIndexToCharacterOffsetMap = 15;
  MentionBox[] mentionBoxes = 18;
  DerivedTextLineData[] derivedLines = 19;
}

message DerivedLayoutData {
  float width = 1;
  float height = 2;
}

message DerivedTextData {
  Vector layoutSize = 1;
  Baseline[] baselines = 2;
  Glyph[] glyphs = 3;
  Decoration[] decorations = 4;
  Blockquote[] blockquotes = 5;
  FontMetaData[] fontMetaData = 6;
  HyperlinkBox[] hyperlinkBoxes = 7;
  int truncationStartIndex = 8;
  float truncatedHeight = 9;
  float[] logicalIndexToCharacterOffsetMap = 10;
  MentionBox[] mentionBoxes = 11;
  DerivedTextLineData[] derivedLines = 12;
  ChecklistMarker[] checklistMarkers = 13;
}

message HyperlinkBox {
  Rect bounds = 1;
  string url = 2;
  GUID guid = 3;
  CMSItemPageTarget cmsTarget = 5;
  bool openInNewTab = 6;
  int hyperlinkID = 4;
}

message MentionBox {
  Rect bounds = 1;
  uint startIndex = 2;
  uint endIndex = 3;
  bool isValid = 4;
  uint mentionKey = 5;
}

message Baseline {
  Vector position = 1;
  float width = 2;
  float lineY = 3;
  float lineHeight = 4;
  float lineAscent = 7;
  float ignoreLeadingTrim = 8;
  uint firstCharacter = 5;
  uint endCharacter = 6;
}

message Glyph {
  uint commandsBlob = 1;
  Vector position = 2;
  uint styleID = 3;
  float fontSize = 4;
  uint firstCharacter = 5;
  float advance = 6;
  uint[] emojiCodePoints = 7;
  EmojiImageSet emojiImageSet = 8;
  float rotation = 9;
}

message Decoration {
  Rect[] rects = 1;
  uint styleID = 2;
}

message Blockquote {
  Rect verticalBar = 1;
  Rect quoteMarkBounds = 2;
  uint styleID = 3;
}

message ChecklistMarker {
  Rect bounds = 1;
  uint styleID = 2;
  uint lineIndex = 3;
  bool isChecked = 4;
}

message VectorData {
  uint vectorNetworkBlob = 1;
  Vector normalizedSize = 2;
  NodeChange[] styleOverrideTable = 3;
}

message TextPathStart {
  float tValue = 1;
  bool forward = 2;
}

message GUIDPath {
  GUID[] guids = 1;
}

message SymbolData {
  GUID symbolID = 1;
  NodeChange[] symbolOverrides = 2;
  float uniformScaleFactor = 3;
}

message GUIDPathMapping {
  GUID id = 1;
  GUIDPath path = 2;
}

message DerivedBreakpointData {
  NodeChange[] overrides = 1;
}

message NodeGenerationData {
  NodeChange[] overrides = 1;
  bool useFineGrainedSyncing = 2;
  NodeChange[] diffOnlyRemovals = 3;
}

message DerivedImmutableFrameData {
  NodeChange[] overrides = 1;
  uint version = 2;
}

message JsxData {
  NodeChange[] overrides = 1;
}

message DerivedJsxData {
  NodeChange[] overrides = 1;
}

message AssetIdMap {
  AssetIdEntry[] entries = 1;
}

message AssetIdEntry {
  string assetKey = 1;
  AssetId assetId = 2;
}

message AssetRef {
  string key = 1;
  string version = 2;
}

message AssetId {
  GUID guid = 1;
  AssetRef assetRef = 2;
  StateGroupId stateGroupId = 3;
  StyleId styleId = 4;
  SymbolId symbolId = 5;
  VariableID variableId = 6;
  VariableSetID variableSetId = 7;
}

message StateGroupId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message StyleId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message SymbolId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message VariableID {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message VariableOverrideId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message VariableSetID {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message ModuleId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message ResponsiveSetId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message WebpageId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message ThemeID {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message CodeLibraryId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message CodeFileId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message CodeComponentId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message CanvasNodeId {
  GUID guid = 1;
  SymbolId symbolId = 2;
  StateGroupId stateGroupId = 3;
}

struct IndexRange {
  uint startIndex;
  uint endIndexExclusive;
}

struct CollaborativeTextOpID {
  uint sessionID;
  uint counterID;
}

enum CollaborativeTextOpType {
  INSERT = 0;
  DELETE = 1;
}

message CollaborativeTextStrippedOpRunWithIDs {
  CollaborativeTextOpID firstId = 1;
  uint runLength = 2;
  CollaborativeTextOpID[] parentIds = 3;
  CollaborativeTextOpID[] rebasedOnOpIds = 4;
}

message CollaborativeTextStrippedOpRunWithLoc {
  CollaborativeTextOpType type = 1;
  IndexRange range = 2;
  bool rangeShouldBeIteratedInReverse = 3;
  IndexRange contentBytesInBuffer = 4;
  IndexRange rebasedRange = 5;
}

message CollaborativeTextOpRun {
  CollaborativeTextOpID id = 1;
  CollaborativeTextOpID[] parentIds = 2;
  CollaborativeTextOpType type = 3;
  IndexRange range = 4;
  bool rangeShouldBeIteratedInReverse = 5;
  string content = 6;
  CollaborativeTextOpID[] rebasedOnOpIds = 7;
  IndexRange rebasedRange = 8;
}

message CollaborativePlainText {
  CollaborativeTextStrippedOpRunWithIDs[] historyOpsWithIds = 1;
  CollaborativeTextStrippedOpRunWithLoc[] historyOpsWithLoc = 2;
  byte[] historyStringContentBuffer = 3;
  CollaborativeTextOpRun[] changesToAppend = 4;
  string snapshotText = 5;
  CollaborativeTextOpID[] snapshotVersion = 6;
  string resolvedDiscoveryPipelineText = 7;
}

message CollaborativeTextSelection {
  GUID node = 1;
  uint field = 2;
  IndexRange selectedRange = 3;
  bool caretAtFront = 4;
  CollaborativeTextOpID[] textVersion = 5;
}

message ResponsiveTextStyleVariant {
  float minWidth = 1;
  NodeChange fields = 2;
  VariableData variableFontSize = 3;
  VariableData variableLineHeight = 4;
  VariableData variableLetterSpacing = 5;
  VariableData variableParagraphSpacing = 6;
  string name = 7;
}

enum FlappType {
  POLL = 0;
  EMBED = 1;
  FACEPILE = 2;
  ALIGNMENT = 3;
  YOUTUBE = 4;
}

message SlideThemeProps {
  string themeVersion = 1;
  VariableSetID variableSetId = 2;
  StyleId[] textStyleIds = 3;
  bool isTextColorManuallySelected = 4;
  bool isBorderColorManuallySelected = 5;
  AssetRef subscribedThemeRef = 6;
  uint schemaVersion = 7;
  bool isGeneratedFromDesign = 8;
}

message SlideThemeMap {
  SlideThemeMapEntry[] entries = 1;
}

message SlideThemeMapEntry {
  ThemeID themeId = 1;
  SlideThemeProps themeProps = 2;
}

message SharedSymbolReference {
  string fileKey = 1;
  GUID symbolID = 2;
  string versionHash = 3;
  GUIDPathMapping[] guidPathMappings = 4;
  byte[] bytes = 5;
  GUIDMapping[] libraryGUIDToSubscribingGUID = 6;
  string componentKey = 7;
  GUIDPathMapping[] unflatteningMappings = 8;
  bool isUnflattened = 9;
}

message SharedComponentMasterData {
  string componentKey = 1;
  GUIDPathMapping[] publishingGUIDPathToTeamLibraryGUID = 2;
  bool isUnflattened = 3;
}

message InstanceOverrideStash {
  GUIDPath overridePathOfSwappedInstance = 1;
  string componentKey = 2;
  NodeChange[] overrides = 3;
}

message InstanceOverrideStashV2 {
  GUIDPath overridePathOfSwappedInstance = 1;
  GUID localSymbolID = 2;
  NodeChange[] overrides = 3;
}

message ImportedCodeFileEntry {
  CodeFileId codeFileId = 1;
}

message ImportedCodeFiles {
  ImportedCodeFileEntry[] entries = 1;
}

enum BlurOpType {
  NORMAL = 0;
  PROGRESSIVE = 1;
}

enum RepeatType {
  LINEAR = 0;
  RADIAL = 1;
}

enum UnitType {
  PIXELS = 0;
  RELATIVE = 1;
}

enum RepeatOrder {
  FORWARD = 0;
  REVERSE = 1;
}

enum EffectAxis {
  X = 0;
  Y = 1;
  X_AND_Y = 2;
}

message Effect {
  EffectType type = 1;
  Vector offset = 3;
  float radius = 4;
  bool visible = 5;
  BlendMode blendMode = 6;
  float spread = 7;
  bool showShadowBehindNode = 8;
  VariableData radiusVar = 9;
  VariableData colorVar = 10;
  VariableData spreadVar = 11;
  VariableData xVar = 12;
  VariableData yVar = 13;
  uint count = 14;
  RepeatType repeatType = 15;
  EffectAxis axis = 16;
  UnitType unitType = 17;
  RepeatOrder order = 18;
  BlurOpType blurOpType = 19;
  Vector startOffset = 20;
  Vector endOffset = 28;
  float startRadius = 21;
  Color color = 2;
  Color secondaryColor = 24;
  AuthoredColor authoredColor = 56;
  AuthoredColor secondaryAuthoredColor = 57;
  Vector noiseSize = 22;
  uint seed = 29;
  bool clipToShape = 23;
  float density = 25;
  NoiseType noiseType = 26;
  float opacity = 27;
  float refractionRadius = 30;
  float specularAngle = 31;
  float specularIntensity = 32;
  float bevelSize = 33;
  float chromaticAberration = 34;
  float reflectionDistance = 35;
  float refractionIntensity = 36;
  VariableData refractionRadiusVar = 37;
  VariableData specularAngleVar = 38;
  VariableData specularIntensityVar = 39;
  VariableData chromaticAberrationVar = 40;
  VariableData splayVar = 41;
  VariableData refractionIntensityVar = 42;
  CodeComponentId customEffectId = 43;
  ComponentPropAssignment[] componentPropAssignments = 44;
  TimingInfo timingInfo = 58;
  bool customEffectUseBackdrop = 59;
  VariableData startRadiusVar = 45;
  VariableData startOffsetXVar = 46;
  VariableData startOffsetYVar = 47;
  VariableData endOffsetXVar = 48;
  VariableData endOffsetYVar = 49;
  VariableData noiseSizeXVar = 50;
  VariableData noiseSizeYVar = 51;
  VariableData densityVar = 52;
  VariableData effectOpacityVar = 53;
  VariableData secondaryColorVar = 54;
  GUID id = 55;
}

enum TransformModifierType {
  REPEAT = 0;
  SYMMETRY = 1;
  SKEW = 2;
}

message TransformModifier {
  TransformModifierType type = 1;
  Vector offset = 2;
  bool visible = 3;
  uint count = 4;
  RepeatType repeatType = 5;
  EffectAxis axis = 6;
  UnitType unitType = 7;
  RepeatOrder order = 8;
  float skewX = 9;
  float skewY = 10;
}

enum TransformSchemaType {
  NONE = 0;
  FIXED_ORDER = 1;
  FREEFORM = 2;
}

struct Matrix4f {
  float m00;
  float m01;
  float m02;
  float m03;
  float m10;
  float m11;
  float m12;
  float m13;
  float m20;
  float m21;
  float m22;
  float m23;
  float m30;
  float m31;
  float m32;
  float m33;
}

message FixedOrderTransform3d {
  float perspective = 1;
  float translateZ = 2;
  float rotateX = 3;
  float rotateY = 4;
  float rotateZ = 5;
}

enum TransformFnType {
  NONE = 0;
  MATRIX_3D = 1;
  PERSPECTIVE = 2;
  TRANSLATE_Z = 3;
  ROTATE_X = 4;
  ROTATE_Y = 5;
  ROTATE_Z = 6;
}

message TransformFnValue {
  Matrix4f matrix3d = 1;
  float perspective = 2;
  float rotateAngle = 3;
  float translateValue = 4;
}

message TransformFn {
  TransformFnType type = 1;
  TransformFnValue value = 2;
}

message TransformSchemaValue {
  FixedOrderTransform3d fixedOrderTransform3d = 1;
  TransformFn[] transformFunctions = 2;
}

message Transform3d {
  TransformSchemaType type = 1;
  TransformSchemaValue value = 2;
  bool backfaceHidden = 3;
  bool visible = 4;
}

struct NumberVector2D {
  Number x;
  Number y;
}

message Scene3d {
  float perspective = 1;
  NumberVector2D perspectiveOrigin = 2;
  bool preserve3d = 3;
  bool visible = 4;
}

message TransformOrigin {
  Number x = 1;
  Number y = 2;
}

message TransitionInfo {
  TransitionType type = 1;
  float duration = 2;
}

enum PrototypeDeviceType {
  NONE = 0;
  PRESET = 1;
  CUSTOM = 2;
  PRESENTATION = 3;
}

enum CodePreviewDevice {
  BROWSER = 0;
  IOS_SIMULATOR = 1;
}

enum DeviceRotation {
  NONE = 0;
  CCW_90 = 1;
}

message PrototypeDevice {
  PrototypeDeviceType type = 1;
  Vector size = 2;
  string presetIdentifier = 3;
  DeviceRotation rotation = 4;
  CodePreviewDevice device = 5;
}

enum OverlayPositionType {
  CENTER = 0;
  TOP_LEFT = 1;
  TOP_CENTER = 2;
  TOP_RIGHT = 3;
  BOTTOM_LEFT = 4;
  BOTTOM_CENTER = 5;
  BOTTOM_RIGHT = 6;
  MANUAL = 7;
}

enum OverlayBackgroundInteraction {
  NONE = 0;
  CLOSE_ON_CLICK_OUTSIDE = 1;
}

enum OverlayBackgroundType {
  NONE = 0;
  SOLID_COLOR = 1;
}

message OverlayBackgroundAppearance {
  OverlayBackgroundType backgroundType = 1;
  Color backgroundColor = 2;
}

enum NavigationType {
  NAVIGATE = 0;
  OVERLAY = 1;
  SWAP = 2;
  SWAP_STATE = 3;
  SCROLL_TO = 4;
}

enum ExportColorProfile {
  DOCUMENT = 0;
  SRGB = 1;
  DISPLAY_P3_V4 = 2;
  CMYK = 3;
}

enum ExportBackgroundType {
  SOLID = 0;
  TRANSPARENT = 1;
  GRID = 2;
}

enum ExportMp4VideoCodecFamily {
  H264 = 0;
  AV1 = 1;
  VP9 = 2;
}

message ExportSettings {
  string suffix = 1;
  ImageType imageType = 2;
  ExportConstraint constraint = 3;
  bool svgDataName = 4;
  ExportSVGIDMode svgIDMode = 5;
  bool svgOutlineText = 6;
  bool contentsOnly = 7;
  bool svgForceStrokeMasks = 8;
  bool useAbsoluteBounds = 9;
  ExportColorProfile colorProfile = 10;
  float quality = 11;
  bool useBicubicSampler = 12;
  int frameRate = 13;
  int loopCount = 14;
  ExportBackgroundType backgroundType = 15;
  float duration = 16;
  bool svgAnimated = 17;
  bool pdfPrint = 18;
  ExportMp4VideoCodecFamily mp4VideoCodecFamily = 19;
  FrameRate frameRateRatio = 20;
}

enum ExportSVGIDMode {
  IF_NEEDED = 0;
  ALWAYS = 1;
}

message LayoutGrid {
  LayoutGridType type = 1;
  Axis axis = 2;
  bool visible = 3;
  int numSections = 4;
  float offset = 5;
  float sectionSize = 6;
  float gutterSize = 7;
  Color color = 8;
  LayoutGridPattern pattern = 9;
  VariableData numSectionsVar = 10;
  VariableData offsetVar = 11;
  VariableData sectionSizeVar = 12;
  VariableData gutterSizeVar = 13;
}

message Guide {
  Axis axis = 1;
  float offset = 2;
  GUID guid = 3;
}

message Path {
  WindingRule windingRule = 1;
  uint commandsBlob = 2;
  uint styleID = 3;
}

enum StyleType {
  NONE = 0;
  FILL = 1;
  STROKE = 2;
  TEXT = 3;
  EFFECT = 4;
  EXPORT = 5;
  GRID = 6;
  ANIMATION = 7;
}

enum BrushOrientation {
  FORWARD = 0;
  REVERSE = 1;
}

enum BrushType {
  STRETCH = 0;
  SCATTER = 1;
}

message DynamicStrokeSettings {
  float frequency = 1;
  float wiggle = 2;
  float smoothen = 3;
}

message ScatterStrokeSettings {
  float gap = 1;
  float wiggle = 2;
  float angularJitter = 3;
  float rotation = 4;
  float sizeJitter = 5;
}

message StretchStrokeSettings {
  BrushOrientation orientation = 1;
}

message StrokeData {
  Stroke[] strokes = 1;
  uint version = 2;
}

message Stroke {
  int strokeId = 1;
  float strokeWeight = 2;
  VariableData strokeWeightVar = 3;
  Paint[] strokePaint = 4;
  StyleId styleIdForStrokeFill = 5;
  StrokeAlign strokeAlign = 6;
  StrokeCap strokeCap = 7;
  Number strokeCapSize = 8;
  StrokeJoin strokeJoin = 9;
  float miterLimit = 10;
  float[] dashPattern = 11;
  OptionalVector pathTrim = 12;
  float strokeOffset = 13;
  bool isDeleted = 14;
}

message VariableWidthPoint {
  float position = 1;
  float ascent = 2;
  float descent = 3;
  int segmentId = 4;
}

message SharedStyleReference {
  string styleKey = 1;
  string versionHash = 2;
}

message SharedStyleMasterData {
  string styleKey = 1;
  string sortPosition = 2;
  string fileKey = 3;
}

enum ScrollBehavior {
  SCROLLS = 0;
  FIXED_WHEN_CHILD_OF_SCROLLING_FRAME = 1;
  STICKY_SCROLLS = 2;
}

message ArcData {
  float startingAngle = 1;
  float endingAngle = 2;
  float innerRadius = 3;
}

message SymbolLink {
  string uri = 1;
  string displayName = 2;
  string displayText = 3;
}

message PluginData {
  string pluginID = 1;
  string value = 2;
  string key = 3;
}

message PluginRelaunchData {
  string pluginID = 1;
  string message = 2;
  string command = 3;
  bool isDeleted = 4;
  CodeComponentId customToolId = 5;
}

message MultiplayerFieldVersion {
  uint counter = 1;
  uint sessionID = 2;
}

enum ConnectorMagnet {
  NONE = 0;
  AUTO = 1;
  TOP = 2;
  LEFT = 3;
  BOTTOM = 4;
  RIGHT = 5;
  CENTER = 6;
  AUTO_HORIZONTAL = 7;
  EDGE = 8;
  ABSOLUTE = 9;
}

message ConnectorEndpoint {
  GUID endpointNodeID = 1;
  Vector position = 2;
  ConnectorMagnet magnet = 3;
  Vector relativePosition = 4;
}

message ConnectorControlPoint {
  Vector position = 1;
  Vector axis = 2;
}

enum ConnectorTextSection {
  MIDDLE_TO_START = 0;
  MIDDLE_TO_END = 1;
}

enum ConnectorOffAxisOffset {
  NONE = 0;
  ABOVE = 1;
  BELOW = 2;
}

message ConnectorTextMidpoint {
  ConnectorTextSection section = 1;
  float offset = 2;
  ConnectorOffAxisOffset offAxisOffset = 3;
}

enum ConnectorLineStyle {
  ELBOWED = 0;
  STRAIGHT = 1;
  CURVED = 2;
}

enum ConnectorType {
  MANUAL = 0;
  DIAGRAM = 1;
}

enum AnnotationPropertyType {
  FILL = 0;
  STROKE = 1;
  WIDTH = 2;
  HEIGHT = 3;
  MIN_WIDTH = 4;
  MIN_HEIGHT = 5;
  MAX_WIDTH = 6;
  MAX_HEIGHT = 7;
  STROKE_WIDTH = 8;
  CORNER_RADIUS = 9;
  EFFECT = 10;
  TEXT_STYLE = 11;
  TEXT_ALIGN_HORIZONTAL = 12;
  FONT_FAMILY = 13;
  FONT_SIZE = 14;
  FONT_WEIGHT = 15;
  LINE_HEIGHT = 16;
  LETTER_SPACING = 17;
  STACK_SPACING = 18;
  STACK_PADDING = 19;
  STACK_MODE = 20;
  STACK_ALIGNMENT = 21;
  OPACITY = 22;
  COMPONENT = 23;
  FONT_STYLE = 24;
  GRID_ROW_GAP = 25;
  GRID_COLUMN_GAP = 26;
  GRID_ROW_COUNT = 27;
  GRID_COLUMN_COUNT = 28;
  GRID_ROW_ANCHOR_INDEX = 29;
  GRID_COLUMN_ANCHOR_INDEX = 30;
  GRID_ROW_SPAN = 31;
  GRID_COLUMN_SPAN = 32;
}

message AnnotationProperty {
  AnnotationPropertyType type = 1;
}

enum AnnotationCategoryPreset {
  NONE = 0;
  ACCESSIBILITY = 1;
  BEHAVIOR = 2;
  CONTENT = 3;
  DEVELOPMENT = 4;
  INTERACTION = 5;
}

enum AnnotationCategoryColor {
  YELLOW = 0;
  ORANGE = 1;
  RED = 2;
  PINK = 3;
  VIOLET = 4;
  BLUE = 5;
  TEAL = 6;
  GREEN = 7;
}

message AnnotationCategoryCustom {
  AnnotationCategoryColor color = 1;
  Color customColor = 2;
  string label = 3;
}

message AnnotationCategory {
  GUID id = 1;
  AnnotationCategoryPreset preset = 2;
  AnnotationCategoryCustom custom = 3;
}

message AnnotationCategories {
  uint version = 1;
  AnnotationCategory[] items = 2;
}

message Annotation {
  string label = 1;
  AnnotationProperty[] properties = 2;
  string labelV2 = 3;
  GUID categoryId = 4;
  Vector offset = 5;
}

enum AnnotationMeasurementNodeSide {
  TOP = 0;
  BOTTOM = 1;
  LEFT = 2;
  RIGHT = 3;
}

message AnnotationMeasurement {
  GUID id = 1;
  GUID fromNode = 2;
  GUID toNode = 3;
  AnnotationMeasurementNodeSide fromNodeSide = 4;
  bool toSameSide = 5;
  float innerOffsetRelative = 6;
  float outerOffsetFixed = 7;
  GUIDPath toNodeStablePath = 8;
  string freeText = 9;
}

message LibraryMoveInfo {
  string oldKey = 1;
  string pasteFileKey = 2;
}

message LibraryMoveHistoryItem {
  GUID sourceNodeId = 1;
  string sourceComponentKey = 2;
}

message DeveloperRelatedLink {
  string nodeId = 1;
  string fileKey = 2;
  string linkName = 3;
  string linkUrl = 4;
}

message WidgetPointer {
  GUID nodeId = 1;
}

enum AttributionRole {
  UNKNOWN = 0;
  EDITOR = 1;
  FIGMA_AGENT = 2;
  EXTERNAL_AGENT = 3;
  INTERNAL_OPERATION = 4;
}

message ChangeAttribution {
  AttributionRole role = 1;
}

message EditInfo {
  string timestampIso8601 = 1;
  string userId = 2;
  uint lastEditedAt = 3;
  uint createdAt = 4;
  string createdUserId = 5;
  ChangeAttribution createAttribution = 6;
  ChangeAttribution lastEditAttribution = 7;
}

enum EditorType {
  DESIGN = 0;
  WHITEBOARD = 1;
  SLIDES = 2;
  DEV_HANDOFF = 3;
  SITES = 4;
  COOPER = 5;
  ILLUSTRATION = 6;
  FIGMAKE = 7;
  FIGSPEC = 8;
}

enum MaskType {
  ALPHA = 0;
  OUTLINE = 1;
  LUMINANCE = 2;
}

enum ModuleType {
  NONE = 0;
  SINGLE_NODE = 1;
  MULTI_NODE = 2;
}

enum SectionStatus {
  NONE = 0;
  BUILD = 1;
  COMPLETED = 2;
}

message SectionStatusInfo {
  SectionStatus status = 1;
  uint lastUpdateUnixTimestamp = 2;
  string description = 3;
  string userId = 4;
  SectionStatus prevStatus = 5;
}

message BuzzApprovalRequestInfo {
  string requestId = 1;
  string requesterUserId = 2;
  uint requestedAt = 3;
  string[] reviewerUserIds = 4;
  string title = 5;
  string note = 6;
  GUID[] assetsInRequest = 7;
}

message BuzzApprovalRequests {
  BuzzApprovalRequestInfo[] requests = 1;
}

enum BuzzApprovalNodeStatus {
  NONE = 0;
  IN_REVIEW = 1;
  APPROVED = 2;
  CHANGES_REQUESTED = 3;
}

message BuzzApprovalNodeStatusInfo {
  BuzzApprovalNodeStatus currentStatus = 1;
  bool wasPreviouslyApproved = 2;
  uint[] approvalRevokedAtHistory = 3;
}

message CodeEmbedInfo {
  string url = 1;
  string srcUrl = 2;
  string title = 3;
  string thumbnailImageHash = 4;
  bool isPublishedSite = 5;
}

enum VariableTimingDisplayUnit {
  MILLISECONDS = 0;
  SECONDS = 1;
}

message NodeChange {
  GUID guid = 1;
  uint guidTag = 53;
  NodePhase phase = 2;
  uint phaseTag = 54;
  ParentIndex parentIndex = 3;
  uint parentIndexTag = 55;
  NodeType type = 4;
  uint typeTag = 56;
  string name = 5;
  uint nameTag = 57;
  bool webCompatibleRendering = 627;
  bool isPublishable = 174;
  string description = 318;
  LibraryMoveInfo libraryMoveInfo = 256;
  LibraryMoveHistoryItem[] libraryMoveHistory = 281;
  string key = 319;
  AssetIdMap fileAssetIds = 383;
  uint styleID = 49;
  uint styleIDTag = 101;
  bool isFillStyle = 157;
  bool isStrokeStyle = 161;
  bool isOverrideOverTextStyle = 376;
  StyleType styleType = 163;
  string styleDescription = 191;
  string version = 171;
  string userFacingVersion = 399;
  string sortPosition = 320;
  SharedStyleMasterData ojansSuperSecretNodeField = 345;
  SharedStyleMasterData sevMoonlitLilyData = 348;
  bool isSoftDeletedStyle = 176;
  bool isNonUpdateable = 177;
  SharedStyleMasterData sharedStyleMasterData = 172;
  SharedStyleReference sharedStyleReference = 173;
  GUID inheritFillStyleID = 158;
  GUID inheritStrokeStyleID = 162;
  GUID inheritTextStyleID = 167;
  GUID inheritExportStyleID = 168;
  GUID inheritEffectStyleID = 169;
  GUID inheritGridStyleID = 170;
  GUID inheritFillStyleIDForStroke = 185;
  StyleId styleIdForFill = 332;
  StyleId styleIdForStrokeFill = 333;
  StyleId styleIdForText = 334;
  StyleId styleIdForEffect = 335;
  StyleId styleIdForGrid = 336;
  StyleAnimation[] styleAnimations = 580;
  Paint[] backgroundPaints = 193;
  GUID inheritFillStyleIDForBackground = 194;
  bool isStateGroup = 225;
  StateGroupPropertyValueOrder[] stateGroupPropertyValueOrders = 238;
  PartialPasteAnnotation partialPasteAnnotation = 581;
  SharedSymbolReference sharedSymbolReference = 122;
  bool isSymbolPublishable = 123;
  GUIDPathMapping[] sharedSymbolMappings = 124;
  string sharedSymbolVersion = 126;
  SharedComponentMasterData sharedComponentMasterData = 152;
  string symbolDescription = 144;
  GUIDPathMapping[] unflatteningMappings = 164;
  GUIDPathMapping[] forceUnflatteningMappings = 228;
  string publishFile = 214;
  string sourceLibraryKey = 395;
  GUID publishID = 215;
  string componentKey = 216;
  bool isC2 = 217;
  string publishedVersion = 218;
  string originComponentKey = 252;
  ComponentPropDef[] componentPropDefs = 266;
  ComponentPropRef[] componentPropRefs = 267;
  VariantPropSpec[] variantPropSpecs = 483;
  SymbolData symbolData = 113;
  uint symbolDataTag = 114;
  NodeChange[] derivedSymbolData = 125;
  bool nestedInstanceResizeEnabled = 394;
  GUID overriddenSymbolID = 143;
  ComponentPropAssignment[] componentPropAssignments = 268;
  bool propsAreBubbled = 305;
  InstanceOverrideStash[] overrideStash = 248;
  InstanceOverrideStashV2[] overrideStashV2 = 250;
  GUIDPath guidPath = 111;
  uint guidPathTag = 112;
  int overrideLevel = 321;
  ModuleType moduleType = 382;
  bool isSlot = 463;
  bool isSlotContent = 495;
  float fontSize = 21;
  uint fontSizeTag = 73;
  float paragraphIndent = 22;
  uint paragraphIndentTag = 74;
  float paragraphSpacing = 23;
  uint paragraphSpacingTag = 75;
  TextAlignHorizontal textAlignHorizontal = 32;
  uint textAlignHorizontalTag = 84;
  TextAlignVertical textAlignVertical = 33;
  uint textAlignVerticalTag = 85;
  TextCase textCase = 34;
  uint textCaseTag = 86;
  TextDecoration textDecoration = 35;
  uint textDecorationTag = 87;
  Number lineHeight = 40;
  uint lineHeightTag = 92;
  FontName fontName = 41;
  uint fontNameTag = 93;
  TextData textData = 42;
  uint textDataTag = 94;
  DerivedTextData derivedTextData = 359;
  bool fontVariantCommonLigatures = 127;
  bool fontVariantContextualLigatures = 128;
  bool fontVariantDiscretionaryLigatures = 129;
  bool fontVariantHistoricalLigatures = 130;
  bool fontVariantOrdinal = 131;
  bool fontVariantSlashedZero = 132;
  FontVariantNumericFigure fontVariantNumericFigure = 133;
  FontVariantNumericSpacing fontVariantNumericSpacing = 134;
  FontVariantNumericFraction fontVariantNumericFraction = 135;
  FontVariantCaps fontVariantCaps = 136;
  FontVariantPosition fontVariantPosition = 137;
  string textLanguage = 626;
  Number letterSpacing = 165;
  string fontVersion = 202;
  LeadingTrim leadingTrim = 322;
  bool hangingPunctuation = 337;
  bool hangingList = 339;
  bool fallbackGlyphs = 550;
  int maxLines = 351;
  ResponsiveTextStyleVariant[] responsiveTextStyleVariants = 417;
  SectionStatus sectionStatus = 352;
  SectionStatusInfo sectionStatusInfo = 355;
  uint textUserLayoutVersion = 203;
  uint textExplicitLayoutVersion = 396;
  OpenTypeFeature[] toggledOnOTFeatures = 205;
  OpenTypeFeature[] toggledOffOTFeatures = 206;
  Hyperlink hyperlink = 223;
  Mention mention = 340;
  FontVariation[] fontVariations = 260;
  uint textBidiVersion = 279;
  TextTruncation textTruncation = 280;
  TextWrapStyle textWrapStyle = 594;
  bool hasHadRTLText = 292;
  EmojiImageSet emojiImageSet = 391;
  string slideThumbnailHash = 392;
  bool visible = 6;
  uint visibleTag = 58;
  bool locked = 7;
  uint lockedTag = 59;
  LockMode lockMode = 434;
  float opacity = 8;
  uint opacityTag = 60;
  BlendMode blendMode = 9;
  uint blendModeTag = 61;
  Vector size = 11;
  uint sizeTag = 63;
  float width = 628;
  float height = 629;
  DerivedLayoutData derivedLayoutData = 630;
  Matrix transform = 12;
  uint transformTag = 64;
  float[] dashPattern = 13;
  uint dashPatternTag = 65;
  bool mask = 16;
  uint maskTag = 68;
  Vector rotationOrigin = 424;
  bool maskIsOutline = 18;
  uint maskIsOutlineTag = 70;
  MaskType maskType = 317;
  float backgroundOpacity = 19;
  uint backgroundOpacityTag = 71;
  float cornerRadius = 20;
  uint cornerRadiusTag = 72;
  float strokeWeight = 26;
  uint strokeWeightTag = 78;
  StrokeAlign strokeAlign = 29;
  uint strokeAlignTag = 81;
  StrokeCap strokeCap = 30;
  uint strokeCapTag = 82;
  Number strokeCapSize = 497;
  StrokeJoin strokeJoin = 31;
  uint strokeJoinTag = 83;
  Paint[] fillPaints = 38;
  uint fillPaintsTag = 90;
  Paint[] strokePaints = 39;
  uint strokePaintsTag = 91;
  GeoBundle geoBundleGeometry = 617;
  Paint[] geoBundlePaints = 618;
  GeoBundleParamBinding[] geoBundleParamBindings = 619;
  Effect[] effects = 43;
  uint effectsTag = 95;
  AudioFill[] audioFills = 603;
  AudioTrack[] audioTracks = 605;
  AudioBeatAnalysis[] audioBeatAnalyses = 613;
  Color backgroundColor = 50;
  uint backgroundColorTag = 102;
  string cmykIccProfile = 622;
  Path[] fillGeometry = 51;
  uint fillGeometryTag = 103;
  Path[] strokeGeometry = 52;
  uint strokeGeometryTag = 104;
  Path[] offsetFillMaskGeometry = 564;
  Paint[] textDecorationFillPaints = 411;
  bool textDecorationSkipInk = 412;
  Number textUnderlineOffset = 413;
  Number textDecorationThickness = 415;
  TextDecorationStyle textDecorationStyle = 416;
  TransformModifier[] transformModifiers = 455;
  Transform3d transform3d = 570;
  StrokeData strokeData = 571;
  Scene3d scene3d = 572;
  TransformOrigin transformOrigin = 587;
  float rectangleTopLeftCornerRadius = 145;
  float rectangleTopRightCornerRadius = 146;
  float rectangleBottomLeftCornerRadius = 147;
  float rectangleBottomRightCornerRadius = 148;
  bool rectangleCornerRadiiIndependent = 149;
  bool rectangleCornerToolIndependent = 150;
  bool proportionsConstrained = 151;
  OptionalVector targetAspectRatio = 423;
  bool useAbsoluteBounds = 258;
  bool borderTopHidden = 287;
  bool borderBottomHidden = 288;
  bool borderLeftHidden = 289;
  bool borderRightHidden = 290;
  bool bordersTakeSpace = 294;
  float borderTopWeight = 295;
  float borderBottomWeight = 296;
  float borderLeftWeight = 297;
  float borderRightWeight = 298;
  bool borderStrokeWeightsIndependent = 299;
  ConstraintType horizontalConstraint = 28;
  uint horizontalConstraintTag = 80;
  StackMode stackMode = 105;
  uint stackModeTag = 106;
  float stackSpacing = 107;
  uint stackSpacingTag = 108;
  float stackPadding = 109;
  uint stackPaddingTag = 110;
  StackCounterAlign stackCounterAlign = 120;
  StackJustify stackJustify = 121;
  StackAlign stackAlign = 208;
  float stackHorizontalPadding = 209;
  float stackVerticalPadding = 210;
  StackSize stackWidth = 211;
  StackSize stackHeight = 212;
  StackSize stackPrimarySizing = 229;
  StackJustify stackPrimaryAlignItems = 230;
  StackAlign stackCounterAlignItems = 231;
  float stackChildPrimaryGrow = 232;
  float stackPaddingRight = 233;
  float stackPaddingBottom = 234;
  StackCounterAlign stackChildAlignSelf = 236;
  StackPositioning stackPositioning = 269;
  bool stackReverseZIndex = 271;
  StackWrap stackWrap = 323;
  float stackCounterSpacing = 324;
  OptionalVector minSize = 325;
  OptionalVector maxSize = 326;
  StackCounterAlignContent stackCounterAlignContent = 343;
  int[] sortedMovingChildIndices = 406;
  uint stackLayoutVersion = 574;
  float stackChildMarginTop = 606;
  float stackChildMarginRight = 607;
  float stackChildMarginBottom = 608;
  float stackChildMarginLeft = 609;
  GUIDPositionMap gridRows = 435;
  GUIDPositionMap gridColumns = 436;
  float gridRowGap = 437;
  float gridColumnGap = 438;
  GUID gridRowAnchor = 439;
  GUID gridColumnAnchor = 440;
  uint gridRowSpan = 441;
  uint gridColumnSpan = 442;
  GUIDGridTrackSizeMap gridColumnsSizing = 474;
  GUIDGridTrackSizeMap gridRowsSizing = 475;
  GridChildAlign gridChildVerticalAlign = 476;
  GridChildAlign gridChildHorizontalAlign = 477;
  GridAutoTracks gridAutoTracks = 555;
  bool gridReflowEnabled = 556;
  bool isSnakeGameBoard = 344;
  GUID transitionNodeID = 139;
  GUID prototypeStartNodeID = 140;
  Color prototypeBackgroundColor = 141;
  TransitionInfo transitionInfo = 153;
  TransitionType transitionType = 154;
  float transitionDuration = 155;
  EasingType easingType = 156;
  bool transitionPreserveScroll = 181;
  ConnectionType connectionType = 182;
  string connectionURL = 183;
  PrototypeDevice prototypeDevice = 184;
  InteractionType interactionType = 187;
  float transitionTimeout = 188;
  bool interactionMaintained = 189;
  float interactionDuration = 190;
  bool destinationIsOverlay = 192;
  bool transitionShouldSmartAnimate = 207;
  PrototypeInteraction[] prototypeInteractions = 226;
  PrototypeInteraction[] objectAnimations = 426;
  PrototypeStartingPoint prototypeStartingPoint = 249;
  PluginData[] pluginData = 204;
  PluginRelaunchData[] pluginRelaunchData = 219;
  ConnectorEndpoint connectorStart = 242;
  ConnectorEndpoint connectorEnd = 243;
  ConnectorLineStyle connectorLineStyle = 244;
  StrokeCap connectorStartCap = 245;
  StrokeCap connectorEndCap = 246;
  ConnectorControlPoint[] connectorControlPoints = 253;
  ConnectorControlPoint[] connectorBezierControlPoints = 479;
  ConnectorTextMidpoint connectorTextMidpoint = 255;
  ConnectorType connectorType = 373;
  int connectorVersion = 533;
  Annotation[] annotations = 369;
  AnnotationMeasurement[] measurements = 384;
  AnnotationCategories annotationCategories = 453;
  ShapeWithTextType shapeWithTextType = 241;
  float shapeUserHeight = 247;
  bool isStrokePaintDerived = 530;
  DerivedImmutableFrameData derivedImmutableFrameData = 254;
  MultiplayerFieldVersion derivedImmutableFrameDataVersion = 338;
  NodeGenerationData nodeGenerationData = 240;
  JsxData jsxData = 491;
  DerivedJsxData derivedJsxData = 492;
  string stableKey = 493;
  CodeBlockLanguage codeBlockLanguage = 259;
  CodeBlockTheme codeBlockTheme = 433;
  LinkPreviewData linkPreviewData = 278;
  bool shapeTruncates = 282;
  bool sectionContentsHidden = 283;
  VideoPlayback videoPlayback = 300;
  StampData stampData = 301;
  SectionPresetInfo sectionPresetInfo = 370;
  PlatformShapeDefinition platformShapeDefinition = 409;
  MultiplayerMap widgetSyncedState = 273;
  uint widgetSyncCursor = 274;
  WidgetDerivedSubtreeCursor widgetDerivedSubtreeCursor = 275;
  WidgetPointer widgetCachedAncestor = 276;
  WidgetInputBehavior widgetInputBehavior = 285;
  string widgetTooltip = 286;
  WidgetHoverStyle widgetHoverStyle = 291;
  bool isWidgetStickable = 293;
  bool shouldHideCursorsOnWidgetHover = 360;
  WidgetMetadata widgetMetadata = 262;
  WidgetEvent[] widgetEvents = 263;
  WidgetPropertyMenuItem[] widgetPropertyMenuItems = 265;
  WidgetInputTextNodeType widgetInputTextNodeType = 401;
  MultiplayerMap jsxProps = 489;
  TableRowColumnPositionMap tableRowPositions = 308;
  TableRowColumnPositionMap tableColumnPositions = 309;
  TableRowColumnSizeMap tableRowHeights = 310;
  TableRowColumnSizeMap tableColumnWidths = 311;
  TableMergedCellMap tableMergedCells = 538;
  MultiplayerMap interactiveSlideConfigData = 371;
  MultiplayerMap interactiveSlideParticipantData = 372;
  FlappType flappType = 402;
  bool isEmbeddedPrototype = 486;
  string slideSpeakerNotes = 389;
  bool isSkippedSlide = 410;
  MultiplayerMap presentationOutlines = 573;
  ThemeID themeID = 379;
  SlideThemeData slideThemeData = 381;
  SlideThemeMap slideThemeMap = 390;
  string slideTemplateFileKey = 393;
  SlideNumber slideNumber = 443;
  string slideNumberSeparator = 456;
  GUID diagramParentId = 363;
  GUID layoutRoot = 362;
  string layoutPosition = 364;
  DiagramLayoutRuleType diagramLayoutRuleType = 366;
  DiagramParentIndex diagramParentIndex = 367;
  DiagramLayoutPaused diagramLayoutPaused = 368;
  bool isPageDivider = 380;
  InternalEnumForTest internalEnumForTest = 251;
  InternalDataForTest internalDataForTest = 257;
  bool autoRename = 14;
  uint autoRenameTag = 66;
  bool backgroundEnabled = 15;
  uint backgroundEnabledTag = 67;
  bool exportContentsOnly = 17;
  uint exportContentsOnlyTag = 69;
  float miterLimit = 25;
  uint miterLimitTag = 77;
  float textTracking = 27;
  uint textTrackingTag = 79;
  ConstraintType verticalConstraint = 37;
  uint verticalConstraintTag = 89;
  ExportSettings[] exportSettings = 45;
  uint exportSettingsTag = 97;
  TextAutoResize textAutoResize = 46;
  uint textAutoResizeTag = 98;
  LayoutGrid[] layoutGrids = 47;
  uint layoutGridsTag = 99;
  bool frameMaskDisabled = 115;
  uint frameMaskDisabledTag = 116;
  bool resizeToFit = 117;
  uint resizeToFitTag = 118;
  FrameUnits frameUnits = 620;
  bool forPrint = 625;
  BooleanOperation booleanOperation = 36;
  uint booleanOperationTag = 88;
  VectorMirror handleMirroring = 44;
  uint handleMirroringTag = 96;
  uint count = 10;
  uint countTag = 62;
  float starInnerScale = 24;
  uint starInnerScaleTag = 76;
  ArcData arcData = 195;
  VectorData vectorData = 48;
  uint vectorDataTag = 100;
  uint vectorOperationVersion = 425;
  TextPathStart textPathStart = 432;
  bool exportBackgroundDisabled = 119;
  Guide[] guides = 138;
  bool internalOnly = 142;
  ScrollDirection scrollDirection = 159;
  float cornerSmoothing = 160;
  Vector scrollOffset = 166;
  bool exportTextAsSVGText = 175;
  ScrollContractedState scrollContractedState = 178;
  Vector contractedSize = 179;
  string fixedChildrenDivider = 180;
  ScrollBehavior scrollBehavior = 186;
  int derivedSymbolDataLayoutVersion = 196;
  NavigationType navigationType = 197;
  OverlayPositionType overlayPositionType = 198;
  Vector overlayRelativePosition = 199;
  OverlayBackgroundInteraction overlayBackgroundInteraction = 200;
  OverlayBackgroundAppearance overlayBackgroundAppearance = 201;
  GUID overrideKey = 213;
  bool containerSupportsFillStrokeAndCorners = 220;
  StackSize stackCounterSizing = 221;
  bool containersSupportFillStrokeAndCorners = 222;
  KeyTrigger keyTrigger = 224;
  string voiceEventPhrase = 227;
  GUID[] ancestorPathBeforeDeletion = 235;
  SymbolLink[] symbolLinks = 237;
  TextListData textListData = 239;
  bool detachOpticalSizeFromFontSize = 261;
  float listSpacing = 264;
  EmbedData embedData = 270;
  RichMediaData richMediaData = 272;
  MultiplayerMap renderedSyncedState = 277;
  bool simplifyInstancePanels = 284;
  HTMLTag accessibleHTMLTag = 302;
  ARIARole ariaRole = 303;
  ARIAAttributesMap ariaAttributes = 357;
  string accessibleLabel = 304;
  bool isDecorativeImage = 490;
  VariableData variableData = 306;
  VariableDataMap variableConsumptionMap = 307;
  VariableModeBySetMap variableModeBySetMap = 316;
  VariableSetMode[] variableSetModes = 312;
  VariableSetID variableSetID = 313;
  VariableResolvedDataType variableResolvedType = 314;
  VariableDataValues variableDataValues = 315;
  string variableTokenName = 350;
  VariableTimingDisplayUnit timingDisplayUnit = 566;
  VariableScope[] variableScopes = 353;
  VariableDataMap parameterConsumptionMap = 445;
  CodeSyntaxMap codeSyntax = 358;
  PasteSource pasteSource = 388;
  EditorType pageType = 397;
  GUID strokeBrushGuid = 446;
  uint64 strokeSeed = 482;
  VariableWidthPoint[] variableWidthPoints = 447;
  DynamicStrokeSettings dynamicStrokeSettings = 448;
  ScatterStrokeSettings scatterStrokeSettings = 449;
  StretchStrokeSettings stretchStrokeSettings = 450;
  Matrix[] scatterBrushTransforms = 488;
  BrushType brushType = 452;
  OptionalVector pathTrim = 542;
  float strokeOffset = 554;
  VariableSetID backingVariableSetId = 377;
  VariableID overriddenVariableId = 464;
  VariableIdOrVariableOverrideId backingVariableId = 378;
  bool isCollectionExtendable = 385;
  string rootVariableKey = 386;
  InheritedVariablesData inheritedVariableIds = 517;
  HandoffStatusMap handoffStatusMap = 361;
  AgendaPositionMap agendaPositionMap = 327;
  AgendaMetadataMap agendaMetadataMap = 328;
  MigrationStatus migrationStatus = 329;
  bool isSoftDeleted = 330;
  EditInfo editInfo = 331;
  ColorProfile colorProfile = 341;
  SymbolId detachedSymbolId = 342;
  ChildReadingDirection childReadingDirection = 346;
  string readingIndex = 347;
  DocumentColorProfile documentColorProfile = 349;
  DeveloperRelatedLink[] developerRelatedLinks = 354;
  string slideActiveThemeLibKey = 356;
  EditScopeInfo editScopeInfo = 365;
  SemanticWeight semanticWeight = 374;
  SemanticItalic semanticItalic = 375;
  bool areSlidesManuallyIndented = 403;
  bool isAuthoredAnimationPlaybackEnabled = 621;
  bool isResponsiveSet = 387;
  DerivedBreakpointData derivedBreakpointData = 500;
  GUID defaultResponsiveSetId = 398;
  bool isPrimaryBreakpoint = 458;
  GUID primaryResponsiveNodeId = 457;
  GUID multiEditGlueId = 462;
  float breakpointMinWidth = 501;
  bool isBreakpointInFocus = 522;
  ResponsiveSetSettings responsiveSetSettings = 400;
  NodeBehaviors behaviors = 404;
  string sourceCode = 414;
  CollaborativeTextOpID[] sourceCodeCollaborativeTextVersion = 534;
  CollaborativePlainText collaborativeSourceCode = 444;
  CodeLibraryId belongsToCodeLibraryId = 427;
  ImportedCodeFiles importedCodeFiles = 467;
  CanvasNodeId codeFileCanvasNodeId = 468;
  bool isEntrypointCodeFile = 498;
  string componentOrStateGroupKey = 502;
  uint componentOrStateGroupVersion = 503;
  string sourceCodeLibraryKey = 504;
  string[] sourceCodeLibraryKeys = 515;
  UsedMakeLibrary[] usedMakeLibraries = 524;
  CodeSource[] attachedCodeSources = 615;
  string makeLibraryComponentId = 518;
  bool shouldHidePreviewForMakeKitCreation = 520;
  bool isMakeKit = 551;
  PrototypeDevice codePreviewSettings = 531;
  CodePreviewState codePreviewState = 612;
  CodeExample[] codeExamples = 525;
  CodeFileId exportedFromCodeFileId = 428;
  string codeExportName = 430;
  string codeExportPath = 631;
  string codeComponentDescription = 547;
  CodeComponentId backingCodeComponentId = 429;
  bool isMainCodeComponent = 487;
  CodeSnapshotState codeSnapshotState = 431;
  NodeChatMessage[] chatMessages = 451;
  NodeChatCompressionState chatCompressionState = 485;
  AIChatThread aiChatThread = 496;
  string codeChatMessagesKey = 484;
  CodeSnapshot codeSnapshot = 459;
  CodeSnapshotLayers codeSnapshotLayers = 589;
  string nativeCodeSlotId = 614;
  uint codeSnapshotInvalidatedAt = 480;
  bool isCodeBehavior = 465;
  bool autoForkCode = 469;
  bool hasBeenManuallyRenamed = 470;
  bool codeCreatedFromDesign = 471;
  CanvasNodeId codeCreatedFromDesignNodeId = 481;
  ImageImportMap imageImports = 473;
  CodeObjectType codeObjectType = 516;
  string codeFilePath = 472;
  CodeBehaviorData codeBehaviorData = 478;
  uint codeLibraryFormat = 519;
  bool isCodePreviewPlayingOnCanvas = 527;
  CodeEmbedInfo codeEmbedInfo = 532;
  bool isEmbedCodeLayer = 546;
  CodeSourceInfo codeSourceInfo = 558;
  string mimeType = 536;
  byte[] blobRef = 537;
  CMSSelector cmsSelector = 419;
  CMSConsumptionMap cmsConsumptionMap = 420;
  CMSRichTextStyleMap cmsRichTextStyleMap = 460;
  SymbolId repeaterSymbolId = 539;
  RepeaterCmsOverrideData repeaterCmsOverrideData = 540;
  RepeaterSymbolOverrideData repeaterSymbolOverrideData = 549;
  RepeaterOverrideData repeaterOverrideData = 541;
  uint[] aiEditedNodeChangeFieldNumbers = 405;
  string aiEditScopeLabel = 408;
  FirstDraftData firstDraftData = 407;
  FirstDraftKitElementData firstDraftKitElementData = 418;
  CooperRevertData cooperRevertData = 421;
  CooperTemplateData cooperTemplateData = 461;
  BuzzApprovalRequests buzzApprovalRequests = 528;
  BuzzApprovalNodeStatusInfo buzzApprovalNodeStatusInfo = 529;
  HubFileAttribution hubFileAttribution = 422;
  ManagedStringData managedStringData = 454;
  ThumbnailInfo thumbnailInfo = 466;
  AiCanvasPrompt aiCanvasPrompt = 494;
  CanvasNodeId backingNodeId = 499;
  string pageStatus = 548;
  TRSSTransform2D motionTransform = 523;
  bool linkMotionScaleAspectRatio = 597;
  TextElementDelayBehaviour textElementDelayBehaviour = 610;
  int64 timelinePosition = 506;
  KeyframeValueData keyframeValue = 507;
  VariableData keyframeValueRef = 586;
  InterpolationType interpolationType = 505;
  BezierHandles bezierHandles = 508;
  EasingData easingData = 535;
  BezierHandles motionPathBezierHandles = 598;
  InterpolationColorSpace interpolationColorSpace = 599;
  InterpolationHueMethod interpolationHueMethod = 600;
  KeyframeOperation keyframeOperation = 509;
  TimelinePositionType timelinePositionType = 510;
  TrackLoopMode trackLoopMode = 591;
  bool isClip = 545;
  GUID clipId = 511;
  uint64 timelineDuration = 512;
  FrameRate timelineKeyframeSnappingFps = 601;
  bool quantizeTimelinePlayback = 602;
  int64 timelineOffset = 513;
  bool timelineDisabled = 543;
  PlaybackStyle playbackStyle = 514;
  TimelineDefinitionsMap timelineDefinitions = 552;
  TimelineAssignmentsMap timelineAssignments = 553;
  AnimationPresets animationPresets = 521;
  StyleIdForAnimation[] styleIdsForAnimation = 582;
  AnimationPresetId backingAnimationPresetId = 583;
  Tools tools = 568;
  CustomEffects customEffects = 569;
  TransitionOverrideData transitionOverrides = 526;
  bool useLegacySmartAnimate = 544;
  SourceControlConfig sourceControlConfig = 557;
  MakeContentState makeContentState = 595;
  SpecBlockType specBlockType = 559;
  CollaborativePlainText specBlockContent = 560;
  string specCodeBlockLanguage = 561;
  string specBlockTableAlignment = 562;
  int specBlockTableCellRowSpan = 623;
  int specBlockTableCellColumnSpan = 624;
  int specBlockIndentLevel = 563;
  string specImageHash = 575;
  int specWidth = 576;
  int specHeight = 577;
  TableRowColumnSizeMap specBlockTableRowHeights = 578;
  TableRowColumnSizeMap specBlockTableColumnWidths = 579;
  string specEmbedUrl = 590;
  bool specCanvasScrollEnabled = 604;
  PreviewRasterSnapshot previewRasterSnapshot = 611;
  bool placeholder = 565;
  string placeholderClientLifecycleId = 584;
  int placeholderInvalidateAt = 585;
  BehaviorAttachment[] behaviorAttachments = 616;
  bool disableJitDst = 567;
  CustomToolArtifactRef customToolArtifactRef = 588;
  WeaveConnection weaveConnection = 592;
  WeaveLayerConnection[] weaveLayerConnections = 593;
  string weaveLayerId = 596;
}

enum GitRepoRefProvider {
  UGIT = 0;
  GITHUB = 1;
  OTHER = 2;
}

message GitRepoRef {
  GitRepoRefProvider provider = 1;
  string gitRepo = 2;
  string gitRef = 3;
  string gitBaseRef = 4;
}

message SourceControlConfig {
  GitRepoRef origin = 1;
  GitRepoRef upstream = 2;
}

enum MakeContentState {
  UNKNOWN = 0;
  EMPTY = 1;
  POPULATED = 2;
  SEEDED = 3;
}

message CodePreviewState {
  string route = 1;
}

message CodeSnapshot {
  CodeSnapshotState state = 6;
  uint invalidatedAt = 7;
  CachedPreviewStatus cachedPreviewStatus = 8;
  string commitSha = 9;
  string capturedRoute = 10;
  Paint[] paints = 1;
  Vector offset = 2;
  Vector layoutSize = 3;
  Vector canvasSize = 5;
  uint devicePixelRatio = 4;
}

message PreviewRasterSnapshot {
  Paint paint = 1;
  Vector size = 2;
  string contentKey = 3;
}

message CodeOutputLayer {
  NodeChange node = 1;
  GUID sourceNodeId = 2;
}

message CodeSnapshotLayers {
  CodeSnapshotState state = 1;
  uint invalidatedAt = 2;
  CachedPreviewStatus cachedPreviewStatus = 4;
  string commitSha = 5;
  CodeOutputLayer[] layers = 3;
}

message CodeBehaviorData {
  string name = 1;
  string icon = 2;
  string[] nodeTypes = 3;
  string category = 4;
  uint apiVersion = 5;
}

message CodeExample {
  string exampleName = 1;
  string codeExportName = 2;
}

message UsedMakeLibrary {
  string makeLibraryId = 1;
}

message CodeSource {
  string id = 1;
  string type = 2;
}

message CookieBannerText {
  string bannerHeader = 1;
  string bannerDisclaimerExplicit = 2;
  string bannerDisclaimerImplicit = 3;
  string policyLabel = 4;
  string acceptText = 5;
  string acknowledgeText = 6;
  string manageText = 7;
  string rejectText = 8;
  string necessaryText = 9;
  string necessaryDescription = 10;
  string analyticsText = 11;
  string analyticsDescription = 12;
  string preferencesText = 13;
  string preferencesDescription = 14;
  string marketingText = 15;
  string marketingDescription = 16;
  string saveLabel = 17;
  string triggerLabel = 18;
}

message CookieBannerSettings {
  bool enabled = 1;
  CookieBannerComponentType componentType = 2;
  CookieXAlignment xAlignment = 3;
  CookieYAlignment yAlignment = 4;
  CookieXAlignment triggerXAlignment = 5;
  CookieYAlignment triggerYAlignment = 6;
  TriggerComponentType triggerComponentType = 7;
  string policyUrl = 8;
  CookieBannerText text = 9;
  GUID policyLink = 10;
  string locale = 11;
}

enum CookieBannerComponentType {
  BANNER = 0;
  MODAL = 1;
}

enum TriggerComponentType {
  BANNER = 0;
  TAG = 1;
}

enum CookieXAlignment {
  LEFT = 0;
  CENTER = 1;
  RIGHT = 2;
}

enum CookieYAlignment {
  TOP = 0;
  CENTER = 1;
  BOTTOM = 2;
}

message ResponsiveSetSettings {
  string title = 1;
  string description = 2;
  ResponsiveScalingMode scalingMode = 3;
  float scalingMinFontSize = 4;
  float scalingMaxFontSize = 5;
  float scalingMinLayoutWidth = 6;
  float scalingMaxLayoutWidth = 7;
  string lang = 8;
  string faviconHash = 9;
  string socialImageHash = 10;
  string googleAnalyticsID = 11;
  bool blockSearchIndexing = 12;
  string customCodeHeadStart = 13;
  string customCodeHeadEnd = 14;
  string customCodeBodyStart = 15;
  string customCodeBodyEnd = 16;
  GUID faviconID = 17;
  GUID socialImageID = 18;
  bool addBypassLinks = 19;
  bool ignoreReducedMotion = 20;
  CookieBannerSettings cookieBanner = 21;
}

enum ResponsiveScalingMode {
  REFLOW = 0;
  SCALE = 1;
}

message CMSSelector {
  string cmsCollectionId = 1;
  CMSFilterCritera filterCriteria = 2;
  CMSSelectorSort[] sorts = 3;
  uint limit = 4;
}

message CMSFilterCritera {
  CMSFilterCriteriaMatchType matchType = 1;
  CMSSelectorFilter[] filters = 2;
}

enum CMSFilterCriteriaMatchType {
  MATCH_ALL = 0;
  MATCH_ANY = 1;
}

message CMSSelectorFilter {
  string cmsFieldId = 1;
  CMSSelectorFilterOperator op = 2;
  string comparisonValue = 3;
}

enum CMSSelectorFilterOperator {
  EQUALS = 0;
}

message CMSSelectorSort {
  string cmsFieldId = 1;
  CMSFieldOrderBy orderBy = 2;
}

enum CMSFieldOrderBy {
  ASCENDING = 0;
  DESCENDING = 1;
}

message CMSConsumptionMap {
  CMSConsumptionMapEntry[] entries = 1;
}

message CMSConsumptionMapEntry {
  CMSConsumptionField consumptionField = 1;
  string cmsFieldId = 2;
}

enum CMSConsumptionField {
  MISSING = 0;
  TEXT_DATA = 1;
}

message CMSRichTextStyleMap {
  CMSRichTextStyleEntry[] entries = 1;
}

message CMSRichTextStyleEntry {
  CMSRichTextStyleClass styleClass = 1;
  CMSRichTextDescriptor textDescriptor = 2;
}

enum CMSRichTextStyleClass {
  HEADING1 = 0;
  HEADING2 = 1;
  HEADING3 = 2;
  HEADING4 = 3;
  HEADING5 = 4;
  HEADING6 = 5;
  PARAGRAPH = 6;
  LINK = 7;
  BLOCKQUOTE = 8;
}

message CMSRichTextDescriptor {
  StyleId textStyleId = 1;
  FontName[] fontNameVariants = 2;
}

message RepeaterCmsOverrideData {
  NodeChange[] overrides = 1;
}

message RepeaterOverrideData {
  NodeChange[] parentIndexOverrides = 1;
}

message RepeaterSymbolOverrideData {
  RepeaterPositionOverrides[] overridesByPosition = 1;
}

message RepeaterPositionOverrides {
  ParentIndex position = 1;
  NodeChange[] overrides = 2;
}

message InheritedVariablesData {
  InheritedVariableEntry[] variableIds = 1;
}

message InheritedVariableEntry {
  VariableID variableId = 1;
}

message HubFileAttribution {
  string hubFileId = 1;
  string hubFileName = 2;
}

message ManagedStringData {
  string key = 1;
  string context = 2;
  string locale = 3;
  ManagedStringNode content = 4;
  ManagedStringContentSchema contentSchema = 5;
}

enum ManagedStringContentSchema {
  V0 = 0;
}

enum ManagedStringNodeType {
  TEXT = 0;
  CONCATENATE = 1;
  PLURAL = 2;
  PLACEHOLDER = 3;
}

message ManagedStringNode {
  ManagedStringNodeType type = 1;
  ManagedStringTextNodeData textNodeData = 2;
  ManagedStringConcatenateAstNodeData concatenateNodeData = 3;
  ManagedStringPluralAstNodeData pluralNodeData = 4;
  ManagedStringPlaceholderAstNodeData placeholderNodeData = 5;
}

message ManagedStringTextNodeData {
  string value = 1;
}

message ManagedStringConcatenateAstNodeData {
  ManagedStringNode[] values = 1;
}

enum ManagedStringPluralType {
  ZERO = 0;
  ONE = 1;
  TWO = 2;
  FEW = 3;
  MANY = 4;
  OTHER = 5;
}

message ManagedStringPluralAstNodeData {
  string identifier = 1;
  ManagedStringPluralTypeMapEntry[] conditions = 2;
}

message ManagedStringPluralTypeMapEntry {
  ManagedStringPluralType key = 1;
  ManagedStringNode value = 2;
}

enum ManagedStringFormatType {
  TEXT = 0;
  DATE = 1;
  TIME = 2;
  NUMBER = 3;
}

message ManagedStringPlaceholderAstNodeData {
  string identifier = 1;
  ManagedStringFormatType formatType = 2;
  string formatPattern = 3;
}

message CooperRevertData {
  NodeChange originalValues = 1;
}

message VideoPlayback {
  bool autoplay = 1;
  bool mediaLoop = 2;
  bool muted = 3;
  bool showControls = 4;
  uint startTimeMs = 5;
  uint endTimeMs = 6;
  float playbackRate = 7;
}

message VideoFillPlayback {
  uint startTimeMs = 1;
  uint endTimeMs = 2;
  int64 timelineOffsetUs = 3;
  int64 playbackDurationUs = 4;
  int64 loopPhaseOffsetUs = 5;
  float volume = 6;
  bool mute = 7;
  VariableData volumeVar = 8;
  uint sourceVideoDurationMs = 9;
}

message TimingInfo {
  int64 timelineOffsetUs = 1;
  int64 playbackDurationUs = 2;
  int64 startTimeUs = 3;
}

enum MediaAction {
  PLAY = 0;
  PAUSE = 1;
  TOGGLE_PLAY_PAUSE = 2;
  MUTE = 3;
  UNMUTE = 4;
  TOGGLE_MUTE_UNMUTE = 5;
  SKIP_FORWARD = 6;
  SKIP_BACKWARD = 7;
  SKIP_TO = 8;
  SET_PLAYBACK_RATE = 9;
}

enum AnimationTimelineAction {
  PLAY = 0;
  PAUSE = 1;
  TOGGLE_PLAY_PAUSE = 2;
  SET_PLAYHEAD = 3;
}

message WidgetHoverStyle {
  Paint[] fillPaints = 1;
  Paint[] strokePaints = 2;
  float opacity = 3;
  bool areFillPaintsSet = 4;
  bool areStrokePaintsSet = 5;
  bool isOpacitySet = 6;
}

message WidgetDerivedSubtreeCursor {
  uint sessionID = 1;
  uint counter = 2;
}

message MultiplayerMap {
  MultiplayerMapEntry[] entries = 1;
}

message MultiplayerMapEntry {
  string key = 1;
  string value = 2;
}

message VariableDataMap {
  VariableDataMapEntry[] entries = 1;
}

message VariableDataMapEntry {
  uint nodeField = 1;
  VariableData variableData = 2;
  VariableField variableField = 3;
}

enum VariableField {
  MISSING = 0;
  CORNER_RADIUS = 1;
  PARAGRAPH_SPACING = 2;
  PARAGRAPH_INDENT = 3;
  STROKE_WEIGHT = 4;
  STACK_SPACING = 5;
  STACK_PADDING_LEFT = 6;
  STACK_PADDING_TOP = 7;
  STACK_PADDING_RIGHT = 8;
  STACK_PADDING_BOTTOM = 9;
  VISIBLE = 10;
  TEXT_DATA = 11;
  WIDTH = 12;
  HEIGHT = 13;
  RECTANGLE_TOP_LEFT_CORNER_RADIUS = 14;
  RECTANGLE_TOP_RIGHT_CORNER_RADIUS = 15;
  RECTANGLE_BOTTOM_LEFT_CORNER_RADIUS = 16;
  RECTANGLE_BOTTOM_RIGHT_CORNER_RADIUS = 17;
  BORDER_TOP_WEIGHT = 18;
  BORDER_BOTTOM_WEIGHT = 19;
  BORDER_LEFT_WEIGHT = 20;
  BORDER_RIGHT_WEIGHT = 21;
  VARIANT_PROPERTIES = 22;
  STACK_COUNTER_SPACING = 23;
  MIN_WIDTH = 24;
  MAX_WIDTH = 25;
  MIN_HEIGHT = 26;
  MAX_HEIGHT = 27;
  FONT_FAMILY = 28;
  FONT_STYLE = 29;
  FONT_VARIATIONS = 30;
  OPACITY = 31;
  FONT_SIZE = 32;
  LETTER_SPACING = 34;
  LINE_HEIGHT = 36;
  OVERRIDDEN_SYMBOL_ID = 37;
  HYPERLINK = 38;
  CMS_SERIALIZED_RICH_TEXT_DATA = 39;
  SLOT_CONTENT_ID = 40;
  GRID_ROW_GAP = 41;
  GRID_COLUMN_GAP = 42;
  X_POSITION = 43;
  Y_POSITION = 44;
  ROTATION = 45;
  MOTION_TRANSLATION_X = 46;
  MOTION_TRANSLATION_Y = 47;
  MOTION_ROTATION = 48;
  MOTION_SCALE_X = 49;
  MOTION_SCALE_Y = 50;
  MOTION_SHEAR = 51;
  SCROLL_OFFSET_X = 52;
  SCROLL_OFFSET_Y = 53;
  PATH_TRIM_START = 54;
  PATH_TRIM_END = 55;
  DISSOLVE_PROGRESS = 56;
  EASING_DATA = 57;
  MEDIA_CURRENT_TIME = 58;
  TRANSFORM_3D_PERSPECTIVE = 59;
  TRANSFORM_3D_TRANSLATION_Z = 60;
  TRANSFORM_3D_ROTATION_X = 61;
  TRANSFORM_3D_ROTATION_Y = 62;
  TRANSFORM_3D_ROTATION_Z = 63;
  POLYGON_COUNT = 64;
  ARC_DATA_STARTING_ANGLE = 65;
  ARC_DATA_ENDING_ANGLE = 66;
  ARC_DATA_INNER_RADIUS = 67;
  KEYFRAME_VALUE = 68;
  MOTION_TRANSLATION_XY = 69;
  MOTION_SCALE_XY = 70;
  SCENE_3D_PERSPECTIVE = 71;
  STAR_INNER_SCALE = 72;
  MOTION_TRANSFORM_ORIGIN_XY = 73;
  MOTION_TRANSFORM_ORIGIN_X = 74;
  MOTION_TRANSFORM_ORIGIN_Y = 75;
  TEXT_ELEMENT_DELAY = 76;
  TRANSFORM_3D_ROTATION_XYZ = 77;
  STACK_CHILD_MARGIN_TOP = 78;
  STACK_CHILD_MARGIN_RIGHT = 79;
  STACK_CHILD_MARGIN_BOTTOM = 80;
  STACK_CHILD_MARGIN_LEFT = 81;
  TIMELINE_DURATION = 82;
}

message VariableModeBySetMap {
  VariableModeBySetMapEntry[] entries = 1;
}

message VariableModeBySetMapEntry {
  VariableSetID variableSetID = 1;
  GUID variableModeID = 2;
  VariableSetID variableSetExtensionID = 3;
}

message CodeSyntaxMap {
  CodeSyntaxMapEntry[] entries = 1;
}

message CodeSyntaxMapEntry {
  CodeSyntaxPlatform platform = 1;
  string value = 2;
}

message TableMergedCellMap {
  TableMergedCellMapEntry[] entries = 1;
}

message TableMergedCellMapEntry {
  GUID rowId = 1;
  GUID colId = 2;
  int rowSpan = 3;
  int colSpan = 4;
}

message TableRowColumnPositionMap {
  TableRowColumnPositionMapEntry[] entries = 1;
}

message TableRowColumnPositionMapEntry {
  GUID id = 1;
  string position = 2;
}

message GUIDPositionMap {
  GUIDPositionMapEntry[] entries = 1;
}

message GUIDPositionMapEntry {
  GUID id = 1;
  string position = 2;
}

message GUIDGridTrackSizeMap {
  GUIDGridTrackSizeMapEntry[] entries = 1;
}

message GUIDGridTrackSizeMapEntry {
  GUID id = 1;
  GridTrackSize trackSize = 2;
}

message ObjectAnimationList {
  ObjectAnimationListItem[] entries = 1;
}

message ObjectAnimationListItem {
  GUID targetNodeId = 1;
  PrototypeAction animation = 2;
}

message GridTrackSize {
  GridTrackSizingFunction minSizing = 1;
  GridTrackSizingFunction maxSizing = 2;
}

message GridTrackSizingFunction {
  GridTrackSizingType type = 1;
  float value = 2;
}

enum GridTrackSizingType {
  FLEX = 0;
  FIXED = 1;
  HUG = 2;
}

message TableRowColumnSizeMap {
  TableRowColumnSizeMapEntry[] entries = 1;
}

message TableRowColumnSizeMapEntry {
  GUID id = 1;
  float size = 2;
}

message AgendaPositionMap {
  AgendaPositionMapEntry[] entries = 1;
}

message AgendaPositionMapEntry {
  GUID id = 1;
  string position = 2;
}

enum AgendaItemType {
  NODE = 0;
  BLOCK = 1;
}

message AgendaMetadataMap {
  AgendaMetadataMapEntry[] entries = 1;
}

message AgendaMetadataMapEntry {
  GUID id = 1;
  AgendaMetadata data = 2;
}

message AgendaMetadata {
  string name = 1;
  AgendaItemType type = 2;
  GUID targetNodeID = 3;
  AgendaTimerInfo timerInfo = 4;
  AgendaVoteInfo voteInfo = 5;
  AgendaMusicInfo musicInfo = 6;
}

message AgendaTimerInfo {
  uint timerLength = 1;
}

message AgendaVoteInfo {
  uint voteCount = 1;
}

message AgendaMusicInfo {
  string songID = 1;
  uint startTimeMs = 2;
}

enum DiagramLayoutRuleType {
  NONE = 0;
  TREE = 1;
}

struct DiagramParentIndex {
  GUID guid;
  string position;
}

enum DiagramLayoutPaused {
  NO = 0;
  YES = 1;
}

message ComponentPropRef {
  uint nodeField = 1;
  GUID defID = 2;
  string zombieFallbackName = 3;
  ComponentPropNodeField componentPropNodeField = 4;
  bool isDeleted = 5;
}

enum ComponentPropNodeField {
  VISIBLE = 0;
  TEXT_DATA = 1;
  OVERRIDDEN_SYMBOL_ID = 2;
  INHERIT_FILL_STYLE_ID = 3;
  SLOT_CONTENT_ID = 4;
}

message ComponentPropAssignment {
  GUID defID = 1;
  ComponentPropValue value = 2;
  VariableData varValue = 3;
  DerivedTextData legacyDerivedTextData = 4;
}

message ComponentPropDef {
  GUID id = 1;
  string name = 2;
  ComponentPropValue initialValue = 3;
  string sortPosition = 4;
  GUID parentPropDefId = 5;
  ComponentPropType type = 6;
  bool isDeleted = 7;
  ComponentPropPreferredValues preferredValues = 8;
  VariableData varValue = 9;
  ParameterConfig parameterConfig = 10;
  string description = 11;
  SlotPropConfig slotPropConfig = 12;
  ColorArrayConfig colorArrayConfig = 13;
  ComponentPropVisibilityClause[] visibleWhen = 14;
}

message ComponentPropValue {
  bool boolValue = 1;
  TextData textValue = 2;
  GUID guidValue = 3;
  float floatValue = 4;
  EasingData easingData = 5;
  Vector vectorValue = 6;
  Line lineValue = 7;
  Circle circleValue = 8;
  Rotation3D rotation3DValue = 9;
  CirclePoint circlePointValue = 10;
  Gradient gradientValue = 11;
  ColorPoint colorPointValue = 12;
  ColorArray colorArrayValue = 13;
  Paint paintValue = 14;
}

message TimelineData {
  uint64 durationUs = 1;
  bool defaultTimeline = 2;
  GUID parentTimelineDefId = 3;
  PlaybackStyle playbackStyle = 4;
  bool autoplay = 5;
  FrameRate keyframeSnappingFps = 6;
  bool quantizePlayback = 7;
  VariableData durationUsVar = 8;
}

message TimelineDefinitionsMap {
  TimelineDefinitionsMapEntry[] entries = 1;
}

message TimelineDefinitionsMapEntry {
  GUID id = 1;
  TimelineData data = 2;
}

message TimelineAssignmentKey {
  GUID assignedTimelineId = 1;
  GUID containingTimelineId = 2;
}

message TimelineBindingData {
  int64 offsetUs = 1;
  bool disabled = 2;
  bool autoplay = 3;
  PlaybackStyleData playbackStyleInParent = 4;
}

message TimelineAssignmentsMap {
  TimelineAssignmentsMapEntry[] entries = 1;
}

message TimelineAssignmentsMapEntry {
  TimelineAssignmentKey key = 1;
  TimelineBindingData value = 2;
}

enum ComponentPropType {
  BOOL = 0;
  TEXT = 1;
  COLOR = 2;
  INSTANCE_SWAP = 3;
  VARIANT = 4;
  NUMBER = 5;
  IMAGE = 6;
  SLOT = 7;
  EASING = 8;
  COLOR_ARRAY = 9;
  VECTOR = 10;
  LINE = 11;
  CIRCLE = 12;
  ROTATION_3D = 13;
  CIRCLE_POINT = 14;
  GRADIENT = 15;
  COLOR_POINT = 16;
  PAINT = 17;
  NODE = 18;
}

message ComponentPropPreferredValues {
  string[] stringValues = 1;
  InstanceSwapPreferredValue[] instanceSwapValues = 2;
  VariableData[] parameterValues = 3;
}

message ComponentPropVisibilityClause {
  ComponentPropSiblingMatch[] siblingPropDefMatches = 1;
}

message ComponentPropSiblingMatch {
  string propName = 1;
  ComponentPropVisibilityValue[] anyOf = 2;
}

message ComponentPropVisibilityValue {
  string stringValue = 1;
  float floatValue = 2;
  bool boolValue = 3;
}

message ParameterConfig {
  NumberPropConfig numberPropConfig = 1;
  ParameterConfigControl control = 2;
  SliderConfig sliderConfig = 3;
  VariableData label = 4;
  InputConfig inputConfig = 5;
  SelectConfig selectConfig = 6;
  PointConfig pointConfig = 7;
  LineConfig lineConfig = 8;
  PointRadiusConfig pointRadiusConfig = 9;
  Rotation3DConfig rotation3DConfig = 10;
  CirclePointConfig circlePointConfig = 11;
  ColorPointConfig colorPointConfig = 12;
  bool showDividerAbove = 13;
}

enum ParameterConfigControl {
  DEFAULT = 0;
  SLIDER = 1;
  INPUT = 2;
  SELECT = 3;
}

message InputConfig {
  VariableData unit = 1;
  VariableData min = 2;
  VariableData max = 3;
  string icon = 4;
}

message SliderConfig {
  VariableData min = 1;
  VariableData max = 2;
  VariableData step = 3;
  VariableData unit = 4;
}

enum PointMode {
  CANVAS_AND_UI = 0;
  CANVAS = 1;
  UI = 2;
}

message PointConfig {
  PointMode mode = 1;
  NumberUnits unit = 2;
}

message Line {
  Vector a = 1;
  Vector b = 2;
}

message LineConfig {
  PointMode mode = 1;
  NumberUnits unit = 2;
}

message Circle {
  Vector center = 1;
  float radius = 2;
}

message PointRadiusConfig {
  PointMode mode = 1;
  NumberUnits positionUnit = 2;
  NumberUnits radiusUnit = 3;
  float minRadius = 4;
  float maxRadius = 5;
}

message Rotation3D {
  float x = 1;
  float y = 2;
  float z = 3;
  float translateZ = 4;
}

message Rotation3DConfig {
  PointMode mode = 1;
}

message CirclePoint {
  Vector center = 1;
  float radius = 2;
  float angle = 3;
}

message CirclePointConfig {
  PointMode mode = 1;
  NumberUnits positionUnit = 2;
  NumberUnits radiusUnit = 3;
  float minRadius = 4;
  float maxRadius = 5;
}

message ColorPoint {
  Vector point = 1;
  VariableData color = 2;
}

message ColorPointConfig {
  PointMode mode = 1;
  NumberUnits unit = 2;
}

message Gradient {
  GradientStop[] stops = 1;
}

message GradientStop {
  float position = 1;
  VariableData color = 2;
}

message GradientParameterValue {
  ColorStop[] stops = 1;
  Matrix transform = 2;
  float opacity = 3;
}

message SelectOption {
  VariableData value = 1;
  string label = 2;
  string icon = 3;
}

message SelectConfig {
  SelectOption[] options = 1;
}

message ColorArrayConfig {
  uint minLength = 1;
  uint maxLength = 2;
}

message SlotPropConfig {
  bool stretchChildOnInsert = 1;
  bool displayByDefault = 2;
  uint minChildren = 3;
  uint maxChildren = 4;
  bool allowPreferredValuesOnly = 5;
}

message NumberPropConfig {
  ParameterConfigControl control = 1;
  VariableData min = 2;
  VariableData max = 3;
  VariableData step = 4;
}

message InstanceSwapPreferredValue {
  InstanceSwapPreferredValueType type = 1;
  string key = 2;
}

enum InstanceSwapPreferredValueType {
  COMPONENT = 0;
  STATE_GROUP = 1;
}

enum WidgetEvent {
  MOUSE_DOWN = 0;
  CLICK = 1;
  TEXT_EDIT_END = 2;
  ATTACHED_STICKABLES_CHANGED = 3;
  STUCK_STATUS_CHANGED = 4;
}

enum WidgetInputBehavior {
  WRAP = 0;
  TRUNCATE = 1;
  MULTILINE = 2;
}

message WidgetMetadata {
  string pluginID = 1;
  string pluginVersionID = 2;
  string widgetName = 3;
  bool isResizable = 4;
  bool isRotatable = 5;
}

enum WidgetPropertyMenuItemType {
  ACTION = 0;
  SEPARATOR = 1;
  COLOR = 2;
  DROPDOWN = 3;
  COLOR_SELECTOR = 4;
  TOGGLE = 5;
  LINK = 6;
}

message WidgetPropertyMenuSelectorOption {
  string option = 1;
  string tooltip = 2;
}

enum WidgetInputTextNodeType {
  WIDGET_CONTROLLED = 0;
  RICH_TEXT = 1;
}

message WidgetPropertyMenuItem {
  string propertyName = 1;
  string tooltip = 2;
  WidgetPropertyMenuItemType itemType = 3;
  string icon = 4;
  WidgetPropertyMenuSelectorOption[] options = 5;
  string selectedOption = 6;
  bool isToggled = 7;
  string href = 8;
  bool allowCustomColor = 9;
}

enum CodeBlockLanguage {
  TYPESCRIPT = 0;
  CPP = 1;
  RUBY = 2;
  CSS = 3;
  JAVASCRIPT = 4;
  HTML = 5;
  JSON = 6;
  GRAPHQL = 7;
  PYTHON = 8;
  GO = 9;
  SQL = 10;
  SWIFT = 11;
  KOTLIN = 12;
  RUST = 13;
  BASH = 14;
  PLAINTEXT = 15;
  MARKDOWN = 16;
}

enum CodeBlockTheme {
  FIGJAM_DARK = 0;
  DRACULA = 1;
  DUOTONE_SEA = 2;
  DUOTONE_SPACE = 3;
  DUOTONE_EARTH = 4;
  DUOTONE_FOREST = 5;
  DUOTONE_LIGHT = 6;
}

enum SpecBlockType {
  DEFAULT = 0;
  PARAGRAPH = 1;
  HEADING_1 = 2;
  HEADING_2 = 3;
  HEADING_3 = 4;
  HEADING_4 = 5;
  HEADING_5 = 6;
  HEADING_6 = 7;
  CODE_BLOCK = 8;
  BLOCK_QUOTE = 9;
  HORIZONTAL_RULE = 10;
  ORDERED_LIST_ITEM = 11;
  UNORDERED_LIST_ITEM = 12;
  DOCUMENT = 13;
  TABLE = 14;
  TABLE_ROW = 15;
  TABLE_CELL = 16;
  TODO_LIST_ITEM_UNCHECKED = 17;
  TODO_LIST_ITEM_CHECKED = 18;
  IMAGE = 19;
  EMBED = 20;
  EMBEDDED_CANVAS = 21;
  VIDEO = 22;
  CODE_LAYER = 23;
}

enum InternalEnumForTest {
  OLD = 1;
}

message InternalDataForTest {
  int testFieldA = 1;
}

message StateGroupPropertyValueOrder {
  string property = 1;
  string[] values = 2;
}

enum BackfillError {
  NONE = 0;
  TRANSIENT_RETRYING = 1;
  PERMANENTLY_FAILED = 2;
  PASTE_FAILED = 3;
}

message PartialPasteAnnotation {
  bool isPartial = 1;
  uint64 annotatedAt = 2;
  BackfillError errorState = 3;
  bool upserted = 4;
}

message VariantPropSpec {
  GUID propDefId = 1;
  string value = 2;
}

message TextListData {
  int listID = 1;
  BulletType bulletType = 2;
  int indentationLevel = 3;
  int lineNumber = 4;
}

enum BulletType {
  ORDERED = 0;
  UNORDERED = 1;
  INDENT = 2;
  NO_LIST = 3;
}

message TextLineData {
  LineType lineType = 1;
  int styleId = 10;
  int indentationLevel = 2;
  SourceDirectionality sourceDirectionality = 9;
  Directionality directionality = 3;
  DirectionalityIntent directionalityIntent = 4;
  int downgradeStyleId = 5;
  int consistencyStyleId = 6;
  int listStartOffset = 7;
  bool isFirstLineOfList = 8;
  bool isLineChecked = 11;
}

message DerivedTextLineData {
  Directionality directionality = 1;
}

enum LineType {
  PLAIN = 0;
  ORDERED_LIST = 1;
  UNORDERED_LIST = 2;
  BLOCKQUOTE = 3;
  HEADER = 4;
  CHECKLIST = 5;
}

enum SourceDirectionality {
  AUTO = 0;
  LTR = 1;
  RTL = 2;
}

enum Directionality {
  LTR = 0;
  RTL = 1;
}

enum DirectionalityIntent {
  IMPLICIT = 0;
  EXPLICIT = 1;
}

message PrototypeInteraction {
  GUID id = 1;
  PrototypeEvent event = 2;
  PrototypeAction[] actions = 3;
  bool isDeleted = 4;
  int stateManagementVersion = 5;
}

message PrototypeEvent {
  InteractionType interactionType = 1;
  bool interactionMaintained = 2;
  float interactionDuration = 3;
  KeyTrigger keyTrigger = 4;
  string voiceEventPhrase = 5;
  float transitionTimeout = 6;
  float mediaHitTime = 7;
  VariableData transitionTimeoutVar = 8;
}

message PrototypeVariableTarget {
  VariableID id = 1;
  NodeFieldAlias nodeFieldAlias = 2;
}

message ConditionalActions {
  PrototypeAction[] actions = 1;
  VariableData condition = 2;
}

message PrototypeAction {
  GUID transitionNodeID = 1;
  TransitionType transitionType = 2;
  float transitionDuration = 3;
  EasingType easingType = 4;
  VariableData transitionDurationVar = 46;
  VariableData easingVar = 47;
  float transitionTimeout = 5;
  bool transitionShouldSmartAnimate = 6;
  bool enableJitSmartAnimate = 43;
  InterpolationColorSpace interpolationColorSpace = 44;
  InterpolationHueMethod interpolationHueMethod = 45;
  ConnectionType connectionType = 7;
  Vector overlayRelativePosition = 9;
  NavigationType navigationType = 10;
  bool transitionPreserveScroll = 11;
  float[] easingFunction = 12;
  Vector extraScrollOffset = 13;
  bool transitionResetScrollPosition = 25;
  bool transitionResetInteractiveComponents = 26;
  bool transitionOverridesEnabled = 42;
  string connectionURL = 8;
  bool openUrlInNewTab = 18;
  VariableData linkParam = 34;
  CMSItemPageTarget cmsTarget = 35;
  GUID targetVariableID = 14;
  VariableAnyValue targetVariableValue = 15;
  PrototypeVariableTarget targetVariable = 19;
  VariableData targetVariableData = 20;
  MediaAction mediaAction = 16;
  bool transitionResetVideoPosition = 17;
  float mediaSkipToTime = 21;
  float mediaSkipByAmount = 22;
  float mediaPlaybackRate = 36;
  VariableData[] conditions = 23;
  ConditionalActions[] conditionalActions = 24;
  VariableSetID targetVariableSetID = 27;
  GUID targetVariableModeID = 28;
  string targetVariableSetKey = 29;
  VariableSetID variableSetTargetExtensionId = 38;
  AnimationType animationType = 30;
  GUID animationTargetId = 31;
  AnimationPhase animationPhase = 32;
  AnimationState animationState = 33;
  bool simpleLink = 37;
  AnimationTimelineAction animationTimelineAction = 39;
  GUID animationTimelineDefId = 41;
  float animationSkipToTime = 40;
}

enum AnimationPhase {
  IN = 0;
  OUT = 1;
}

enum AnimationType {
  NONE = 0;
  FADE = 1;
  SLIDE_FROM_LEFT = 2;
  SLIDE_FROM_RIGHT = 3;
  SLIDE_FROM_TOP = 4;
  SLIDE_FROM_BOTTOM = 5;
}

message AnimationState {
  float opacity = 1;
  Matrix transform = 2;
}

message PrototypeStartingPoint {
  string name = 1;
  string description = 2;
  string position = 3;
}

enum TriggerDevice {
  KEYBOARD = 0;
  UNKNOWN_CONTROLLER = 1;
  XBOX_ONE = 2;
  PS4 = 3;
  SWITCH_PRO = 4;
}

message KeyTrigger {
  int[] keyCodes = 1;
  TriggerDevice triggerDevice = 2;
}

message Hyperlink {
  string url = 1;
  GUID guid = 2;
  CMSItemPageTarget cmsTarget = 4;
  bool openInNewTab = 3;
}

message CMSItemPageTarget {
  GUID nodeId = 1;
  string cmsItemId = 2;
  string fieldSchemaId = 3;
}

enum MentionSource {
  DEFAULT = 0;
  COPY_DUPLICATE = 1;
  SILENT_INSERT = 2;
}

message Mention {
  GUID id = 1;
  string mentionedUserId = 2;
  string mentionedByUserId = 3;
  string fileKey = 4;
  MentionSource source = 5;
  uint64 mentionedUserIdInt = 6;
  uint64 mentionedByUserIdInt = 7;
  string mentionedUserGroupId = 8;
}

message EmbedData {
  string url = 1;
  string srcUrl = 2;
  string title = 3;
  string thumbnailUrl = 4;
  float width = 5;
  float height = 6;
  string embedType = 7;
  string thumbnailImageHash = 8;
  string faviconImageHash = 9;
  string provider = 10;
  string originalText = 11;
  string description = 12;
  string embedVersionId = 13;
  bool isPublishedSite = 14;
}

message StampData {
  string userId = 1;
  string votingSessionId = 2;
  string stampedByUserId = 3;
}

message LinkPreviewData {
  string url = 1;
  string title = 2;
  string provider = 3;
  string description = 4;
  string thumbnailImageHash = 5;
  string faviconImageHash = 6;
  float thumbnailImageWidth = 7;
  float thumbnailImageHeight = 8;
}

message Viewport {
  Rect canvasSpaceBounds = 1;
  bool pixelPreview = 2;
  float pixelDensity = 3;
  GUID canvasGuid = 4;
}

message Mouse {
  MouseCursor cursor = 1;
  Vector canvasSpaceLocation = 2;
  Rect canvasSpaceSelectionBox = 3;
  GUID canvasGuid = 4;
  uint cursorHiddenReason = 5;
}

struct Click {
  uint id;
  Vector point;
}

struct ScrollPosition {
  GUID node;
  Vector scrollOffset;
}

struct TriggeredOverlay {
  GUID overlayGuid;
  GUID hotspotGuid;
  GUID swapGuid;
}

message TriggeredOverlayData {
  GUID overlayGuid = 1;
  GUID hotspotGuid = 2;
  GUID swapGuid = 3;
  GUID prototypeInteractionGuid = 4;
  GUIDPath hotspotBlueprintId = 5;
}

message TriggeredSetVariableActionData {
  GUID nodeForFindingTopmostScreenId = 1;
  string targetVariableId = 2;
  string targetVariableData = 3;
  string resolvedVariableModes = 4;
}

message TriggeredSetVariableModeActionData {
  GUID nodeForFindingTopmostScreenId = 1;
  string targetVariableSetKey = 2;
  string targetVariableModeId = 3;
  VariableSetID targetVariableSetId = 4;
}

message VideoStateChangeData {
  GUID targetNodeId = 1;
  bool isPlaying = 2;
  bool isPlayingSound = 3;
  uint[] currentTimes = 4;
  uint actionTakenTimestamp = 5;
  float playbackRate = 6;
  bool hasMuteOverride = 7;
  uint64 timelinePositionUs = 8;
  uint64[] nativeSourceTimesUs = 9;
  TimelinePlaybackStateData sharedTimelineState = 10;
}

message TimelinePlaybackStateData {
  uint status = 1;
  uint64 playbackTimeUs = 2;
  GUID timelineRootId = 3;
  GUID timelineDefId = 4;
  GUID focusedSubtimelineRootId = 5;
  bool reversing = 6;
  bool timelinePlaybackUnboundFromParent = 7;
  bool timelinePlaybackOverridesAutoplay = 8;
}

message EmbeddedPrototypeData {
  GUID nodeId = 1;
  uint sessionId = 2;
}

message PresentedState {
  GUID baseScreenID = 1;
  TriggeredOverlayData[] overlays = 2;
}

enum TransitionDirection {
  FORWARD = 0;
  REVERSE = 1;
}

message TopLevelPlaybackChange {
  PresentedState oldState = 1;
  PresentedState newState = 2;
  GUIDPath hotspotBlueprintID = 3;
  GUID interactionID = 4;
  bool isHotspotInNewPresentedState = 5;
  TransitionDirection direction = 6;
  GUIDPath instanceStablePath = 7;
}

message InstanceStateChange {
  GUID stateID = 1;
  GUID interactionID = 2;
  GUIDPath hotspotStablePath = 3;
  GUIDPath instanceStablePath = 4;
  PlaybackChangePhase phase = 5;
}

message TextCursor {
  Rect selectionBox = 1;
  GUID canvasGuid = 2;
  GUID textNodeGuid = 3;
}

message TextSelection {
  Rect[] selectionBoxes = 1;
  GUID canvasGuid = 2;
  GUID textNodeGuid = 3;
  Vector textSelectionRange = 4;
  GUID textNodeOrContainingIfGuid = 5;
  GUID tableCellRowId = 6;
  GUID tableCellColId = 7;
}

enum PlaybackChangePhase {
  INITIATED = 0;
  ABORTED = 1;
  COMMITTED = 2;
}

message PlaybackChangeKeyframe {
  PlaybackChangePhase phase = 1;
  float progress = 2;
  float timestamp = 3;
}

message StateMapping {
  GUIDPath stablePath = 1;
  TopLevelPlaybackChange lastTopLevelChange = 2;
  PlaybackChangeKeyframe lastTopLevelChangeStatus = 3;
  float timestamp = 4;
}

message ScrollMapping {
  GUIDPath blueprintID = 1;
  uint overlayIndex = 2;
  Vector scrollOffset = 3;
}

message PlaybackUpdate {
  TopLevelPlaybackChange lastTopLevelChange = 1;
  PlaybackChangeKeyframe lastTopLevelChangeStatus = 2;
  ScrollMapping[] scrollMappings = 3;
  float timestamp = 4;
  Vector pointerLocation = 5;
  bool isTopLevelFrameChange = 6;
  StateMapping[] stateMappings = 7;
}

message ChatMessage {
  string text = 1;
  string previousText = 2;
}

message VoiceMetadata {
  string connectedCallId = 1;
}

message AprilFunCursor {
  string id = 1;
  bool trailEnabled = 2;
}

message AprilFunFigPal {
  string customization = 1;
  string name = 2;
}

message SanrioCharacter {
  string character = 1;
}

enum Heartbeat {
  FOREGROUND = 0;
  BACKGROUND = 1;
}

enum SitesViewState {
  FILE = 0;
  CODE = 1;
  DAKOTA = 2;
  SETTINGS = 3;
  INSERT = 4;
  VARIABLES = 5;
}

enum DesignFullPageViewState {
  NONE = 0;
  DESIGN_SYSTEM = 1;
  VARIABLES = 2;
}

message AgentInfo {
  string name = 1;
  string logo = 2;
  string oauthClientId = 3;
}

enum AgentActivityStatus {
  RUNNING = 1;
  COMPLETED = 2;
}

message AgentCanvasActivity {
  GUID[] nodeIds = 1;
  AgentActivityStatus status = 2;
  string triggeringUserId = 3;
}

message UserChange {
  uint sessionID = 1;
  string stableSessionID = 44;
  bool connected = 2;
  string name = 3;
  Color color = 4;
  string imageURL = 5;
  Viewport viewport = 6;
  Mouse mouse = 7;
  GUID[] selection = 8;
  uint[] observing = 9;
  string deviceName = 10;
  Click[] recentClicks = 11;
  ScrollPosition[] scrollPositions = 12;
  TriggeredOverlay[] triggeredOverlays = 13;
  string userID = 14;
  GUID lastTriggeredHotspot = 15;
  GUID lastTriggeredPrototypeInteractionID = 16;
  uint lastTriggeredObjectAnimationIndex = 38;
  TriggeredOverlayData[] triggeredOverlaysData = 17;
  PlaybackUpdate[] playbackUpdates = 18;
  ChatMessage chatMessage = 19;
  VoiceMetadata voiceMetadata = 20;
  bool canWrite = 21;
  bool highFiveStatus = 22;
  InstanceStateChange[] instanceStateChanges = 23;
  TextCursor textCursor = 24;
  TextSelection textSelection = 25;
  uint connectedAtTimeS = 26;
  bool focusOnTextCursor = 27;
  Heartbeat heartbeat = 28;
  TriggeredSetVariableActionData[] triggeredSetVariableActionData = 29;
  VideoStateChangeData[] videoStateChangeData = 30;
  string clientID = 31;
  GUID focusedSlideId = 32;
  TriggeredSetVariableModeActionData[] triggeredSetVariableModeActionData = 33;
  AprilFunCursor aprilFunCursor = 34;
  EmbeddedPrototypeData[] embeddedPrototypeData = 35;
  GUID activeSlidesEmbeddablePrototype = 36;
  GUID[] activeEmbeddedPrototypes = 43;
  GUID activeCodeComponentId = 37;
  AprilFunFigPal aprilFunFigPal = 39;
  CollaborativeTextSelection collaborativeTextSelection = 40;
  SitesViewState sitesViewState = 41;
  NodeChatExchange[] nodeChatExchanges = 42;
  DesignFullPageViewState designFullPageViewState = 45;
  AgentInfo agentInfo = 46;
  TimelinePlaybackStateData[] timelinePlaybackState = 47;
  AgentCanvasActivity agentCanvasActivity = 48;
  string assistantThreadId = 49;
  SanrioCharacter sanrioCharacter = 50;
}

message InteractiveSlideElementChange {
  string userID = 1;
  string anonymousUserID = 2;
  GUID nodeID = 3;
  string responseData = 4;
}

message NodeStatusChange {
  GUID[] nodeIds = 1;
  SectionStatusInfo statusInfo = 2;
}

message BuzzApprovalAssetEntry {
  GUID assetNodeId = 1;
  bool approved = 2;
}

message BuzzApprovalChange {
  BuzzApprovalAssetEntry[] assetEntries = 1;
  GUID canvasGridNodeId = 2;
  string requestId = 3;
}

enum SceneGraphQueryBehavior {
  DEFAULT = 0;
  CONTAINING_PAGE = 1;
  PLUGIN = 2;
}

enum SceneGraphQueryMode {
  ADD = 0;
  SET = 1;
}

message SceneGraphQuery {
  GUID startingNode = 1;
  uint depth = 2;
  SceneGraphQueryBehavior behavior = 3;
}

message NodeChangesMetadata {
  uint blobsFieldOffset = 1;
}

message CursorReaction {
  string imageUrl = 1;
}

message TimerInfo {
  bool isPaused = 1;
  uint timeRemainingMs = 2;
  uint totalTimeMs = 3;
  uint timerID = 4;
  string setBy = 5;
  uint songID = 6;
  uint lastReceivedSongTimestampMs = 7;
  string songUUID = 8;
}

message MusicInfo {
  bool isPaused = 1;
  uint messageID = 2;
  string songID = 3;
  uint lastReceivedSongTimestampMs = 4;
  bool isStopped = 5;
}

message PresenterNomination {
  uint sessionID = 1;
  bool isCancelled = 2;
}

message PresenterInfo {
  uint sessionID = 1;
  PresenterNomination nomination = 2;
  bool isReconnected = 3;
}

message ClientBroadcast {
  uint sessionID = 1;
  CursorReaction cursorReaction = 2;
  TimerInfo timer = 3;
  PresenterInfo presenter = 4;
  PresenterInfo prototypePresenter = 5;
  MusicInfo music = 6;
}

enum PasteAssetType {
  UNKNOWN = 0;
  VARIABLE = 1;
  STYLE_PROPERTIES = 2;
  STYLE_PROPERTIES_FILL = 3;
  STYLE_PROPERTIES_STROKE = 4;
  STYLE_PROPERTIES_EFFECT = 5;
}

enum NodeChangeOrder {
  GUID = 0;
  PREORDER = 1;
  TOPOLOGICAL = 2;
}

message ChangeSetIdentifiers {
  string clientLifecycleId = 1;
  string toolCallId = 2;
}

message Message {
  MessageType type = 1;
  uint sessionID = 2;
  string stableSessionID = 42;
  uint ackID = 3;
  bool isRetransmission = 37;
  NodeChange[] nodeChanges = 4;
  UserChange[] userChanges = 5;
  InteractiveSlideElementChange interactiveSlideElementChange = 32;
  NodeStatusChange nodeStatusChange = 36;
  BuzzApprovalChange buzzApprovalChange = 44;
  Blob[] blobs = 6;
  uint blobBaseIndex = 30;
  string signalName = 7;
  Access access = 8;
  string styleSetName = 9;
  StyleSetType styleSetType = 10;
  StyleSetContentType styleSetContentType = 11;
  int pasteID = 12;
  Vector pasteOffset = 13;
  string pasteFileKey = 14;
  string signalPayload = 15;
  SceneGraphQuery[] sceneGraphQueries = 16;
  NodeChangesMetadata nodeChangesMetadata = 17;
  uint fileVersion = 18;
  bool pasteIsPartiallyOutsideEnclosingFrame = 19;
  GUID pastePageId = 20;
  bool isCut = 21;
  Message[] localUndoStack = 22;
  Message[] localRedoStack = 23;
  ClientBroadcast[] broadcasts = 24;
  uint reconnectSequenceNumber = 25;
  string pasteBranchSourceFileKey = 26;
  EditorType pasteEditorType = 27;
  string postSyncActions = 28;
  GUID[] publishedAssetGuids = 29;
  bool dirtyFromInitialLoad = 31;
  ClipboardSelectionRegion[] clipboardSelectionRegions = 33;
  EncodedOffsetsIndex encodedOffsetsIndex = 34;
  bool hasRepeatingContent = 35;
  uint64 sentTimestamp = 38;
  AnnotationCategory[] annotationCategories = 39;
  ClientRenderedMetadata clientRenderedMetadata = 40;
  PasteAssetType pasteAssetType = 41;
  ObjectAnimationList objectAnimations = 43;
  SceneGraphQueryMode sceneGraphQueryMode = 45;
  GUID[] undoBatchPageIds = 46;
  string originFileKey = 47;
  NodeChangeOrder nodeChangeOrder = 48;
  ChangeSetIdentifiers changeSetIdentifiers = 49;
}

message EncodedOffsetsIndex {
  uint nodeChangesFieldOffset = 1;
  uint nodeChangesFieldLength = 2;
  uint blobsFieldOffset = 3;
  GUIDAndEncodedOffset[] nodeChangeOffsets = 4;
}

struct GUIDAndEncodedOffset {
  GUID guid;
  uint offset;
}

message DiffChunk {
  uint[] nodeChanges = 1;
  NodePhase phase = 2;
  NodeChange displayNode = 3;
  GUID canvasId = 4;
  string canvasName = 5;
  bool canvasIsInternal = 6;
  uint[] chunksAffectingThisChunk = 7;
  NodeChange[] basisParentHierarchy = 8;
  NodeChange[] parentHierarchy = 9;
  GUID[] basisParentHierarchyGuids = 10;
  GUID[] parentHierarchyGuids = 11;
}

enum DiffType {
  BRANCHING = 0;
  NODE_CHANGES_ONLY = 1;
}

message DiffPayload {
  NodeChange[] nodeChanges = 1;
  Blob[] blobs = 2;
  DiffChunk[] diffChunks = 3;
  NodeChange[] diffBasis = 4;
  NodeChange[] basisParentNodeChanges = 5;
  NodeChange[] parentNodeChanges = 6;
  DiffType diffType = 7;
}

enum RichMediaType {
  ANIMATED_IMAGE = 0;
  VIDEO = 1;
}

message RichMediaData {
  string mediaHash = 1;
  RichMediaType richMediaType = 2;
}

enum LengthUnit {
  AUTO = 0;
  PIXELS = 1;
  PERCENT = 2;
  REM = 3;
}

message Length {
  float value = 1;
  LengthUnit unit = 2;
}

enum Unit {
  AUTO = 0;
  PIXELS = 1;
  PERCENT = 2;
  REM = 3;
}

message UnitNumber {
  float value = 1;
  Unit unit = 2;
}

enum VariableDataType {
  BOOLEAN = 0;
  FLOAT = 1;
  STRING = 2;
  ALIAS = 3;
  COLOR = 4;
  EXPRESSION = 5;
  MAP = 6;
  SYMBOL_ID = 7;
  FONT_STYLE = 8;
  TEXT_DATA = 9;
  INVALID = 10;
  NODE_FIELD_ALIAS = 11;
  CMS_ALIAS = 12;
  PROP_REF = 13;
  IMAGE = 14;
  MANAGED_STRING_ALIAS = 15;
  LINK = 16;
  JS_RUNTIME_ALIAS = 17;
  SLOT_CONTENT_ID = 18;
  DATE = 19;
  KEYFRAME_TRACK_ID = 20;
  KEYFRAME_TRACK_PARAMETER_DATA = 21;
  EASING = 22;
  TIMING = 23;
  VECTOR = 24;
  COLOR_ARRAY = 25;
  LINE = 26;
  CIRCLE = 27;
  ROTATION_3D = 28;
  CIRCLE_POINT = 29;
  GRADIENT = 30;
  COLOR_POINT = 31;
  GRADIENT_PAINT = 32;
  PAINT = 33;
  LENGTH = 34;
  TRANSITION_PARAMETER_DATA = 35;
  UNIT_NUMBER = 36;
}

enum VariableResolvedDataType {
  BOOLEAN = 0;
  FLOAT = 1;
  STRING = 2;
  COLOR = 4;
  MAP = 5;
  SYMBOL_ID = 6;
  FONT_STYLE = 7;
  TEXT_DATA = 8;
  IMAGE = 9;
  LINK = 10;
  JS_RUNTIME_ALIAS = 11;
  SLOT_CONTENT_ID = 12;
  KEYFRAME_TRACK_ID = 13;
  KEYFRAME_TRACK_PARAMETER_DATA = 14;
  EASING = 15;
  TIMING = 16;
  VECTOR = 17;
  COLOR_ARRAY = 18;
  LINE = 19;
  CIRCLE = 20;
  ROTATION_3D = 21;
  CIRCLE_POINT = 22;
  GRADIENT = 23;
  COLOR_POINT = 24;
  GRADIENT_PAINT = 25;
  PAINT = 26;
  LENGTH = 27;
  TRANSITION_PARAMETER_DATA = 28;
  UNIT_NUMBER = 29;
}

message VariableAnyValue {
  bool boolValue = 1;
  string textValue = 2;
  float floatValue = 3;
  VariableID alias = 4;
  Color colorValue = 5;
  Expression expressionValue = 6;
  VariableMap mapValue = 7;
  SymbolId symbolIdValue = 8;
  VariableFontStyle fontStyleValue = 9;
  TextData textDataValue = 10;
  NodeFieldAlias nodeFieldAliasValue = 11;
  CMSAlias cmsAliasValue = 12;
  PropRefValue propRefValue = 13;
  ImageParameterValue imageValue = 14;
  ManagedStringAlias managedStringAliasValue = 15;
  Hyperlink linkValue = 16;
  JsRuntimeAlias jsRuntimeAliasValue = 17;
  SlotContentId slotContentIdValue = 18;
  KeyframeTrackId keyframeTrackIdValue = 19;
  KeyframeTrackParameterValue keyframeTrackParameterValue = 20;
  EasingData easingValue = 21;
  Vector vectorValue = 22;
  ColorArray colorArrayValue = 23;
  Line lineValue = 24;
  Circle circleValue = 25;
  Rotation3D rotation3DValue = 26;
  CirclePoint circlePointValue = 27;
  Gradient gradientValue = 28;
  ColorPoint colorPointValue = 29;
  GradientParameterValue gradientParameterValue = 30;
  Paint paintValue = 31;
  Length lengthValue = 32;
  TransitionParameterValue transitionParameterValue = 33;
  UnitNumber unitNumberValue = 34;
}

enum ExpressionFunction {
  ADDITION = 0;
  SUBTRACTION = 1;
  RESOLVE_VARIANT = 2;
  MULTIPLY = 3;
  DIVIDE = 4;
  EQUALS = 5;
  NOT_EQUAL = 6;
  LESS_THAN = 7;
  LESS_THAN_OR_EQUAL = 8;
  GREATER_THAN = 9;
  GREATER_THAN_OR_EQUAL = 10;
  AND = 11;
  OR = 12;
  NOT = 13;
  STRINGIFY = 14;
  TERNARY = 15;
  VAR_MODE_LOOKUP = 16;
  NEGATE = 17;
  IS_TRUTHY = 18;
  KEYFRAME = 19;
  COMPOSE_COLOR = 20;
  PAINT_TO_COLOR = 21;
  RESOLVE_LENGTH = 22;
  TRANSITION = 23;
}

message Expression {
  ExpressionFunction expressionFunction = 1;
  VariableData[] expressionArguments = 2;
}

message VariableMapValue {
  string key = 1;
  VariableData value = 2;
  GUID guidKey = 3;
}

message VariableMap {
  VariableMapValue[] values = 1;
}

message ColorArray {
  VariableData[] colors = 1;
}

message VariableFontStyle {
  VariableData asString = 1;
  VariableData asFloat = 2;
  VariableData asVariations = 3;
}

message ImageParameterValue {
  Image image = 1;
  Image imageThumbnail = 2;
  Image animatedImage = 6;
  string altText = 3;
  uint originalImageHeight = 4;
  uint originalImageWidth = 5;
  uint animationFrame = 7;
}

message ThumbnailInfo {
  GUID nodeID = 1;
  string thumbnailVersion = 2;
}

message AiCanvasPrompt {
  string userPrompt = 1;
  string authorId = 2;
  GUID[] parentNodeIds = 3;
}

message NodeFieldAlias {
  GUIDPath stablePathToNode = 1;
  NodeFieldAliasType nodeField = 2;
  string indexOrKey = 3;
}

enum NodeFieldAliasType {
  MISSING = 0;
  COMPONENT_PROP_ASSIGNMENTS = 1;
}

message CMSAlias {
  string collectionId = 1;
  string itemId = 2;
  string fieldId = 3;
  VariableDataType type = 4;
}

message JsRuntimeAlias {
  string lookupKey = 1;
}

message PropRefValue {
  GUID defId = 1;
}

message ManagedStringId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message ManagedStringPlaceholderMapEntry {
  string key = 1;
  string value = 2;
}

message SlotContentId {
  GUID guid = 1;
}

message ManagedStringAlias {
  ManagedStringId managedStringId = 1;
  ManagedStringPlaceholderMapEntry[] placeholderValues = 2;
}

message KeyframeTrackId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message AnimationPresetId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message ToolId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message CustomEffectId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message TRSSTransform2D {
  Vector translation = 1;
  float rotation = 2;
  Vector scale = 3;
  float shearX = 4;
}

message TextElementDelayBehaviour {
  bool enabled = 1;
  TextElementGrouping grouping = 2;
  float delayMs = 3;
  TextElementDelayOrder order = 4;
  bool clipContent = 5;
  TextElementTransformOriginMode transformOriginMode = 6;
  Vector transformOrigin = 7;
}

message VariableData {
  VariableAnyValue value = 1;
  VariableDataType dataType = 2;
  VariableResolvedDataType resolvedDataType = 3;
}

message VariableSetMode {
  GUID id = 1;
  string name = 2;
  string sortPosition = 3;
  VariableSetID parentVariableSetId = 4;
  GUID parentModeId = 5;
}

message VariableDataValues {
  VariableDataValuesEntry[] entries = 1;
}

message VariableDataValuesEntry {
  GUID modeID = 1;
  VariableData variableData = 2;
}

enum VariableScope {
  ALL_SCOPES = 0;
  TEXT_CONTENT = 1;
  CORNER_RADIUS = 2;
  WIDTH_HEIGHT = 3;
  GAP = 4;
  ALL_FILLS = 5;
  FRAME_FILL = 6;
  SHAPE_FILL = 7;
  TEXT_FILL = 8;
  STROKE = 9;
  STROKE_FLOAT = 10;
  EFFECT_FLOAT = 11;
  EFFECT_COLOR = 12;
  OPACITY = 13;
  FONT_STYLE = 14;
  FONT_FAMILY = 15;
  FONT_SIZE = 16;
  LINE_HEIGHT = 17;
  LETTER_SPACING = 18;
  PARAGRAPH_SPACING = 19;
  PARAGRAPH_INDENT = 20;
  FONT_VARIATIONS = 21;
  TRANSFORM = 22;
  COLOR_OPACITY = 23;
}

message KeyframeAnyValue {
  float floatValue = 1;
  Color colorValue = 2;
  TextData textDataValue = 3;
  Vector vectorValue = 4;
  bool boolValue = 5;
  Circle circleValue = 6;
  Line lineValue = 7;
  CirclePoint circlePointValue = 8;
  ColorPoint colorPointValue = 9;
  GradientParameterValue gradientParameterValue = 10;
  Paint paintValue = 11;
  Rotation3D rotation3DValue = 12;
  UnitNumber unitNumberValue = 13;
}

enum KeyframeValueType {
  FLOAT = 0;
  INVALID = 1;
  COLOR = 2;
  TEXT_DATA = 3;
  VECTOR = 4;
  BOOL = 5;
  CIRCLE = 6;
  LINE = 7;
  CIRCLE_POINT = 8;
  COLOR_POINT = 9;
  GRADIENT_PAINT = 10;
  PAINT = 11;
  ROTATION_3D = 12;
  UNIT_NUMBER = 13;
}

message KeyframeValueData {
  KeyframeAnyValue value = 1;
  KeyframeValueType valueType = 2;
}

enum KeyframeTrackParameterType {
  INVALID = 0;
  MANUAL = 1;
  ANIMATION_PRESET = 2;
}

message ManualKeyframeTrackParameter {
  KeyframeTrackId keyframeTrackId = 1;
  GUID timelineDefId = 2;
}

message AnimationPresetKeyframeTrackParameter {
  AnimationPresetId animationPresetId = 1;
  KeyframeTrackId keyframeTrackId = 2;
  GUID timelineDefId = 3;
}

message KeyframeTrackAnyParameter {
  ManualKeyframeTrackParameter manual = 1;
  AnimationPresetKeyframeTrackParameter animationPreset = 2;
  GUID animationStyleBindingId = 3;
}

message KeyframeTrackParameter {
  KeyframeTrackAnyParameter value = 1;
  KeyframeTrackParameterType type = 2;
}

message KeyframeTrackParameterValue {
  KeyframeTrackParameter[] parameters = 1;
}

message TransitionParameterValue {
  KeyframeValueData startValue = 1;
  KeyframeValueData endValue = 2;
  EasingData easing = 3;
  int64 offsetUs = 4;
  int64 durationUs = 5;
  GUID timelineDefId = 6;
  KeyframeOperation operation = 7;
}

message AnimationPresets {
  AnimationPresetData[] presets = 1;
}

message AnimationPresetData {
  AnimationPresetId animationPresetId = 1;
  GUID timelineDefId = 2;
  string sortPosition = 3;
}

message StyleAnimation {
  AnimationPresetId animationPresetId = 1;
}

message StyleIdForAnimation {
  GUID id = 1;
  GUID timelineDefId = 2;
  StyleId animationStyleId = 3;
  int64 timelineOffset = 4;
  GeneratedAnimationPreset[] generatedAnimationPresets = 5;
  string sortPosition = 6;
  VariableData timelineOffsetVar = 7;
}

message GeneratedAnimationPreset {
  AnimationPresetId animationPresetId = 1;
}

message Tools {
  ToolData[] tools = 1;
}

message ToolNodePropAssignment {
  GUID defId = 1;
  GUID nodeId = 2;
}

message ToolData {
  ToolId toolId = 1;
  CodeComponentId backingCodeComponentId = 2;
  ComponentPropAssignment[] componentPropAssignments = 3;
  ToolNodePropAssignment[] nodePropAssignments = 4;
}

enum SpringType {
  NORMALIZED = 0;
  PHYSICAL = 1;
}

enum SpringPlatform {
  IOS_WEB = 0;
  ANDROID = 1;
}

message SpringParams {
  float stiffness = 1;
  float damping = 2;
  float mass = 3;
  SpringType springType = 4;
  SpringPlatform springPlatform = 5;
}

message TransitionEasingAnyValue {
  SpringParams springEasing = 1;
  BezierHandles bezierEasing = 2;
}

message EasingData {
  EasingType easingType = 1;
  TransitionEasingAnyValue easingValue = 2;
}

message TransitionOverride {
  GUID id = 1;
  float duration = 2;
  VariableData durationVar = 3;
  float delay = 4;
  VariableData delayVar = 5;
  EasingData easing = 6;
  VariableData easingVar = 7;
  uint64 createdAtMs = 8;
  GUID[] interactionIDs = 9;
  bool disabled = 10;
}

message TransitionOverrideData {
  TransitionOverride[] all = 1;
  TransitionOverridePropMap propertyOverrides = 2;
}

enum TransitionOverrideProp {
  ALL = 0;
  OPACITY = 1;
  TRANSLATION = 2;
  ROTATION = 3;
  SCALE = 4;
}

enum TransitionOverrideBindingTopLevelField {
  MISSING = 0;
  PARAMETER_CONSUMPTION_MAP = 1;
  EFFECT_DATA = 2;
  FILL_PAINT_DATA = 3;
  STROKE_PAINT_DATA = 4;
  AUDIO_FILLS = 6;
  GEO_BUNDLE_DATA = 7;
}

enum AudioParametrizedField {
  MISSING = 0;
  GAIN = 1;
  TIMELINE_OFFSET = 2;
}

enum KeyframeBindingPaintParametrizedField {
  MISSING = 0;
  COLOR = 1;
  OPACITY = 2;
  GRADIENT = 3;
  VIDEO_VOLUME = 4;
  PAINT = 5;
}

message TransitionOverrideBindingLocation {
  TransitionOverrideBindingTopLevelField topLevelField = 1;
  int parameterFieldValue = 2;
  int index = 3;
  int effectParametrizedFieldValue = 4;
  AudioParametrizedField audioParametrizedField = 5;
  KeyframeBindingPaintParametrizedField paintParametrizedField = 6;
}

enum KeyframeBindingEffectParametrizedField {
  MISSING = 0;
  OFFSET_X = 1;
  OFFSET_Y = 2;
  RADIUS = 3;
  SPREAD = 4;
  COLOR = 5;
  REFRACTION_RADIUS = 6;
  SPECULAR_ANGLE = 7;
  SPECULAR_INTENSITY = 8;
  CHROMATIC_ABERRATION = 9;
  SPLAY = 10;
  REFRACTION_INTENSITY = 11;
  START_RADIUS = 12;
  START_OFFSET_X = 13;
  START_OFFSET_Y = 14;
  END_OFFSET_X = 15;
  END_OFFSET_Y = 16;
  NOISE_SIZE_X = 17;
  NOISE_SIZE_Y = 18;
  DENSITY = 19;
  EFFECT_OPACITY = 20;
  SECONDARY_COLOR = 21;
}

message NodeContentsKeyframeBindingLocation {
  TransitionOverrideBindingTopLevelField topLevelField = 1;
  VariableField parameterFieldValue = 2;
  int index = 3;
  KeyframeBindingEffectParametrizedField effectParametrizedFieldValue = 4;
  AudioParametrizedField audioParametrizedField = 5;
  GUID geoTargetId = 6;
  uint geoParamKey = 7;
  uint geoComponent = 8;
  KeyframeBindingPaintParametrizedField paintParametrizedField = 9;
  uint axisTag = 10;
}

message TransitionOverridePropMap {
  TransitionOverridePropMapEntry[] entries = 1;
}

message TransitionOverridePropMapEntry {
  TransitionOverrideProp prop = 1;
  TransitionOverride[] overrides = 2;
  TransitionOverrideBindingLocation bindingLocation = 3;
  NodeContentsKeyframeBindingLocation nodeContentsBindingLocation = 4;
}

enum CodeSyntaxPlatform {
  WEB = 0;
  ANDROID = 1;
  iOS = 2;
}

message OptionalVector {
  Vector value = 1;
}

enum HTMLTag {
  AUTO = 0;
  ARTICLE = 1;
  SECTION = 2;
  NAV = 3;
  ASIDE = 4;
  H1 = 5;
  H2 = 6;
  H3 = 7;
  H4 = 8;
  H5 = 9;
  H6 = 10;
  HGROUP = 11;
  HEADER = 12;
  FOOTER = 13;
  ADDRESS = 14;
  P = 15;
  HR = 16;
  PRE = 17;
  BLOCKQUOTE = 18;
  OL = 19;
  UL = 20;
  MENU = 21;
  LI = 22;
  DL = 23;
  DT = 24;
  DD = 25;
  FIGURE = 26;
  FIGCAPTION = 27;
  MAIN = 28;
  DIV = 29;
  A = 30;
  EM = 31;
  STRONG = 32;
  SMALL = 33;
  S = 34;
  CITE = 35;
  Q = 36;
  DFN = 37;
  ABBR = 38;
  RUBY = 39;
  RT = 40;
  RP = 41;
  DATA = 42;
  TIME = 43;
  CODE = 44;
  VAR = 45;
  SAMP = 46;
  KBD = 47;
  SUB = 48;
  SUP = 49;
  I = 50;
  B = 51;
  U = 52;
  MARK = 53;
  BDI = 54;
  BDO = 55;
  SPAN = 56;
  BR = 57;
  WBR = 58;
  PICTURE = 59;
  SOURCE = 60;
  IMG = 61;
  FORM = 62;
  LABEL = 63;
  INPUT = 64;
  BUTTON = 65;
  SELECT = 66;
  DATALIST = 67;
  OPTGROUP = 68;
  OPTION = 69;
  TEXTAREA = 70;
  OUTPUT = 71;
  PROGRESS = 72;
  METER = 73;
  FIELDSET = 74;
  LEGEND = 75;
  VIDEO = 76;
}

enum ARIARole {
  AUTO = 0;
  NONE = 52;
  APPLICATION = 30;
  BANNER = 67;
  COMPLEMENTARY = 68;
  CONTENTINFO = 69;
  FORM = 70;
  MAIN = 71;
  NAVIGATION = 72;
  REGION = 73;
  SEARCH = 74;
  SEPARATOR = 13;
  ARTICLE = 31;
  COLUMNHEADER = 35;
  DEFINITION = 36;
  DIRECTORY = 38;
  DOCUMENT = 39;
  GROUP = 44;
  HEADING = 45;
  IMG = 46;
  LIST = 48;
  LISTITEM = 49;
  MATH = 50;
  NOTE = 53;
  PRESENTATION = 55;
  ROW = 56;
  ROWGROUP = 57;
  ROWHEADER = 58;
  TABLE = 62;
  TOOLBAR = 65;
  BUTTON = 1;
  CHECKBOX = 2;
  GRIDCELL = 3;
  LINK = 4;
  MENUITEM = 5;
  MENUITEMCHECKBOX = 6;
  MENUITEMRADIO = 7;
  OPTION = 8;
  PROGRESSBAR = 9;
  RADIO = 10;
  SCROLLBAR = 11;
  SLIDER = 14;
  SPINBUTTON = 15;
  TAB = 17;
  TABPANEL = 18;
  TEXTBOX = 19;
  TREEITEM = 20;
  COMBOBOX = 21;
  GRID = 22;
  LISTBOX = 23;
  MENU = 24;
  MENUBAR = 25;
  RADIOGROUP = 26;
  TABLIST = 27;
  TREE = 28;
  TREEGRID = 29;
  TOOLTIP = 66;
  ALERT = 75;
  LOG = 76;
  MARQUEE = 77;
  STATUS = 78;
  TIMER = 79;
  ALERTDIALOG = 80;
  DIALOG = 81;
  SEARCHBOX = 12;
  SWITCH = 16;
  BLOCKQUOTE = 32;
  CAPTION = 33;
  CELL = 34;
  DELETION = 37;
  EMPHASIS = 40;
  FEED = 41;
  FIGURE = 42;
  GENERIC = 43;
  INSERTION = 47;
  METER = 51;
  PARAGRAPH = 54;
  STRONG = 59;
  SUBSCRIPT = 60;
  SUPERSCRIPT = 61;
  TERM = 63;
  TIME = 64;
  IMAGE = 82;
  HEADING_1 = 83;
  HEADING_2 = 84;
  HEADING_3 = 85;
  HEADING_4 = 86;
  HEADING_5 = 87;
  HEADING_6 = 88;
  HEADER = 89;
  FOOTER = 90;
  SIDEBAR = 91;
  SECTION = 92;
  MAINCONTENT = 93;
  TABLE_CELL = 94;
  WIDGET = 95;
}

message MigrationStatus {
  bool dsdCleanup = 1;
}

message NodeFieldMap {
  NodeFieldMapEntry[] entries = 1;
}

message NodeFieldMapEntry {
  GUID guid = 1;
  uint field = 2;
  uint lastModifiedSequenceNumber = 3;
}

enum ColorProfile {
  SRGB = 0;
  DISPLAY_P3 = 1;
}

enum DocumentColorProfile {
  LEGACY = 0;
  SRGB = 1;
  DISPLAY_P3 = 2;
}

enum ChildReadingDirection {
  NONE = 0;
  LEFT_TO_RIGHT = 1;
  RIGHT_TO_LEFT = 2;
}

message ARIAAttributeAnyValue {
  bool boolValue = 1;
  string stringValue = 2;
  float floatValue = 3;
  int intValue = 4;
  string[] stringArrayValue = 5;
}

enum ARIAAttributeDataType {
  BOOLEAN = 0;
  STRING = 1;
  FLOAT = 2;
  INT = 3;
  STRING_LIST = 4;
}

message ARIAAttributeData {
  ARIAAttributeDataType type = 1;
  ARIAAttributeAnyValue value = 2;
}

message ARIAAttributesMap {
  ARIAAttributesMapEntry[] entries = 1;
}

message ARIAAttributesMapEntry {
  string attribute = 1;
  ARIAAttributeData value = 2;
}

message HandoffStatusMapEntry {
  GUID guid = 1;
  SectionStatusInfo handoffStatus = 2;
}

message HandoffStatusMap {
  HandoffStatusMapEntry[] entries = 1;
}

message EditScopeInfo {
  EditScopeStack[] editScopeStacks = 1;
  EditScopeSnapshot[] snapshots = 2;
}

message EditScopeSnapshot {
  EditScopeStack[] frames = 1;
  uint[] nodeChangeFieldNumbers = 2;
}

message EditScopeStack {
  EditScope[] stack = 1;
}

message EditScope {
  EditScopeType type = 1;
  string label = 2;
  EditorType editorType = 3;
  bool isAction = 4;
  string actionId = 5;
}

enum EditScopeType {
  INVALID = 0;
  TEST_SETUP = 1;
  USER = 2;
  PLUGIN = 3;
  SYSTEM = 4;
  REST_API = 5;
  ONBOARDING = 6;
  AUTOSAVE = 7;
  AI = 8;
}

enum SectionPresetState {
  INSERTED = 0;
  USER_EDITED = 1;
}

enum EmojiImageSet {
  APPLE = 0;
  NOTO = 1;
}

enum SelectionRegionFocusType {
  NONE = 0;
  PRIMARY = 1;
  SECONDARY = 2;
}

message SectionPresetInfo {
  uint64 shelfId = 1;
  uint64 templateId = 2;
  string templateName = 3;
  SectionPresetState state = 4;
}

message ClipboardTextRange {
  int start = 1;
  int end = 2;
}

message ClipboardSelectionRegion {
  GUID parent = 1;
  GUID[] nodes = 2;
  Vector enclosingFrameOffset = 3;
  bool pasteIsPartiallyOutsideEnclosingFrame = 4;
  SelectionRegionFocusType focusType = 5;
  ClipboardTextRange textRange = 6;
}

enum FirstDraftKitType {
  LOCAL = 0;
  LIBRARY = 1;
  NONE = 2;
}

message FirstDraftKit {
  string key = 1;
  FirstDraftKitType type = 2;
}

message FirstDraftData {
  string generationId = 1;
  FirstDraftKit kit = 2;
}

enum FirstDraftKitElementType {
  NONE = 0;
  BUILDING_BLOCK = 1;
  GROUPED_COMPONENT = 2;
}

message FirstDraftKitElementData {
  FirstDraftKitElementType type = 1;
}

enum PlatformShapeProperty {
  FILL = 0;
  STROKE = 1;
  TEXT = 2;
  STROKE_COLOR = 3;
}

enum PlatformShapeBehaviorType {
  SHAPE = 0;
  CONTAINER = 1;
  ADVANCED_CONTAINER = 2;
}

message PlatformShapePropertyMapEntry {
  PlatformShapeProperty property = 1;
  GUIDPath[] nodePaths = 2;
}

message PlatformShapeDefinition {
  PlatformShapePropertyMapEntry[] propertyMapEntries = 1;
  PlatformShapeBehaviorType behaviorType = 2;
  GUIDPath thumbnailNode = 3;
}

message NodeBehaviors {
  LinkBehavior link = 1;
  AppearBehavior appear = 2;
  HoverBehavior hover = 3;
  PressBehavior press = 4;
  FocusBehavior focus = 5;
  ScrollParallaxBehavior scrollParallax = 6;
  ScrollTransformBehavior scrollTransform = 7;
  CursorBehavior cursor = 8;
  MarqueeBehavior marquee = 9;
  CodeBehavior[] code = 10;
}

message BehaviorTransition {
  EasingType easingType = 1;
  float[] easingFunction = 2;
  float transitionDuration = 3;
  float delay = 4;
  VariableData transitionDurationVar = 5;
  VariableData delayVar = 6;
}

enum AppearBehaviorTrigger {
  PAGE_LOAD = 1;
  THIS_LAYER_IN_VIEW = 2;
  OTHER_LAYER_IN_VIEW = 3;
  SCROLL_DIRECTION = 4;
}

enum RelativeDirection {
  UP = 1;
  DOWN = 2;
  LEFT = 3;
  RIGHT = 4;
}

message AppearBehavior {
  AppearBehaviorTrigger trigger = 1;
  RelativeDirection direction = 2;
  GUID otherLayer = 3;
  BehaviorTransition enterTransition = 4;
  NodeChange enterState = 5;
  BehaviorTransition exitTransition = 6;
  NodeChange exitState = 7;
  bool playsOnce = 8;
  VariableData playsOnceVar = 9;
  bool isDeleted = 10;
}

message HoverBehavior {
  BehaviorTransition transition = 1;
  NodeChange state = 2;
  bool isDeleted = 3;
}

message PressBehavior {
  BehaviorTransition transition = 1;
  NodeChange state = 2;
  bool isDeleted = 3;
}

message FocusBehavior {
  BehaviorTransition transition = 1;
  NodeChange state = 2;
  bool isDeleted = 3;
}

message ScrollParallaxBehavior {
  ScrollDirection axis = 1;
  float speed = 2;
  bool relativeToPage = 3;
  VariableData speedVar = 4;
  bool isDeleted = 5;
}

enum ScrollTransformBehaviorTrigger {
  PAGE_HEIGHT = 1;
  THIS_LAYER_IN_VIEW = 2;
  OTHER_LAYER_IN_VIEW = 3;
}

message ScrollTransformBehavior {
  ScrollTransformBehaviorTrigger trigger = 1;
  GUID otherLayer = 2;
  BehaviorTransition transition = 3;
  NodeChange fromState = 4;
  NodeChange toState = 5;
  bool playsOnce = 6;
  bool playsOnceVar = 7;
  VariableData playsOnceVar2 = 8;
  bool isDeleted = 9;
}

message CursorBehavior {
  float hotspotX = 1;
  float hotspotY = 2;
  GUID cursorGuid = 3;
  bool isDeleted = 4;
}

message MarqueeBehavior {
  RelativeDirection direction = 1;
  float speed = 2;
  bool shouldLoopInfinitely = 3;
  VariableData speedVar = 4;
  VariableData shouldLoopInfinitelyVar = 5;
  VariableData pauseOnHover = 6;
  bool isDeleted = 7;
}

message CodeBehavior {
  CodeComponentId codeComponentId = 1;
  ComponentPropAssignment[] componentPropAssignments = 2;
  bool isDeleted = 3;
}

message BehaviorTimelineReference {
  GUID timelineRootId = 1;
  GUID timelineDefId = 2;
}

message BehaviorTimingValue {
  float durationMs = 1;
}

message BehaviorPropAssignment {
  string propId = 1;
  BehaviorTimelineReference timelineReference = 2;
  string enumValue = 3;
  GUID nodeReference = 4;
  float numberValue = 5;
  string stringValue = 6;
  bool booleanValue = 7;
  Color colorValue = 8;
  BehaviorTimingValue timingValue = 9;
  EasingData easingValue = 10;
  VariableData variableBinding = 11;
  Vector vec2Value = 12;
}

message BehaviorAttachment {
  GUID attachmentId = 1;
  string behaviorId = 2;
  string revision = 3;
  BehaviorPropAssignment[] propAssignments = 4;
  bool enabled = 5;
  bool isDeleted = 6;
}

message ClientRenderedMetadata {
  string loadID = 1;
  string trackingSessionId = 2;
  uint trackingSessionSequenceId = 3;
  string reconnectID = 4;
}

message CustomEffects {
  CustomEffectData[] customEffects = 1;
}

message CustomEffectData {
  CustomEffectId customEffectId = 1;
}

enum LinkBehaviorType {
  URL = 1;
  PAGE = 2;
}

message LinkBehavior {
  LinkBehaviorType type = 1;
  string url = 2;
  GUID page = 3;
  bool openInNewWindow = 4;
}

message VariableIdOrVariableOverrideId {
  VariableID variableId = 1;
  VariableOverrideId variableOverrideId = 2;
}

struct IndexFontVariationAxis {
  string tag;
  string name;
  float min;
  float max;
  float defaultValue;
}

struct IndexFontVariationAxisValue {
  string tag;
  float value;
}

message IndexFontStyle {
  string name = 1;
  string postscript = 2;
  float weight = 3;
  bool italic = 4;
  float stretch = 5;
  IndexFontVariationAxisValue[] variationAxisValues = 6;
}

message IndexFontFile {
  string filename = 1;
  uint version = 2;
  string family = 3;
  IndexFontStyle[] styles = 4;
  IndexFontVariationAxis[] variationAxes = 5;
  bool useFontOpticalSize = 6;
}

struct IndexFamilyRename {
  string oldFamily;
  string newFamily;
}

struct IndexStyleRename {
  string oldStyle;
  string newStyle;
}

struct IndexFamilyStylesRename {
  string familyName;
  IndexStyleRename[] styleRenames;
}

struct IndexRenames {
  IndexFamilyRename[] family;
  IndexFamilyStylesRename[] style;
}

struct IndexEmojiSequence {
  uint[] codepoints;
}

struct IndexEmojis {
  uint revision;
  uint[] sizes;
  IndexEmojiSequence[] sequences;
}

message FontIndex {
  uint schemaVersion = 1;
  IndexFontFile[] files = 2;
  IndexRenames renames = 3;
  IndexEmojis emojis = 4;
}

message SlideThemeData {
  ThemeID themeID = 1;
  string version = 2;
}

enum SlideNumber {
  NONE = 0;
  SLIDE = 1;
  SECTION = 2;
  SUBSECTION = 3;
  TOTAL_WITHIN_DECK = 4;
  TOTAL_WITHIN_SECTION = 5;
}

enum NodeChatMessageType {
  USER_MESSAGE = 0;
  ASSISTANT_MESSAGE = 1;
  TOOL_MESSAGE = 2;
  SYSTEM_MESSAGE = 3;
}

message NodeChatMessage {
  GUID id = 1;
  NodeChatMessageType type = 2;
  string userId = 3;
  string textContent = 4;
  uint sentAt = 5;
  NodeChatToolCall[] toolCalls = 6;
  NodeChatToolResult[] toolResults = 7;
  uint64 sentAt64 = 8;
}

message NodeChatToolCall {
  string toolCallId = 1;
  string toolName = 2;
  string argsJson = 3;
}

message NodeChatToolResult {
  string toolCallId = 1;
  string toolName = 2;
  string resultJson = 3;
}

message NodeChatExchange {
  GUID node = 1;
  NodeChatMessage[] messages = 2;
  bool isTyping = 3;
  FileUpdate[] fileUpdates = 4;
  string sessionId = 5;
}

message NodeChatCompressionState {
  uint startIndex = 1;
  string summary = 2;
}

message FileUpdate {
  string name = 1;
  string contents = 2;
  bool isDeleted = 3;
}

message AIChatContentPart {
  AIChatContentPartType type = 1;
  AIChatContentPartAnyValue value = 2;
}

enum AIChatContentPartType {
  INVALID = 0;
  TEXT = 1;
  SELECTED_NODE_IDS = 2;
}

message AIChatContentPartAnyValue {
  string textValue = 1;
  string[] selectedNodeIds = 2;
}

enum AIChatMessageRole {
  USER = 0;
  ASSISTANT = 1;
  TOOL = 2;
  SYSTEM = 3;
}

message AIChatMessage {
  uint createdAtMs = 1;
  AIChatMessageRole role = 2;
  AIChatContentPart[] content = 3;
  string clientId = 4;
  uint64 createdAtMs64 = 5;
}

message AIChatThread {
  AIChatMessage[] messages = 1;
}

enum CooperTemplateType {
  CUSTOM = 0;
  TWITTER_POST = 1;
  LINKEDIN_POST = 2;
  INSTA_POST_SQUARE = 3;
  INSTA_POST_PORTRAIT = 4;
  INSTA_STORY = 5;
  INSTA_AD = 6;
  FACEBOOK_POST = 7;
  FACEBOOK_COVER_PHOTO = 8;
  FACEBOOK_EVENT_COVER = 9;
  FACEBOOK_AD_PORTRAIT = 10;
  FACEBOOK_AD_SQUARE = 11;
  PINTEREST_AD_PIN = 12;
  TWITTER_BANNER = 13;
  LINKEDIN_POST_SQUARE = 15;
  LINKEDIN_POST_PORTRAIT = 16;
  LINKEDIN_POST_LANDSCAPE = 17;
  LINKEDIN_PROFILE_BANNER = 18;
  LINKEDIN_ARTICLE_BANNER = 19;
  LINKEDIN_AD_LANDSCAPE = 20;
  LINKEDIN_AD_SQUARE = 21;
  LINKEDIN_AD_VERTICAL = 22;
  YOUTUBE_THUMBNAIL = 23;
  YOUTUBE_BANNER = 24;
  YOUTUBE_AD = 25;
  TWITCH_BANNER = 26;
  GOOGLE_LEADERBOARD_AD = 27;
  GOOGLE_LARGE_AD = 28;
  GOOGLE_MED_AD = 29;
  GOOGLE_MOBILE_BANNER_AD = 30;
  GOOGLE_SKYSCRAPER_AD = 31;
  CARD_HORIZONTAL = 32;
  CARD_VERTICAL = 33;
  PRINT_US_LETTER = 34;
  POSTER = 35;
  BANNER_STANDARD = 36;
  BANNER_WIDE = 37;
  BANNER_ULTRAWIDE = 38;
  NAME_TAG_PORTRAIT = 39;
  NAME_TAG_LANDSCAPE = 40;
  INSTA_REEL_COVER = 41;
  ZOOM_BACKGROUND = 42;
  TIKTOK_POST = 43;
  INSTA_AD_PORTRAIT = 44;
  INSTA_POST_TALL_PORTRAIT = 45;
  TWITTER_POST_SQUARE = 46;
  FACEBOOK_POST_SQUARE = 47;
  FACEBOOK_POST_PORTRAIT = 48;
  FACEBOOK_STORY = 49;
  GOOGLE_SQUARE_AD = 50;
  GOOGLE_SMALL_SQUARE_AD = 51;
  GOOGLE_NARROW_SKYSCRAPER_AD = 52;
  GOOGLE_HALF_PAGE_AD = 53;
  GOOGLE_LARGE_LEADERBOARD_AD = 54;
  GOOGLE_BILLBOARD_AD = 55;
  GOOGLE_BANNER_LEADERBOARD_AD = 56;
  GOOGLE_TOP_BANNER_AD = 57;
  GOOGLE_MOBILE_LEADERBOARD_BANNER_AD = 58;
  GOOGLE_LARGE_MOBILE_BANNER_AD = 59;
  GOOGLE_MOBILE_INTERSTITIAL_AD = 60;
  GOOGLE_MOBILE_MED_RECTANGLE_AD = 61;
  PINTEREST_PIN_STANDARD = 62;
  PINTEREST_PIN_SQUARE = 63;
  PINTEREST_AD_SQUARE = 64;
  PRINT_A4 = 65;
}

message CooperTemplateData {
  CooperTemplateType type = 1;
}

message ImageImportMap {
  ImageImport[] imports = 1;
}

message ImageImport {
  string name = 1;
  Image image = 2;
}

message FrameRate {
  uint numerator = 1;
  uint denominator = 2;
}

enum InterpolationType {
  HOLD = 0;
  BEZIER = 1;
  SPRING = 2;
}

message BezierHandles {
  float p1x = 1;
  float p1y = 2;
  float p2x = 3;
  float p2y = 4;
}

enum KeyframeOperation {
  SET = 0;
  SCALE = 1;
  OFFSET = 2;
}

enum TimelinePositionType {
  ABSOLUTE = 0;
  RELATIVE = 1;
}

enum PlaybackStyle {
  ONCE = 0;
  LOOP = 1;
  BOOMERANG = 2;
}

message PlaybackLoopStyle {
  uint count = 1;
}

message PlaybackPingPongStyle {
  uint count = 1;
}

message PlaybackStyleAnyValue {
  PlaybackLoopStyle loopValue = 1;
  PlaybackPingPongStyle pingPongValue = 2;
}

message PlaybackStyleData {
  PlaybackStyle styleType = 1;
  PlaybackStyleAnyValue value = 2;
}

enum TrackLoopMode {
  NONE = 0;
  LOOP = 1;
}

message AudioFill {
  GUID id = 1;
  string mediaHash = 2;
  int64 timelineOffsetUs = 3;
  int64 startTimeUs = 4;
  int64 durationUs = 5;
  float volume = 6;
  bool mute = 7;
  string displayName = 8;
  bool loopEnabled = 9;
  int64 playbackDurationUs = 10;
  GUID trackId = 11;
  int64 loopPhaseOffsetUs = 12;
  int64 sourceDurationUs = 13;
  float bpm = 14;
  int64 beatOffsetUs = 15;
  uint timeSignatureNumerator = 16;
  uint timeSignatureDenominator = 17;
  float beatConfidence = 18;
  VariableData volumeVar = 19;
  VariableData timelineOffsetVar = 20;
}

message AudioBeatAnalysis {
  string mediaHash = 1;
  float bpm = 2;
  int64 beatOffsetUs = 3;
  float beatConfidence = 4;
  uint timeSignatureNumerator = 5;
  uint timeSignatureDenominator = 6;
}

message AudioTrack {
  GUID id = 1;
  string name = 2;
  float gain = 3;
  bool mute = 4;
}
`);fi(hi);function gi(e,t){let n=e.readVarUint();return t?.kind===`ENUM`?t.names[n]??null:null}function _i(e,t,n){let r=null,i=null,a=null,o=null,s=null,c=null,l=null,u=null,d=!1;for(let f=e.readVarUint();f!==0;f=e.readVarUint()){let p=n.byId[f];if(!p)throw Error(`Invalid field ${f} in Kiwi NodeChange`);switch(p.name){case`guid`:r=e.readVarUint(),i=e.readVarUint();break;case`parentIndex`:a=e.readVarUint(),o=e.readVarUint(),s=e.offset,e.skipString();break;case`phase`:c=gi(e,p.definition);break;case`type`:l=gi(e,p.definition);break;case`name`:l===`DOCUMENT`||l===`CANVAS`?u=e.readString():e.skipString();break;case`internalOnly`:d=!!e.readByte();break;default:t.skip(p,e)}}if(l!==`DOCUMENT`&&l!==`CANVAS`||r===null||i===null)return null;let f=null;if(s!==null){let t=e.offset;e.offset=s,f=e.readString(),e.offset=t}let p=a===null||o===null?null:`${a}:${o}`;return{sourceId:`${r}:${i}`,parentId:p,position:f,phase:c,type:l,name:u??`Page`,internalOnly:d}}function vi(e,t){let n=e.definition(`Message`),r=e.definition(`NodeChange`);if(n.kind!==`MESSAGE`||r.kind!==`MESSAGE`)return[];let i=new B(t),a=[];for(let t=i.readVarUint();t!==0;t=i.readVarUint()){let o=n.byId[t];if(!o)throw Error(`Invalid field ${t} in Kiwi Message`);if(o.name!==`nodeChanges`||!o.isArray){e.skip(o,i);continue}for(let t=i.readVarUint();t>0;t--){let t=_i(i,e,r);t&&a.push(t)}break}let o=a.find(e=>e.type===`DOCUMENT`&&e.phase!==`REMOVED`)?.sourceId;return a.filter(e=>e.type===`CANVAS`&&e.phase!==`REMOVED`&&(!o||e.parentId===o)).sort((e,t)=>{let n=e.position??``,r=t.position??``;return n<r?-1:+(n>r)}).map(({sourceId:e,name:t,position:n,internalOnly:r})=>({sourceId:e,name:t,position:n,internalOnly:r}))}new Uint8Array([40,181,47,253]);function yi(e){return e.length>=4&&e[0]===40&&e[1]===181&&e[2]===47&&e[3]===253}var bi=new Set((hi.definitions.find(e=>e.name===`OpenTypeFeature`)?.fields??[]).map(e=>e.name)),xi=[[`fontVariantCommonLigatures`,`LIGA`],[`fontVariantContextualLigatures`,`CALT`],[`fontVariantDiscretionaryLigatures`,`DLIG`],[`fontVariantHistoricalLigatures`,`HLIG`],[`fontVariantOrdinal`,`ORDN`],[`fontVariantSlashedZero`,`ZERO`]],Si=[[`fontVariantNumericFigure`,{LINING:`LNUM`,OLDSTYLE:`ONUM`}],[`fontVariantNumericSpacing`,{PROPORTIONAL:`PNUM`,TABULAR:`TNUM`}],[`fontVariantNumericFraction`,{DIAGONAL:`FRAC`,STACKED:`AFRC`}],[`fontVariantCaps`,{SMALL:`SMCP`,PETITE:`PCAP`,ALL_SMALL:[`SMCP`,`C2SC`],ALL_PETITE:[`PCAP`,`C2PC`],UNICASE:`UNIC`,TITLING:`TITL`}]],Ci=Object.fromEntries(xi.map(([e,t])=>[t,e])),wi={LNUM:{field:`fontVariantNumericFigure`,value:`LINING`},ONUM:{field:`fontVariantNumericFigure`,value:`OLDSTYLE`},PNUM:{field:`fontVariantNumericSpacing`,value:`PROPORTIONAL`},TNUM:{field:`fontVariantNumericSpacing`,value:`TABULAR`},FRAC:{field:`fontVariantNumericFraction`,value:`DIAGONAL`},AFRC:{field:`fontVariantNumericFraction`,value:`STACKED`},SMCP:{field:`fontVariantCaps`,value:`SMALL`},PCAP:{field:`fontVariantCaps`,value:`PETITE`},C2SC:{field:`fontVariantCaps`,value:`ALL_SMALL`},C2PC:{field:`fontVariantCaps`,value:`ALL_PETITE`},UNIC:{field:`fontVariantCaps`,value:`UNICASE`},TITL:{field:`fontVariantCaps`,value:`TITLING`}};function Ti(e,t,n){let r=t.toUpperCase();e.some(e=>e.tag===r)||e.push({tag:r,enabled:n})}function Ei(e){let t=[];for(let[n,r]of xi){let i=e[n];i!==void 0&&Ti(t,r,i)}for(let[n,r]of Si){let i=r[String(e[n])];if(Array.isArray(i))for(let e of i)Ti(t,e,!0);else i&&Ti(t,i,!0)}for(let n of e.toggledOnOTFeatures??[])Ti(t,n,!0);for(let n of e.toggledOffOTFeatures??[])Ti(t,n,!1);return t}function Di(e,t,n,r,i,a){let o=Ci[t];if(o){e[o]=n;return}let s=wi[t];if(s){n?(e[s.field]=s.value,a.delete(s.field)):e[s.field]===void 0&&a.set(s.field,`NORMAL`);return}bi.has(t)&&(n?r.push(t):i.push(t))}function Oi(e,t){let n=[],r=[],i=new Map;for(let a of t)Di(e,a.tag.toUpperCase(),a.enabled,n,r,i);for(let t of i.keys())e[t]=`NORMAL`;n.length>0&&(e.toggledOnOTFeatures=n),r.length>0&&(e.toggledOffOTFeatures=r)}function ki(e){return String.fromCharCode(e>>24&255,e>>16&255,e>>8&255,e&255)}function Ai(e){if(e.length===4)return(e.charCodeAt(0)<<24|e.charCodeAt(1)<<16|e.charCodeAt(2)<<8|e.charCodeAt(3))>>>0}function ji(e){let t=[];for(let n of e.fontVariations??[]){if(typeof n.value!=`number`)continue;let e=typeof n.axisTag==`number`?ki(n.axisTag):n.axisName||``;e&&t.push({axis:e,value:n.value})}return t}var Mi={translationX:`MOTION_TRANSLATION_X`,translationY:`MOTION_TRANSLATION_Y`,translation:`MOTION_TRANSLATION_XY`,rotation:`MOTION_ROTATION`,scaleX:`MOTION_SCALE_X`,scaleY:`MOTION_SCALE_Y`,scale:`MOTION_SCALE_XY`,translationZ:`TRANSFORM_3D_TRANSLATION_Z`,rotationX:`TRANSFORM_3D_ROTATION_X`,rotationY:`TRANSFORM_3D_ROTATION_Y`,rotationZ:`TRANSFORM_3D_ROTATION_Z`,perspective:`SCENE_3D_PERSPECTIVE`,trimStart:`PATH_TRIM_START`,trimEnd:`PATH_TRIM_END`},Ni=new Map([...mt.map(e=>[zn[e],e]),...Object.entries(Mi).map(([e,t])=>[t,`motion/${e}`])]),Pi=new Map([...Ni].map(([e,t])=>[t,e])),Fi={color:`colorVar`,opacity:`opacityVar`},Ii={offsetX:`xVar`,offsetY:`yVar`,opacity:`effectOpacityVar`},Li=Object.fromEntries(pt.map(e=>[e,Ii[e]??`${e}Var`])),Ri=new Set([`opacity`]),zi=new Set([`KEYFRAME_TRACK`,`KEYFRAME`,`ANIMATION_PRESET_INSTANCE`]),W=O({sessionID:A(),localID:A()}),Bi=D({dataType:k(I()),value:k(D({alias:k(D({guid:k(W)}))}))}),Vi=1;function Hi(e){let{bezierEasing:t,springEasing:n}=e.easingValue??{};return rt(be,{easing:e.easingType,...t&&{bezier:{x1:t.p1x??0,y1:t.p1y??0,x2:t.p2x??0,y2:t.p2y??0}},...n&&{spring:{stiffness:n.stiffness??0,damping:n.damping??0,mass:n.mass??Vi,...n.springType&&{type:n.springType},...n.springPlatform&&{platform:n.springPlatform}}}})}function Ui(e){let{bezier:t,spring:n}=e;return!t&&!n?{easingType:e.easing}:{easingType:e.easing,easingValue:{...t&&{bezierEasing:{p1x:t.x1,p1y:t.y1,p2x:t.x2,p2y:t.y2}},...n&&{springEasing:{stiffness:n.stiffness,damping:n.damping,mass:n.mass,...n.type&&{springType:n.type},...n.platform&&{springPlatform:n.platform}}}}}}var Wi=D({presets:P(D({animationPresetId:k(D({guid:k(W)}))}))});function Gi(e){let t=F(Wi,e.animationPresets);return t.success?t.output.presets.flatMap(({animationPresetId:e})=>e?.guid?[L(e.guid)]:[]):[]}var Ki=D({backingCodeComponentId:D({guid:k(W),assetRef:k(D({key:I(),version:k(I())}))})});function qi(e,t){let n=F(Ki,e);if(!n.success||t.type!==`CODE_COMPONENT`)return!1;let{guid:r,assetRef:i}=n.output.backingCodeComponentId;return r&&t.guid?L(r)===L(t.guid):!!i&&i.key===t.key&&(i.version===void 0||i.version===t.version)}var Ji=D({textDataValue:k(D({characters:I()})),textValue:k(I()),floatValue:k(A()),boolValue:k(N()),easingValue:k(D({easingType:k(I())}))}),Yi=P(D({id:W,name:I(),varValue:k(D({value:k(Ji)}))})),Xi=P(D({defID:W,varValue:k(D({value:k(Ji)}))}));function Zi(e){if(e){if(e.textDataValue)return e.textDataValue.characters;if(e.textValue!==void 0)return e.textValue;if(e.floatValue!==void 0)return z(e.floatValue);if(e.boolValue!==void 0)return e.boolValue;if(e.easingValue?.easingType)return Hi(e.easingValue)}}var Qi=`motion.preset_name.`;function $i({instance:e,definition:t}){let n=typeof t.name==`string`?t.name:``,r=n.startsWith(Qi)?n.slice(19):``;if(!ht.includes(r))return null;let i=F(Yi,t.componentPropDefs??[]),a=F(Xi,e.componentPropAssignments??[]);if(!i.success||!a.success)return null;let o={},s=new Map;for(let e of i.output){s.set(L(e.id),e.name);let t=Zi(e.varValue?.value);t!==void 0&&(o[e.name]=t)}for(let e of a.output){let t=s.get(L(e.defID)),n=Zi(e.varValue?.value);t&&n!==void 0&&(o[t]=n)}let c=F(st([ut(),A()]),e.timelineOffset);return{...e.guid&&{id:L(e.guid)},kind:r,settings:o,offset:c.success?Number(c.output)/1e6:0}}function ea(e,t){return Gi(e).flatMap(e=>{let n=t(e);return(n&&$i(n))??[]})}var ta=O({r:A(),g:A(),b:A(),a:A()}),na=O({x:A(),y:A()}),ra=D({valueType:k(I()),value:k(D({floatValue:k(A()),colorValue:k(ta),vectorValue:k(na),boolValue:k(N())}))}),ia=D({easingType:k(I()),easingValue:k(D({}))}),aa=D({type:ct(`KEYFRAME`),timelinePosition:k(st([ut(),A()])),keyframeValue:k(ra),easingData:k(ia)}),oa=D({type:ct(`KEYFRAME_TRACK`),guid:W,keyframeOperation:k(M([`SET`,`SCALE`,`OFFSET`]))}),sa=D({value:D({keyframeTrackParameterValue:D({parameters:P(D({value:k(D({manual:k(D({keyframeTrackId:D({guid:k(W)})}))}))}))})})});function ca(e){let t=e?.value?.expressionValue;if(t?.expressionFunction!==`KEYFRAME`)return;let n=F(sa,t.expressionArguments?.[1]);if(!n.success)return;let r=n.output.value.keyframeTrackParameterValue.parameters.find(e=>e.value?.manual)?.value?.manual?.keyframeTrackId.guid;return r&&L(r)}var la=e=>typeof e==`object`&&e?e:{},ua=e=>Array.isArray(e)?e.map(la):[];function da(e){return la(la(la(e).value).expressionValue).expressionFunction===`KEYFRAME`}function fa(e){let t=new Map,n=(e,n)=>{let r=ca(n);r&&t.set(e,r)};for(let t of ua(la(e.parameterConsumptionMap).entries)){let e=Ni.get(String(t.variableField));e&&n(e,t.variableData)}for(let[t,r]of[[`fills`,e.fillPaints],[`strokes`,e.strokePaints]])ua(r).forEach((e,r)=>{for(let i of vt)n(`${t}/${r}/${i}`,e[Fi[i]])});let r=e.effects??[],i=fn(r);return r.forEach((e,t)=>{let r=i[t];if(r!==null)for(let t of pt)n(`effects/${r}/${t}`,la(e)[Li[t]])}),t}var pa=({x:e,y:t})=>({x:z(e),y:z(t)}),ma=({r:e,g:t,b:n,a:r})=>({r:z(e),g:z(t),b:z(n),a:z(r)}),ha=({x1:e,y1:t,x2:n,y2:r})=>({x1:z(e),y1:z(t),x2:z(n),y2:z(r)});function ga(e,t){let n=F(ra,e),r=n.success?n.output.value:void 0;if(!r)return null;if(r.floatValue!==void 0){let e=z(r.floatValue);return{type:`FLOAT`,value:t?e/100:e}}return r.colorValue?{type:`COLOR`,value:ma(r.colorValue)}:r.vectorValue?{type:`VECTOR`,value:pa(r.vectorValue)}:r.boolValue===void 0?null:{type:`BOOLEAN`,value:r.boolValue}}function _a(e){return{...e,...e.bezier&&{bezier:ha(e.bezier)},...e.spring&&{spring:{...e.spring,stiffness:z(e.spring.stiffness),damping:z(e.spring.damping),mass:z(e.spring.mass)}}}}function va(e,t){let n=F(aa,e);if(!n.success)return null;let{timelinePosition:r,keyframeValue:i,easingData:a}=n.output,o=ga(i,t);return o?{time:Number(r??0)/1e6,value:o,easing:a?.easingType?_a(Hi(a)):gt()}:null}function ya(e,t){let n=F(oa,e.track);if(!n.success)return null;let r=Ri.has(t),i=e.keyframes.flatMap(e=>va(e,r)??[]).toSorted((e,t)=>e.time-t.time);return{operation:n.output.keyframeOperation??`SET`,keyframes:i}}function ba(e,t){let n={};for(let[r,i]of fa(e)){let e=t(i),a=e&&ya(e,r);a&&(n[r]=a)}return n}var xa=D({timelineDuration:k(st([ut(),A()])),videoPlayback:k(D({autoplay:k(N()),mediaLoop:k(N()),muted:k(N())}))});function Sa(e){let t=F(xa,e);if(!t.success)return null;let{timelineDuration:n,videoPlayback:r}=t.output;return n===void 0&&!r?null:{duration:n===void 0?_t.duration:Number(n)/1e6,autoplay:r?.autoplay??_t.autoplay,loop:r?.mediaLoop??_t.loop,muted:r?.muted??_t.muted}}function Ca(e,t,n){return t===0&&n===0?e:Se(e,1,0,0,1,t,n)}function wa(e,t,n){let r=[...e.fillGeometry??[],...e.strokeGeometry??[]],i=r.length>0?Ke(r):null,a=i?.x??0,o=i?.y??0,s=i?i.x+i.width:t,c=i?i.y+i.height:n;for(let t of e.derivedTextGlyphs??[]){let e=t.fontSize||0;a=Math.min(a,t.x-e*.25),o=Math.min(o,t.y-e),s=Math.max(s,t.x+e),c=Math.max(c,t.y+e*.35)}return{left:Math.max(0,-a+ +(a<0)),top:Math.max(0,-o+ +(o<0)),right:Math.max(0,s-t+ +(s>t)),bottom:Math.max(0,c-n+ +(c>n))}}function Ta(e,t,n){e.strokeGeometry&&e.strokeGeometry.length>0&&(e.strokeGeometry=Ca(e.strokeGeometry,t,n)),e.fillGeometry&&e.fillGeometry.length>0&&(e.fillGeometry=Ca(e.fillGeometry,t,n)),e.derivedTextGlyphs?.length&&(e.derivedTextGlyphs=e.derivedTextGlyphs.map(e=>({...e,x:e.x+t,y:e.y+n})))}function Ea(e,t){if(e.nodeType!==`TEXT`||!t)return;e.textPathData=t;let n=e.width??0,r=e.height??0;e.textPathBox={x:0,y:0,width:n,height:r};let i=wa(e,n,r);if(i.left===0&&i.top===0&&i.right===0&&i.bottom===0)return;let a=i.left,o=i.top;e.x=(e.x??0)-a,e.y=(e.y??0)-o,e.width=n+i.left+i.right,e.height=r+i.top+i.bottom,(a!==0||o!==0)&&(e.textPathBox={x:a,y:o,width:n,height:r},Ta(e,a,o))}var{boundVariables:Da,exportSettings:Oa,libraryLayer:ka,librarySource:Aa,textPathBox:ja}=T,Ma={PNG:`png`,JPEG:`jpg`,SVG:`svg`,PDF:`pdf`};function G(e,t){return t.decode(e.pluginData?.find(e=>e.pluginID===`open-pencil`&&e.key===t.key)?.value)}function Na(e){e.exportSettings.length!==0&&(!Re(e.pluginData,Oa)&&Array.isArray(gn(e,`exportSettings`))||(e.pluginData=We(e.pluginData,Oa,e.exportSettings)))}function Pa(e,t){e.textPathBox&&(e.pluginData=We(e.pluginData,ja,t?void 0:e.textPathBox))}function Fa(e){return G(e,ja)??null}function Ia(e){let t=G(e,Da)??{},n=t=>{if(ge(t))return e.effects!==void 0;let n=he(t)?.list;return n===`fills`?e.fillPaints!==void 0:n===`strokes`&&e.strokePaints!==void 0};t=Object.fromEntries(Object.entries(t).filter(([e])=>!n(e)));for(let n of Un(e)){let r=Pn(n)??(e.styleType===`TEXT`?In(n):void 0);r?t={...ve(t,jn(n,e.styleType===`TEXT`)),[r.field]:r.variableId}:n.variableField&&!On(n.variableData?.dataType)&&(t=ve(t,jn(n,e.styleType===`TEXT`)))}return e.fillPaints?.forEach((e,n)=>{let r=un(e.colorVar)?.value?.alias?.guid;r&&(t[`fills/${n}/color`]=L(r))}),e.strokePaints?.forEach((e,n)=>{let r=un(e.colorVar)?.value?.alias?.guid;r&&(t[`strokes/${n}/color`]=L(r))}),e.effects&&Object.assign(t,xn(e.effects)),t}function La(e){return typeof e==`string`?Ma[e]??null:e===0?`png`:e===1?`jpg`:e===2?`svg`:e===3?`pdf`:null}function Ra(e){return G(e,Oa)||(e.exportSettings??[]).flatMap(e=>{let t=F(Ha,e);if(!t.success)return[];let n=La(t.output.imageType);return n?[Ua(t.output,n)]:[]})}function za(e,t){let n=typeof t==`number`?e[t]:t;return e.find(e=>e===n)}var Ba=[`CONTENT_SCALE`,`CONTENT_WIDTH`,`CONTENT_HEIGHT`],Va=[`IF_NEEDED`,`ALWAYS`],Ha=D({imageType:at(),suffix:k(I()),constraint:k(D({type:at(),value:k(j(A(),ot()))})),contentsOnly:k(N()),useAbsoluteBounds:k(N()),colorProfile:k(at()),svgOutlineText:k(N()),svgIDMode:k(at()),svgForceStrokeMasks:k(N())});function Ua(e,t){let n=za(Ba,e.constraint?.type)??`CONTENT_SCALE`,r=e.constraint?.value,i=za(Va,e.svgIDMode),a=n!==`CONTENT_SCALE`&&r!==void 0;return Ge({scale:n===`CONTENT_SCALE`&&r!==void 0?Ve(r):1,format:t,size:a?{type:n===`CONTENT_WIDTH`?`WIDTH`:`HEIGHT`,value:r}:void 0,suffix:e.suffix,contentsOnly:e.contentsOnly,useAbsoluteBounds:e.useAbsoluteBounds,colorProfile:za(je,e.colorProfile),svgOutlineText:e.svgOutlineText,svgIdAttribute:i===void 0?void 0:i===`ALWAYS`,svgSimplifyStroke:e.svgForceStrokeMasks===void 0?void 0:!e.svgForceStrokeMasks})}function Wa(e){return(e.pluginData??[]).map(e=>({pluginId:e.pluginID,key:e.key,value:e.value}))}function Ga(e){return G(e,Aa)??null}function Ka(e){return G(e,ka)??null}function qa(e){e.pluginData=We(e.pluginData,Aa,e.librarySource??void 0),e.pluginData=We(e.pluginData,ka,e.libraryLayerId??void 0)}function Ja(e){return(e.pluginRelaunchData??[]).map(e=>({pluginId:e.pluginID,command:e.command,message:e.message,isDeleted:e.isDeleted}))}function Ya(e){return e.map(e=>({pluginID:e.pluginId,key:e.key,value:e.value}))}function Xa(e){return e.map(e=>({pluginID:e.pluginId,command:e.command,message:e.message,isDeleted:e.isDeleted}))}function Za(e){let t=new Map;for(let n of e.getAllNodes()){if(n.sharedStyleType===null||!n.source.id)continue;let e=_n(n);typeof e.key==`string`&&t.set(n.source.id,{assetRef:{key:e.key,...typeof e.version==`string`?{version:e.version}:{}}})}return t}function Qa(e,t){e.styleNodeIds||=new Map([...Ct(e.graph)].map(([e,t])=>[e,t.id]));let n=e.styleNodeIds.get(t);return(n?e.nodeIdToGuid?.get(n):void 0)??e.nodeIdToGuid?.get(t)??hn(t)}function $a(e,t){return e.styleReferences??=Za(e.graph),e.styleReferences.get(t)??{guid:Qa(e,t)}}var eo=2147483647;function to(e,{wholeParts:t=!1}={}){if(!/^\d+:\d+$/.test(e))return null;let n=hn(e);if(rn(n))return null;let r=t?R.sessionID:eo;return n.sessionID<=r&&n.localID<=r?n:null}function no(e,t){let n=new Set,r=t;for(;!n.has(r);){n.add(r);let t=e.graph.getNode(r);if(t?.type!==`INSTANCE`||!t.componentId)return r;r=t.componentId}return t}function ro(e,t,n){let r=e.graph.getNode(t);if(!r)return;let i=e.nodeIdToGuid?.get(t);if(i)return i;let a=!r.source.id||!e.recordOwners||e.recordOwners.get(r.source.id)===t,o=r.source.id&&a?to(r.source.id):null;if(o&&e.assignedGuidValues){let r=`${o.sessionID}:${o.localID}`;if(e.assignedGuidValues.has(r)){let r={sessionID:1,localID:n.value++};return e.nodeIdToGuid?.set(t,r),e.assignedGuidValues.add(`${r.sessionID}:${r.localID}`),r}}let s=o??{sessionID:1,localID:n.value++};return e.nodeIdToGuid?.set(t,s),e.assignedGuidValues?.add(`${s.sessionID}:${s.localID}`),s}function io(e,t,n){let r=e.propertyIdToGuid.get(t);if(r)return r;let i=to(t);if(i)return i;let a={sessionID:1,localID:n.value++};return e.propertyIdToGuid.set(t,a),e.assignedGuidValues?.add(`${a.sessionID}:${a.localID}`),a}function ao(e,t,n){let r=e.graph.getNode(t);for(;r?.parentId;){if(r.parentId===n)return!0;r=e.graph.getNode(r.parentId)}return!1}function oo(e,t,n,r){return so(e,n,t.boundVariables[r])}function so(e,t,n){if(!n){if(!t.colorVar)return t;let{colorVar:e,...n}=t;return n}return{...t,colorVar:{dataType:`ALIAS`,resolvedDataType:`COLOR`,value:{alias:En(e.graph,n,e.varIdToGuid)}}}}function co(e,t){return t.fills.map((n,r)=>oo(e,t,e.fillToKiwiPaint(n),`fills/${r}/color`))}function lo(e,t){return t.strokes.map((n,r)=>oo(e,t,e.fillToKiwiPaint(n),`strokes/${r}/color`))}function uo(e,t){let n=t.parentId?Et(e,t.parentId):void 0;return t.componentScale/(n?.componentScale??1)}function fo(e,t,n,r=!1){let i=t=>En(e.graph,t,e.varIdToGuid),a=fn(n);return n.map((n,o)=>{let s=a[o];if(s===null)return n;let c=Mn(n,s,t.boundVariables,t.variableBindingScales,uo(e.graph,t),i),l=t.effects.at(s);for(let i of pe){let a=Hn[i],o=Sn(n,i)?.reference;r&&!c[a]&&o?.assetRef&&!o.guid&&(c[a]=n[a]),!(!l||!t.boundVariables[me(s,i)])&&(i===`color`?c.color=e.safeColor(l.color):i===`radius`?c.radius=l.radius:i===`spread`?c.spread=l.spread:c.offset={...l.offset})}return c})}function po(e,t){return fo(e,t,t.effects.map(t=>({type:mo[t.type],color:e.safeColor(t.color),offset:t.offset,radius:t.radius,spread:t.spread,visible:t.visible,blendMode:t.blendMode??`NORMAL`,showShadowBehindNode:t.showShadowBehindNode,...ho(t)}))).filter((e,n)=>{let r=t.effects[n];return r.type!==`SHADER`||jt(r)})}var mo={DROP_SHADOW:`DROP_SHADOW`,INNER_SHADOW:`INNER_SHADOW`,LAYER_BLUR:`FOREGROUND_BLUR`,BACKGROUND_BLUR:`BACKGROUND_BLUR`,FOREGROUND_BLUR:`FOREGROUND_BLUR`,GLASS:`GLASS`,NOISE:`NOISE`,TEXTURE:`GRAIN`,SHADER:`CUSTOM`};function ho(n){return n.type===`GLASS`?go(n.glass??e):n.type===`NOISE`?_o(n.noise??t,n.color):n.type===`TEXTURE`?vo(n.texture??r):n.type===`SHADER`?ln(n):n.progressive?{blurOpType:`PROGRESSIVE`,startRadius:n.progressive.startRadius,startOffset:{...n.progressive.startOffset},endOffset:{...n.progressive.endOffset}}:{}}function go(e){return{refractionRadius:e.depth,specularAngle:e.lightAngle,specularIntensity:e.lightIntensity,bevelSize:1,chromaticAberration:e.dispersion,refractionIntensity:e.refraction}}function _o(e,t){let n={noiseType:e.noiseType,noiseSize:{...e.noiseSize},density:e.density};return e.noiseType===`DUOTONE`&&(n.secondaryColor={...e.secondaryColor??t}),e.noiseType===`MULTITONE`&&(n.opacity=e.opacity??1),e.seed!==void 0&&(n.seed=e.seed),n}function vo(e){let t={noiseSize:{...e.noiseSize},clipToShape:e.clipToShape};return e.seed!==void 0&&(t.seed=e.seed),t}function yo(e,t){return n=>{let r=e.graph.getNode(n);return(r?.overrideKey?to(r.overrideKey):null)??ro(e,n,t)}}function bo(e){let t=e?.dataType===`ALIAS`?e.value?.alias?.guid:void 0;return t&&L(t)}function xo(e,t){let n=t?e.graph.variables.get(t):void 0;if(!(!t||!n))return{dataType:`ALIAS`,resolvedDataType:n.type,value:{alias:En(e.graph,t,e.varIdToGuid)}}}function So(e){return ze.includes(e)}function Co(e,t=[]){let n=t.map(z);if(e===`CUSTOM_CUBIC`&&n.length>=4){let[e,t,r,i]=n;return{easing:`CUSTOM_CUBIC`,bezier:{x1:e,y1:t,x2:r,y2:i}}}if(e===`CUSTOM_SPRING`&&n.length>=3){let[e,t,r]=n;return{easing:`CUSTOM_SPRING`,spring:{stiffness:t,damping:r,mass:e,type:`PHYSICAL`}}}return e&&So(e)&&!e.startsWith(`CUSTOM_`)?dt(e):dt(`OUT_CUBIC`)}function wo(e){let{bezier:t,spring:n}=e;return e.easing===`CUSTOM_CUBIC`&&t?{easingType:`CUSTOM_CUBIC`,easingFunction:[t.x1,t.y1,t.x2,t.y2]}:e.easing===`CUSTOM_SPRING`&&n?{easingType:`CUSTOM_SPRING`,easingFunction:[n.mass,n.stiffness,n.damping,0]}:{easingType:e.easing}}var To=[`transitionDurationVar`,`easingVar`,`transitionTimeoutVar`];function Eo(e){return typeof e==`object`&&!!e}function Do(e){if(!(!Eo(e)||!Eo(e.value)||!Eo(e.value.alias)))return e.value.alias}function Oo(e){let t=[],n=[e.prototypeInteractions,e.objectAnimations].filter(Array.isArray).flat();for(let e of n){if(!Eo(e))continue;let n=[e.event,...Array.isArray(e.actions)?e.actions:[]];for(let e of n)if(Eo(e))for(let n of To){let r=Do(e[n]);r&&t.push(r)}}return t}var ko=D({transitionNodeID:W,animationType:M(ar),animationPhase:k(M([`IN`,`OUT`]),`IN`),transitionDuration:k(A(),0),easingType:k(I()),easingFunction:k(P(A())),transitionDurationVar:k(Bi),easingVar:k(Bi)}),Ao=D({isDeleted:k(N()),event:k(D({interactionType:k(I())})),actions:P(at())});function jo(e,t,n){if(!Array.isArray(t.objectAnimations))return;let r=0;for(let i of t.objectAnimations){let t=F(Ao,i);if(!t.success||t.output.isDeleted)continue;let a=(t.output.event?.interactionType??`ON_CLICK`)===`ON_CLICK`;for(let[i,o]of t.output.actions.entries()){let t=F(ko,o);if(!t.success)continue;let s=n(L(t.output.transitionNodeID));if(!s)continue;let c=bo(t.output.transitionDurationVar),l=bo(t.output.easingVar),u={style:t.output.animationType,phase:t.output.animationPhase,trigger:i===0&&a?`ON_CLICK`:`AFTER_PREVIOUS`,duration:z(t.output.transitionDuration),easing:Co(t.output.easingType,t.output.easingFunction),...c&&{durationVariableId:c},...l&&{easingVariableId:l},order:r++};e.updateNode(s,{animation:u})}}}function Mo(e,t,n){return Yt(e.graph,t.id).map(t=>({id:{sessionID:1,localID:n.value++},event:t.onClick?{interactionType:`ON_CLICK`}:{interactionType:`AFTER_TIMEOUT`,transitionTimeout:0},actions:t.layers.flatMap(({id:t,animation:r})=>{let i=ro(e,t,n);if(!i)return[];let a=xo(e,r.durationVariableId),o=xo(e,r.easingVariableId);return[{transitionNodeID:i,transitionDuration:r.duration,...wo(r.easing),...a!==void 0&&{transitionDurationVar:a},...o!==void 0&&{easingVar:o},connectionType:`OBJECT_ANIMATION`,animationType:r.style,animationPhase:r.phase}]}),isDeleted:!1,stateManagementVersion:1}))}var No=D({type:k(I()),text:k(I()),children:k(P(Ze(()=>No)))}),Po=j(I(),$e(),O({root:No}));function Fo(e){return e.type===`linebreak`?`
`:e.text??(e.children??[]).map(Fo).join(``)}function Io(e){return(e.children??[]).flatMap(e=>{if(e.type===`list`)return Io(e);let[t,n]=u(e.children??[],({type:e})=>e===`list`);if(t.length===0)return[Fo(e)];let r=n.map(Fo).join(``);return[...r?[r]:[],...t.flatMap(Io)]})}function Lo(e){let t=F(Po,e);return t.success?Io(t.output.root).join(`
`):``}function Ro(e){let t={direction:null,format:``,indent:0,version:1},n=e.split(`
`).map(e=>({children:e?[{detail:0,format:0,mode:`normal`,style:``,text:e,type:`text`,version:1}]:[],...t,type:`paragraph`,textFormat:0,textStyle:``}));return JSON.stringify({root:{children:n,...t,type:`root`}})}var zo=D({id:k(W),isDeleted:k(N()),event:D({interactionType:M([`ON_CLICK`,`AFTER_TIMEOUT`]),transitionTimeout:k(A(),0),transitionTimeoutVar:k(Bi)}),actions:j(P(D({navigationType:ct(`NAVIGATE`),transitionType:M([`INSTANT_TRANSITION`,...ir]),transitionDuration:k(A(),0),easingType:k(I(),`OUT_CUBIC`),easingFunction:k(P(A())),transitionDurationVar:k(Bi),easingVar:k(Bi)})),tt(1))});function Bo(e){if(Array.isArray(e))for(let[t,n]of e.entries()){let e=F(zo,n);if(e.success&&!e.output.isDeleted)return{index:t,record:e.output}}}function Vo(e){if(e.interactionType===`ON_CLICK`)return{type:`ON_CLICK`};let t=bo(e.transitionTimeoutVar);return{type:`AFTER_DELAY`,delay:z(e.transitionTimeout),...t&&{delayVariableId:t}}}function Ho(e){let t=Bo(e.prototypeInteractions)?.record;if(!t)return null;let[n]=t.actions,r=bo(n.transitionDurationVar),i=bo(n.easingVar);return{style:n.transitionType===`INSTANT_TRANSITION`?`NONE`:n.transitionType,duration:z(n.transitionDuration),easing:Co(n.easingType,n.easingFunction),...r&&{durationVariableId:r},...i&&{easingVariableId:i},timing:Vo(t.event)}}function Uo(e,t){let n=Object.keys(t).filter(e=>t[e]===void 0),r=Object.fromEntries(Object.entries(t).filter(([,e])=>e!==void 0));return{...ve(e??{},n),...r}}function Wo(e,{timing:t},n){return Uo(n,t.type===`ON_CLICK`?{interactionType:`ON_CLICK`,transitionTimeout:0,transitionTimeoutVar:void 0}:{interactionType:`AFTER_TIMEOUT`,transitionTimeout:t.delay,transitionTimeoutVar:xo(e,t.delayVariableId)})}function Go(e,t,n,r,i){let a=t.source.fig.rawNodeFields.prototypeInteractions,o=Bo(a),s=Array.isArray(a)?[...a]:[];if(!r)return o&&s.splice(o.index,1),s;let c=tn(e.graph,e.graph.getNode(t.id)??t),l=c&&ro(e,c.id,i),u=Uo({connectionType:`INTERNAL_NODE`,navigationType:`NAVIGATE`,transitionResetVideoPosition:!0,...o?.record.actions[0]},{transitionNodeID:l??n.guid,transitionType:r.style===`NONE`?`INSTANT_TRANSITION`:r.style,transitionDuration:r.duration,easingFunction:void 0,...wo(r.easing),transitionDurationVar:xo(e,r.durationVariableId),easingVar:xo(e,r.easingVariableId)}),d={...o?.record,id:o?.record.id??{sessionID:1,localID:i.value++},event:Wo(e,r,o?.record.event),actions:[u],isDeleted:!1,stateManagementVersion:1};return s.splice(o?.index??s.length,+!!o,d),s}function Ko(e){return e.type===`SLIDE`?{skipped:e.isSkippedSlide===!0,notes:Lo(e.slideSpeakerNotes),transition:Ho(e)}:null}function qo(e,t,n,r){let i=nn(t);if(!i)return;i.skipped||n.isSkippedSlide!==void 0?n.isSkippedSlide=i.skipped:delete n.isSkippedSlide,Lo(gn(t,`slideSpeakerNotes`))!==i.notes&&(i.notes?n.slideSpeakerNotes=Ro(i.notes):delete n.slideSpeakerNotes);let a=Go(e,t,n,i.transition,r);a.length>0?n.prototypeInteractions=a:delete n.prototypeInteractions;let o=Mo(e,t,r);o.length>0?n.objectAnimations=o:delete n.objectAnimations}var Jo={READY_FOR_DEV:`BUILD`,COMPLETED:`COMPLETED`},Yo=O({status:lt(M([`NONE`,`BUILD`,`COMPLETED`]),`NONE`)});function Xo(e){let t=F(Yo,e.sectionStatusInfo),n=t.success?t.output.status:`NONE`;return n===`BUILD`?`READY_FOR_DEV`:n===`COMPLETED`?`COMPLETED`:null}function Zo(e){let t=Xo(e),n=G(e,T.status)??null;return n!==null&&Qt(n)===t?n:t?Xt[t]:null}function Qo(e,t){if(e.pluginData=We(e.pluginData,T.status,e.status??void 0),gn(e,`sectionStatusInfo`)!==void 0)return;let n=e.status?Qt(e.status):null;n&&(t.sectionStatusInfo={status:Jo[n]})}var $o=[`fontSize`,`fontName`,`lineHeight`,`letterSpacing`,`textDecoration`,`textCase`,`paragraphSpacing`,`paragraphIndent`,`listSpacing`,`leadingTrim`];function es(e,t,n){if(t?.guid)return e.get(L(t.guid));if(!t?.assetRef||!n)return;let{key:r,version:i}=t.assetRef,a=(i?n.get(`${r}@${i}`):void 0)??n.get(r);return a?e.get(a):void 0}function ts(e){let t=new Map;for(let n of e)if(n.guid&&typeof n.key==`string`){let e=L(n.guid);t.set(n.key,e),typeof n.version==`string`&&t.set(`${n.key}@${n.version}`,e)}return t}function ns(e,t){return n=>{let r=es(e,n,t);return r?.type===`TEXT`&&r.styleType===`TEXT`?r:void 0}}function rs(e){let t={textDecoration:e.textDecoration};for(let n of $o)e[n]!==void 0&&Object.assign(t,{[n]:e[n]});return t}function is(e,t,n){let r=es(e,t.styleIdForFill,n);r?.styleType===`FILL`&&r.fillPaints&&(t.fillPaints=r.fillPaints)}function as(e,t,n){let r=es(e,t.styleIdForStrokeFill,n);r?.styleType===`FILL`&&r.fillPaints&&(t.strokePaints=r.fillPaints)}function os(e,t,n){let r=es(e,t.styleIdForEffect,n);r?.styleType===`EFFECT`&&r.effects&&(t.effects=r.effects);let i=es(e,t.styleIdForGrid,n);i?.styleType===`GRID`&&i.layoutGrids&&(t.layoutGrids=i.layoutGrids)}function ss(e,t,n){let r=es(e,t.styleIdForText,n);r?.type!==`TEXT`||r.styleType!==`TEXT`||Object.assign(t,rs(r))}function cs(e,t,n){is(e,t,n),as(e,t,n),os(e,t,n),ss(e,t,n)}function ls(e){if(!e||typeof e!=`object`||!(`guid`in e))return null;let t=e.guid;return!t||typeof t!=`object`||rn(t)?null:L(t)}var us=(e,t,n)=>a(t,n),ds={Inter:{ExtraLight:`Extra Light`,"ExtraLight Italic":`Extra Light Italic`,SemiBold:`Semi Bold`,"SemiBold Italic":`Semi Bold Italic`,ExtraBold:`Extra Bold`,"ExtraBold Italic":`Extra Bold Italic`}};function fs(e,t,n){let r=t.fontFamily??e.fontFamily,i=bt(e,t)??n(r,t.fontWeight??e.fontWeight,t.italic??e.italic);return ds[o(r)]?.[i]??i}function ps(e,t){let n=e.derivedTextData?.fontMetaData?.find(({key:e})=>e.family===t.family&&e.style===t.style);if(n?.fontWeight!==void 0)return{fontWeight:n.fontWeight,italic:n.fontStyle===`ITALIC`};let{weight:r,italic:i}=s(t.style);return{fontWeight:r,italic:i}}function ms(e){switch(e){case`UNDERLINE`:return`UNDERLINE`;case`STRIKETHROUGH`:return`STRIKETHROUGH`;default:return`NONE`}}var hs={value:100,units:`PERCENT`};function gs(e){return e?.units===hs.units&&e.value===hs.value}function _s(e){return!e||gs(e)?null:e.units===`PIXELS`?Me(e.value):e.units===`PERCENT`?Ae(e.value):e.units===`RAW`?Ae(e.value*100):null}function vs(e){return e?e.units===`PIXELS`?Me(e.value):Ae(e.value):De}function ys(e){return e?e.unit===`PIXELS`?{value:e.value,units:`PIXELS`}:{value:e.value/100,units:`RAW`}:{...hs}}function bs(e){return{value:e.value,units:e.unit}}var xs=new Set([`ORIGINAL`,`UPPER`,`LOWER`,`TITLE`,`SMALL_CAPS`,`SMALL_CAPS_FORCED`]);function Ss(e){if(!e||typeof e!=`object`)return;let t=e;if(typeof t.url==`string`&&t.url!==``)return{type:`URL`,value:t.url};if(t.guid&&!rn(t.guid))return{type:`NODE`,value:L(t.guid)}}function Cs(e){let t={};return e.fillPaints?.forEach((e,n)=>{let r=e.colorVar?.value?.alias?.guid;r&&(t[`fills/${n}/color`]=L(r))}),t}function ws(e,t,n){xs.has(t.textCase)&&(e.textCase=t.textCase);let r=Ss(t.hyperlink);r&&(e.hyperlink=r);for(let[r,i]of[[`textStyleId`,`styleIdForText`],[`fillStyleId`,`styleIdForFill`]]){if(t[i]===void 0)continue;let a=ls(t[i]);a!==ls(n[i])&&(e[r]=a)}let i={...G(n,T.textRunBindings)?.[String(t.styleID)],...Vn(t),...Cs(t)};Je(i)||(e.boundVariables=i)}function Ts(e,t){let n=t.textDecoration;if(n&&(e.textDecoration=ms(n)),t.textDecorationStyle&&(e.textDecorationStyle=t.textDecorationStyle),t.textDecorationThickness&&(e.textDecorationThickness=t.textDecorationThickness.value??null),t.textDecorationSkipInk!==void 0&&(e.textDecorationSkipInk=t.textDecorationSkipInk),t.textUnderlineOffset&&(e.textUnderlineOffset=t.textUnderlineOffset.value??null),t.textDecorationFillPaints){let n=cn(t.textDecorationFillPaints);n.length>0&&(e.textDecorationFills=n)}}function Es(e,t){let n={};if(e.fontName){n.fontFamily=e.fontName.family;let r=ps(t,e.fontName);n.fontWeight=r.fontWeight,n.italic=r.italic,n.fontStyle=e.fontName.style||null}e.fontSize!==void 0&&(n.fontSize=e.fontSize);let r=ji(e);r.length>0&&(n.fontVariations=r),e.detachOpticalSizeFromFontSize!==void 0&&(n.opticalSizeFromFontSize=!e.detachOpticalSizeFromFontSize);let i=Ei(e);return i.length>0&&(n.fontFeatures=i),e.letterSpacing&&(n.letterSpacing=vs(e.letterSpacing)),e.lineHeight&&(n.lineHeight=_s(e.lineHeight)),Ts(n,e),e.fillPaints&&(n.fills=cn(e.fillPaints)),ws(n,e,t),n}function Ds(e,t){let n=new Map;for(let r of e){let e=r.styleID;if(e===void 0||e===0)continue;let i=Es(r,t);Object.keys(i).length>0&&n.set(e,i)}return n}function Os(e,t){let n=[],r=e[0],i=0;for(let a=1;a<=e.length;a++)if(a===e.length||e[a]!==r){let o=t.get(r);o&&n.push({start:i,length:a-i,style:o}),a<e.length&&(r=e[a],i=a)}return n}function ks(e,t,n,r){for(let e of n.values())e.hyperlink??=r;return n.set(0,{hyperlink:r}),Array.from({length:t},(t,n)=>e[n]??0)}function As(e){let t=e.textData,n=Ss(e.hyperlink),r=t?.characters.length??0,i=Ds(t?.styleOverrideTable??[],e),a=n?ks(t?.characterStyleIDs??[],r,i,n):t?.characterStyleIDs??[];return a.length===0||i.size===0?[]:Os(a,i)}var js={NONE:`PLAIN`,ORDERED:`ORDERED_LIST`,UNORDERED:`UNORDERED_LIST`,CHECKLIST:`CHECKLIST`};function Ms(e){return e.lineType===`ORDERED_LIST`?`ORDERED`:e.lineType===`UNORDERED_LIST`?`UNORDERED`:e.lineType===`CHECKLIST`?`CHECKLIST`:`NONE`}function Ns(e,t=[]){if(!e)return[];let n=new Map(t.map(e=>[e.styleID,e])),r=e.map(e=>{let t=Ms(e),r={listType:t,indentation:e.indentationLevel??0,...t===`CHECKLIST`&&e.isLineChecked?{checked:!0}:{}};r.listType!==`NONE`&&(r=ne(r,r.indentation));let i=e.styleId?n.get(e.styleId):void 0;for(let e of ie){let t=i?.[e];t!==void 0&&(r=se(r,e,t))}return r});return w(r,r.length)}function Ps(e,t=1){let n=new Set($t(e.text,e.textParagraphs).filter(e=>e.startsList).map(e=>e.paragraph)),r=[],i=new Map,a=e=>{let n={};for(let t of ie){let r=e[t];r!==void 0&&(n[t]=r)}if(Je(n))return 0;let a=JSON.stringify(n),o=i.get(a);return o===void 0&&(o=t+r.length,i.set(a,o),r.push({styleID:o,...n})),o};return{lines:re(e.text).map((t,r)=>{let i=C(e.textParagraphs,r);return{lineType:js[i.listType],styleId:a(i),indentationLevel:i.indentation,sourceDirectionality:`AUTO`,listStartOffset:0,isFirstLineOfList:n.has(r),...i.listType===`CHECKLIST`?{isLineChecked:i.checked===!0}:{}}}),overrides:r}}function Fs(e,t){return Ls(e,t).network}function Is(e){if(!e?.fillPaints)return{};let t=cn(e.fillPaints),n=ls(e.styleIdForFill);return n?{fills:t,fillStyleId:n}:{fills:t}}function Ls(e,t){let n=new DataView(e.buffer,e.byteOffset,e.byteLength),r=0,i=n.getUint32(r,!0);r+=4;let a=n.getUint32(r,!0);r+=4;let o=n.getUint32(r,!0);r+=4;let s=new Map;for(let e of t??[])s.set(e.styleID,e);let c=[];for(let e=0;e<i;e++){let e=n.getUint32(r,!0);r+=4;let t=n.getFloat32(r,!0);r+=4;let i=n.getFloat32(r,!0);r+=4;let a=s.get(e),o={x:t,y:i,handleMirroring:a?.handleMirroring??`NONE`};a?.strokeCap&&(o.strokeCap=a.strokeCap),a?.strokeJoin&&(o.strokeJoin=a.strokeJoin),a?.cornerRadius!==void 0&&(o.cornerRadius=a.cornerRadius),c.push(o)}let l=[],u=[];for(let e=0;e<a;e++){u.push(n.getUint32(r,!0)),r+=4;let e=n.getUint32(r,!0);r+=4;let t=n.getFloat32(r,!0);r+=4;let i=n.getFloat32(r,!0);r+=4;let a=n.getUint32(r,!0);r+=4;let o=n.getFloat32(r,!0);r+=4;let s=n.getFloat32(r,!0);r+=4,l.push({start:e,end:a,tangentStart:{x:t,y:i},tangentEnd:{x:o,y:s}})}let d=[];for(let e=0;e<o;e++){let e=n.getUint32(r,!0),t=(e&1)==1?`NONZERO`:`EVENODD`,i=s.get(e>>>1);r+=4;let a=n.getUint32(r,!0);r+=4;let o=[];for(let e=0;e<a;e++){let e=n.getUint32(r,!0);r+=4;let t=[];for(let i=0;i<e;i++)t.push(n.getUint32(r,!0)),r+=4;o.push(t)}d.push({windingRule:t,loops:o,...Is(i)})}return{network:{vertices:c,segments:l,regions:d},segmentStyles:u}}function Rs(e){return[e.handleMirroring??`NONE`,e.strokeCap??``,e.strokeJoin??``,e.cornerRadius??``].join(`|`)}function zs(e,t){let n=new Map,r=[],i=1;for(let t of e.vertices){let e=t.handleMirroring??`NONE`;if(e===`NONE`&&!t.strokeCap&&!t.strokeJoin&&t.cornerRadius===void 0)continue;let a=Rs(t);if(n.has(a))continue;n.set(a,i);let o={styleID:i};e!==`NONE`&&(o.handleMirroring=e),t.strokeCap&&(o.strokeCap=t.strokeCap),t.strokeJoin&&(o.strokeJoin=t.strokeJoin),t.cornerRadius!==void 0&&(o.cornerRadius=t.cornerRadius),r.push(o),i++}return{table:r,styleToId:n,regionStyleIds:e.regions.map(e=>{if(!e.fills)return 0;let n={styleID:i,fillPaints:e.fills.map(an)};return e.fillStyleId&&t&&(n.styleIdForFill=t(e.fillStyleId)),r.push(n),i++})}}function Bs(e,t,n){let r=0;for(let t of e.regions){r+=8;for(let e of t.loops)r+=4+e.length*4}let i=new ArrayBuffer(12+e.vertices.length*12+e.segments.length*28+r),a=new DataView(i),o=0;a.setUint32(o,e.vertices.length,!0),o+=4,a.setUint32(o,e.segments.length,!0),o+=4,a.setUint32(o,e.regions.length,!0),o+=4;for(let n of e.vertices)a.setUint32(o,t?.get(Rs(n))??0,!0),o+=4,a.setFloat32(o,n.x,!0),o+=4,a.setFloat32(o,n.y,!0),o+=4;for(let t of e.segments)a.setUint32(o,0,!0),o+=4,a.setUint32(o,t.start,!0),o+=4,a.setFloat32(o,t.tangentStart.x,!0),o+=4,a.setFloat32(o,t.tangentStart.y,!0),o+=4,a.setUint32(o,t.end,!0),o+=4,a.setFloat32(o,t.tangentEnd.x,!0),o+=4,a.setFloat32(o,t.tangentEnd.y,!0),o+=4;for(let[t,r]of e.regions.entries()){let e=n?.[t]??0;a.setUint32(o,e<<1|(r.windingRule===`EVENODD`?0:1),!0),o+=4,a.setUint32(o,r.loops.length,!0),o+=4;for(let e of r.loops){a.setUint32(o,e.length,!0),o+=4;for(let t of e)a.setUint32(o,t,!0),o+=4}}return new Uint8Array(i)}var Vs=33554431;function Hs(e){let{segmentStyles:t}=Ls(e),n=t.findIndex(e=>(e&Vs)===Vs);return Math.max(n,0)}function Us(e){return e===`EVENODD`?`ODD`:`NONZERO`}function Ws(e){return e===`ODD`||e===`EVENODD`?`EVENODD`:`NONZERO`}function Gs(e,t){let n=t?.regions??[];return e.length===n.length?e.map((e,t)=>({...e,windingRule:n[t].windingRule})):e.length===1&&n.length>0&&n.every(e=>e.windingRule===n[0].windingRule)?[{...e[0],windingRule:n[0].windingRule}]:e}function Ks(e,t){let n=e.vectorData;if(n?.vectorNetworkBlob===void 0)return null;let r=n.vectorNetworkBlob;if(r<0||r>=t.length)return null;try{let i=Fs(t[r],n.styleOverrideTable),a=n.normalizedSize,o=e.size?.x??0,s=e.size?.y??0,c=a&&a.x>0&&o>0?o/a.x:1,l=a&&a.y>0&&s>0?s/a.y:1;if(c!==1||l!==1){for(let e of i.vertices)e.x*=c,e.y*=l;for(let e of i.segments)e.tangentStart={x:e.tangentStart.x*c,y:e.tangentStart.y*l},e.tangentEnd={x:e.tangentEnd.x*c,y:e.tangentEnd.y*l}}return i}catch{return null}}function qs(e,t){if(!e||e.length===0)return[];let n=[];for(let r of e){if(r.commandsBlob===void 0||r.commandsBlob<0||r.commandsBlob>=t.length)continue;let e=t[r.commandsBlob];e.length!==0&&n.push({windingRule:Ws(r.windingRule),commandsBlob:e})}return n}function Js(e){let t={},n=e.variableModeBySetMap;for(let e of n?.entries??[]){let n=e.variableSetID?.guid,r=e.variableModeID;!n||!r||(t[L(n)]=L(r))}return t}var Ys={DOCUMENT:`DOCUMENT`,VARIABLE:`VARIABLE`,CANVAS:`CANVAS`,FRAME:`FRAME`,RECTANGLE:`RECTANGLE`,ROUNDED_RECTANGLE:`ROUNDED_RECTANGLE`,ELLIPSE:`ELLIPSE`,TEXT:`TEXT`,LINE:`LINE`,STAR:`STAR`,REGULAR_POLYGON:`POLYGON`,VECTOR:`VECTOR`,BOOLEAN_OPERATION:`BOOLEAN_OPERATION`,GROUP:`GROUP`,SECTION:`SECTION`,COMPONENT:`COMPONENT`,COMPONENT_SET:`COMPONENT_SET`,INSTANCE:`INSTANCE`,SYMBOL:`COMPONENT`,CONNECTOR:`CONNECTOR`,SHAPE_WITH_TEXT:`SHAPE_WITH_TEXT`,STICKY:`STICKY`,SLIDE:`SLIDE`,SLIDE_ROW:`SLIDE_ROW`,SLIDE_GRID:`SLIDE_GRID`,CODE_COMPONENT:`CODE_COMPONENT`,TEXT_PATH:`TEXT`};function Xs(e){return e?Ys[e]??`RECTANGLE`:`RECTANGLE`}function Zs(e){if(e.type!==`BOOLEAN_OPERATION`)return;let t=e.booleanOperation;switch(t){case`SUBTRACT`:case`INTERSECT`:return t;case`EXCLUDE`:case`XOR`:return`EXCLUDE`;default:return`UNION`}}function Qs(e){switch(e){case`HORIZONTAL`:return`HORIZONTAL`;case`VERTICAL`:return`VERTICAL`;default:return`NONE`}}function $s(e){switch(e){case`RESIZE_TO_FIT`:case`RESIZE_TO_FIT_WITH_IMPLICIT_SIZE`:return`HUG`;default:return`FIXED`}}function ec(e){switch(e){case`CENTER`:return`CENTER`;case`MAX`:return`MAX`;case`SPACE_BETWEEN`:case`SPACE_EVENLY`:return`SPACE_BETWEEN`;default:return`MIN`}}function tc(e){switch(e){case`CENTER`:return`CENTER`;case`MAX`:return`MAX`;case`STRETCH`:return`STRETCH`;case`BASELINE`:return`BASELINE`;default:return`MIN`}}function nc(e){switch(e){case`MIN`:return`MIN`;case`CENTER`:return`CENTER`;case`MAX`:return`MAX`;case`STRETCH`:return`STRETCH`;case`BASELINE`:return`BASELINE`;default:return`AUTO`}}function rc(e){switch(e){case`CENTER`:return`CENTER`;case`MAX`:return`MAX`;case`STRETCH`:return`STRETCH`;case`SCALE`:return`SCALE`;default:return`MIN`}}function ic(e){return e?{startingAngle:e.startingAngle??0,endingAngle:e.endingAngle??2*Math.PI,innerRadius:e.innerRadius??0}:null}var ac=100;function oc(e){return e===void 0?ac:Number.isFinite(e)?e:0}function sc(e){return e!==void 0&&Number.isFinite(e)?e:0}function cc(e){return[e.m00,e.m01,e.m10,e.m11].every(Number.isFinite)}function lc(e){let t=oc(e.size?.x),n=oc(e.size?.y),r=e.transform,i=sc(r?.m02),a=sc(r?.m12),o=0,s=!1,c=Xs(e.type);if(r&&cc(r)&&c!==`DOCUMENT`&&c!==`VARIABLE`){let e=r;e.m00*e.m11-e.m01*e.m10<0&&(s=!0),o=Math.atan2(e.m10,s?e.m11:e.m00)*(180/Math.PI);let l=Tt({type:c,x:0,y:0,width:t,height:n,rotation:o,flipX:s,flipY:!1});i-=l[2],a-=l[5]}return{x:i,y:a,width:t,height:n,rotation:o,flipX:s,flipY:!1}}function uc(e){return{cornerRadius:e.cornerRadius??0,topLeftRadius:e.rectangleTopLeftCornerRadius??e.cornerRadius??0,topRightRadius:e.rectangleTopRightCornerRadius??e.cornerRadius??0,bottomRightRadius:e.rectangleBottomRightCornerRadius??e.cornerRadius??0,bottomLeftRadius:e.rectangleBottomLeftCornerRadius??e.cornerRadius??0,independentCorners:e.rectangleCornerRadiiIndependent??!1,cornerSmoothing:e.cornerSmoothing??0}}function dc(e){let t={};return e.count!==void 0&&(t.pointCount=ue(e.count,Ut.min,Ut.max)),e.starInnerScale!==void 0&&Number.isFinite(e.starInnerScale)&&(t.starInnerRadius=ue(e.starInnerScale,0,1)),t}function fc(e){if(!e.lineHeight||gs(e.lineHeight))return null;let t=e.derivedTextData?.baselines?.[0];return e.lineHeight.units===`PIXELS`&&t!==void 0&&Number.isFinite(t.lineHeight)&&t.lineHeight<e.lineHeight.value&&!pc(e,t.firstCharacter,t.endCharacter)?Me(t.lineHeight):_s(e.lineHeight)}function pc(e,t,n){let r=new Set((e.textData?.styleOverrideTable??[]).filter(e=>e.lineHeight).map(e=>e.styleID));return(e.textData?.characterStyleIDs??[]).slice(t,n).some(e=>e!==0&&r.has(e))}function mc(e){return{textDecoration:ms(e.textDecoration),textDecorationStyle:e.textDecorationStyle??`SOLID`,textDecorationThickness:e.textDecorationThickness?.value??null,textDecorationFills:cn(e.textDecorationFillPaints),textDecorationSkipInk:e.textDecorationSkipInk??!0,textUnderlineOffset:e.textUnderlineOffset?.value??null}}function hc(e){return{textParagraphs:Ns(e.textData?.lines,e.textData?.styleOverrideTable),listSpacing:e.listSpacing??0,paragraphSpacing:e.paragraphSpacing??0,paragraphIndent:e.paragraphIndent??0,hangingList:e.hangingList??!1}}function gc(e){return typeof e==`number`&&Number.isFinite(e)&&e>0?e:0}function _c(e){return e.type===`SHAPE_WITH_TEXT`?{shapeWithTextType:en(e.shapeWithTextType)?e.shapeWithTextType:`SQUARE`,shapeUserHeight:gc(e.shapeUserHeight),shapeTruncates:e.shapeTruncates===!0}:{}}function vc(e,t){let n=e.fontName?ps(e,e.fontName):{fontWeight:400,italic:!1};return{text:e.textData?.characters??``,fontSize:e.fontSize??14,fontFamily:e.fontName?.family??`Inter`,fontWeight:n.fontWeight,italic:n.italic,fontStyle:e.fontName?.style||null,textAlignHorizontal:e.textAlignHorizontal??`LEFT`,textAlignVertical:e.textAlignVertical??`TOP`,textAutoResize:Dc(e),textCase:e.textCase??`ORIGINAL`,...mc(e),leadingTrim:e.leadingTrim??`NONE`,lineHeight:fc(e),letterSpacing:vs(e.letterSpacing),maxLines:e.maxLines??null,...hc(e),styleRuns:As(e),fontVariations:ji(e),opticalSizeFromFontSize:e.detachOpticalSizeFromFontSize!==!0,fontFeatures:Ei(e),textTruncation:e.textTruncation===`ENDING`?`ENDING`:`DISABLED`,textDirection:G(e,T.textDirection)??`AUTO`,...yc(e,t)}}function yc(e,t){let n=e.derivedTextData?.layoutSize;return{derivedLayout:n?{width:n.x,height:n.y}:null,derivedTextHeight:bc(e)?null:xc(e),derivedTextGlyphs:Tr(e.derivedTextData,t,e.textData?.characters??``)}}function bc(e){return e.textAutoResize===`HEIGHT`||e.textAutoResize===`WIDTH_AND_HEIGHT`}function xc(e){let t=e.derivedTextData?.baselines??[];if(t.length===0)return null;let n=t.map(e=>e.lineY??e.position.y-e.lineAscent);return p(t.map((e,t)=>n[t]+e.lineHeight))-f(n)}function Sc(e){let t=e.stackPadding??0;return{paddingTop:e.stackVerticalPadding??t,paddingBottom:e.stackPaddingBottom??t,paddingLeft:e.stackHorizontalPadding??t,paddingRight:e.stackPaddingRight??t}}function Cc(e,t,n,r){let i=n===`HUG`||r===`HUG`,a=(e.fillPaints?.some(e=>e.visible!==!1)??!1)||(e.strokePaints?.some(e=>e.visible!==!1)??!1);if(t===`NONE`||!i||!a)return;let{x:o,y:s,width:c,height:l}=lc(e);return{x:o,y:s,width:c,height:l}}function wc(e,t){let n=e?.value?.[t];return typeof n==`number`&&Number.isFinite(n)&&n>0?n:null}function Tc(e,t){let n=e?.value?.[t];return typeof n==`number`&&Number.isFinite(n)&&n>=0?n:null}function Ec(e){let t=e.targetAspectRatio?.value;return!t||!Number.isFinite(t.x)||!Number.isFinite(t.y)?null:{x:t.x,y:t.y}}function Dc(e){return e.textAutoResize??`NONE`}function Oc(e){let t=Xs(e.type);return t===`DOCUMENT`||t===`VARIABLE`||Rc(e)?null:St({type:t,targetAspectRatio:Ec(e),textAutoResize:Dc(e)})}function kc(e){let t=Qs(e.stackMode),n=e.stackPrimarySizing===void 0&&(t===`HORIZONTAL`||t===`VERTICAL`)?`HUG`:$s(e.stackPrimarySizing),r=$s(e.stackCounterSizing),i=Cc(e,t,n,r);return{layoutMode:t,itemSpacing:e.stackSpacing??0,...Sc(e),primaryAxisSizing:n,counterAxisSizing:r,primaryAxisAlign:ec(e.stackPrimaryAlignItems??e.stackJustify),counterAxisAlign:tc(e.stackCounterAlignItems??e.stackCounterAlign),layoutWrap:e.stackWrap===`WRAP`?`WRAP`:`NO_WRAP`,counterAxisSpacing:Number.isNaN(e.stackCounterSpacing)?null:e.stackCounterSpacing??0,layoutPositioning:e.stackPositioning===`ABSOLUTE`?`ABSOLUTE`:`AUTO`,layoutGrow:e.stackChildPrimaryGrow??0,layoutAlignSelf:nc(e.stackChildAlignSelf),counterAxisAlignContent:e.stackCounterAlignContent===`SPACE_BETWEEN`?`SPACE_BETWEEN`:`AUTO`,itemReverseZIndex:e.stackReverseZIndex??!1,strokesIncludedInLayout:e.strokesIncludedInLayout??!1,layoutDirection:G(e,T.layoutDirection)??`AUTO`,...i?{derivedLayout:i}:{}}}function Ac(e){return e.strokeCap??`NONE`}function jc(e,t){return e.strokeJoin??t?.vertices.find(e=>e.strokeJoin)?.strokeJoin??`MITER`}function Mc(e){return e===`FILL`||e===`TEXT`||e===`EFFECT`||e===`GRID`?e:null}function Nc(e){return Array.isArray(e)?structuredClone(e).filter(Zt).map(e=>({...e,color:e.color??{...n}})):[]}function Pc(e,t){if(e.type!==`TEXT_PATH`)return null;let n=e.vectorData,r=n?.vectorNetworkBlob,i=n?.normalizedSize;if(typeof r!=`number`||!i||i.x<=0||i.y<=0)return null;let a=t[r],o=e.textPathStart;try{return{network:Fs(a,n.styleOverrideTable),normalizedSize:{x:i.x,y:i.y},tValue:o?.tValue??0,forward:o?.forward??!0,startSegment:Hs(a)}}catch{return null}}function Fc(e,t){let n=Ks(e,t),r=Ac(e),i=jc(e,n);return{vectorNetwork:n,fillGeometry:Gs(qs(e.fillGeometry,t),n),strokeGeometry:qs(e.strokeGeometry,t),arcData:ic(e.arcData),strokeCap:r,strokeJoin:i,dashPattern:e.dashPattern??[],borderTopWeight:e.borderTopWeight??0,borderRightWeight:e.borderRightWeight??0,borderBottomWeight:e.borderBottomWeight??0,borderLeftWeight:e.borderLeftWeight??0,independentStrokeWeights:e.borderStrokeWeightsIndependent??!1,strokeMiterLimit:e.miterLimit??4}}function Ic(e){let t=Xs(e.type);return t===`FRAME`&&rl(e)||G(e,T.nodeType)===`COMPONENT_SET`?`COMPONENT_SET`:t===`FRAME`&&G(e,T.nodeType)===`SPEC`?`SPEC`:Lc(e)?`GROUP`:t}function Lc(e){return Xs(e.type)===`FRAME`&&e.resizeToFit===!0&&(e.stackMode===void 0||e.stackMode===`NONE`)}function Rc(e){return Xs(e.type)===`GROUP`||Lc(e)}var zc=new Set([`stackCounterSpacing`]);function Bc(e){let t=(e,t)=>typeof e==`number`&&!Number.isFinite(e)&&!(Number.isNaN(e)&&zc.has(t)),n=e;return Object.keys(n).some(e=>t(n[e],e))?Le(e,t):e}function Vc(e){return(e.ancestorPathBeforeDeletion??[]).map(L)}function Hc(e,t,n=`source`){let r=Bc(e),i=Ic(r),a=Fc(r,t),o=Pc(r,t),s={nodeType:i,name:r.name??i,source:n===`source`?ol(r,t):al(r),...lc(r),opacity:r.opacity??1,visible:r.visible??!0,locked:r.locked??!1,internalOnly:r.internalOnly===!0||Mc(r.styleType)!==null,deletedFrom:Vc(r),blendMode:r.blendMode??`PASS_THROUGH`,booleanOperation:Zs(r),fills:cn(r.fillPaints),strokes:on(r.strokePaints,r.strokeWeight,r.strokeAlign,a.strokeCap,a.strokeJoin,r.dashPattern??[]),strokeWeight:r.strokeWeight??1,strokeAlign:dn(r.strokeAlign),effects:pn(r.effects),layoutGrids:Nc(r.layoutGrids),guides:yr(r.guides),fillStyleId:ls(r.styleIdForFill),strokeStyleId:ls(r.styleIdForStrokeFill),textStyleId:ls(r.styleIdForText),effectStyleId:ls(r.styleIdForEffect),gridStyleId:ls(r.styleIdForGrid),sharedStyleType:Mc(r.styleType),...uc(r),...dc(r),...vc(r,t),..._c(r),horizontalConstraint:rc(r.horizontalConstraint),verticalConstraint:rc(r.verticalConstraint),...kc(r),...a,minWidth:wc(r.minSize,`x`),maxWidth:Tc(r.maxSize,`x`),minHeight:wc(r.minSize,`y`),maxHeight:Tc(r.maxSize,`y`),targetAspectRatio:Ec(r),isMask:r.mask??!1,maskType:r.maskType===`OUTLINE`?`VECTOR`:r.maskType??`ALPHA`,maskIsOutline:r.maskIsOutline??!1,expanded:!0,autoRename:r.autoRename??!0,boundVariables:Ia(r),variableAssignmentScales:Nn(),variableBindingScales:wn(r),variableModes:Js(r),exportSettings:Ra(r),status:Zo(r),slide:Ko(r),timeline:Sa(r),pluginData:Wa(r),librarySource:Ga(r),libraryLayerId:Ka(r),pluginRelaunchData:Ja(r),clipsContent:r.frameMaskDisabled===!1&&r.resizeToFit!==!0,componentId:dl(r),componentPropertyDefinitions:i===`INSTANCE`?[]:Kc(r),componentPropertyReferences:qc(r),componentPropertyAssignments:Yc(r),componentPropertyValues:Zc(r),...nl(r)};Ea(s,o);let c=Fa(r);return c&&s.textPathBox&&(s.textPathBox={x:c.x+s.textPathBox.x,y:c.y+s.textPathBox.y,width:c.width,height:c.height}),s}var Uc={VARIANT:`VARIANT`,TEXT:`TEXT`,BOOL:`BOOLEAN`,BOOLEAN:`BOOLEAN`,INSTANCE_SWAP:`INSTANCE_SWAP`,SLOT:`SLOT`};function Wc(e){if(!e||typeof e!=`object`)return``;let t=e;return typeof t.boolValue==`boolean`?String(t.boolValue):typeof t.textValue==`string`?t.textValue:t.textValue&&typeof t.textValue==`object`?t.textValue.characters??``:t.guidValue?L(t.guidValue):``}function Gc(e){let t={allowPreferredValuesOnly:e.allowPreferredValuesOnly??!1,displayEmptyByDefault:e.displayByDefault??!1,stretchChildOnInsert:e.stretchChildOnInsert??!1};return e.minChildren!==void 0&&(t.minChildren=e.minChildren),e.maxChildren!==void 0&&(t.maxChildren=e.maxChildren),t}function Kc(e){let t=e.componentPropDefs;if(!t?.length)return[];let n=[];for(let r of t){if(!r.id||!r.name)continue;let t=Uc[r.type??``]??`VARIANT`,i=e.stateGroupPropertyValueOrders?.find(e=>e.property===r.name)?.values,a={id:L(r.id),name:r.name,type:t,defaultValue:Wc(r.initialValue),variantOptions:t===`VARIANT`?r.preferredValues?.stringValues??i:void 0,preferredValues:t===`INSTANCE_SWAP`||t===`SLOT`?r.preferredValues?.instanceSwapValues?.map(e=>e.key).filter(e=>e!==void 0):void 0};r.description&&(a.description=r.description),t===`SLOT`&&r.slotPropConfig&&(a.slotSettings=Gc(r.slotPropConfig)),n.push(a)}return n}function qc(e){let t=e.componentPropRefs;if(!t?.length)return[];let n={0:`VISIBLE`,1:`TEXT`,2:`INSTANCE_SWAP`,4:`SLOT_CONTENT`,VISIBLE:`VISIBLE`,TEXT_DATA:`TEXT`,OVERRIDDEN_SYMBOL_ID:`INSTANCE_SWAP`,SLOT_CONTENT_ID:`SLOT_CONTENT`};return t.flatMap(e=>{let t=n[String(e.componentPropNodeField)];return e.defID&&t&&!e.isDeleted?[{propertyId:L(e.defID),field:t}]:[]})}function Jc(e){if(e.value&&(e.value.boolValue!==void 0||e.value.textValue!==void 0||e.value.guidValue!==void 0))return Wc(e.value);let t=e.varValue?.value;return t?.symbolIdValue?.guid?L(t.symbolIdValue.guid):t?.boolValue===void 0?t?.textValue===void 0?t?.textDataValue?.characters??``:t.textValue:String(t.boolValue)}function Yc(e){let t=e.componentPropAssignments;return t?.length?Object.fromEntries(t.flatMap(e=>e.defID?[[L(e.defID),Jc(e)]]:[])):{}}function Xc(e){let t=e.variantPropSpecs;return t?.length?t.filter(e=>!!e.propDefId).map(e=>({propDefId:L(e.propDefId),value:e.value??``})):[]}function Zc(e){let t=Xc(e),n=new Map(Kc(e).map(e=>[e.id,e.name]));if(t.length>0&&n.size>0){let e={};for(let r of t)e[n.get(r.propDefId)??r.propDefId]=r.value;return e}let r=e.name;return r?.includes(`=`)?xr(r):{}}function Qc(e){if(!e||typeof e!=`object`)return null;let t=e;if(typeof t.sessionID!=`number`||typeof t.localID!=`number`)return null;let n={sessionID:t.sessionID,localID:t.localID};return rn(n)?null:L(n)}function $c(e){return typeof e==`string`?e:null}function el(e){return typeof e==`string`?e:``}function tl(e){return typeof e==`boolean`&&e}function nl(e){let t=e.symbolLinks??[];return{componentKey:$c(e.componentKey),sourceLibraryKey:$c(e.sourceLibraryKey),publishId:Qc(e.publishID),overrideKey:Qc(e.overrideKey),sharedSymbolVersion:$c(e.sharedSymbolVersion),publishedVersion:$c(e.publishedVersion),isPublishable:tl(e.isPublishable),isSymbolPublishable:tl(e.isSymbolPublishable),isExposedInstance:tl(e.propsAreBubbled),symbolDescription:el(e.symbolDescription),symbolLinks:t.filter(e=>typeof e.uri==`string`).map(e=>({uri:e.uri,displayName:e.displayName,displayText:e.displayText})),variantPropSpecs:Xc(e)}}function rl(e){return Xs(e.type)===`COMPONENT_SET`||!!e.componentPropDefs?.some(e=>e.type===`VARIANT`)||G(e,T.nodeType)===`COMPONENT_SET`}function il(e){return{stackMode:e.stackMode,stackSpacing:e.stackSpacing,stackPadding:e.stackPadding,stackPaddingRight:e.stackPaddingRight,stackPaddingBottom:e.stackPaddingBottom,stackCounterAlign:e.stackCounterAlign,stackJustify:e.stackJustify,stackCounterAlignItems:e.stackCounterAlignItems,stackPrimaryAlignItems:e.stackPrimaryAlignItems,stackPrimarySizing:e.stackPrimarySizing,stackCounterSizing:e.stackCounterSizing,stackVerticalPadding:e.stackVerticalPadding,stackHorizontalPadding:e.stackHorizontalPadding,stackWrap:e.stackWrap,stackPositioning:e.stackPositioning,stackChildPrimaryGrow:e.stackChildPrimaryGrow,stackChildAlignSelf:e.stackChildAlignSelf,stackCounterSpacing:e.stackCounterSpacing,bordersTakeSpace:e.bordersTakeSpace,stackReverseZIndex:e.stackReverseZIndex}}function al(e){let t=Te();return t.fig.layout=il(e),t}function ol(e,t){return{format:`fig`,id:e.guid?L(e.guid):null,orderKey:e.parentIndex?.position??null,editedFields:[],fig:{...ll(e,t),...ul(e,t),hiddenSlotAssignments:[],layout:il(e)}}}function sl(e,t){if(e instanceof Uint8Array)return e;if(Array.isArray(e))return e.map(e=>sl(e,t));if(!e||typeof e!=`object`)return e;let n={};for(let[r,i]of Object.entries(e))if(lr(r)&&typeof i==`number`){let e=t[i];e==null?n[r]=i:n[r]={__openPencilFigmaBlob:e instanceof Uint8Array?e:new Uint8Array(Object.values(e))}}else n[r]=sl(i,t);return n}var cl=`styleIdForFill.styleIdForStrokeFill.styleIdForText.styleIdForEffect.styleIdForGrid.styleType.componentPropAssignments.backgroundPaints.layoutGrids.exportSettings.componentPropDefs.componentPropRefs.variantPropSpecs.stateGroupPropertyValueOrders.isStateGroup.version.sourceLibraryKey.userFacingVersion.description.key.sortPosition.detachedSymbolId.documentColorProfile.variableConsumptionMap.variableModeBySetMap.parameterConsumptionMap.editInfo.backgroundColor.blendMode.pageType.isPageDivider.guides.handoffStatusMap.annotationCategories.miterLimit.mask.maskType.maskIsOutline.strokeWeight.strokeJoin.borderStrokeWeightsIndependent.borderTopWeight.borderRightWeight.borderBottomWeight.borderLeftWeight.minSize.maxSize.gridRows.gridColumns.gridRowAnchor.gridColumnAnchor.gridColumnsSizing.gridRowsSizing.gridChildVerticalAlign.gridChildHorizontalAlign.textAutoResize.textAlignHorizontal.textAlignVertical.textData.lineHeight.fontName.fontSize.letterSpacing.textTracking.fontVersion.emojiImageSet.textUserLayoutVersion.textExplicitLayoutVersion.fontVariations.detachOpticalSizeFromFontSize.fontVariantCommonLigatures.fontVariantContextualLigatures.toggledOnOTFeatures.toggledOffOTFeatures.leadingTrim.textDecorationFillPaints.textUnderlineOffset.textDecorationThickness.textDecorationStyle.semanticWeight.semanticItalic.maxLines.textPathStart.derivedTextData.fillPaints.strokePaints.effects.sectionStatusInfo.prototypeStartNodeID.prototypeInteractions.transitionInfo.codeSyntax.lockMode.slideThemeMap.objectAnimations.animationPresets.slideSpeakerNotes.codeObjectType.customToolArtifactRef.isSoftDeleted.brushType.scatterStrokeSettings.vectorOperationVersion.vectorData.fillGeometry.strokeGeometry`.split(`.`);function ll(e,t){let n={};for(let r of cl){let i=e[r];i!==void 0&&(n[r]=sl(i,t))}return{rawSize:e.size?{...e.size}:null,rawTransform:e.transform?{...e.transform}:null,rawNodeFields:n}}function ul(e,t){let n=e.symbolData;return{symbolOverrides:sl(n?.symbolOverrides??[],t),componentPropAssignments:sl(e.componentPropAssignments??[],t),derivedSymbolData:sl(e.derivedSymbolData??[],t),derivedSymbolDataLayoutVersion:typeof e.derivedSymbolDataLayoutVersion==`number`?e.derivedSymbolDataLayoutVersion:null,uniformScaleFactor:typeof n?.uniformScaleFactor==`number`?n.uniformScaleFactor:null}}function dl(e){let t=e.symbolData;return t?.symbolID?L(t.symbolID):null}function fl(e){let t=Ai(e.axis);return t===void 0?{axisName:e.axis,value:e.value}:{axisTag:t,axisName:e.axis,value:e.value}}function pl(e,t,n){t.textDecoration&&(e.textDecoration=t.textDecoration),t.textDecorationStyle&&(e.textDecorationStyle=t.textDecorationStyle),t.textDecorationThickness!=null&&(e.textDecorationThickness={value:t.textDecorationThickness,units:`PIXELS`}),t.textDecorationSkipInk!==void 0&&(e.textDecorationSkipInk=t.textDecorationSkipInk),t.textUnderlineOffset!=null&&(e.textUnderlineOffset={value:t.textUnderlineOffset,units:`PIXELS`}),t.textDecorationFills&&t.textDecorationFills.length>0&&(e.textDecorationFillPaints=t.textDecorationFills.map(n))}function ml(e,t,n,r,i){let a={styleID:e};return a.fontName={family:o(t.fontFamily??n.fontFamily),style:fs(n,t,i),postscript:``},t.fontSize!==void 0&&(a.fontSize=t.fontSize),t.fontVariations&&t.fontVariations.length>0&&(a.fontVariations=t.fontVariations.map(fl)),t.opticalSizeFromFontSize!==void 0&&(a.detachOpticalSizeFromFontSize=!t.opticalSizeFromFontSize),t.fontFeatures&&t.fontFeatures.length>0&&Oi(a,t.fontFeatures),t.letterSpacing!==void 0&&(a.letterSpacing=bs(t.letterSpacing)),t.lineHeight!==void 0&&(a.lineHeight=ys(t.lineHeight)),pl(a,t,r),t.textCase&&(a.textCase=t.textCase),t.fills&&(a.fillPaints=t.fills.map(r)),a}function hl(e){let t=Array.from({length:e.text.length}).fill(0),n=new Map,r=1;for(let i of e.styleRuns){let e=JSON.stringify(i.style),a=n.get(e);a||(a={id:r++,style:i.style},n.set(e,a));for(let e=i.start;e<i.start+i.length&&e<t.length;e++)t[e]=a.id}return{charIds:t,styleMap:n}}function gl(e){return[...hl(e).styleMap.values()]}function _l(e){return hl(e).charIds}function vl(e,t,n=us){let{charIds:r,styleMap:i}=hl(e),a=[...i.values()].map(({id:r,style:i})=>ml(r,i,e,t,n)),o=Ps(e,i.size+1),s=[...a,...o.overrides],c={characters:e.text,lines:o.lines};return e.styleRuns.length>0&&(c.characterStyleIDs=r),s.length>0&&(c.styleOverrideTable=s),c}function yl(e,t){let n=t?.get(e);return n?L(n):/^\d+:\d+$/.test(e)?L(hn(e)):e}function bl(e,t){return Object.fromEntries(Object.entries(e).flatMap(([e,n])=>n&&!Rn(e)&&!e.startsWith(`fills/`)?[[e,yl(n,t)]]:[]))}function xl(e,t,n,r){let i=t=>e.nodeIdToGuid?.get(t)??hn(t),a=r.hyperlink;a&&(n.hyperlink=a.type===`URL`?{url:a.value}:{guid:i(a.value)}),r.textStyleId!==void 0&&(n.styleIdForText=r.textStyleId?$a(e,r.textStyleId):{guid:{...R}}),r.fillStyleId!==void 0&&(n.styleIdForFill=r.fillStyleId?$a(e,r.fillStyleId):{guid:{...R}});let o=Wn(t,r.boundVariables??{},e.graph,e.varIdToGuid);o.length>0&&(n.parameterConsumptionMap={entries:o}),n.fillPaints&&=n.fillPaints.map((t,n)=>so(e,t,r.boundVariables?.[`fills/${n}/color`]))}function Sl(e,t,n){let r=n.styleOverrideTable;if(!r)return;let i=new Map(gl(t).map(({id:e,style:t})=>[e,t])),a={};for(let n of r){let r=i.get(n.styleID);if(!r)continue;xl(e,t,n,r);let o=bl(r.boundVariables??{},e.varIdToGuid);Je(o)||(a[String(n.styleID)]=o)}t.pluginData=We(t.pluginData,T.textRunBindings,Je(a)?void 0:a)}function Cl(e,t,n){e.serializeTextProps(t,n,e.graph,e.fontDigestMap,e.blobs),n.textData&&Sl(e,t,n.textData)}var wl=4e7;function K(e){return{guids:[{sessionID:wl,localID:e}]}}function Tl(e){let t=e.guidPath?.guids;if(!(t?.length!==1||t[0].sessionID!==4e7))return t[0].localID}function El(e){let t=new Map;for(let n of e?.overrides??[]){let e=Tl(n);e!==void 0&&t.set(e,n)}return t}function Dl(e){return El(e.nodeGenerationData)}function Ol(e){return El(e.derivedImmutableFrameData)}function kl(e,t,n){let{guidPath:r,...i}=vn(t??{}),a={...i,type:e};return n?.size&&(a.size=vn(n.size)),n?.transform&&(a.transform=vn(n.transform)),n?.vectorData&&(a.vectorData=vn(n.vectorData)),n?.derivedTextData&&(a.derivedTextData=vn(n.derivedTextData)),a}function Al(e){return{size:{x:e.width,y:e.height},transform:{m00:1,m01:0,m02:e.x,m10:0,m11:1,m12:e.y}}}function jl(e,t,n){let r={};Cl(e,n,r);let{derivedTextData:i,...a}=r,o={...a,guidPath:K(t),visible:n.visible,fillPaints:co(e,n)},s={guidPath:K(t),...Al(n)};return i&&(s.derivedTextData=i),{entry:o,derived:s}}function Ml(e,t){return e.text===``||(t.derivedTextData?.glyphs?.length??0)>0}var Nl={line:0,label:1,labelBackground:2},Pl=[`guid`,`parentIndex`,`phase`,`type`,`name`,`visible`,`opacity`,`blendMode`,`locked`,`size`,`transform`,`autoRename`,`frameMaskDisabled`,`exportSettings`,`pluginData`,`pluginRelaunchData`];function Fl(e,t){return Array.isArray(e)?e.map(({position:e,axis:n})=>({position:{x:(e?.x??0)-t.x,y:(e?.y??0)-t.y},direction:n?.x?`HORIZONTAL`:`VERTICAL`})):[]}function Il(e,t){let n=Fl(e,t),r=n.at(0),i=n.at(1);return r&&i?[r.position,i.position]:null}function Ll(e,t){return e.map(({position:e,direction:n})=>({position:{x:e.x+t.x,y:e.y+t.y},axis:n===`HORIZONTAL`?{x:1,y:0}:{x:0,y:1}}))}var Rl=new Set([`MIDDLE_TO_START`,`MIDDLE_TO_END`]),zl=new Set([`NONE`,`ABOVE`,`BELOW`]);function Bl(e){if(!e||typeof e!=`object`)return null;let{section:t,offset:n,offAxisOffset:r}=e;return!t||!Rl.has(t)||typeof n!=`number`?null:{section:t,offset:n,offAxis:r&&zl.has(r)?r:`NONE`}}var Vl=new Set([`NONE`,`AUTO`,`AUTO_HORIZONTAL`,`TOP`,`RIGHT`,`BOTTOM`,`LEFT`,`CENTER`,`EDGE`,`ABSOLUTE`]),Hl=new Set([`NONE`,`ROUND`,`SQUARE`,`ARROW_LINES`,`ARROW_EQUILATERAL`,`TRIANGLE_FILLED`,`DIAMOND_FILLED`,`CIRCLE_FILLED`]),Ul=new Set([`ELBOWED`,`STRAIGHT`,`CURVED`]);function Wl(e){return e&&Vl.has(e)?e:`NONE`}function Gl(e,t){return typeof e==`string`&&Hl.has(e)?e:t}function Kl(e){let t=e??{},n=t.endpointNodeID;return{sourceId:n&&!rn(n)?L(n):null,magnet:Wl(t.magnet),position:{x:t.position?.x??0,y:t.position?.y??0}}}function ql(e,t,n){let r=e.sourceId===null?null:n(e.sourceId)??null;return r||e.sourceId===null?{nodeId:r,magnet:e.magnet,position:e.position}:{nodeId:null,magnet:`NONE`,position:t??e.position}}function Jl(e,t,n,r){let i=y(e,t);e.updateNode(t.id,{connectorStart:ql(Kl(n.connectorStart),i?.start,r),connectorEnd:ql(Kl(n.connectorEnd),i?.end,r)})}function Yl(e,t,n,r){let{nodeType:i,name:a,...o}=Hc(kl(e,t,n),r,`occurrence`);return o}function Xl(e,t,n,r){let i=Dl(n),a=Ol(n),{line:o,label:s,labelBackground:c}=Nl,l=n.connectorLineStyle;e.updateNode(t.id,{fills:[],strokes:[],connectorLineType:typeof l==`string`&&Ul.has(l)?l:`ELBOWED`,connectorStartCap:Gl(n.connectorStartCap,`ROUND`),connectorEndCap:Gl(n.connectorEndCap,`ARROW_LINES`),connectorControlPoints:Fl(n.connectorControlPoints,t),connectorCurveHandles:Il(n.connectorBezierControlPoints,t),connectorLabelPosition:Bl(n.connectorTextMidpoint)});let u=i.get(s)?.textData?.characters??``,d=Yl(`RECTANGLE`,i.get(c),a.get(c),r),f=Yl(`TEXT`,i.get(s),a.get(s),r);ce(e,t,{line:Yl(`VECTOR`,i.get(o),a.get(o),r),labelBackground:{...d,visible:u!==``},label:{...f,x:(f.x??0)+(d.x??0),y:(f.y??0)+(d.y??0),visible:u!==``}})}function Zl(e,t,n){let r=t?.nodeId?e.nodeIdToGuid?.get(t.nodeId):void 0;return t&&(r||!t.nodeId)?{endpointNodeID:r??{...R},position:{...t.position},magnet:t.magnet}:{endpointNodeID:{...R},position:{...n??{x:0,y:0}},magnet:`NONE`}}function Ql(e,t,n){let r=new Map(e.flatMap(e=>e.guid?[[L(e.guid),e]]:[]));for(let[e,i]of n){let a=t.getNode(e),o=r.get(L(i));if(!(a?.type!==`CONNECTOR`||o?.type!==`CONNECTOR`))for(let[e,t]of[[`connectorStart`,a.connectorStart],[`connectorEnd`,a.connectorEnd]]){let i=t?.nodeId?n.get(t.nodeId):void 0;!t||!i||!r.has(L(i))||(o[e]={endpointNodeID:{...i},position:{...t.position},magnet:t.magnet})}}}function $l(e,t,n){let r=qe(n,Pl),i=h(e.graph,t);if(!i)return r;let a=y(e.graph,t);if(r.connectorStart=Zl(e,t.connectorStart,a?.start),r.connectorEnd=Zl(e,t.connectorEnd,a?.end),r.connectorLineStyle=t.connectorLineType,r.connectorStartCap=t.connectorStartCap,r.connectorEndCap=t.connectorEndCap,t.connectorControlPoints.length>0&&(r.connectorControlPoints=Ll(t.connectorControlPoints,t)),t.connectorCurveHandles&&(r.connectorBezierControlPoints=Ll(t.connectorCurveHandles.map(e=>({position:e,direction:`HORIZONTAL`})),t)),t.connectorLabelPosition){let{section:e,offset:n,offAxis:i}=t.connectorLabelPosition;r.connectorTextMidpoint={section:e,offset:n,offAxisOffset:i}}r.connectorType=`MANUAL`,r.connectorVersion=1;let{line:o,label:s,labelBackground:c}=i,l={guidPath:K(Nl.line),strokePaints:lo(e,o),strokeWeight:o.strokes[0]?.weight??o.strokeWeight,strokeCap:`ROUND`,cornerRadius:o.cornerRadius,dashPattern:[...o.dashPattern]},{entry:u,derived:d}=jl(e,Nl.label,s);r.nodeGenerationData={overrides:[l,u,{guidPath:K(Nl.labelBackground),visible:c.visible,fillPaints:co(e,c),cornerRadius:c.cornerRadius}],useFineGrainedSyncing:!1,diffOnlyRemovals:[]};let f={};return e.serializeGeometry(o,f,e.blobs,t=>$a(e,t)),d.transform={m00:1,m01:0,m02:s.x-c.x,m10:0,m11:1,m12:s.y-c.y},f.vectorData&&Ml(s,d)&&(r.derivedImmutableFrameData={overrides:[{guidPath:K(Nl.line),...Al(o),vectorData:f.vectorData},d,{guidPath:K(Nl.labelBackground),...Al(c)}],version:1}),r}var eu={read:Xl,link:Jl,write:$l},tu={background:0,label:1},nu=[`guid`,`parentIndex`,`phase`,`type`,`name`,`visible`,`opacity`,`blendMode`,`locked`,`size`,`transform`,`autoRename`,`frameMaskDisabled`,`exportSettings`,`pluginData`,`pluginRelaunchData`],ru=[`textAutoResize`,`textTruncation`,`maxLines`],iu=[`fillPaints`,`strokePaints`,`strokeWeight`,`strokeAlign`,`strokeCap`,`strokeJoin`,`dashPattern`,`effects`,`styleIdForFill`,`styleIdForStrokeFill`,`styleIdForEffect`];function au(e,t){if(!e)return{};let{guidPath:n,...r}=vn(e);return qe(Hc({...r,type:`RECTANGLE`},t,`occurrence`),[`fills`,`strokes`,`strokeWeight`,`strokeAlign`,`strokeCap`,`strokeJoin`,`dashPattern`,`cornerRadius`,`effects`,`fillStyleId`,`strokeStyleId`,`effectStyleId`])}function ou(e,t,n){if(!e)return{};let{nodeType:r,name:i,...a}=Hc(kl(`TEXT`,e,t),n,`occurrence`);return{...a,...S}}function su(e,t,n,r){let{background:i,label:a}=tu,o=Dl(n);e.updateNode(t.id,{...au(o.get(i),r),shapeUserHeight:t.shapeUserHeight>0?t.shapeUserHeight:t.height,...te(t.shapeWithTextType,t.width,t.height)});let s=Ol(n).get(a);ae(e,t,ou(o.get(a),s,r))}function cu(e,t,n){let r=oe(e.graph,t);if(!r)return n;let i=qe(n,nu);i.shapeWithTextType=t.shapeWithTextType,t.shapeUserHeight>0&&(i.shapeUserHeight=t.shapeUserHeight),t.shapeTruncates&&(i.shapeTruncates=!0);let a=tu,o={guidPath:K(a.background),...qe(n,iu),cornerRadius:t.cornerRadius},s=jl(e,a.label,r);return i.nodeGenerationData={overrides:[o,ve(s.entry,ru)],useFineGrainedSyncing:!1,diffOnlyRemovals:[]},Ml(r,s.derived)&&(i.derivedImmutableFrameData={overrides:[{guidPath:K(a.background),...Al({...t,x:0,y:0})},s.derived],version:1}),i}var lu={read:su,write:cu},uu={background:0,body:1,author:2},du=[`guid`,`parentIndex`,`phase`,`type`,`name`,`visible`,`opacity`,`blendMode`,`locked`,`size`,`transform`,`effects`,`autoRename`,`frameMaskDisabled`,`exportSettings`,`pluginData`,`pluginRelaunchData`];function fu(e,t,n){let{nodeType:r,name:i,...a}=Hc(kl(`TEXT`,e,t),n,`occurrence`);return{...a,...b}}function pu(e,t,n,r){let i=Dl(n),a=Ol(n),{background:o,body:s,author:c}=uu,l=fu(i.get(s),a.get(s),r),u=fu(i.get(c),a.get(c),r),d=i.has(c)?le({fontSize:u.fontSize??0}):1;e.updateNode(t.id,{fills:cn(i.get(o)?.fillPaints),...ee(d)}),_(e,t,{scale:d},{body:l,author:u})}function mu(e,t,n){let r=g(e.graph,t);if(!r)return n;let i=qe(n,du),a=co(e,t),o=[{guidPath:K(uu.background),fillPaints:a,cornerRadius:0}],s=[{guidPath:K(uu.background),...Al({...t,x:0,y:0})}],c=!0;for(let[t,n]of[[uu.body,r.body],[uu.author,r.author]]){let r=jl(e,t,n);o.push(r.entry),s.push(r.derived),c&&=Ml(n,r.derived)}return i.nodeGenerationData={overrides:o,useFineGrainedSyncing:!1,diffOnlyRemovals:[]},c&&(i.derivedImmutableFrameData={overrides:s,version:1}),i}var hu={SHAPE_WITH_TEXT:lu,STICKY:{read:pu,write:mu},CONNECTOR:eu};function gu(e){return hu[e]}function _u(e,t){if(t.type!==`COMPONENT`||!t.parentId)return;let n=e.getNode(t.parentId);return n?.type===`COMPONENT_SET`?n:void 0}function vu(e,t){let n=e.closest(t.id,n=>n===t?!!_u(e,n):n.type===`INSTANCE`||!!_u(e,n));return n?.type===`INSTANCE`?yu(e,n):n}function yu(e,t){if(t.type!==`INSTANCE`)return;let n=Dt(e,t);return n&&_u(e,n)?n:void 0}function bu(e,t){let n=[...t].map(([t,n])=>({id:hn(t),parentPropDefId:hn(n),keptBy:e.id}));e.source={...e.source,fig:{...e.source.fig,rawNodeFields:{...e.source.fig.rawNodeFields,componentPropDefs:n}}}}function xu(e,t,n){let r=new Map,i=t=>{let i=r.get(t.id);if(!i){let a=_u(e,t),o=new Set(a?.componentPropertyDefinitions.map(e=>e.id));i=new Map([...n(t)].filter(([,e])=>o.has(e))),r.set(t.id,i)}return i};for(let n of t){let t=_u(e,n)?i(n):void 0;if(t?.size&&(n.componentPropertyDefinitions=n.componentPropertyDefinitions.filter(e=>!t.has(e.id)),bu(n,t)),n.componentPropertyReferences.length>0){let t=vu(e,n),r=t?i(t):void 0;r?.size&&(n.componentPropertyReferences=n.componentPropertyReferences.map(e=>{let t=r.get(e.propertyId);return t?{...e,propertyId:t}:e}))}let r=yu(e,n),a=r?i(r):void 0;a?.size&&(n.componentPropertyAssignments=Object.fromEntries(Object.entries(n.componentPropertyAssignments).map(([e,t])=>[a.get(e)??e,t])))}}function q(e){return e.symbolData}function Su(e){return q(e)?.symbolOverrides??[]}function Cu(e){return e.derivedSymbolData??[]}function wu(e){return q(e)?.uniformScaleFactor??1}function Tu(e,t,n){t(e,n);for(let n of Su(e))Tu(n,t,n)}var Eu=R;function Du(e){let t=e?.slotContentIdValue?.guid;if(t)return rn(t)?void 0:t}var Ou={guid:{...R}},ku={name:{scene:[`name`],kind:`scalar`},opacity:{scene:[`opacity`],kind:`scalar`},fontSize:{scene:[`fontSize`],kind:`scalar`,length:!0},visible:{scene:[`visible`],kind:`visible`},variableModeBySetMap:{scene:[`variableModes`],kind:`variable-modes`},textData:{scene:[`text`,`styleRuns`,`textParagraphs`],kind:`text`},styleIdForText:{scene:[`textStyleId`],kind:`text-style`},fillPaints:{scene:[`fills`],kind:`paint`},strokePaints:{scene:[`strokes`],kind:`paint`},size:{scene:[`width`,`height`],kind:`size`,length:!0},stackSpacing:{scene:[`itemSpacing`],kind:`layout-distance`,length:!0},stackCounterSpacing:{scene:[`counterAxisSpacing`],kind:`layout-distance`,length:!0},stackHorizontalPadding:{scene:[`paddingLeft`],kind:`layout-distance`,length:!0},stackVerticalPadding:{scene:[`paddingTop`],kind:`layout-distance`,length:!0},stackPaddingRight:{scene:[`paddingRight`],kind:`layout-distance`,length:!0},stackPaddingBottom:{scene:[`paddingBottom`],kind:`layout-distance`,length:!0},textAutoResize:{scene:[`textAutoResize`],kind:`layout-mode`},stackChildPrimaryGrow:{scene:[`layoutGrow`],kind:`layout-mode`},stackPrimarySizing:{scene:[`primaryAxisSizing`],kind:`layout-mode`},stackCounterSizing:{scene:[`counterAxisSizing`],kind:`layout-mode`},stackChildAlignSelf:{scene:[`layoutAlignSelf`],kind:`layout-mode`},cornerRadius:{scene:[`cornerRadius`],kind:`node`,length:!0,absent:0},rectangleTopLeftCornerRadius:{scene:[`topLeftRadius`],kind:`node`,length:!0,absent:0},rectangleTopRightCornerRadius:{scene:[`topRightRadius`],kind:`node`,length:!0,absent:0},rectangleBottomRightCornerRadius:{scene:[`bottomRightRadius`],kind:`node`,length:!0,absent:0},rectangleBottomLeftCornerRadius:{scene:[`bottomLeftRadius`],kind:`node`,length:!0,absent:0},rectangleCornerRadiiIndependent:{scene:[`independentCorners`],kind:`node`,absent:!1},cornerSmoothing:{scene:[`cornerSmoothing`],kind:`node`,absent:0},arcData:{scene:[`arcData`],kind:`node`,absent:{startingAngle:0,endingAngle:2*Math.PI,innerRadius:0}},count:{scene:[`pointCount`],kind:`node`},starInnerScale:{scene:[`starInnerRadius`],kind:`node`},strokeWeight:{scene:[`strokeWeight`],kind:`node`,length:!0},strokeAlign:{scene:[`strokeAlign`],kind:`node`,absent:`CENTER`},borderTopWeight:{scene:[`borderTopWeight`],kind:`node`,length:!0},borderRightWeight:{scene:[`borderRightWeight`],kind:`node`,length:!0},borderBottomWeight:{scene:[`borderBottomWeight`],kind:`node`,length:!0},borderLeftWeight:{scene:[`borderLeftWeight`],kind:`node`,length:!0},borderStrokeWeightsIndependent:{scene:[`independentStrokeWeights`],kind:`node`,absent:!1},strokeCap:{scene:[`strokeCap`],kind:`node`,absent:`NONE`},strokeJoin:{scene:[`strokeJoin`],kind:`node`,absent:`MITER`},miterLimit:{scene:[`strokeMiterLimit`],kind:`node`},dashPattern:{scene:[`dashPattern`],kind:`node`,length:!0,absent:[]},blendMode:{scene:[`blendMode`],kind:`node`,absent:`PASS_THROUGH`},effects:{scene:[`effects`],kind:`node`,absent:[]},locked:{scene:[`locked`],kind:`node`,absent:!1},layoutGrids:{scene:[`layoutGrids`],kind:`node`,absent:[]},styleIdForFill:{scene:[`fillStyleId`],kind:`node`,absent:Ou},styleIdForStrokeFill:{scene:[`strokeStyleId`],kind:`node`,absent:Ou},styleIdForEffect:{scene:[`effectStyleId`],kind:`node`,absent:Ou},stackPrimaryAlignItems:{scene:[`primaryAxisAlign`],kind:`node`},stackCounterAlignItems:{scene:[`counterAxisAlign`],kind:`node`},stackPositioning:{scene:[`layoutPositioning`],kind:`node`},fontName:{scene:[`fontFamily`,`fontWeight`,`italic`,`fontStyle`],kind:`node`},fontVariations:{scene:[`fontVariations`],kind:`node`,absent:[]},detachOpticalSizeFromFontSize:{scene:[`opticalSizeFromFontSize`],kind:`node`,absent:!1},lineHeight:{scene:[`lineHeight`],kind:`node`,absent:{value:100,units:`PERCENT`}},letterSpacing:{scene:[`letterSpacing`],kind:`node`},paragraphSpacing:{scene:[`paragraphSpacing`],kind:`node`,length:!0,absent:0},textCase:{scene:[`textCase`],kind:`node`,absent:`ORIGINAL`},textDecoration:{scene:[`textDecoration`],kind:`node`,absent:`NONE`},textAlignHorizontal:{scene:[`textAlignHorizontal`],kind:`node`},textAlignVertical:{scene:[`textAlignVertical`],kind:`node`},textTruncation:{scene:[`textTruncation`],kind:`node`,absent:`DISABLED`},maxLines:{scene:[`maxLines`],kind:`node`}},Au=Object.entries(ku),ju=new Map(Object.entries(l(Au.flatMap(([e,t])=>t.scene.map(n=>({scene:n,raw:e,field:t}))),e=>e.scene)).map(([e,t])=>[e,t.map(({raw:e,field:t})=>({raw:e,field:t}))]));function Mu(e){return Au.flatMap(([t,n])=>n.kind===e?[t]:[])}Mu(`scalar`);var Nu=Object.fromEntries(Mu(`layout-distance`).map(e=>[ku[e].scene[0],e])),Pu=[`componentKey`,`sourceLibraryKey`,`publishID`,`publishedVersion`,`sharedSymbolVersion`,`isSymbolPublishable`,`variantPropSpecs`,`componentPropDefs`,`overrideKey`],Fu=[`stackChildAlignSelf`,`stackChildPrimaryGrow`,`stackPositioning`,`horizontalConstraint`,`verticalConstraint`],Iu=[...Pu,...Fu],Lu={add:`ADDITION`,subtract:`SUBTRACTION`,multiply:`MULTIPLY`,divide:`DIVIDE`,negate:`NEGATE`,equal:`EQUALS`,notEqual:`NOT_EQUAL`,less:`LESS_THAN`,lessOrEqual:`LESS_THAN_OR_EQUAL`,greater:`GREATER_THAN`,greaterOrEqual:`GREATER_THAN_OR_EQUAL`,and:`AND`,or:`OR`,not:`NOT`,text:`STRINGIFY`,truthy:`IS_TRUTHY`,if:`TERNARY`},Ru=de(Lu);function zu(e){return Lu[e]}function Bu(e){return e===void 0?void 0:Ru[e]}var{token:Vu,modeConditions:Hu,modeAttribute:Uu,libraryModes:Wu}=T;function Gu(e){return Ie(e,[Vu,Hu,Uu,Wu])}function Ku(e){return Je(e)?void 0:e}function qu(e,t){return t!==void 0&&Math.fround(e)===Math.fround(t)}function Ju(e,t){let n=G(e,Vu)??{},r=Object.entries(n.expressions??{}).filter(([e,n])=>{if(!Object.hasOwn(t,e))return!1;let r=t[e];return typeof r!=`number`||qu(r,n.resolved)});return{unit:n.unit,expressions:Ku(Object.fromEntries(r))}}function Yu(e){return G(e,Hu)??{}}function Xu(e){return G(e,Uu)}function Zu(e){return e.modeAttribute?He(Uu,e.modeAttribute):void 0}function Qu(e){return G(e,Wu)??{}}function $u(e,t){let n=e.modes.flatMap(e=>e.libraryModeId?[[t(e.modeId),e.libraryModeId]]:[]);return n.length>0?He(Wu,Object.fromEntries(n)):void 0}function ed(e,t){let n={unit:e.unit,expressions:Ku(_e(e.expressions??{},(e,n)=>t(n)))};if(!(!n.unit&&!n.expressions))return He(Vu,n)}function td(e,t){let n=e.modes.flatMap(e=>e.condition?[[t(e.modeId),e.condition]]:[]);return n.length>0?He(Hu,Object.fromEntries(n)):void 0}var nd=e=>Ce.includes(e),rd=e=>Be.includes(e);function id(e){let t=(e.codeSyntax?.entries??[]).flatMap(({platform:e,value:t})=>rd(e)&&t?[[e,t]]:[]);return t.length>0?Object.fromEntries(t):void 0}function ad(e){let t=e.variableScopes?.filter(nd),n=Gu(Wa(e)),r={description:e.description??e.symbolDescription??``,hiddenFromPublishing:e.isPublishable===!1,scopes:t?.length?t:void 0,codeSyntax:id(e),pluginData:n.length>0?n:void 0};return typeof e.key==`string`&&(r.key=e.key),typeof e.version==`string`&&(r.version=e.version),r}function od(e,t){let n=Object.entries(e.codeSyntax??{}).flatMap(([e,t])=>t?[{platform:e,value:t}]:[]),r=ed(e,t),i={isPublishable:!e.hiddenFromPublishing,variableScopes:e.scopes?.length?e.scopes:[`ALL_SCOPES`],pluginData:cd([...Gu(e.pluginData??[]),...r?[r]:[]])};return e.description&&(i.description=e.description,i.symbolDescription=e.description),n.length>0&&(i.codeSyntax={entries:n}),i}function sd(e,t){let n=td(e,t),r=Zu(e),i=$u(e,t);return cd([...Gu(e.pluginData??[]),...n?[n]:[],...r?[r]:[],...i?[i]:[]])}function cd(e){return e?.length?Ya(e):void 0}var ld=D({sessionID:j(A(),Xe(),Qe(0)),localID:j(A(),Xe(),Qe(0))}),ud=D({guid:k(ld),assetRef:k(D({key:I(),version:k(I())}))}),dd=Ze(()=>D({dataType:k(I()),resolvedDataType:k(I()),value:k(D({alias:k(ud),mapValue:k(D({values:k(P(D({key:k(I()),guidKey:k(ld),value:k(dd)})))})),colorArrayValue:k(D({colors:k(P(dd))})),fontStyleValue:k(D({asString:k(dd),asFloat:k(dd),asVariations:k(dd)})),boolValue:k(N()),floatValue:k(A()),textValue:k(I()),colorValue:k(D({r:A(),g:A(),b:A(),a:A()})),expressionValue:k(D({expressionFunction:I(),expressionArguments:k(P(dd))}))}))}));function fd(e,t,n=e=>e){let r=0,i=0,a=e=>{let o=e.value;if(!o)return;o.alias&&=t(o.alias,r++)??o.alias;let s=[...o.expressionValue?.expressionArguments??[],...o.colorArrayValue?.colors??[],o.fontStyleValue?.asString,o.fontStyleValue?.asFloat,o.fontStyleValue?.asVariations];for(let e of o.mapValue?.values??[])e.guidKey&&=n(e.guidKey,i++),s.push(e.value);for(let e of s)e&&a(e)};a(e)}function pd(e){let t=rt(dd,structuredClone(e));if(t.dataType!==`EXPRESSION`||!t.value?.expressionValue)throw Error(`Invalid unsupported variable expression`);return t}var md={design:`fig-kiwi`,board:`fig-jam.`,slides:`fig-deck`};function hd(e){let t=new TextDecoder().decode(e.slice(0,8));return t===md.design?`design`:t===md.board?`board`:t===md.slides?`slides`:null}function gd(){return globalThis.Bun?.zstdCompressSync}function _d(){return globalThis.Bun?.zstdDecompressSync}var vd=e=>gd()?.(e)??Gn(e),yd,bd;function xd(){return bd??=i(async()=>{let{Zstd:e}=await import(`./dist-Dqz5LkMU.js`);return{Zstd:e}},[]).then(({Zstd:e})=>e.load()).then(e=>yd=e).catch(e=>{throw bd=void 0,e}),bd}async function Sd(e=3){let t=await xd();return n=>t.compress(n,e)}async function Cd(e=3){let t=gd();return t?n=>t(n,{level:e}):Sd(e)}async function wd(){return _d()||await xd(),Od}function Td(e){try{return Yn(e)}catch{throw Error(`Failed to decompress fig-kiwi data`)}}function Ed(e){let t=_d();if(t){let n=t(e);return new Uint8Array(n.buffer,n.byteOffset,n.byteLength)}if(!yd)throw Error(`Zstd is not loaded: await loadFigDataDecompressor() before reading`);return yd.decompress(e)}function Dd(e){if(!hd(e))return null;let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=12,r=[];for(;n<e.length;){let i=t.getUint32(n,!0);n+=4,r.push(e.slice(n,n+i)),n+=i}return r.length>=2?r:null}function Od(e){return yi(e)?Ed(e):Td(e)}async function kd(e){return(await wd())(e)}function Ad(e,t,n=101,r=vd,i=`design`){let a=r(t),o=16+e.length+4+a.length,s=new Uint8Array(o),c=new DataView(s.buffer);s.set(new TextEncoder().encode(md[i]),0),c.setUint32(8,n,!0);let l=12;return c.setUint32(l,e.length,!0),l+=4,s.set(e,l),l+=e.length,c.setUint32(l,a.length,!0),l+=4,s.set(a,l),s}function jd(e,t){let n=[],r=t.parentId?e.getNode(t.parentId):void 0;for(;r;)r.type===`INSTANCE`&&n.push(r),r=r.parentId?e.getNode(r.parentId):void 0;return t.type===`INSTANCE`&&n.unshift(t),n}function Md(e,t){let n=[];for(let r of jd(e,t)){let i=Ne(r.instanceOverrides,r.id,t),a=i?e.getNode(i):void 0;a&&n.push(a)}return n}function Nd(e,t){e.preserveSourceMetadataDuring(()=>{for(let n of t.nodes.values()){let t=jd(e,n),r=new Set;for(let e of t){let t=e.id===n.id?e.instanceOverrides.self:e.instanceOverrides.descendants.get(n.id);for(let e of t?.keys()??[])r.add(e)}let i={};for(let t of Md(e,n))for(let e of qt)!t.source.editedFields.includes(e)||r.has(e)||Object.assign(i,{[e]:structuredClone(t[e])});Object.keys(i).length&&e.updateNode(n.id,i)}})}function Pd(e){return e.layoutScale??1}function Fd(e){return Nn(e.mainComponentId===null?1:Pd(e))}function Id(e,t,n,r){let i=t.boundVariables[n];if(!i||e.variables.has(i)||!Tn(r,i))return;let a=t.source.fig.rawNodeFields;t.source.fig.rawNodeFields={...a,...Dn(a,{parameterConsumptionMap:{entries:[r]}})}}function Ld(e,t,n,r){for(let i of Un(r)){if(i.variableData&&![`ALIAS`,`EXPRESSION`].includes(i.variableData.dataType??``))continue;let r=i.variableField&&Fn[i.variableField];r&&(E(t.instanceOverrides,t.id,n.id,we(r),n.boundVariables[r]??null),E(t.instanceOverrides,t.id,n.id,`boundVariables`),Id(e,n,r,i))}}function Rd(e,t){zd(e,t,wu(t))}function zd(e,t,n=1){for(let r of Un(t)){let t=r.variableField&&Fn[r.variableField];if(!t)continue;e.variableBindingScales??={};let i=mn(r.variableData),a=i?.reference?i.multiplier:1,o=t===`opacity`?.01:1,s=r.variableData?.value?.expressionValue&&t!==`opacity`&&t!==`rotation`;e.variableBindingScales[t]=a*o/(s?n:1)}}function Bd(e){let t=new Map;for(let n of e){if(!n.guid||typeof n.key!=`string`)continue;let e=t.get(n.key)??new Map,r=typeof n.version==`string`?n.version:``,i=e.get(r)??[],a=L(n.guid);i.includes(a)||i.push(a),e.set(r,i),t.set(n.key,e)}return t}function Vd(e){let t=Bd(e),n=e=>{if(e?.guid)return[L(e.guid)];let n=e?.assetRef;if(!n)return[];let r=t.get(n.key);return n.version?r?.get(n.version)??[]:r?.has(``)?r.get(``)??[]:r?.size===1?r.values().next().value??[]:[]};return Object.assign(e=>n(e)[0],{candidates:n})}function Hd(e){return[...Bd(e).values()].flatMap(e=>[...e.values()].flatMap(e=>e.slice(1)))}var J=class extends Error{name=`UnsupportedExpressionError`};function Ud(e,t,n=0){if(n>64)throw Error(`Variable expression is too deeply nested`);let{value:r,dataType:i,resolvedDataType:a}=e;if(!r)throw Error(`Missing variable value`);let o=i??a;if(o===`ALIAS`){let e=t(r.alias);if(!e)throw Error(`Unresolved variable alias`);return{aliasId:e}}if(o===`COLOR`&&r.colorValue)return structuredClone(r.colorValue);if(o===`BOOLEAN`&&r.boolValue!==void 0)return r.boolValue;if(o===`STRING`&&r.textValue!==void 0)return r.textValue;if(o===`FLOAT`&&r.floatValue!==void 0)return r.floatValue;if(o===`EASING`&&r.easingValue)return Hi(r.easingValue);if(o===`EXPRESSION`)return Wd(e,t,n);throw Error(`Unsupported variable value ${o}`)}function Wd(e,t,n){let r=e.value;if(!r)throw Error(`Missing expression`);if(r.expressionValue?.expressionFunction===`COMPOSE_COLOR`)return qd(e,t);let i=r.expressionValue,a=Bu(i?.expressionFunction);if(!a)throw i?.expressionFunction?new J(`Unsupported variable expression ${i.expressionFunction}`):Error(`Missing variable expression function`);let o={operator:a,operands:(i?.expressionArguments??[]).map(e=>{if((e.dataType??e.resolvedDataType)===`ALIAS`&&!t(e.value?.alias))throw new J(`${a} uses a variable this document lacks`);return Kd(Ud(e,t,n+1))})},s=F(M([`FLOAT`,`BOOLEAN`,`STRING`,`COLOR`]),e.resolvedDataType),c=F(rr,{expression:`FORMULA`,type:s.success?s.output:Gd(o),value:o});if(!c.success)throw new J(`Invalid ${a} expression`);return c.output}function Gd(e){try{return zt(e)}catch{return}}function Kd(e){if(ft(e))throw new J(`Formulas do not use easings`);if(typeof e!=`object`||!(`expression`in e))return e;if(e.expression===`FORMULA`)return e.value;throw new J(`Unsupported nested ${e.expression} expression`)}function qd(e,t){let n=e.value?.expressionValue,r=n?.expressionArguments;if(n?.expressionFunction!==`COMPOSE_COLOR`||r?.length!==2)throw new J(`Unsupported variable expression ${n?.expressionFunction}`);if(r.some(e=>e.dataType===`EXPRESSION`))throw new J(`Unsupported nested color expression`);return rt(xe,{expression:`COMPOSE_COLOR`,color:Ud(r[0],t),opacity:Ud(r[1],t)})}function Jd(e,t,n,r){let i=e.variableDataValues?.entries??[];if(!i.length)throw Error(`Missing mode values`);let a={};for(let o of i){let i=L(o.modeID);if(!t.includes(i))throw Error(`Unknown mode`);let s;try{s=Ud(o.variableData,n);let t=e.variableResolvedType;if(Yd(s)&&(t===`TIMING`||t===`EASING`))throw new J(`A formula cannot give ${e.variableResolvedType}`)}catch(t){if(!(t instanceof J)||!r)throw t;let a=structuredClone(o.variableData),c=[],l=[];fd(a,e=>{c.push(n(e)??null)},e=>(l.push(L(e)),e)),s={expression:`UNSUPPORTED`,function:a.value?.expressionValue?.expressionFunction??``,value:{...a},references:c,modes:l},r({sourceId:e.guid?L(e.guid):``,modeId:i,reason:`unsupported-variable-expression`})}if(Yd(s)&&s.type!==e.variableResolvedType)throw Error(`Expression result type does not match ${e.variableResolvedType}`);a[i]=s}return a}function Yd(e){return typeof e==`object`&&`expression`in e&&e.expression===`FORMULA`}function Xd(e){return c(e.variableSetModes??[],[e=>!e.sortPosition,e=>e.sortPosition??``])}function Zd(e){let t=new Map;for(let n of e){if(n.type!==`VARIABLE_SET`||!n.guid)continue;let e=Xd(n).at(0);e&&t.set(L(n.guid),L(e.id))}return t}function Qd(e){return e.type===`VARIABLE`||e.type===`VARIABLE_SET`}function $d(e,t=e=>e){let n=e.filter(Qd),r=Vd(n),i=ef(n,t),a=new Map;for(let e of n)e.type===`VARIABLE`&&e.guid&&a.set(L(e.guid),e);let o=new Map,s=e=>{if(!o.has(e)){let n=a.get(e);o.set(e,n?nf(t(n),r,i):void 0)}return o.get(e)},c=new Map,l;return{get defaultModes(){return l??=Zd(n.filter(e=>e.type===`VARIABLE_SET`).map(t)),l},variableIdOf:r,collectionsReachedFrom(e){let t=c.get(e);return t||(t=rf(e,s),c.set(e,t)),t}}}function ef(e,t=e=>e){let n=new Map(e.flatMap(e=>e.type===`VARIABLE_SET`&&e.guid?[[L(e.guid),e]]:[])),r=new Map;return e=>{let i=n.get(e);if(!i)return;let a=r.get(e);return a||(a=new Set(Xd(t(i)).map(e=>L(e.id))),r.set(e,a)),a}}function tf(e,t,n){if(e.variableSetID){let r=t.candidates(e.variableSetID);if(r.length<2)return r[0];let i=e.variableDataValues?.entries?.[0]?.modeID,a=i?L(i):void 0;return r.find(e=>a!==void 0&&n(e)?.has(a))??r[0]}let r=e.parentIndex?.guid;return r?L(r):void 0}function nf(e,t,n){let r=tf(e,t,n),i=[];for(let n of e.variableDataValues?.entries??[])sn(n.variableData,e=>{let n=t(e);n&&i.push(n)});return{collection:r||void 0,aliases:i}}function rf(e,t){let n=new Set,r=new Set,i=[e];for(let e=i.pop();e!==void 0;e=i.pop()){if(r.has(e))continue;r.add(e);let a=t(e);a?.collection&&n.add(a.collection),m(i,a?.aliases??[])}return n}function af(e,t,{onUnsupported:n,onUnsupportedExpression:r,onUnsupportedType:i}={}){let a=(e,t)=>{if(!n)throw Error(`Unsupported document resource ${e.type}: ${t}`);n(structuredClone(e))};for(let n of t){if(n.type!==`VARIABLE_SET`)continue;let t=Xd(n);if(!n.guid||t.length===0){a(n,`missing collection identity or modes`);continue}let r=Gu(Wa(n)),i=Yu(n),o=Qu(n);e.addCollection({id:L(n.guid),name:n.name??`Variables`,modes:t.map(e=>{let t=L(e.id);return{modeId:t,name:e.name,condition:i[t],libraryModeId:o[t],...e.sortPosition?{sortPosition:e.sortPosition}:{}}}),defaultModeId:L(t[0].id),variableIds:[],modeAttribute:Xu(n),pluginData:r.length>0?r:void 0,key:typeof n.key==`string`?n.key:void 0,version:typeof n.version==`string`?n.version:void 0,...n.isSoftDeleted?{deleted:!0}:{}})}cf(e,t,{report:a,onUnsupportedExpression:r,onUnsupportedType:i})}var of=new Set([`COLOR`,`BOOLEAN`,`STRING`,`FLOAT`,`EASING`,`TIMING`]);function sf(e){return e!==void 0&&of.has(e)}function cf(e,t,{report:n,onUnsupportedExpression:r,onUnsupportedType:i}){let a=Vd(t),o=ef(t);for(let s of t){if(s.type!==`VARIABLE`)continue;let t=s.variableResolvedType;if(!sf(t)){i?i(structuredClone(s)):n(s,`unsupported type ${String(t)}`);continue}let c=tf(s,a,o),l=c&&e.variableCollections.get(c);if(!s.guid||!l||!c){n(s,`unresolved collection or identity`);continue}let u={};try{Object.assign(u,Jd(s,l.modes.map(e=>e.modeId),a,r))}catch(e){n(s,e instanceof Error?e.message:`Invalid mode value`);continue}let d=ad(s);e.addVariable({id:L(s.guid),name:s.name??`Variable`,type:t,collectionId:c,valuesByMode:u,...d,...Ju(s,u),...s.isSoftDeleted||l.deleted?{deleted:!0}:{}})}}function lf(e,t,n){let r=[],i=(e,a)=>{if(n(e)){r.push({match:e,top:a});return}if(!t.isInstance(e))for(let n of t.childrenOf(e))i(n,a)};for(let t of e)i(t,t);return r.length===1?{count:1,...r[0]}:{count:r.length}}function*uf(e,t){yield e;for(let n of t(e))yield*uf(n,t)}function Y(e){return e.guid?L(e.guid):void 0}function df(e){return e.phase!==`REMOVED`}function X(e){return e.parentIndex?.guid?L(e.parentIndex.guid):void 0}function ff(e,t){return Kt(e.parentIndex?.position??``,t.parentIndex?.position??``)}function pf(e){let t=new Map,n=new Map;for(let r of e){let e=Y(r);if(e===void 0)continue;if(t.has(e))throw Error(`Duplicate source node ${e}`);t.set(e,r);let i=X(r);if(i===void 0)continue;let a=n.get(i);a?a.push(r):n.set(i,[r])}for(let e of n.values())e.sort(ff);return{sources:t,children:n}}function Z(e,t){return e?.sessionID===t.sessionID&&e.localID===t.localID}function mf(e){if(!e||typeof e!=`object`||!(`sessionID`in e)||!(`localID`in e)||typeof e.sessionID!=`number`||typeof e.localID!=`number`)return;let t={sessionID:e.sessionID,localID:e.localID};return rn(t)?void 0:t}function hf(e,t){return Z(e.guid,t)||Z(mf(e.overrideKey),t)}function gf({children:e}){return{childrenOf:t=>e.get(Y(t)??``)??[],isInstance:e=>e.symbolData?.symbolID!==void 0}}function _f(e,t,n){let{count:r,match:i,top:a}=lf(e.children.get(t)??[],gf(e),e=>hf(e,n));return{count:r,record:i,topChild:a}}function vf(e,t,n){let r=L(t);for(let[t,i]of n.entries()){let a=e.sources.get(r);if(!a)return!1;if(t===0&&hf(a,i))continue;let{record:o}=_f(e,r,i);if(!o)return!1;if(t===n.length-1)return!0;if(!o.symbolData?.symbolID)return!1;r=L(o.symbolData.symbolID)}return!1}function yf({sources:e},t){let n=new Set;for(let r=t;r!==void 0&&!n.has(r);){n.add(r);let t=e.get(r);if(!t)return;if(t.type===`SYMBOL`)return r;r=X(t)}}function bf(e,t){let n=t,r=new Set;for(;!r.has(n);){r.add(n);let t=e.sources.get(n);if(t?.type!==`INSTANCE`||!t.symbolData?.symbolID)return n;n=L(t.symbolData.symbolID)}return n}function xf(e){let t=e.value;if(t&&(t.boolValue!==void 0||t.textValue!==void 0||t.guidValue!==void 0||t.textDataValue!==void 0))return t;let n=e.varValue?.value;if(n?.symbolIdValue?.guid)return{guidValue:n.symbolIdValue.guid};if(n?.boolValue!==void 0)return{boolValue:n.boolValue};if(n?.textValue!==void 0)return{textValue:n.textValue};if(n?.textDataValue!==void 0)return{textDataValue:n.textDataValue};if(n?.slotContentIdValue)return{slotContentIdValue:n.slotContentIdValue}}function Sf(e,t,n,r){let i=[...e];for(let e of t){let t=xf(e);if(!e.defID||!t)continue;let a={id:e.defID,value:structuredClone(t),origin:`assignment`};n!==void 0&&(a.rank=n),r!==void 0&&(a.ownerId=r);let o=i.findIndex(e=>Z(e.id,a.id));if(o===-1){i.push(a);continue}let s=i[o];i[o]={...a,superseded:[...s.superseded??[],structuredClone(s.value)]}}return i}function Cf(e){return(e.componentPropDefs??[]).flatMap(e=>e.id&&e.initialValue?[{id:e.id,value:structuredClone(e.initialValue),origin:`default`}]:[])}function wf(e,t,n){let r={...e},i=e.componentPropRefs;for(let e of i??[]){if(!e.defID||e.isDeleted)continue;let i=t.find(t=>Z(t.id,e.defID));if(!i)continue;let{value:a,origin:o}=i,s=e=>{n?.({definitionId:structuredClone(i.id),field:e,origin:o},i)};if(e.componentPropNodeField===`VISIBLE`&&a.boolValue!==void 0)r.visible=a.boolValue,s(`visible`);else if(e.componentPropNodeField===`TEXT_DATA`){let e=typeof a.textValue==`string`?a.textValue:a.textValue?.characters??a.textDataValue?.characters;e!==void 0&&(e!==r.textData?.characters&&(r.derivedTextData=void 0),r.textData={...r.textData,characters:e},s(`textData`))}else e.componentPropNodeField===`OVERRIDDEN_SYMBOL_ID`&&a.guidValue?(r.symbolData={...r.symbolData,symbolID:a.guidValue},s(`symbolData`)):e.componentPropNodeField===`SLOT_CONTENT_ID`&&a.slotContentIdValue&&s(`slotContent`)}return r}function Tf(e,t){return e.slice(1).flatMap(e=>e.assignments).filter(t).flatMap(e=>e.defID?[L(e.defID)]:[])}function Ef(e,t){let n=[],r=[];e.type===`INSTANCE`&&e.symbolData?.symbolID&&e.variableModeBySetMap&&r.push({path:[e.symbolData.symbolID],props:{variableModeBySetMap:e.variableModeBySetMap}});for(let i of Su(e)){let{guidPath:e,overriddenSymbolID:a,componentPropAssignments:o,...s}=i,c=e?.guids??[];if(!c.length)continue;let l=o??[];(a||l.length)&&n.push({owner:t,declaredPath:c,path:c,swap:a,assignments:l}),Object.keys(s).length&&r.push({path:c,props:s})}return{structural:n,claims:r}}function Df(e,t,n){for(let r of n??[]){let n=xf(r);n?.guidValue&&e.push(n.guidValue);let i=n?.slotContentIdValue?.guid;i&&(e.push(i),t.push(i))}}var Of=[];function kf(e,t){let n=[],r=e.symbolData?.symbolID;r&&n.push(r);for(let r of Su(e))r.overriddenSymbolID&&n.push(r.overriddenSymbolID),Df(n,t,r.componentPropAssignments);return Df(n,t,e.componentPropAssignments),n}function Af(e){let t=[];for(let n of e){let e=n.initialValue;e?.guidValue&&t.push(L(e.guidValue))}return t}function*jf({sources:e,children:t},n){let r=e.get(n);r&&(yield*uf(r,e=>{let n=Y(e);return(n===void 0?void 0:t.get(n))??[]}))}function Mf(e){let t=new Map,n=new Map,r=[],i=new Set,a=new Set,o=e=>{t.set(e,t.size),n.set(e,t.size-1),r.push(e),i.add(e)};for(let s of e.keys()){if(t.has(s))continue;o(s);let c=[{id:s,next:0}];for(;c.length>0;){let s=c[c.length-1],l=e.get(s.id)??[];if(s.next<l.length){let e=l[s.next++];t.has(e)?i.has(e)&&n.set(s.id,Math.min(n.get(s.id)??0,t.get(e)??0)):(o(e),c.push({id:e,next:0}));continue}c.pop();let u=c.at(-1);if(u&&n.set(u.id,Math.min(n.get(u.id)??0,n.get(s.id)??0)),n.get(s.id)!==t.get(s.id))continue;let d=[],f;do{if(f=r.pop(),f===void 0)break;i.delete(f),d.push(f)}while(f!==s.id);if(d.length>1||l.includes(s.id))for(let e of d)a.add(e)}}return a}function*Nf(e,t){let n=new Set;for(let r=t;r!==void 0;r=e(r)){if(n.has(r))return;n.add(r),yield r}}function Pf(e,t){let n=new Map;return r=>{let i=[],a=null;for(let o=r;o!==void 0;o=e(o)){let e=n.get(o);if(e!==void 0){a=e;break}if(i.includes(o))break;if(i.push(o),t.has(o)){a=o;break}}for(let e of i)n.set(e,a);return a}}function Ff(e,t){let n=new Set;for(let[,e]of t)for(let t of e)n.add(t);let r=Pf(e,n),i=new Map,a=(e,t)=>{let n=i.get(e);if(!n)i.set(e,[...t]);else for(let e of t)n.push(e)};for(let[e,n]of t){let t=r(e);t!==null&&a(t,n)}for(let t of n){let n=e(t),i=n===void 0?null:r(n);i!==null&&a(i,[t])}return i}function If(e,t){let n=new Map;for(let[t,r]of e)for(let e of r){let r=n.get(e);r?r.push(t):n.set(e,[t])}let r=new Set(t),i=[...t];for(let e=i.pop();e!==void 0;e=i.pop())for(let t of n.get(e)??[])r.has(t)||(r.add(t),i.push(t));return r}function Lf(e){let t=[],n=new Map,r=[],i=new Map;return{add(e){let a=Y(e);if(a===void 0)return;let o=kf(e,Of);for(let e of Of)i.set(L(e),a);Of.length=0;let s=e.componentPropDefs;if(!s){o.length>0&&t.push([a,o.map(L)]);return}let c=Af(s);c.length>0&&n.set(a,c),s.some(e=>e.parentPropDefId)&&r.push(a);let l=[...o.map(L),...c];l.length>0&&t.push([a,l])},slotAssigners:()=>i,reaching(){let i=[...t],a=new Map,o=(t,r)=>{if(t===void 0||r.has(t))return[];let i=a.get(t);if(i)return i;r.add(t);let s=n.get(t)??[],c=o(e(t),r),l=s;return s.length===0?l=c:c.length>0&&(l=[...s,...c]),a.set(t,l),l};for(let t of r){let n=o(e(t),new Set([t]));n.length>0&&i.push([t,[...n]])}let s=Ff(e,i),c=Mf(s);if(c.size===0)return c;let l=If(s,c);for(let[t,n]of i)if(n.some(e=>l.has(e)))for(let n of Nf(e,t))l.add(n);return l}}}function Rf(e){let t=Lf(t=>{let n=e.sources.get(t);return n&&X(n)});for(let n of e.sources.values())t.add(n);return{reaching:t.reaching(),slotAssigners:t.slotAssigners()}}function zf({sources:e}){let t=[];for(let[n,r]of e){let i=X(r);(i===void 0||!e.has(i))&&t.push({id:n,document:r.type===`DOCUMENT`})}return[...t.filter(e=>e.document),...t.filter(e=>!e.document)].map(e=>e.id)}function Bf(e,t){let n=[];for(let r of jf(e,t)){let i=Y(r),a=X(r);i!==void 0&&i!==t&&r.type===`SYMBOL`&&a!==void 0&&yf(e,a)===t&&n.push({ownerId:i,componentId:i,held:!0})}return n}function Vf(e){let t=e.whole(),{reaching:n,slotAssigners:r}=e.references(),i=t=>{let n=new Set;for(let i=t;!n.has(i);){if(n.add(i),yf(e.order,i)!==void 0)return i;let t;for(let n=i;n!==void 0&&t===void 0;){t=r.get(n);let i=e.order.sources.get(n);n=i&&X(i)}if(t===void 0)return i;i=t}return t},a=new Set,o=new Map,s=[],c=e=>{let t=s.findIndex(t=>t.componentId===e);return s.slice(t+1).find(e=>e.enteredBy!==null)?.enteredBy??void 0},l=(r,u)=>{o.set(r,`walking`),s.push({componentId:r,enteredBy:u});let d=new Map;for(let t of jf(e.order,r)){let e=Y(t);e!==void 0&&d.set(e,d.size)}let f=Bf(e.order,r),p=()=>[...e.discover(t,r,a).map(e=>({...e,ownerId:i(e.ownerId)})).filter(({ownerId:t})=>yf(e.order,t)===r),...f].toSorted((e,t)=>(d.get(e.ownerId)??0)-(d.get(t.ownerId)??0)),m=new Set,h=p();for(let e=0;e<h.length;e++){let{ownerId:r,componentId:i,held:s}=h[e],u=`${r} ${i}`;if(a.has(r)||m.has(u))continue;m.add(u);let d=bf(t,i),f=o.get(d);if(f===`walking`){let e=s?c(d):r;e!==void 0&&a.add(e)}else if(f===void 0&&n.has(d)&&t.sources.get(d)?.type===`SYMBOL`){let t=a.size;l(d,s?null:r),a.size!==t&&(h=p(),e=-1)}}s.pop(),o.set(r,`done`)};for(let t of zf(e.order))for(let r of jf(e.order,t)){let e=Y(r);e!==void 0&&r.type===`SYMBOL`&&n.has(e)&&!o.has(e)&&l(e,null)}return a}function Hf(e){let t;return{ensure(n,r){if(!(t||!e.references().reaching.has(n))){t=Vf(e);for(let e of t)r?.(e)}},dropped:()=>t??new Set}}function Uf(e,t){let n=e.properties;t.derivedTextData&&(n.derivedTextData=t.derivedTextData),t.fontSize!==void 0&&(n.fontSize=t.fontSize),t.lineHeight!==void 0&&(n.lineHeight=t.lineHeight),t.letterSpacing!==void 0&&(n.letterSpacing=t.letterSpacing),t.size&&(n.size=t.size,e.derivedSize=t.size),t.transform&&(n.transform=t.transform);let{fillGeometry:r,strokeGeometry:i,vectorData:a}=t;r&&(n.fillGeometry=r,e.inheritedOutlineScale&&(e.inheritedOutlineScale.fill={x:1,y:1})),i&&(n.strokeGeometry=i,e.inheritedOutlineScale&&(e.inheritedOutlineScale.stroke={x:1,y:1})),a&&(n.vectorData=a)}var Wf={styleIdForFill:[`fillPaints`,`backgroundPaints`,`backgroundColor`],styleIdForStrokeFill:[`strokePaints`],styleIdForText:[`fontName`,`fontVersion`,`fontSize`,`semanticWeight`,`semanticItalic`,`lineHeight`,`letterSpacing`,`textTracking`,`textDecoration`,`textCase`,`fontVariantCommonLigatures`,`fontVariantContextualLigatures`,`toggledOnOTFeatures`,`toggledOffOTFeatures`,`paragraphSpacing`,`paragraphIndent`,`listSpacing`],styleIdForEffect:[`effects`],styleIdForGrid:[`layoutGrids`]};function Gf(e){if(!x(e)||!x(e.guid))return!1;let{sessionID:t,localID:n}=e.guid;return t===R.sessionID&&n===R.localID}function Kf(e,t){let n=e?.[t];if(n!==void 0||!(t in ku))return n;let r=ku[t];return`absent`in r?r.absent:void 0}function qf(e,t,n){for(let r of Object.keys(Wf)){if(!Gf(t[r]))continue;let i=Wf[r];for(let r of i){if(r in t)continue;let i=Kf(n,r);i===void 0?Reflect.deleteProperty(e.properties,r):t[r]=structuredClone(i)}}}var Jf={fontSize:[`FONT_SIZE`],fontName:[`FONT_FAMILY`,`FONT_STYLE`],lineHeight:[`LINE_HEIGHT`],letterSpacing:[`LETTER_SPACING`],textDecoration:[],textCase:[],paragraphSpacing:[`PARAGRAPH_SPACING`],paragraphIndent:[`PARAGRAPH_INDENT`],listSpacing:[],leadingTrim:[]},Yf={textDecoration:`NONE`,textCase:`ORIGINAL`,paragraphSpacing:0,paragraphIndent:0,listSpacing:0,leadingTrim:`NONE`},Xf=[`variableConsumptionMap`,`parameterConsumptionMap`];function Zf(e){return new Set(Un(e).flatMap(e=>e.variableField===void 0?[]:[e.variableField]))}function Qf(e,t){return Jf[t].some(t=>e.has(t))}function $f(e,t){return(e??[]).filter(e=>e.variableField===void 0||!t.has(e.variableField))}function ep(e,t){for(let n of Xf){let r=e[n];if(!r)continue;let i=$f(r.entries,t);i.length===0?Reflect.deleteProperty(e,n):e[n]={...r,entries:i}}}function tp(e,t,n){let r=Un(t).filter(e=>e.variableField!==void 0&&n.has(e.variableField));if(ep(e.properties,n),r.length===0)return;let i=structuredClone(r),a=e.properties.parameterConsumptionMap?.entries??[];e.properties.parameterConsumptionMap={entries:[...a,...i]},zd(e,{parameterConsumptionMap:{entries:i}})}function np(e,t,n){if(`styleIdForText`in t)return;let r=Zf(t),i=$o.filter(e=>e in t||Qf(r,e));if(i.length===0)return;let a=n(e.properties.styleIdForText);if(!a)return;let o=Zf(a),s=e=>a[e]??Yf[e],c=i.filter(e=>s(e)!==void 0||Qf(o,e));for(let n of c){let r=s(n);Reflect.deleteProperty(t,n),r!==void 0&&Object.assign(e.properties,{[n]:structuredClone(r)})}let l=new Set(c.flatMap(e=>Jf[e]));ep(t,l),tp(e,a,l)}var rp=[`fontSize`,`fontName`,`fontVariations`,`detachOpticalSizeFromFontSize`,`letterSpacing`,`lineHeight`,`textCase`,`textAlignHorizontal`,`textAlignVertical`,`textAutoResize`,`styleIdForText`,`fontVariantCommonLigatures`,`fontVariantContextualLigatures`];function ip(e,t){if(`derivedTextData`in t)return;let n=t.textData;(n!==void 0&&Object.entries(n).some(([t,n])=>!v(n,e.textData?.[t]))||rp.some(n=>n in t&&!v(e[n],t[n])))&&(e.derivedTextData=void 0)}function ap(e,t){if(!t)return[];let n=mf(e.get(L(t))?.overrideKey);return n?[t,n]:[t]}function op(e,t,n){let r=e.symbolData?.symbolID;return t?[...r?[r]:[],...n].filter(e=>!Z(e,t)):[]}function sp(e,t,n,r,i,a){let o=n.symbolData?.symbolID,s=op(t,o,r),c=[...ap(e,t.symbolData?.symbolID),...ap(e,o)],l=e=>c.some(t=>Z(t,e)),u=[{assignments:n.componentPropAssignments??[],rank:a,ownerId:Y(t)}],d=[],f,p=(t,n)=>{if(!o)throw Error(`Swap target is not an instance`);Z(o,t)||s.push(o),o=t,f=n;for(let t of ap(e,o))l(t)||c.push(t)};for(let e of i){let t=e.path.length===0||l(e.path[0]);if(!t||e.path.length>1){d.push(t?{...e,path:e.path.slice(1)}:e);continue}e.swap&&p(e.swap,e.owner),e.assignments.length&&u.push({assignments:e.assignments,rank:e.owner.rank,ownerId:e.owner.id})}return{effective:o,replaced:s,swappedBy:f,groups:u,descendant:d}}function cp(e,t){let n=e.get(t.sourceId);if(n?.type===`INSTANCE`)return t.properties.name;let r=n?.parentIndex?.guid,i=r?e.get(L(r)):void 0;return i?.isStateGroup===!0?i.name:t.properties.name}function lp(e,t){let n=Du(t.varValue?.value);return!!n&&!e.has(L(n))}function up(e,t){return t?{mainComponentId:t.mainComponentId??t.sourceId,mainComponentOverrideKey:t.mainComponentOverrideKey??t.overrideKey,propertyClaims:[...t.propertyClaims],variableBindingScales:{...t.variableBindingScales},hasOwnName:e.get(t.sourceId)?.type===`INSTANCE`&&t.hasOwnName}:{mainComponentId:null,mainComponentOverrideKey:void 0,propertyClaims:[],variableBindingScales:{},hasOwnName:!1}}function dp(e){e.scaleSavedInOwnEffectBindings=q(e.properties)?.uniformScaleFactor}function fp(e,t,n,r,{effective:i,replaced:a,groups:o},{base:s,children:c},l){let u=n.symbolData?.symbolID,[,d]=ap(e,u),f=s&&i&&!Z(u,i)&&r.type===`INSTANCE`?ve(r,[`fillPaints`,`styleIdForFill`]):r,p={sourceId:t,sourceComponentId:u,sourceComponentOverrideKey:d,...up(e,s),bindingClaims:l,overrideKey:mf(r.overrideKey),properties:{...s&&ve(s.properties,Iu),...f,...i&&r.symbolData?{symbolData:{...r.symbolData,symbolID:i}}:{},...kn(s?.properties??{},r)},children:c};return r.effects&&dp(p),r.type===`INSTANCE`&&(p.properties.componentPropAssignments=o.flatMap(e=>e.assignments).filter(t=>!lp(e,t)),p.ownerAssignedProperties=Tf(o,t=>!lp(e,t))),s&&a.length&&!p.hasOwnName&&(p.properties.name=s.defaultInstanceName??s.properties.name),p.defaultInstanceName=cp(e,p),p}var pp={childrenOf:e=>e.children,isInstance:e=>e.mainComponentId!==null};function mp(e){return uf(e,e=>e.children)}var hp=class extends Error{diagnostic;constructor(e,t){super(t),this.diagnostic=e,this.name=`InstancePathError`}},gp=class extends Error{count;constructor(e,t){super(`Expected one instance-path target for ${L(t)}; found ${e}`),this.count=e,this.name=`SegmentError`}};function _p(e,t,n,r){return new hp({ownerId:e,mainComponentId:t,path:structuredClone(n),reason:r.count===0?`missing-target`:`ambiguous-target`},`Override declared by ${e}, path [${n.map(L).join(`, `)}]: ${r.message}`)}function vp(e,t){let n=L(t),{count:r,match:i}=lf(e.children,pp,e=>Z(e.overrideKey,t)||e.sourceId===n);if(!i)throw new gp(r,t);return i}function yp(e,t){return Z(e.properties.symbolData?.symbolID,t)||Z(e.mainComponentOverrideKey,t)||Z(e.sourceComponentOverrideKey,t)||Z(e.sourceComponentId,t)}function bp(e,t){let n=e;for(let[r,i]of t.entries())r===0&&yp(e,i)||(n=vp(n,i));return n}function xp(e,t,n=()=>new Set){return{index:e,options:t,assignedFields:new WeakMap,replacedComponents:new WeakMap,dropped:n}}function Sp(e,t,n){let r=t=>{let n=e.sources.get(t);return n&&X(n)},i=new Set;for(let e=r(n);e!==void 0;e=r(e)){if(e===t)return!0;if(i.has(e))return!1;i.add(e)}return!1}function Cp(e){let t=[e.mainComponentId??e.sourceId],n=e=>{if(e.slotContentId!==void 0&&t.push(e.slotContentId),!pp.isInstance(e))for(let t of e.children)n(t)};for(let t of e.children)n(t);return t}function wp({index:e,dropped:t},n,r){let i=t();if(i.size===0)return!1;let a=Cp(n);for(let t of i){let n=e.sources.get(t);if(n&&hf(n,r)&&a.some(n=>Sp(e,n,t)))return!0}return!1}function Tp({index:e,assignedFields:t},n,r,i,a){let o=t.get(i),s=Object.fromEntries(Object.entries(a.props).filter(([e])=>{let t=o?.get(e);return t===void 0||t>=r}));np(i,s,e.textStyle),Object.keys(s).length!==0&&(qf(i,s,e.sources.get(i.sourceId)),zd(i,s),ip(i.properties,s),Object.assign(i.properties,vn(s),Ln(i.properties,s)),`name`in s&&(i.hasOwnName=!0),`effects`in s&&dp(i),n.propertyClaims.push({declaredBy:n.sourceId,path:structuredClone(a.path),properties:s}))}function Ep(e,t,n){let{index:r,replacedComponents:i}=e,a=t;for(let[t,o]of n.entries()){let s=n.slice(t);if((i.get(a)??[]).some(e=>vf(r,e,s)))return!0;if(!(t===0&&yp(a,o)))try{a=vp(a,o)}catch(t){if(!(t instanceof gp))throw t;return t.count===0&&wp(e,a,o)}}return!1}function Dp(e,t,n){try{return bp(t,n)}catch(r){if(!(r instanceof gp))throw r;let i=_p(t.sourceId,t.mainComponentId,n,r);if(i.diagnostic.reason===`missing-target`&&Ep(e,t,n))return;let{options:a}=e;if(!a.onUnresolvedProperty)throw i;a.onUnresolvedProperty(i.diagnostic);return}}function Op(e,t,n,r){for(let i of r){let r=Dp(e,t,i.path);r&&Tp(e,t,n,r,i)}}function kp(e,t,n){if(!e.options.derivedBounds)return;let r=n.derivedSymbolData;for(let n of r??[]){let r=n.guidPath?.guids;if(!r?.length)continue;let i=Dp(e,t,r);!i||i===t||Uf(i,n)}}var Ap=new Set,jp=new WeakMap;function Mp(e,t,n){for(let r of Un(e))sn(r.variableData,e=>{let r=t(e);r&&n.add(r)});for(let r of e.textData?.styleOverrideTable??[])Mp(r,t,n);for(let r of Su(e))Mp(r,t,n)}function Np(e){let t=q(e)?.symbolID,n=Su(e).flatMap(({overriddenSymbolID:e})=>e?[e]:[]);return t?[t,...n]:n}function Pp({sources:e,children:t,variables:n}){let r=i=>{let a=jp.get(i);if(a)return a;jp.set(i,Ap);let o=new Set;Mp(i,n.variableIdOf,o);let s=new Set;for(let e of o)for(let t of n.collectionsReachedFrom(e))s.add(t);let c=e=>{for(let t of e?r(e):Ap)s.add(t)},l=Y(i),u=l?t.get(l):void 0;for(let e of u??[])c(e);for(let t of Np(i))c(e.get(L(t)));let d=s.size?s:Ap;return jp.set(i,d),d};return r}var Fp=new Map,Ip=[],Lp=new WeakMap,Rp=new WeakMap;function zp(e){let t=e?.variableModeBySetMap;if(!e||typeof t!=`object`||!t)return;let n=Lp.get(t);if(n)return n;let r=yn(e);return Lp.set(t,r),r}function Bp(e,...t){let n=t.filter(e=>!!e?.size);if(n.length===0)return e;let r=new Map(e);for(let[t,i]of n.flatMap(e=>[...e])){let n=i??e.get(t);n?r.set(t,n):r.delete(t)}return r}function Vp(e){let t=Rp.get(e);if(t)return t;let n=new Map;return Rp.set(e,n),n}function Hp(e){return e.flatMap(({path:e,props:t})=>{let n=zp(t);return n&&e.length?[{path:e,modes:n}]:[]})}function Up(e,t){return e.flatMap(e=>{let n=t(e.path[0])?e.path.slice(1):e.path;return n.length?[{path:n,modes:e.modes}]:[]})}function Wp(e){if(e.length<2)return e[0];let t=new Map;for(let[n,r]of e.flatMap(e=>[...e]))t.has(n)||t.set(n,r);return t}function Gp(e,t){let n=[],r=[],i=[];for(let a of e)if(!hf(t,a.path[0]))i.push(a);else if(a.path.length===1)n.push(a.modes);else{let e={path:a.path.slice(1),modes:a.modes};r.push(e),i.push(e)}if(!(n.length===0&&r.length===0))return{ending:Wp(n),continuing:r,passing:i}}function Kp(e){let{sources:t,variables:n}=e,r=Vp(t),i=Pp(e),a=e=>e?t.get(L(e)):void 0,o=e=>{let n=r.get(e);if(n)return n;let i=t.get(e),s=i?X(i):void 0,c=s?o(s):Fp,l=i?.type===`INSTANCE`?a(i.symbolData?.symbolID):void 0,u=Bp(c,zp(i)??zp(l));return r.set(e,u),u},s=(e,t)=>e.get(t)??n.defaultModes.get(t),c=(e,t,n)=>{let r=o(n);if(e.placed===r)return!1;let a=i(t),c=e.expandedComponent?i(e.expandedComponent):a,l=t=>(a.has(t)||c.has(t))&&s(e.placed,t)!==s(r,t);return[...e.placed.keys(),...r.keys()].some(l)},l=(e,t,n)=>{if(n.length===0)return Ip;let r=e.symbolData?.symbolID,i=[a(t),a(r)];return Up(n,e=>Z(e,t)||Z(r,e)||i.some(t=>t!==void 0&&hf(t,e)))};return{atParentOf(e){let n=t.get(e),r=n?X(n):void 0;return{placed:r?o(r):Fp,descendantClaims:Ip}},enter(e,t,n,r){if(e.expandedComponent===t)return e;let i=e.descendantClaims.length?Gp(e.descendantClaims,t):void 0,o=zp(t),s=i?.ending;if(!n)return!o&&!i?e:{placed:Bp(e.placed,o,s),descendantClaims:i?.passing??e.descendantClaims};let c=a(n),u=[...i?.continuing??Ip,...Hp(r)];return{placed:Bp(e.placed,o??zp(c),s),descendantClaims:l(t,n,u),expandedComponent:c}},applySavedSize(e,t,n){t.type!==`INSTANCE`||!t.size||(e.properties.size=structuredClone(t.size),c(n,t,e.sourceId)||(e.derivedSize=structuredClone(t.size)))}}}function qp(e,t,n){if(t===1&&n===1)return;let r=e.inheritedOutlineScale??{fill:{x:1,y:1},stroke:{x:1,y:1}};e.inheritedOutlineScale={fill:{x:r.fill.x*t,y:r.fill.y*n},stroke:{x:r.stroke.x*t,y:r.stroke.y*n}}}function Jp(e,t,n){if(!t?.properties.size||!n.size)return;let r=wu(n);Yp(e,{x:t.properties.size.x*r,y:t.properties.size.y*r},n.size)}function Yp(e,t,n){if(t.x===n.x&&t.y===n.y)return;let r=e.properties.stackMode&&e.properties.stackMode!==`NONE`;for(let i of e.children){let e=i.properties;if(r&&e.stackPositioning!==`ABSOLUTE`||!e.size)continue;let a=e.transform??{m00:1,m01:0,m02:0,m10:0,m11:1,m12:0},o=wt({x:a.m02,y:a.m12,width:e.size.x,height:e.size.y},{width:t.x,height:t.y},{width:n.x,height:n.y},rc(e.horizontalConstraint),rc(e.verticalConstraint),Oc(e)),s={x:o.width,y:o.height};Yp(i,e.size,s),e.type===`VECTOR`&&e.size.x>0&&e.size.y>0&&qp(i,s.x/e.size.x,s.y/e.size.y),e.size=s,e.transform=Xp(a,o)}}function Xp(e,t){let n={...e,m02:t.x,m12:t.y};return t.flipsX&&(n.m00=-e.m00,n.m10=-e.m10,n.m02+=t.width*e.m00,n.m12+=t.width*e.m10),t.flipsY&&(n.m01=-e.m01,n.m11=-e.m11,n.m02+=t.height*e.m01,n.m12+=t.height*e.m11),n}var Zp=(e,t)=>({x:e.x*t,y:e.y*t});function Qp(e,t){e.fontSize!==void 0&&(e.fontSize*=t);for(let n of[`lineHeight`,`letterSpacing`]){let r=e[n];r?.units===`PIXELS`&&(e[n]={...r,value:r.value*t})}if(e.textData?.styleOverrideTable){e.textData=structuredClone(e.textData);for(let n of e.textData.styleOverrideTable??[])Qp(n,t)}if(!e.derivedTextData)return;let n=structuredClone(e.derivedTextData);n.layoutSize&&=Zp(n.layoutSize,t),n.truncatedHeight!==void 0&&(n.truncatedHeight*=t);for(let e of n.glyphs??[])e.position=Zp(e.position,t),e.fontSize*=t;for(let e of n.baselines??[])e.position=Zp(e.position,t),e.width*=t,e.lineHeight*=t,e.lineAscent*=t,e.lineY!==void 0&&(e.lineY*=t);e.derivedTextData=n}var $p=[`stackPadding`,...Object.values(Nu)],em=[`strokeWeight`,`cornerRadius`,`rectangleTopLeftCornerRadius`,`rectangleTopRightCornerRadius`,`rectangleBottomLeftCornerRadius`,`rectangleBottomRightCornerRadius`],tm=[`fontSize`,`lineHeight`,`letterSpacing`,`textData`,`derivedTextData`],nm=[...$p,...em,...tm,`dashPattern`,`effects`,`size`,`transform`];function rm(e,t){for(let n of em){let r=e[n];typeof r==`number`&&(e[n]=r*t)}e.dashPattern&&=e.dashPattern.map(e=>e*t),e.effects&&=e.effects.map(e=>({...e,offset:e.offset?{x:e.offset.x*t,y:e.offset.y*t}:e.offset,radius:typeof e.radius==`number`?e.radius*t:e.radius,spread:typeof e.spread==`number`?e.spread*t:e.spread}))}function im(e,t){let n=wu(t);if(!Number.isFinite(n)||n<=0)throw Error(`Invalid instance uniform scale`);if(n!==1){for(let t of mp(e)){t.layoutScale=(t.layoutScale??1)*n;for(let e of Object.keys(t.variableBindingScales??{}))t.variableBindingScales&&e!==`opacity`&&e!==`rotation`&&(t.variableBindingScales[e]*=n);let e=t.properties;Qp(e,n),rm(e,n);for(let t of $p){let r=e[t];typeof r==`number`&&(e[t]=r*n)}e.type===`VECTOR`&&qp(t,n,n),e.size&&={x:e.size.x*n,y:e.size.y*n},e.transform&&={...e.transform,m02:e.transform.m02*n,m12:e.transform.m12*n},t.derivedSize&&={x:t.derivedSize.x*n,y:t.derivedSize.y*n}}for(let n of nm){let r=t[n];r!==void 0&&Object.assign(e.properties,{[n]:structuredClone(r)})}}}function am(e){let t=e.componentLoops??Hf({order:e,references:sm(()=>Rf(e)),whole:()=>e,discover:lm}),n=n=>(r,i={})=>um(e,r,n,i,{loops:t,dropped:t.dropped});return{instance:n(`INSTANCE`),component:n(`SYMBOL`),page:n(`CANVAS`)}}function om(e){return Hf({...e,discover:lm})}function sm(e){let t;return()=>(t??={current:e()}).current}var cm=()=>void 0;function lm(e,t,n){let r=[];return um(e,t,`SYMBOL`,{onUnresolvedProperty:cm,onUnresolvedAssignment:cm,onMissingComponent:cm,onMissingSlotContent:cm},{dropped:()=>n,onChoice:e=>r.push(e)}),r}function um(e,t,n,r,i){let{sources:a,children:o}=e,s=[],c=Kp(e),l=xp(e,r,i.dropped),u=({boundary:t})=>t?.replaced.some(n=>vf(e,n,t.path))??!1,d=(e,t)=>{if(t.count===0&&u(e))return;let n=_p(e.owner.id,e.owner.mainComponentId,e.declaredPath,t);if(t.count!==0||!r.onUnresolvedAssignment)throw n;e.owner.unresolved.push({...n.diagnostic,assignments:structuredClone(e.assignments)})},f=(t,n)=>{let r=new Map;for(let i of n){let[n]=i.path,{count:a,topChild:o}=_f(e,t,n);if(!o?.guid){d(i,new gp(a,n));continue}let s=L(o.guid),c=hf(o,n),l={...i,path:c?i.path.slice(1):i.path},u=r.get(s);u?u.push(l):r.set(s,[l])}return r},p=(e,t)=>{let n=[],i=new Map,o=[],s,c,l=wf(e,t,(e,t)=>{if(n.push(e),t.origin===`assignment`&&t.rank!==void 0&&i.set(e.field,t.rank),e.field===`symbolData`&&t.rank!==void 0&&t.ownerId&&(c={ownerId:t.ownerId,rank:t.rank}),e.field===`symbolData`)for(let e of t.superseded??[])e.guidValue&&o.push(e.guidValue);if(e.field===`slotContent`){let e=Du(t.value);s=e?L(e):void 0}});if(s&&!a.has(s)){if(!r.onMissingSlotContent)throw Error(`Missing slot content ${s}`);r.onMissingSlotContent({slotId:Y(e)??``,slotContentId:s}),s=void 0}return{source:l,claims:n,bound:i,symbolOwner:c,superseded:o,slotContent:s}},m=(e,t)=>{let n=s.length-1;for(;n>=0&&s[n].componentId!==e;)n--;if(n<0)return!1;let{rank:r}=s[n];return t<r?!1:s.slice(n+1).every(e=>e.chosenAt>=r)},h=e=>r.onCyclicComponent?.({instanceId:e}),g=(e,{effective:t,swappedBy:n},r,a)=>{if(!t)return;let o=L(t),s=n?{ownerId:n.id,rank:n.rank}:r??{ownerId:e,rank:a};return i.onChoice?.({ownerId:s.ownerId,componentId:o}),i.loops?.ensure(o,h),m(o,s.rank)?(i.loops&&h(e),null):s},_=(e,t,n,o,u,d)=>{r.onProgress?.();let f=a.get(e);if(!f)throw Error(`Missing source node ${e}`);d===void 0&&i.loops?.ensure(e,h);let m=p(f,t),{source:_}=m,x=f.type===`SYMBOL`||d!==void 0;x&&s.push({componentId:e,rank:o,chosenAt:d??o});try{let i={id:e,rank:o,mainComponentId:null,unresolved:[]},s=Ef(_,i),d=[...s.structural,...n].sort((e,t)=>t.owner.rank-e.owner.rank),p=sp(a,f,_,m.superseded,d,o),h=g(e,p,m.symbolOwner,o);if(h===null)return null;let x=c.enter(u,f,p.effective,s.claims),S;S=p.effective&&h?v(i,{...p,effective:p.effective},o,h.rank,x):m.slotContent?b(m.slotContent,p.descendant,o,x):y(e,_,t,p.groups,p.descendant,o,x);let C=fp(a,e,f,_,p,S,m.claims);m.slotContent&&(C.slotContentId=m.slotContent),l.assignedFields.set(C,m.bound),S.base&&p.replaced.length&&l.replacedComponents.set(C,p.replaced),Rd(C,_);let te=S.dangling?s.claims.filter(({path:e})=>e.length===1&&yp(C,e[0])):s.claims;ee(C,S.base,_,te,o,!S.dangling,x);for(let e of i.unresolved)r.onUnresolvedAssignment?.({...e,mainComponentId:C.mainComponentId});return C}finally{x&&s.pop()}},v=(t,{effective:n,replaced:o,groups:s,descendant:c},l,u,d)=>{let f=L(n);if(!a.has(f)||i.dropped().has(f)){if(!r.onMissingComponent)throw Error(`Missing source node ${f}`);return r.onMissingComponent({ownerId:t.id,componentId:f}),{base:null,children:[],dangling:!0}}t.mainComponentId=bf(e,f);let p=c.map(e=>o.length?{...e,boundary:{replaced:o,path:e.path}}:e),m=s.filter(e=>e.assignments.length).map(e=>({owner:{...t,id:e.ownerId??t.id,rank:e.rank},declaredPath:[],path:[],assignments:e.assignments})),h=_(f,[],[...m,...p],l+1,d,u);return h?{base:h,children:h.children}:{base:null,children:[],dangling:!0}},y=(e,t,n,r,i,a,o)=>{let s=t.type===`SYMBOL`?r.reduce((e,t)=>Sf(e,t.assignments,t.rank,t.ownerId),Cf(t)):n;return x(e,s,i,a,o)},b=(e,t,n,r)=>x(e,[],t,n,r),x=(e,t,n,r,a)=>{let s=f(e,n);return{base:null,children:(o.get(e)??[]).flatMap(e=>{if(!e.guid)throw Error(`Indexed child has no GUID`);let n=L(e.guid);return i.dropped().has(n)?[]:_(n,t,s.get(n)??[],r+1,a)??[]})}},ee=(e,t,n,r,i,a,o)=>{Op(l,e,i,r),im(e,n),Jp(e,t,n),c.applySavedSize(e,n,o),a&&kp(l,e,n)};if(a.get(t)?.type!==n){let e={INSTANCE:`an instance`,SYMBOL:`a component`,CANVAS:`a page`}[n];throw Error(`Expected ${e} source`)}let S=_(t,[],[],0,c.atParentOf(t));if(!S)throw Error(`Instance ${t} would contain its own component`);return S}function dm(e,t){let n=Te();return n.orderKey=e.properties.parentIndex?.position??null,n.fig.layout=t.source?.fig.layout??null,n.fig.uniformScaleFactor=q(e.properties)?.uniformScaleFactor??null,n}var fm=new Set([`childIds`,`source`,`instanceOverrides`]);function pm(e){return e instanceof Map||e instanceof Set?!0:typeof e!=`object`||!e||ArrayBuffer.isView(e)?!1:Object.values(e).some(pm)}var mm=new WeakSet;function hm(e){return mm.has(e)?!0:pm(e)?!1:(mm.add(e),!0)}function gm(e,t){for(let n of Object.keys(e)){if(fm.has(n))continue;let r=Reflect.get(e,n),i=Reflect.get(t,n);r===i||typeof r!=`object`||!r||typeof i!=`object`||!i||!(Array.isArray(r)&&Array.isArray(i)&&r.length+i.length===0)&&(!v(r,i)||!hm(i))||Reflect.set(e,n,i)}let n=e.source.fig.layout,r=t.source.fig.layout;n&&n!==r&&v(n,r)&&(e.source.fig.layout=r)}function _m(e,t){let n=t.inheritedOutlineScale;n&&(e.fillGeometry&&=ke(e.fillGeometry,n.fill.x,n.fill.y),e.strokeGeometry&&=ke(e.strokeGeometry,n.stroke.x,n.stroke.y))}function vm(e){if(e===`DOCUMENT`||e===`VARIABLE`)throw Error(`Cannot materialize ${e} as an instance descendant`)}function ym(e,t,n,r,i={}){let{blobs:a=[],sourceChildren:o=new Map,existingNodes:s=new Map,recordId:c,motion:l}=i;if(!e.getNode(t))throw Error(`Missing materialization parent`);let u=new Map,d=t=>{if(u.has(t))throw Error(`Repeated or cyclic instance occurrence`);let n=Hc(t.properties,a,`occurrence`);l&&Object.assign(n,l(t.properties)),_m(n,t),n.nodeType===`TEXT`&&t.derivedSize&&(n.derivedLayout={width:t.derivedSize.x,height:t.derivedSize.y}),vm(n.nodeType);let i=s.get(t);if(i&&(e.getNode(i.id)!==i||i.type!==n.nodeType))throw Error(`Invalid preallocated occurrence ${t.sourceId}`);u.set(t,n);let c=o.get(t);if(c&&e.getNode(c)?.type!==n.nodeType)throw Error(`Invalid source child for ${t.sourceId}`);if(t.mainComponentId!==null){let n=r.get(t.mainComponentId);if(!n||e.getNode(n)?.type!==`COMPONENT`)throw Error(`Missing materialized component ${t.mainComponentId}`)}for(let e of t.children)d(e)};d(n);let f=new Map(s),p=(e,t,n)=>{if(n)for(let r of e.bindingClaims)r.origin===`assignment`&&r.field===`visible`&&E(n.instanceOverrides,n.id,t.id,`visible`,t.visible)},m=(t,n,r,i,a)=>{let o=a?void 0:c?.(t);return o?e.createNodeWithId(o,n,r,i):e.createNode(n,r,i)},h=(t,i,a)=>{let c=u.get(t);if(!c)throw Error(`Missing prepared occurrence`);let{nodeType:l,...d}=c;vm(l);let g=dm(t,c),_=Object.assign(d,{variableAssignmentScales:Fd(t),componentScale:Pd(t),variableBindingScales:{...Bn(d.boundVariables??{},t.layoutScale??1,t.variableBindingScales),...Cn(d.variableBindingScales,t.scaleSavedInOwnEffectBindings)},componentId:t.mainComponentId===null?o.get(t)??null:r.get(t.mainComponentId),source:g}),v=s.get(t);if(v&&v.parentId!==i)throw Error(`Preallocated occurrence has wrong parent ${t.sourceId}`);let y=v??m(t,l,i,_,a);v&&e.updateNode(v.id,_);let b=e.getNode(o.get(t)??``);if(b&&gm(y,b),f.set(t,y),v&&t!==n&&y.type===`COMPONENT`)return y;p(t,y,a),bm(a,y,t);let x=o.get(t);return a&&t.mainComponentId!==null&&x&&(E(a.instanceOverrides,a.id,y.id,`sourceComponentId`,x),e.getNode(x)?.componentId!==y.componentId&&E(a.instanceOverrides,a.id,y.id,`componentId`,y.componentId)),y.childIds=t.children.map(e=>h(e,y.id,y.type===`INSTANCE`?y:a).id),y},g=h(n,t);return Tm(e,f),{root:g,nodes:f}}function bm(e,t,{ownerAssignedProperties:n=[]}){if(e)for(let r of n)Object.hasOwn(t.componentPropertyAssignments,r)&&E(e.instanceOverrides,e.id,t.id,Ue(r),t.componentPropertyAssignments[r])}function xm(e,t,n){return e.kind===`text`?typeof t==`object`&&!!t&&`characters`in t:e.kind!==`text-style`||!!n.textStyleId||Gf(t)}function Sm(e,t,n,r){if(!Array.isArray(r))return;let i=!1;for(let[a,o]of r.entries()){if(!o.colorVar?.value?.alias)continue;let r=we(`${n}/${a}/color`);E(e.instanceOverrides,e.id,t.id,r,t.boundVariables[`${n}/${a}/color`]??null),i=!0}i&&E(e.instanceOverrides,e.id,t.id,`boundVariables`)}function Cm(e,t,n){if(n.variableModeBySetMap)for(let r of yn(n).keys()){let n=Pe(r);E(e.instanceOverrides,e.id,t.id,n)}}function wm(e,t,n){if(!Array.isArray(n))return;let r=!1,i=fn(n);for(let[a,o]of n.entries()){let n=i[a];if(n!==null)for(let i of pe){if(!Sn(o,i))continue;let a=me(n,i);E(e.instanceOverrides,e.id,t.id,we(a),t.boundVariables[a]??null),r=!0}}r&&E(e.instanceOverrides,e.id,t.id,`boundVariables`)}function Tm(e,t){for(let[n,r]of t)if(r.type===`INSTANCE`)for(let i of n.propertyClaims){let a=bp(n,i.path),o=t.get(a);if(!o)throw Error(`Unmaterialized property claim target`);for(let e of Object.keys(ku)){if(!(e in i.properties))continue;let t=ku[e];if(xm(t,i.properties[e],o)){for(let e of t.scene){let t=o[e];E(r.instanceOverrides,r.id,o.id,e,structuredClone(t))}t.kind===`paint`&&Sm(r,o,t.scene[0],i.properties[e]),e===`effects`&&wm(r,o,i.properties[e])}}Ld(e,r,o,i.properties),Cm(r,o,i.properties)}}function Em(e){let t=[];return Tu(e,e=>{let n=e.componentPropAssignments??[];for(let e of n){let n=Du(xf(e));n&&t.push(L(n))}}),t}function Dm(e,t=new Set){for(let n of e.children)n.slotContentId!==void 0&&t.add(n.slotContentId),Dm(n,t);return t}function Om(e,t){let n={records:[],hidden:[]},r=(e,r)=>{let i=t.get(r);i&&n.records.push([e,i.id])},i=e=>{let r=t.get(e),i=e.properties.componentPropAssignments??[],a=Dm(e),o=i.filter(e=>{let t=Du(e.varValue?.value);return t!==void 0&&!a.has(L(t))});r&&o.length>0&&n.hidden.push([r.id,o])},a=e=>{for(let t of e.children){if(t.slotContentId===void 0){a(t);continue}r(t.slotContentId,t);for(let e of t.children)o(e,!0)}},o=(e,t)=>{if(t&&r(e.sourceId,e),e.mainComponentId===null){for(let n of e.children)o(n,t);return}i(e),a(e)};return o(e,!1),n}function km(e,t,n){if(e.mainComponentId===null){for(let r of e.children)km(r,t,n);return}let r=n.get(e.mainComponentId);if(!r)throw Error(`Missing component occurrence ${e.mainComponentId}`);let i=r.materialized.nodes,a=(e,r)=>{let o=i.get(r),s=new Map((o?t.getChildren(o.id):[]).map((e,t)=>[e.id,t])),c=new Map(r.children.map(e=>[e.sourceId,e])),l=e=>{let t=c.get(e.sourceId),n=t&&i.get(t);return n&&s.get(n.id)};e.children=e.children.filter(e=>l(e)!==void 0).toSorted((e,t)=>(l(e)??0)-(l(t)??0));for(let r of e.children){let e=c.get(r.sourceId);r.mainComponentId!==null||r.slotContentId||!e?km(r,t,n):a(r,e)}};a(e,r.occurrence)}function*Am(e,t){let n=new Map;for(let e of t.children){if(n.has(e.sourceId))throw Error(`Ambiguous source child ${e.sourceId}`);n.set(e.sourceId,e)}for(let t of e.children){let e=n.get(t.sourceId);if(!e)throw Error(`Missing source child ${t.sourceId}`);yield[t,e]}}function jm(e,t){let n=new Map,r=(e,i)=>{let a=t.materialized.nodes.get(i);if(a){n.set(e,a);for(let[t,n]of Am(e,i))r(t,n)}};return r(e,t.occurrence),n}function Mm(e,t,n){let r=[],i=(e,n,a,o)=>{for(let[s,c]of Am(e,n)){let e=t.nodes.get(s),n=o.get(c);if(!e||!n)throw Error(`Missing materialized correspondence for ${s.sourceId}`);r.push({owner:a,target:e,source:n}),!s.slotContentId&&s.mainComponentId===c.mainComponentId&&i(s,c,a,o)}};for(let r of mp(e)){if(r.mainComponentId===null)continue;let e=n.get(r.mainComponentId),a=t.nodes.get(r);if(!e||!a)throw Error(`Missing component ${r.mainComponentId}`);i(r,e.occurrence,a,e.materialized.nodes)}for(let{owner:e,target:t,source:n}of r)E(e.instanceOverrides,e.id,t.id,`sourceComponentId`,n.id),t.type===`INSTANCE`&&t.componentId!==n.componentId&&E(e.instanceOverrides,e.id,t.id,`componentId`,t.componentId)}function Nm(e,t){let n=new Map,r=(e,t,o)=>{for(let[s,c]of Am(e,t)){let e=o.get(c);if(!e)throw Error(`Unmaterialized source child ${c.sourceId}`);if(n.set(s,e.id),s.mainComponentId!==null)i(s);else if(s.slotContentId)for(let e of s.children)a(e);else r(s,c,o)}},i=e=>{if(e.mainComponentId===null)throw Error(`Expected instance occurrence`);let n=t.get(e.mainComponentId);if(!n)throw Error(`Missing component occurrence ${e.mainComponentId}`);r(e,n.occurrence,n.materialized.nodes)},a=e=>{if(e.mainComponentId!==null)i(e);else for(let t of e.children)a(t)};return a(e),n}function Pm(e,t){for(let n of t){let t=It(e,n);t.effects&&e.updateNode(n.id,t)}}function Fm(e,t,n,r=new Map){let i=new Map;for(let e of n)e.type===`INSTANCE`&&ye(e.instanceOverrides,(t,n)=>{if(n!==`width`&&n!==`height`)return;let r=t||e.id,a=i.get(r)??new Set;a.add(n),i.set(r,a)});for(let a of n){let n={...Bn(a.boundVariables,r.get(a.id)??1,a.variableBindingScales),...Cn(a.variableBindingScales)};e.updateNode(a.id,{variableBindingScales:n});for(let r in a.boundVariables){if((r===`width`||r===`height`)&&t.has(a.id)||i.get(a.id)?.has(r))continue;let o=a.boundVariables[r],s=e.variables.get(o);if(!s)continue;let c=e.getNodeVariableModeId(a.id,s.collectionId),l=e.resolveVariable(o,c);if(typeof l!=`number`)continue;let u=An(r,r===`opacity`?l:l*(n[r]??1));u&&e.updateNode(a.id,u)}}}function Im(e,t){for(let n of t){Nt(e,n,{fills:n.fills,strokes:n.strokes});for(let t of Object.keys(n.boundVariables)){let r=he(t);r&&Mt(e,n,r.list)&&Rt(e,n,t)}}}function Lm(e){return e.styleRuns.find(e=>e.start===0)?.style.fontSize??e.fontSize}function Rm(e,t){let n=Lm({...e,...t});return n!==Lm(e)&&e.derivedTextGlyphs?.[0]?.fontSize===n}function zm(e,t){return Rm(e,t)?{...t,derivedLayout:e.derivedLayout,derivedTextGlyphs:e.derivedTextGlyphs}:t}function Bm(e,t){let n=Ft(e);for(let r of t){let t=Pt(e,r,n);Je(t)||e.updateNode(r.id,zm(r,t))}}function Vm(e,t){for(let n of t){if(n.boundVariables.visible){let{visible:t}=Lt(e,n);t!==void 0&&e.updateNode(n.id,{visible:t})}if(n.type!==`TEXT`)continue;let t=n.boundVariables.text;if(!t)continue;let r=Vt(e.resolveVariableForNode(n.id,t));r===void 0||r===n.text||e.updateNode(n.id,{text:r})}}function Hm(e,t,n,r){let i=r??new Map;if(!r)for(let t of e.getAllNodes())for(let e of t.componentPropertyDefinitions)i.set(e.id,e.type);for(let e of n){let n;e.componentPropertyDefinitions.forEach((r,a)=>{if(i.set(r.id,r.type),r.type!==`INSTANCE_SWAP`)return;let o=t.get(r.defaultValue);o&&(n??=[...e.componentPropertyDefinitions],n[a]={...r,defaultValue:o})}),n&&(e.componentPropertyDefinitions=n)}for(let e of n){let n;for(let r in e.componentPropertyAssignments){if(i.get(r)!==`INSTANCE_SWAP`)continue;let a=t.get(e.componentPropertyAssignments[r]);a&&(n??={...e.componentPropertyAssignments},n[r]=a)}n&&(e.componentPropertyAssignments=n)}}function Um(e,t){for(let n of t){if(n.type!==`COMPONENT`||!n.parentId||n.variantPropSpecs.length===0)continue;let t=e.getNode(n.parentId);if(t?.type!==`COMPONENT_SET`)continue;let r=new Map(t.componentPropertyDefinitions.map(e=>[e.id,e.name])),i={};for(let e of n.variantPropSpecs)i[r.get(e.propDefId)??e.propDefId]=e.value;e.updateNode(n.id,{componentPropertyValues:i})}}function Wm(e,t){let n=e.getNode(e.rootId);if(!n||!t)return;n.source.format=`fig`,n.pluginData=t.pluginData?.map(e=>({pluginId:e.pluginID,key:e.key,value:e.value}))??[],n.source.fig.rawNodeFields={...n.source.fig.rawNodeFields,strokeJoin:t.strokeJoin,strokeWeight:t.strokeWeight},e.documentColorSpace=t.documentColorProfile===`DISPLAY_P3`?`display-p3`:`srgb`;let r=G(t,T.enabledLibraries);for(let t of r??[])e.enabledLibraries.set(t.libraryId,t)}function Gm(e){for(let t of e){if(t.pluginData&&t.pluginData.length>1){let e=new Map;for(let n of t.pluginData)e.set(`${n.pluginID}\0${n.key}\0${n.value}`,n);e.size<t.pluginData.length&&(t.pluginData=[...e.values()])}if(t.pluginRelaunchData&&t.pluginRelaunchData.length>1){let e=new Map;for(let n of t.pluginRelaunchData)e.set(`${n.pluginID}\0${n.command}\0${n.message}\0${n.isDeleted}`,n);e.size<t.pluginRelaunchData.length&&(t.pluginRelaunchData=[...e.values()])}}}function Km(e){let t=hd(e);if(!t)return null;let n=new DataView(e.buffer,e.byteOffset,e.byteLength),r=n.getUint32(8,!0),i=12,a=[];for(;i<e.length&&!(i+4>e.length);){let t=n.getUint32(i,!0);if(i+=4,i+t>e.length)throw Error(`Corrupted .fig file: chunk at offset ${i-4} declares length ${t} but only ${e.length-i} bytes remain`);a.push(e.slice(i,i+t)),i+=t}return a.length<2?null:{schemaDeflated:a[0],dataRaw:Od(a[1]),version:r,kind:t}}function qm(e){return typeof e==`object`&&!!e&&!Array.isArray(e)&&!(e instanceof Uint8Array)}function Jm(e,t,n){let r=Km(e);if(!r)throw Error(`Invalid fig-kiwi container`);let i=Br(Ur(new B(Yn(r.schemaDeflated))),n);if(t)try{let e=vi(i.schema,r.dataRaw);e.length>0&&t(e)}catch(e){console.warn(`Failed to scan FIG page manifest; continuing with full decode:`,e)}if(!i.decodeMessage)throw Error(`The fig-kiwi schema has no Message`);let a=i.decodeMessage(r.dataRaw),o=a.nodeChanges;if(!Array.isArray(o)||o.length===0)throw Error(`No nodes found in .fig file`);let s=o;return Gm(s),{nodeChanges:s,blobs:(Array.isArray(a.blobs)?a.blobs:[]).map(e=>{let t=qm(e)?e.bytes:void 0;return t instanceof Uint8Array?t:new Uint8Array(Object.values(t??{}))}),figKiwiVersion:r.version,figSchemaDeflated:r.schemaDeflated,kind:r.kind}}var Ym=101010256,Xm=33639248,Zm=67324752,Qm=22,$m=46,eh=65557;function th(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}function nh(e){let t=th(e);for(let n=e.byteLength-Qm;n>=0;n--)if(t.getUint32(n,!0)===Ym)return{size:t.getUint32(n+12,!0),offset:t.getUint32(n+16,!0)};return null}function rh(e){let t=th(e),n=new TextDecoder,r=[];for(let i=0;i+$m<=e.byteLength;){if(t.getUint32(i,!0)!==Xm)return null;let a=t.getUint16(i+28,!0),o=i+$m+a+t.getUint16(i+30,!0)+t.getUint16(i+32,!0);if(o>e.byteLength)return null;let s=i+$m;r.push({name:n.decode(e.subarray(s,s+a)),method:t.getUint16(i+10,!0),compressedSize:t.getUint32(i+20,!0),size:t.getUint32(i+24,!0),localOffset:t.getUint32(i+42,!0)}),i=o}return r}function ih(e,t){if(t.byteLength<30)return null;let n=th(t);return n.getUint32(0,!0)===Zm?e.localOffset+30+n.getUint16(26,!0)+n.getUint16(28,!0):null}function ah(e){let t=Math.max(0,e.byteLength-eh),n=nh(e.subarray(t));return!n||n.offset+n.size>e.byteLength?null:rh(e.subarray(n.offset,n.offset+n.size))}function oh(e,t){let n=ih(t,e.subarray(t.localOffset,t.localOffset+30));if(n===null||n+t.compressedSize>e.byteLength)throw Error(`ZIP entry ${t.name} is not where the central directory places it`);return e.subarray(n,n+t.compressedSize)}function sh(e,t){let n=oh(e,t);if(t.method===0)return n;if(t.method===8)return Yn(n,{out:new Uint8Array(t.size)});throw Error(`ZIP entry ${t.name} uses compression method ${t.method}`)}var ch=4*1024*1024,lh=8*1024*1024,uh=16*1024*1024,dh=`thumbnail.png`;function fh(e,t){return Number.isFinite(e)&&e&&e>0?e:t}function ph(e){return kt(e)?.type===`image/png`}function mh(e){let t=kt(e);return t?.type===`image/png`&&t.width>1&&t.height>1}async function hh(e,t,n){let r=ih(t,await e.read(t.localOffset,Math.min(e.size,t.localOffset+30)));if(r===null||r+t.compressedSize>e.size)return null;let i=await e.read(r,r+t.compressedSize);if(t.method===0)return i.byteLength===t.size&&mh(i)?i:null;if(t.method!==8)return null;let a=(()=>{try{return Yn(i,{out:new Uint8Array(n+1)})}catch{return null}})();return a?.byteLength===t.size&&mh(a)?a:null}async function gh(e,t={}){if(!Number.isSafeInteger(e.size)||e.size===0)return null;let n=fh(t.maxTailBytes,ch),r=fh(t.maxCompressedBytes,lh),i=fh(t.maxOutputBytes,uh),a=Math.max(0,e.size-eh),o=await e.read(a,e.size),s=nh(o);if(!s||s.size>n||s.offset+s.size>e.size)return null;let c=rh(s.offset>=a?o.subarray(s.offset-a,s.offset-a+s.size):await e.read(s.offset,s.offset+s.size))?.find(e=>e.name===dh);return!c||c.compressedSize>r||c.size>i?null:hh(e,c,i)}function _h(){return new Date(1980,0,1)}var vh=1024*1024;function*yh(e){let t=[],n=new qn((e,n)=>{if(e)throw e;t.push(n)});for(let r of e){let e=r.deflate?new Jn(r.name):new Kn(r.name);e.mtime=_h(),n.add(e);let i=0;do{let n=Math.min(i+vh,r.data.byteLength);e.push(r.data.subarray(i,n),n===r.data.byteLength),yield*t.splice(0),i=n}while(i<r.data.byteLength)}n.end(),yield*t.splice(0)}function bh(e){return new ReadableStream({pull(t){let n=e.next();n.done?t.close():t.enqueue(n.value)},cancel(){e.return?.()}},{highWaterMark:0})}function xh(e){return bh(yh(e))}function*Sh(e){for(let t=0;t<e.byteLength;t+=vh)yield e.subarray(t,t+vh)}function Ch(e){return bh(Sh(e))}async function wh(e){return new Uint8Array(await new Response(e).arrayBuffer())}function Th(e){let t=e.toLowerCase();return t.endsWith(`.png`)||t.endsWith(`.jpg`)||t.endsWith(`.json`)}function Eh(e){for(let t of[`canvas.fig`,`canvas`])if(e.some(([e])=>e===t))return t;let t=null;for(let[n,r]of e)Th(n)||t&&t.size>=r||(t={name:n,size:r});return t?.name??null}function Dh(e){let t=Eh(Object.entries(e).flatMap(([e,t])=>t?[[e,t.byteLength]]:[]));return t===null?null:e[t]??null}function Oh(e){return e===`canvas.fig`||e===`canvas`}function kh(e){let t=hd(e);if(t)return t;try{let t=Xn(e,{filter:({name:e})=>Oh(e)}),n=t[`canvas.fig`]??t.canvas;return n?hd(n):null}catch{return null}}function Ah(e,t,n){let r=Dd(e);if(!r)return null;let i=Jm(e,t,n),a=r.slice(2).find(ph)??null;return{...i,images:[],thumbnailPNG:a,metaJSON:null}}function jh(e,t,n){let r=new Uint8Array(e),i=Ah(r,t,n);if(i)return i;let a=Dh(Xn(r,{filter:({name:e})=>Oh(e)})),o,s;if(a)s=Jm(a,t,n),o=Xn(r,{filter:({name:e})=>!Oh(e)});else{if(o=Xn(r),a=Dh(o),!a)throw Error(`No canvas data found in .fig file. Entries: ${Object.keys(o).join(`, `)}`);s=Jm(a,t,n)}let c=o[`meta.json`];return{...s,images:Mh(o,`images/`),thumbnailPNG:o[`thumbnail.png`]??null,metaJSON:Object.hasOwn(o,`meta.json`)?new TextDecoder().decode(c):null}}function Mh(e,t){return Object.entries(e).filter(([e])=>e.startsWith(t)&&e!==t).map(([e,n])=>[e.slice(t.length),n])}function Nh(e){let t=Km(e);if(!t)throw Error(`Invalid fig-kiwi container`);return{schemaDeflated:t.schemaDeflated,dataRaw:t.dataRaw,figKiwiVersion:t.version,kind:t.kind}}function Ph(e){let t=new Uint8Array(e),n=Dd(t);if(n){let e=n.slice(2).find(ph)??null;return{...Nh(t),images:[],videos:[],thumbnailPNG:e,metaJSON:null}}let r=ah(t);if(!r)throw Error(`Not a .fig file: neither a ZIP archive nor a fig-kiwi container`);let i=new Map(r.map(e=>[e.name,e])),a=e=>{let n=e===null?void 0:i.get(e);return n?sh(t,n):null},o=a(Eh(r.map(e=>[e.name,e.size])));if(!o)throw Error(`No canvas data found in .fig file. Entries: ${r.map(e=>e.name).join(`, `)}`);let s=e=>r.filter(t=>t.name.startsWith(e)&&t.name!==e).map(n=>[n.name.slice(e.length),sh(t,n)]),c=a(`meta.json`);return{...Nh(o),images:s(`images/`),videos:s(`videos/`),thumbnailPNG:a(`thumbnail.png`),metaJSON:c?new TextDecoder().decode(c):null}}function Fh(e){let{r:t,g:n,b:r,a:i}=e.backgroundColor,{x:a,y:o,width:s,height:c}=e.renderCoordinates,l={client_meta:{background_color:{r:Math.fround(t),g:Math.fround(n),b:Math.fround(r),a:Math.fround(i)},thumbnail_size:{width:e.thumbnailSize.width,height:e.thumbnailSize.height},render_coordinates:{x:a,y:o,width:s,height:c}},file_name:e.fileName,developer_related_links:[],exported_at:e.exportedAt.toISOString()};return JSON.stringify(l)}var Ih=j(I(),$e(),Ye(I(),at()));function Lh(e,t){let n=ah(e),r=n?.find(e=>e.name===`meta.json`);if(!n||!r)return null;let i=F(Ih,new TextDecoder().decode(sh(e,r)));if(!i.success||typeof i.output.file_name!=`string`)return null;if(i.output.file_name===t)return Ch(e);let a=new TextEncoder().encode(JSON.stringify({...i.output,file_name:t}));return xh(n.map(t=>t===r?{name:t.name,data:a,deflate:!0}:{name:t.name,data:sh(e,t),deflate:t.method!==0}))}function Rh(e){return[{name:`canvas.fig`,data:e.canvasFig},{name:`thumbnail.png`,data:e.thumbnailPNG},{name:`meta.json`,data:new TextEncoder().encode(e.metaJSON),deflate:!0},...(e.images??[]).map(e=>({name:e.name,data:e.data}))]}function zh(e){return xh(Rh(e))}var Bh=new Set([`VISIBLE`,`TEXT_DATA`,`OVERRIDDEN_SYMBOL_ID`,`SLOT_CONTENT_ID`]);function Vh(e){for(let t of e.componentPropDefs??[]){let e=t.varValue?.value;t.initialValue||!e||(t.initialValue=e.symbolIdValue?.guid?{guidValue:structuredClone(e.symbolIdValue.guid)}:structuredClone(e))}}function Hh(e){Vh(e);let t=[];for(let n of e.parameterConsumptionMap?.entries??[]){let e=n.variableData?.value?.propRefValue?.defId;n.variableData?.dataType!==`PROP_REF`||!e||!n.variableField||Bh.has(n.variableField)&&t.push({defID:structuredClone(e),componentPropNodeField:n.variableField})}t.length?e.componentPropRefs=t:Reflect.deleteProperty(e,`componentPropRefs`)}var Uh=[`styleIdForFill`,`styleIdForStrokeFill`,`styleIdForText`,`styleIdForEffect`,`styleIdForGrid`];function Wh(e){return e.vectorData?.styleOverrideTable??[]}function Gh(e,t,n){let r=new Set;return Tu(e,e=>{for(let i of[e,...e.textData?.styleOverrideTable??[],...Wh(e)])for(let e of Uh){let a=i[e];if(!a)continue;let o=a.guid?L(a.guid):t(a);o&&n.has(o)&&r.add(o)}}),r}function Kh(e,t,n){for(let r of Su(e))n(r,[...t,...r.guidPath?.guids??[]]);for(let r of e.derivedSymbolData??[])n(r,[...t,...r.guidPath?.guids??[]])}function qh(e){return(t,n,r)=>{let i=(t,i,a)=>{if(!t?.assetRef||t.guid)return;let o=e(t);if(!o){r?.({sourceId:n,field:i,key:t.assetRef.key,path:structuredClone(a)});return}t.guid=hn(o)},a=(e,t)=>{Hh(e);for(let n of Un(e))sn(n.variableData,e=>i(e,n.variableField??`unknown`,t));for(let[n,r]of[[`fillPaints`,e.fillPaints],[`strokePaints`,e.strokePaints]])for(let e of r??[])i(e.colorVar?.value?.alias,n,t);for(let n of e.effects??[])for(let e of bn(n))i(e,`effects`,t);for(let n of Oo(e))i(n,`prototypeInteractions`,t);let n=e.variableModeBySetMap;for(let e of n?.entries??[])i(e.variableSetID,`variableModeBySetMap`,t);for(let n of Uh)i(e[n],n,t);for(let n of e.textData?.styleOverrideTable??[])a(n,t);for(let n of Wh(e))a(n,t);Kh(e,t,a)};a(t,[])}}function Jh(e){let t=qh(Vd(e));return(e,n)=>t(e,e.guid?L(e.guid):`unknown`,n)}function Yh(e,t){let n=Jh(e);return e.map(e=>{let r=structuredClone(e);return n(r,t),r})}function Xh(e,t){let n=new Map;for(let[r,i]of e.children){let a=i.flatMap(e=>{let t=Y(e);return e.type===`SYMBOL`&&t?[t]:[]}),o=e.sources.get(r);a.length>0&&o&&t(o)&&n.set(r,a)}return n}function Zh(e){let t=t=>{let n=e.header(t);return{id:t,name:n?.name??``,specs:n?Xc(n):[],layerId:e.isBuilt(t)?e.layerOf().get(t):void 0}},n=n=>{let r=e.sets().get(n)??[];return r.every(e.isBuilt)?[]:r.map(t)};return{ofSetLayer(t){let r=e.layerOf();for(let i of e.sets().keys())if(r.get(i)===t)return n(i);return[]},bySetLayer(){let t=e.layerOf();return[...e.sets().keys()].flatMap(e=>{let r=t.get(e),i=r?n(e):[];return r&&i.length>0?[[r,i]]:[]})}}}function Qh(e,t,n,r=()=>!1,i=()=>!0){let a=n,o=new Map,s=e=>{if(e.mainComponentId===null){e.properties.type===`SYMBOL`&&o.set(e.sourceId,e);for(let t of e.children)s(t)}};for(let t of e)s(t);let c=[],l=new Set,u=new Set,d=e=>{let t=new Set,n=e;for(;n;){if(t.has(n))throw Error(`Cyclic source hierarchy at ${n}`);t.add(n);let e=a.get(n);if(!e)throw Error(`Missing source ancestor ${n}`);if(e.type===`CANVAS`)return n;n=X(e)}throw Error(`Component ${e} has no source page`)},f=e=>{for(let t of mp(e))t.mainComponentId!==null&&p(t.mainComponentId),t.properties.type===`SYMBOL`&&i(t.sourceId)&&p(t.sourceId)},p=e=>{if(l.has(e))return;if(r(e)){l.add(e);return}if(u.has(e))throw Error(`Cyclic component dependency ${e}`);u.add(e);let n=a.get(e);if(!n?.parentIndex?.guid)throw Error(`Missing component parent ${e}`);let i=d(e),s=o.get(e)??t(e);for(let e of s.children)f(e);c.push({sourceId:e,parentSourceId:L(n.parentIndex.guid),pageSourceId:i,occurrence:s}),l.add(e),u.delete(e)};for(let t of e)f(t);return c}var $h=class{source;decode;constructor(e,t){this.source=e,this.decode=t}get size(){return this.source.size}get(e){let t=this.source.get(e);return t===void 0?void 0:this.decode(t)}has(e){return this.source.has(e)}keys(){return this.source.keys()}*values(){for(let e of this.source.values())yield this.decode(e)}*entries(){for(let[e,t]of this.source)yield[e,this.decode(t)]}forEach(e){for(let[t,n]of this.entries())e(n,t,this)}[Symbol.iterator](){return this.entries()}};function eg(e,t,n){let r=new Set,i=e=>{e&&r.add(L(e))},a=e=>{i(e.value?.guidValue),i(e.varValue?.value?.symbolIdValue?.guid)};return Tu(e,(e,o)=>{i(q(e)?.symbolID),i(o?.overriddenSymbolID);for(let i of e.componentPropDefs??[])if(i.type===`INSTANCE_SWAP`&&a({value:i.initialValue,varValue:i.varValue}),i.type===`INSTANCE_SWAP`||i.type===`SLOT`)for(let e of i.preferredValues?.instanceSwapValues??[]){if(!e.key)continue;let i=t?.({assetRef:{key:e.key,version:e.version}});if(!i){if(!n)throw Error(`Unresolved preferred component ${e.key}`);n(e.key);continue}r.add(i)}for(let t of e.componentPropAssignments??[])a(t)}),r}function tg(e){let t=new Set;return Tu(e,e=>{for(let n of e.componentPropAssignments??[]){let e=Du(n.varValue?.value);e&&t.add(L(e))}}),t}function ng(e,t){for(let n of e??[])n.type===`PATTERN`&&n.sourceNodeId&&t.add(L(n.sourceNodeId))}function rg(e){let t=new Set;return Tu(e,e=>{ng(e.fillPaints,t),ng(e.strokePaints,t),ng(e.textDecorationFillPaints,t);for(let n of Wh(e))ng(n.fillPaints,t);for(let n of e.textData?.styleOverrideTable??[])ng(n.fillPaints,t),ng(n.textDecorationFillPaints,t)}),t}function ig(e,t){Tu(e,e=>{for(let n of[e,...e.textData?.styleOverrideTable??[],...Wh(e)]){let e=[...n.fillPaints??[],...n.strokePaints??[],...n.textDecorationFillPaints??[],...n.effects??[]];for(let n of e)n.type===`CUSTOM`&&n.customEffectId&&t(n)}})}function ag(e,t,n){let r=new Set;return ig(e,e=>{let i=e.customEffectId?t(e.customEffectId):void 0;i&&n.has(i)&&r.add(i)}),r}function og(e,t){let n=new Map;for(let r of e){if(r.type!==`CODE_COMPONENT`||!r.guid||typeof r.key!=`string`)continue;let e={key:r.key,...typeof r.version==`string`?{version:r.version}:{}};t(e)&&n.set(L(r.guid),e)}if(n.size===0)return e;for(let t of e)ig(t,e=>{let t=e.customEffectId?.guid,r=t?n.get(L(t)):void 0;r&&(e.customEffectId={assetRef:{...r}})});return e.filter(e=>!e.guid||!n.has(L(e.guid)))}function sg(e,t){if(t){for(let n of t)if(e.get(n)?.type!==`CANVAS`)throw Error(`Unknown page ${n}`)}}function cg(e,t,n,r){for(let i of t){let t=new Set([i]),a=e.get(i),o=a?X(a):void 0;for(;o!==void 0;){if(t.has(o))throw Error(`Cyclic source hierarchy at ${o}`);if(t.add(o),n.has(o))break;if(n.add(o),a=e.get(o),!a){r.add(o);break}o=X(a)}}}function lg(e){return!!e.styleType&&e.isSoftDeleted===!0}function ug(e,t,n,r=e=>e,i=[]){let a=Vd(e),{sources:o,children:s}=n,c=new Set(o.keys()),l=new Set,u=new Set,d=new Set,f=new Set,p=new Set,h=new Set,g=new Set,_=new Set;sg(o,t);let v=new Set,y=e=>{let t=e,n=new Set;for(;t&&t.type!==`CANVAS`;){let e=X(t);if(e===void 0||n.has(e))return!1;n.add(e),t=o.get(e)}return t?.internalOnly===!0},b=e=>{let t=e.type===`SYMBOL`?X(e):void 0;if(t===void 0||v.has(t))return[];v.add(t);let n=o.get(t);return!n||y(n)||!rl(r(n))?[]:(s.get(t)??[]).flatMap(e=>e.type===`SYMBOL`?Y(e)??[]:[])},x=e.filter(e=>e.type===`CANVAS`&&(t?t.has(Y(e)??``):e.internalOnly!==!0)).flatMap(e=>Y(e)??[]);for(m(x,i);x.length;){let e=x.pop();if(!e||l.has(e))continue;let t=o.get(e);if(!t){h.has(e)?p.add(e):g.has(e)?_.add(e):f.add(e);continue}if(lg(t))continue;l.add(e);let n=r(t),i=eg(n,a,e=>d.add(e));for(let e of i)h.add(e);let u=tg(n);for(let e of u)g.add(e);let m=[...rg(n)].filter(e=>c.has(e));for(let t of s.get(e)??[]){let e=Y(t);e!==void 0&&x.push(e)}for(let e of[b(t),Gh(n,a,c),ag(n,a,c),i,u,m])for(let t of e)x.push(t)}return cg(o,l,u,f),{contentIds:l,ancestorIds:u,missingIds:f,missingComponentIds:p,missingSlotContentIds:_,externalPreferredKeys:d}}function dg(e,t){let n=e.componentPropDefs;n&&(e.componentPropDefs=n.map(e=>{if(!e.parentPropDefId)return e;let n=L(e.parentPropDefId);for(let r of t){let t=(r.componentPropDefs??[]).filter(e=>e.id&&L(e.id)===n);if(t.length>1)throw Error(`Ambiguous parent property ${n}`);if(t.length===1)return{...structuredClone(t[0]),...e}}throw Error(`Missing parent property ${n}`)}))}function fg(e){let t=new Map;for(let n of e.componentPropDefs??[])n.id&&n.parentPropDefId&&t.set(L(n.id),L(n.parentPropDefId));return t}function pg(e){return Error(`Cyclic source hierarchy at ${Y(e)??`a record without an ID`}`)}function mg(e,t){let n=t,r=new Set,i=new Set,a=e=>{if(i.has(e))return;if(r.has(e))throw pg(e);r.add(e);let t=[],o=n.get(X(e)??``),s=new Set([e]);for(;o;){if(s.has(o))throw pg(o);s.add(o),a(o),t.push(o),o=n.get(X(o)??``)}dg(e,t),r.delete(e),i.add(e)};for(let t of e)a(t)}function hg(e,t){let n=new Set(e.flatMap(e=>e.type===`CANVAS`&&e.internalOnly&&e.guid?[L(e.guid)]:[])),r=l(e,e=>e.parentIndex?L(e.parentIndex.guid):``),i=e=>[t(e),...(e.guid?r[L(e.guid)]??[]:[]).flatMap(i)];return[...n].flatMap(e=>(r[e]??[]).filter(e=>e.type===`FRAME`&&t(e).isSlotContent===!0).flatMap(i))}function gg(e,t){let n=wg(e);return kg(n,t,yg(n.records))}var _g=[`guid`,`parentIndex`,`type`,`phase`,`name`,`internalOnly`,`key`,`version`,`styleType`,`isSoftDeleted`,`overrideKey`,`codeObjectType`,`componentPropDefs`,`variantPropSpecs`];function vg(e,t){let n=jh(e,void 0,{NodeChange:_g}),r=Eg(n.nodeChanges);return{figKiwiVersion:n.figKiwiVersion,figSchemaDeflated:n.figSchemaDeflated,kind:n.kind,reader:kg(r,t,yg(r.records)),blobs:n.blobs,images:n.images,records:n.nodeChanges}}function yg(e){return e.flatMap(e=>e.styleType&&!e.isSoftDeleted&&e.guid?[L(e.guid)]:[])}function bg(e,t,n){if(!t.styleType){cs(e,t,n),Sg(e,t,n);for(let r of Wh(t))cs(e,r,n);for(let r of[t,...t.textData?.styleOverrideTable??[],...Wh(t)])xg(e,r,n);for(let r of Su(t))bg(e,r,n)}}function xg(e,t,n){for(let r of Uh){let i=es(e,t[r],n);i?.isSoftDeleted&&(r===`styleIdForText`&&Object.assign(t,Dn(t,i)),t[r]=void 0)}}function Sg(e,t,n){for(let r of t.textData?.styleOverrideTable??[])is(e,r,n)}function Cg(e){return e.type===`VARIABLE`||e.type===`VARIABLE_SET`}function wg(e){let t=[],n=Yh(e.filter(df),e=>t.push(e)),r=pf(n);mg(n,r.sources);let i=ts(n);for(let e of n)bg(r.sources,e,i);let a=e=>e,o,s=$d(n),c=ns(r.sources,i);return{records:n,index:r,bindingDiagnostics:t,scope:()=>a,shared:a,loopReferences:()=>o??=Rf(r),interpreterIndex:()=>({...pf(n.filter(e=>!Cg(e))),variables:s,textStyle:c}),variables:s,textStyle:c}}function Tg(e){let t=Pr(e);if(!t)throw Error(`Record header has no archive bytes to read it whole`);return Gm([t]),t}function Eg(e){let t=e.filter(df),n=pf(t),r=Jh(t),i=ts(t),a=[],o=Lf(e=>{let t=n.sources.get(e);return t&&X(t)});for(let e of t){let t=Tg(e);r(t,e=>a.push(e)),o.add(t)}let s={reaching:o.reaching(),slotAssigners:o.slotAssigners()},c=new Map,l=new $h(n.sources,e=>e.styleType?f(e):e),u=new Set,d=(e,t)=>{if(u.has(e))throw pg(e);u.add(e);try{let a=Tg(e);r(a);let o=[];for(let r=n.sources.get(X(e)??``);r;r=n.sources.get(X(r)??``))o.push(t(r));return dg(a,o),bg(l,a,i),a}finally{u.delete(e)}},f=e=>{let t=c.get(e);return t||(t=d(e,f),c.set(e,t)),t},p=$d(t,Tg),m=ns(l,i);return{records:t,index:n,bindingDiagnostics:a,loopReferences:()=>s,scope:()=>{let e=new Map,t=n=>{let r=c.get(n)??e.get(n);if(r)return r;let i=d(n,t);return e.set(n,i),i};return t},shared:f,interpreterIndex:(e=f)=>{let{sources:n,children:r}=pf(t.filter(e=>!Cg(e))),i=new WeakMap;return{variables:p,textStyle:m,sources:new $h(n,e),children:new $h(r,t=>{let n=i.get(t);return n||(n=t.map(e),i.set(t,n)),n})}},variables:p,textStyle:m}}function Dg(e){let t=e.scope();return Xh(e.index,e=>rl(e)||rl(t(e)))}function Og(e){let t,n,r,i=()=>(t??=om({order:e.index,references:()=>e.loopReferences(),whole:()=>e.interpreterIndex(e.scope())}),t);return{records:e,get componentLoops(){return i()},droppedRecords:()=>t?.dropped()??new Set,get sourceInterpreter(){let t=i();return n??=am({...e.interpreterIndex(),componentLoops:t}),n},get componentSetVariants(){return r??=Dg(e),r}}}function kg(e,t,n=[]){let r=`sourceInterpreter`in e?e:Og(e),{records:i,index:a,bindingDiagnostics:o}=r.records,s=i,c=r.records.scope(),l=s.filter(Cg),u=ug(s,t,a,c,n);if(u.missingIds.size)throw Error(`Missing reachable sources: ${[...u.missingIds].join(`, `)}`);let d=s.filter(e=>!Cg(e)&&(e.type===`CANVAS`||e.guid&&(u.contentIds.has(L(e.guid))||u.ancestorIds.has(L(e.guid))))).map(c),f=r.sourceInterpreter,p=am({...pf(d),variables:r.records.variables,textStyle:r.records.textStyle,componentLoops:r.componentLoops}),m=s.filter(e=>e.type===`CANVAS`).toSorted(ff).map(e=>{if(!e.guid)throw Error(`Page has no GUID`);return{id:L(e.guid),name:e.name??``,position:e.parentIndex?.position??null,internalOnly:e.internalOnly===!0}}),h=new Set(m.map(e=>e.id)),g,_;return{selectPages(e){return kg(r,e)},selectComponents(e){return kg(r,new Set,e)},get componentSetVariants(){return r.componentSetVariants},droppedRecords:r.droppedRecords,recordHeader(e){return a.sources.get(e)},savedChildIds(e){return(a.children.get(e)??[]).flatMap(e=>Y(e)??[])},get sourceRecords(){return structuredClone(s.map(c))},get recordIds(){return g??=new Set(s.flatMap(e=>e.guid?[L(e.guid)]:[])),g},get documentRecord(){let e=s.find(e=>e.type===`DOCUMENT`);return structuredClone(e&&c(e))},dependencyClosure:u,pages:m,get resources(){return structuredClone(l.map(c))},get slotContent(){return structuredClone(hg(s,c))},bindingDiagnostics:o,motionPreset(e){let t=a.sources.get(e);if(t?.type!==`ANIMATION_PRESET_INSTANCE`)return;let n=c(t);_??=s.filter(e=>e.type===`CODE_COMPONENT`&&e.codeObjectType===`ANIMATION_PRESET`);let r=_.find(e=>qi(n,c(e)));return r?{instance:n,definition:c(r)}:void 0},keyframeTrack(e){let t=a.sources.get(e);if(t?.type!==`KEYFRAME_TRACK`)return;let n=(a.children.get(e)??[]).filter(e=>e.type===`KEYFRAME`);return{track:c(t),keyframes:n.map(c)}},propertyCopies(e){let t=a.sources.get(e);return t?fg(t):new Map},readPage(e,t={}){if(!h.has(e))throw Error(`Unknown page ${e}`);let n=p.page(e,t);return n.children=n.children.filter(e=>e.properties.isSlotContent!==!0),n},planComponents(e,t={},n){return Qh(e,e=>f.component(e,t),a.sources,n,e=>u.contentIds.has(e))},readComponent:f.component}}function Ag(e,t,n){let r=e.get(t);r?r.push(n):e.set(t,[n])}function jg(e,t,n,r){let i=new Set(n),a=t.filter(e=>r.has(e));if(a.length===0)return[...i,...t.filter(e=>!i.has(e))];let o=t=>e.getNode(t)?.source.orderKey??null,s=new Set(a),c=a.flatMap(e=>{let t=o(e);return t===null?[]:[{id:e,key:t}]}).sort((e,t)=>Kt(e.key,t.key)),l=new Map,u=new Map,d=[],f=[...i].filter(e=>!s.has(e));for(let e of f){let t=o(e);if(t===null||c.length===0){d.push(e);continue}let n=0,r=c.length;for(;n<r;){let e=n+r>>1;Kt(c[e].key,t)<0?n=e+1:r=e}n===0?Ag(l,c[0].id,e):Ag(u,c[n-1].id,e)}let p=e=>e.sort((e,t)=>Kt(o(e)??``,o(t)??``)),h=[];for(let e of a)m(h,p(l.get(e)??[])),h.push(e),m(h,p(u.get(e)??[]));m(h,d);for(let e of t)!s.has(e)&&!i.has(e)&&h.push(e);return h}function Mg(e,t){return{type:`SHADER`,color:{...n},offset:{x:0,y:0},radius:0,spread:0,visible:t,shader:{image:e}}}function Ng(e){let t=new Map;for(let n of e){if(Fe(n.pluginData,T.shaderFrame)===void 0)continue;let e=n.fills.find(e=>e.type===`IMAGE`)?.imageHash;e&&t.set(e,n)}return t}function Pg(e,t){let n=Ng(t),r=new Set;for(let i of t){let t=Ot(i),a=t.flatMap(e=>e.baked?[{shader:e,...e.baked}]:[]);if(a.length===0)continue;let o=[...i.effects],s=i.boundVariables;for(let{shader:e,index:t,visible:n}of a.sort((e,t)=>e.index-t.index)){let r=Math.min(t,o.length);o.splice(r,0,Mg(e.image,n)),s=fe(s,r)}let c=a.map(({shader:e})=>n.get(e.image)).find(e=>e!==void 0);c&&r.add(c.id);let l=c?.boundVariables.opacity;l&&(s={...s,opacity:l});let u=c?c.opacity:a[0].opacity,d=t.map(({baked:e,...t})=>t);e.updateNode(i.id,{effects:o,boundVariables:s,...i.boundVariables.opacity?{}:{opacity:u},pluginData:At(i,[...i.fills,...i.strokes],d,o)})}for(let t of r)e.deleteNode(t)}function Fg(e,t=[],n={}){return Gg(gg(e,n.pageIds),t,n)}function Ig(e,t){return e.images?e:{...e,archiveImages:t}}function Lg({graph:e,components:t}){for(let[n,r]of t)e.getNode(r.materialized.root.id)||t.delete(n)}function Rg(e,t){let n=[t],r=e.getNode(t)?.parentId;for(;r&&r!==e.rootId;)n.unshift(r),r=e.getNode(r)?.parentId;return n}function zg(e){let t=new Map;for(let n of e.getAllNodes())for(let e of n.componentPropertyDefinitions)t.set(e.id,e.type);return t}function Bg(e){let t;do t=`0:${e.nextImportedId++}`;while(e.recordIds.has(t));return t}function Vg(e,t){let n=!0,r=e,i={nextImportedId:1,recordIds:t},a=new Gt(()=>{if(!n)return Wt();let e=r??Bg(i);return r=void 0,e});return n=!1,{graph:a,nextImportedId:i.nextImportedId}}function Hg(e,t){let n=G(e,T.documentId);return n&&!t.has(n)?n:e.guid&&L(e.guid)}function Ug(e,t){let n=e.documentRecord,{recordIds:r}=e,i=Vg(n&&Hg(n,r),r),{graph:a}=i,o={graph:a,nextImportedId:i.nextImportedId,recordIds:r,sources:new Map,components:new Map,componentIds:new Map,savedSizeNodes:new Set,propertyCopies:t=>e.propertyCopies(t),keyframeTrack:t=>e.keyframeTrack(t),motionPreset:t=>e.motionPreset(t)};Wm(a,n);for(let[e,n]of t.images??[])a.images.set(e,n.slice());for(let[e,n]of t.archiveImages??[])a.images.set(e,n);a.applyImportedStateDuring(()=>af(a,e.resources,{onUnsupported:t.onUnsupportedResource,onUnsupportedExpression:t.onUnsupportedVariableExpression,onUnsupportedType:t.onUnsupportedVariableType}),()=>Bg(o));for(let e of a.getPages())a.deleteNode(e.id);return o}function Wg(e,t){e.preserveSourceMetadataDuring(()=>{for(let[n,r]of t){let t=e.getNode(n);if(!t)continue;let i=new Set(Md(e,t).flatMap(e=>e.source.editedFields)),a={};t.width!==r.width&&!i.has(`width`)&&(a.width=r.width),t.height!==r.height&&!i.has(`height`)&&(a.height=r.height),Object.keys(a).length>0&&e.updateNode(n,a)}})}function Gg(e,t,n,r,i={edited:!1}){for(let t of e.bindingDiagnostics){if(!n.onUnresolvedBinding)throw Error(`Unresolved binding ${t.sourceId}: ${t.field}`);n.onUnresolvedBinding(t)}let a=i.onProgress?{...n,onProgress:i.onProgress}:n,o=e.pages.map(t=>e.readPage(t.id,a)),s=r??Ug(e,n);Lg(s);let c=e.planComponents(o,a,e=>s.components.has(e));return s.graph.applyImportedStateDuring(()=>qg(o,c,t,s,i),()=>Bg(s))}function Kg(e,t){return e.children.flatMap(e=>e.properties.type===`SYMBOL`?[]:e.mainComponentId===null?Kg(e,t):t.get(e)?.id??[])}function qg(e,t,n,r,{edited:i,onProgress:a,loadedPageIds:o}){let{graph:s,sources:c,components:l,savedSizeNodes:u,componentIds:d}=r,f=new Set(s.nodes.keys()),p=new Map,m=new Map,h=e=>{for(let[t,n]of e)t.derivedSize&&(u.add(n.id),m.set(n.id,{width:n.width,height:n.height})),t.layoutScale!==void 0&&p.set(n.id,t.layoutScale)},g=({sourceId:e})=>s.isEntityIdTaken(e)?void 0:e,_=[],v=[],y=e=>{let t=ba(e,r.keyframeTrack),n=ea(e,r.motionPreset);return{...Object.keys(t).length>0&&{keyframeTracks:t},...n.length>0&&{motionPresets:n}}},b=(e,t)=>{if(e.mainComponentId!==null||zi.has(e.properties.type??``))return;let r=c.get(e.sourceId);if(r){for(let t of e.children)b(t,r);return}let{nodeType:i,...a}=Hc(e.properties,n);if(Object.assign(a,y(e.properties)),i===`DOCUMENT`||i===`VARIABLE`)throw Error(`Unsupported scene type ${i}`);let o=g(e),l=o?s.createNodeWithId(o,i,t,a):s.createNode(i,t,a);c.set(e.sourceId,l.id),l.type===`COMPONENT`&&d.set(e.sourceId,l.id);let u=gu(l.type);u?.read(s,l,e.properties,n),u?.link&&_.push({node:l,record:e.properties}),l.type===`SLIDE`&&v.push(e.properties);for(let t of e.children)b(t,l.id)};for(let t of e)b(t,s.rootId);let x=new Set,ee=(e,t)=>{let{records:n,hidden:r}=Om(e,t);for(let[e,t]of n)c.has(e)||c.set(e,t);for(let[e,t]of r){let n=s.getNode(e);n&&(n.source.fig.hiddenSlotAssignments=structuredClone(t))}},S=e=>{i&&km(e.occurrence,s,l);let t=d.get(e.sourceId),r=t!==void 0&&!s.getNode(t)&&o?.has(e.pageSourceId)===!0,a=c.get(e.parentSourceId),u=r?yt(s).id:a;if(!u)throw Error(`Unmaterialized component parent ${e.parentSourceId}`);let f=new Map,p=[],m=e=>{let t=c.get(e.sourceId),n=t?s.getNode(t):void 0;n&&f.set(e,n);let r=n&&e.properties.type===`SYMBOL`?l.get(e.sourceId):void 0;r?p.push([e,r]):e.mainComponentId===null&&e.children.forEach(m)};m(e.occurrence);let _=ym(s,u,e.occurrence,d,{blobs:n,motion:y,sourceChildren:Nm(e.occurrence,l),existingNodes:f,recordId:g});if(h(_.nodes),r&&a&&(_.root.deletedFrom=Rg(s,a)),i){Nd(s,_);for(let t of Kg(e.occurrence,_.nodes))x.add(t)}let v=new Map(_.nodes);for(let[e,t]of p)for(let[n,r]of jm(e,t))v.set(n,r);let b={root:_.root,nodes:v};ee(e.occurrence,_.nodes),Mm(e.occurrence,b,l),l.set(e.sourceId,{occurrence:e.occurrence,materialized:b}),d.set(e.sourceId,b.root.id),c.set(e.sourceId,b.root.id)};for(let e of t)a?.(),l.has(e.sourceId)||S(e);let C=e=>{if(e.properties.type===`SYMBOL`)return;let t=c.get(e.sourceId);if(!t)throw Error(`Missing source container ${e.sourceId}`);let r=[];for(let o of e.children){if(zi.has(o.properties.type??``))continue;if(i&&km(o,s,l),o.mainComponentId!==null&&!c.has(o.sourceId)){a?.();let e=ym(s,t,o,d,{blobs:n,motion:y,sourceChildren:Nm(o,l),recordId:g});h(e.nodes),ee(o,e.nodes),Mm(o,e,l),i&&(Nd(s,e),e.root.componentId&&x.add(e.root.id)),c.set(o.sourceId,e.root.id)}else o.mainComponentId===null&&o.properties.type!==`SYMBOL`&&C(o);let e=c.get(o.sourceId);if(!e)throw Error(`Missing assembled child ${o.sourceId}`);s.getNode(e)?.parentId===t&&r.push(e)}let o=s.getNode(t);o&&(o.childIds=jg(s,o.childIds,r,f))};for(let t of e)C(t);let te=new Map([...d].map(([e,t])=>[t,e]));xu(s,[...s.nodes.values()].filter(e=>!f.has(e.id)),e=>r.propertyCopies(te.get(e.id)??e.id));for(let e of x)s.syncInstance(e);x.size>0&&Wg(s,m);let ne=e=>c.get(e);for(let{node:e,record:t}of _)gu(e.type)?.link?.(s,e,t,ne);for(let e of v)jo(s,e,ne);for(let e of s.getAllNodes())f.has(e.id)||e.styleRuns.length===0||(e.styleRuns=xt(e.styleRuns,{variable:e=>e,style:e=>e,node:e=>c.get(e)??e}));let w=[...s.nodes.values()].filter(e=>!f.has(e.id));return r.definitionTypes??=zg(s),Hm(s,c,w,r.definitionTypes),s.preserveSourceMetadataDuring(()=>{Um(s,w),Fm(s,u,w,p),Bm(s,w),Im(s,w),Pm(s,w),Vm(s,w),Pg(s,w)}),r}var Jg=new Set([`VARIABLE`,`VARIABLE_SET`]);function Q(e){return e?L(e):void 0}function Yg(e){return{id:Q(e.guid),parent:Q(e.parentIndex?.guid),type:e.type,parentIndex:e.parentIndex,value:e}}var Xg=e=>!!e.type&&Jg.has(e.type);function Zg(e){return(e??[]).map(L).join(`/`)}function Qg(e,t){let n=new Set(t.removed.map(Zg)),r=e.filter(e=>!n.has(Zg(e.guidPath?.guids))),i=new Map(r.map((e,t)=>[Zg(e.guidPath?.guids),t]));for(let e of t.entries){let t=Zg(e.path),n=i.get(t),a={...n===void 0?{guidPath:{guids:e.path}}:r[n],...structuredClone(e.set)};for(let t of e.unset)Reflect.deleteProperty(a,t);n===void 0?(i.set(t,r.length),r.push(a)):r[n]=a}return r}function $g(e,t){let n={...e,...structuredClone(t.set)};for(let e of t.unset)Reflect.deleteProperty(n,e);let r=q(n);return t.symbolOverrides&&r&&(n.symbolData={...r,symbolOverrides:Qg(r.symbolOverrides??[],t.symbolOverrides)}),t.derivedSymbolData&&(n.derivedSymbolData=Qg(Cu(n),t.derivedSymbolData)),n}function e_(e,t,n){let r=new Map;for(let t of e){if(!t.id||!t.parent)continue;let e=r.get(t.parent)??[];e.push(t.id),r.set(t.parent,e)}let i=new Set,a=t.map(L);for(let e=a.pop();e!==void 0;e=a.pop())if(!(i.has(e)||n.has(e))){i.add(e);for(let t of r.get(e)??[])a.push(t)}return i}function t_(e,t){let n=[],r=new Set,i=new Map,a=n=>!!n&&!r.has(n)&&e.has(n)&&!t.has(n),o=e=>{if(a(e.parent)){i.set(e.parent,[...i.get(e.parent)??[],e]);return}if(n.push(e),!e.id)return;r.add(e.id);let t=i.get(e.id)??[];i.delete(e.id);for(let e of t)o(e)};return{emit:o,emitted:e=>r.has(e),finish(){for(let e of i.values())for(let t of e)n.push(t);return n}}}function n_(e,t){let n=new Map;for(let r of e){let e=r.parentIndex?.position,i=Xg(r)&&!(r.id&&t.has(r.id));!r.parent||!e||i||e>(n.get(r.parent)??``)&&n.set(r.parent,e)}return n}function r_(e,t){let n=n_(e,t);for(let r of e){if(!Xg(r)||r.value instanceof Uint8Array)continue;let e=r.value,i=r.id?t.get(r.id):void 0;if(i)e.parentIndex=structuredClone(i);else if(r.parent&&e.parentIndex){let t=Jt(n.get(r.parent)??null,null);e.parentIndex={...e.parentIndex,position:t},n.set(r.parent,t)}}}function i_(e,t,n,r){let i=new Map((t.fields??[]).map(e=>[L(e.guid),e])),a=[...i].flatMap(([e,t])=>`parentIndex`in t.set?[e]:[]),o=e_(e,t.removed,new Set([...n.keys(),...a]));for(let t of e){if(!t.id||n.has(t.id)||o.has(t.id))continue;let e=i.get(t.id);e&&n.set(t.id,Yg($g(r(t.value),e)))}return o}function a_(e,t,n){let r=new Map;for(let e of t.records){let t=Yg(e);t.id&&r.set(t.id,t)}let i=i_(e,t,r,n),a=new Set(e.flatMap(e=>e.id??[])),o=new Map,s=t_(r,a);for(let n of e){if(n.id&&i.has(n.id))continue;let e=n.id?r.get(n.id):void 0;if(t.replaceVariables&&Xg(n)){n.id&&o.set(n.id,n.parentIndex),e&&s.emit(e);continue}s.emit(e??n)}for(let e of r.values())e.id&&!s.emitted(e.id)&&!a.has(e.id)&&s.emit(e);let c=s.finish();return t.replaceVariables&&r_(c,o),c}function o_(e,t,n,r){let{schema:i}=e,a={id:void 0,parent:void 0,type:void 0,parentIndex:void 0};for(let e=n.readVarUint();e!==0;e=n.readVarUint()){let o=t.byId[e];if(!o)throw Error(`Attempted to parse invalid message`);let s=o.isArray?``:o.name;if(s===`guid`)a.guid=i.read(o,n),a.id=Q(a.guid);else if(s===`parentIndex`){let e=i.read(o,n);a.parentIndex=e,a.parent=Q(e?.guid)}else s===`type`?a.type=o.definition?.names[n.readVarUint()]:s===`symbolData`&&r?a.symbolData=i.read(o,n):i.skip(o,n)}return a}function s_(e,t,n=!1){let{schema:r}=e,i=r.definition(`Message`).byId,a=new B(t),o={parts:[],records:[],blobs:[],hasBlobs:!1};for(;;){let s=a.offset,c=a.readVarUint();if(c===0)break;let l=i[c];if(!l)throw Error(`Attempted to parse invalid message`);let u=l.name===`nodeChanges`&&l.isArray,d=l.name===`blobs`&&l.isArray;if(!u&&!d){r.skip(l,a),o.parts.push({kind:`bytes`,bytes:t.subarray(s,a.offset)});continue}let f=l.definition;if(!f)throw Error(`Kiwi ${l.name} holds no messages`);let p=f.name,m={...l,isArray:!1};for(let i=a.readVarUint();i>0;i--){let i=a.offset;if(u){let r=o_(e,f,a,n);o.records.push({...r,value:t.subarray(i,a.offset)})}else r.skip(m,a),o.blobs.push(t.subarray(i,a.offset))}o.hasBlobs||=d,o.parts.push({kind:u?`records`:`blobs`,fieldId:c,type:p})}if(o.records.length===0)throw Error(`No nodes found in .fig file`);return o}function c_(e){return Br(Ur(new B(Yn(e))))}function l_(e){let t=Ph(e);return s_(c_(t.schemaDeflated),t.dataRaw,!0).records.map(e=>({guid:e.guid,parentIndex:e.parentIndex,type:e.type,symbolData:e.symbolData}))}function u_(e,t,n){let r=new Set;for(let i=e.get(t);i;){let t=Q(i.guid);if(!t||r.has(t))return;if(r.add(t),i.type===n)return t;let a=Q(i.parentIndex?.guid);i=a?e.get(a):void 0}}function d_(e){let t=new Map;for(let n of e){let e=Q(n.guid);e&&t.set(e,n)}return t}function f_(e){let t=new Map,n=(e,n)=>{if(!e)return;let r=t.get(e)??[];r.push(n),t.set(e,r)};for(let t of e){let e=Q(t.guid);if(!(!e||t.type!==`INSTANCE`)){n(Q(q(t)?.symbolID),e);for(let r of Su(t))n(Q(r.overriddenSymbolID),e)}}return{byId:d_(e),instancesOf:t}}function p_({byId:e,instancesOf:t},n){let r=(t,n)=>u_(e,t,n),i=new Set,a=new Set,o=[...n];for(let e=o.pop();e!==void 0;e=o.pop())if(!a.has(e)){a.add(e);for(let n of t.get(e)??[]){let e=r(n,`CANVAS`);e&&i.add(e);let t=r(n,`SYMBOL`);t&&o.push(t)}}return[...i]}var m_=new WeakMap;function h_(e){let t=m_.get(e);return t||(t=f_(l_(e)),m_.set(e,t)),t}function g_(e,t){return p_(h_(e),t)}function __(e,t){let{byId:n}=h_(e);return t.map(e=>u_(n,e,`CANVAS`))}function v_(e){return`sessionID`in e&&`localID`in e&&typeof e.sessionID==`number`&&typeof e.localID==`number`}function y_(e){let t=0,n=e=>{if(!(!e||typeof e!=`object`||ArrayBuffer.isView(e))){if(Array.isArray(e)){for(let t of e)n(t);return}v_(e)&&(e.sessionID===0||e.sessionID===1)&&(t=Math.max(t,e.localID));for(let t of Object.values(e))n(t)}};return n(e),t}function b_(e){return{recordIds:e.records.flatMap(e=>e.guid?[L(e.guid)]:[]),blobCount:e.blobs.length,nextLocalId:y_(e.records)+1,imageHashes:[...e.imageHashes],documentId:Q(e.records.find(e=>e.type===`DOCUMENT`)?.guid)??null,slotContent:x_(e.slotContent,e.blobs),unreadVariables:S_(e.resources),duplicateResources:Hd(e.records)}}function x_(e,t){let n=new Map,r=[];return{records:e.map(e=>pr(e,e=>{let i=n.get(e);return i===void 0?(n.set(e,r.length),r.push(t[e]??new Uint8Array),r.length-1):i})),blobs:r}}function S_(e){let t=Vd(e),n=ef(e);return e.filter(e=>e.type===`VARIABLE`&&!sf(e.variableResolvedType)).map(e=>{let r=tf(e,t,n);return r?{record:e,collectionId:r}:{record:e}})}function C_(e){let t=new B;return t.writeVarUint(e),t.toUint8Array().slice()}function w_(e,t,n){let r=new B;return e.schema.encode(e.schema.definition(t),n,r),r.toUint8Array().slice()}function T_(e){let t=0;for(let n of e)t+=n.byteLength;let n=new Uint8Array(t),r=0;for(let t of e)n.set(t,r),r+=t.byteLength;return n}function E_(e,t,n){let r=c_(e),{schema:i}=r,a=s_(r,t),o=a.parts.find(e=>e.kind===`records`),s=a_(a.records,n,e=>{if(o?.kind!==`records`)throw Error(`The archive has no records`);return i.decode(i.definition(o.type),new B(e))}),c=e=>[...a.blobs,...n.blobs.map(t=>w_(r,e,{bytes:t}))],l=[],u=(e,t)=>{l.push(C_(e),C_(t.length));for(let e of t)l.push(e)};for(let e of a.parts)e.kind===`bytes`?l.push(e.bytes):e.kind===`blobs`?u(e.fieldId,c(e.type)):u(e.fieldId,s.map(t=>t.value instanceof Uint8Array?t.value:w_(r,e.type,t.value)));if(!a.hasBlobs&&n.blobs.length>0){let e=i.definition(`Message`).fields.find(e=>e.name===`blobs`);if(!e?.definition)throw Error(`The archive schema has no blobs`);u(e.id,c(e.definition.name))}return l.push(C_(0)),T_(l)}function D_(e,t,n,r){let i=Ph(e),a=E_(i.schemaDeflated,i.dataRaw,t),o=new Set(i.images.map(([e])=>e));return zh({canvasFig:Ad(i.schemaDeflated,a,i.figKiwiVersion,r,n.kind??i.kind),thumbnailPNG:n.thumbnailPNG,metaJSON:n.metaJSON,images:[...i.images.map(([e,t])=>({name:`images/${e}`,data:t})),...i.videos.map(([e,t])=>({name:`videos/${e}`,data:t})),...n.images.filter(e=>!o.has(e.name.replace(/^images\//,``)))]})}function O_(e){let t=[],n=(r,i)=>{let a=e.materialized.nodes.get(r);if(!a&&i.length>0)return;if(!a)throw Error(`Missing checkpoint occurrence`);t.push({path:i,nodeId:a.id,mainComponentId:r.mainComponentId});let o=new Set;for(let e of r.children){if(o.has(e.sourceId))throw Error(`Ambiguous checkpoint child ${e.sourceId}`);o.add(e.sourceId),n(e,[...i,e.sourceId])}};return n(e.occurrence,[]),{rootId:e.materialized.root.id,nodes:t}}function k_(e,t,n){let r=e.getNode(n.rootId);if(!r)throw Error(`Missing resumed component ${n.rootId}`);let i=new Map,a=(t,n)=>{i.set(n.join(`/`),t);for(let r of e.getChildren(t.id)){let e=r.source.id;e&&a(r,[...n,e])}};a(r,[]);let o=new Map;for(let r of n.nodes){let n=t;for(let e of r.path){let t=n.children.filter(t=>t.sourceId===e);if(t.length!==1)throw Error(`Invalid checkpoint source path ${e}`);n=t[0]}let a=e.getNode(r.nodeId)??i.get(r.path.join(`/`));if(a){if(o.has(n)||n.mainComponentId!==r.mainComponentId)throw Error(`Invalid checkpoint occurrence ${r.nodeId}`);o.set(n,a)}}let s=e=>{if(o.has(e))for(let t of e.children)s(t)};if(s(t),o.get(t)!==r)throw Error(`Invalid checkpoint root`);return{occurrence:t,materialized:{root:r,nodes:o}}}function A_(e,t,n){let{graph:r}=e,i=new Set(r.nodes.keys()),a=new Map,o=new Set([r.rootId,...r.getPages(!0).map(e=>e.id)]);for(let n of[...t.contentIds,...t.ancestorIds]){let t=e.sources.get(n);t&&o.add(t)}for(let e of o){let t=r.getNode(e);t&&a.set(t,structuredClone(t))}let s=new Map(e.sources),c=new Map(e.components),l=new Map(e.componentIds),u=new Set(e.savedSizeNodes),d=e.nextImportedId;r.withBufferedEvents(()=>{try{n()}catch(t){for(let[e,t]of r.nodes)i.has(e)||(t.componentId&&r.instanceIndex.get(t.componentId)?.delete(e),r.nodes.delete(e));for(let[e,t]of a)if(e.componentId&&r.instanceIndex.get(e.componentId)?.delete(e.id),Object.assign(e,t),e.type===`INSTANCE`&&e.componentId){let t=r.instanceIndex.get(e.componentId)??new Set;t.add(e.id),r.instanceIndex.set(e.componentId,t)}e.sources=s,e.components=c,e.componentIds=l,e.savedSizeNodes=u,e.nextImportedId=d;for(let[e,t]of r.instanceIndex)t.size||r.instanceIndex.delete(e);throw r.clearAbsPosCache(),r.sharedStyleIndex.invalidate(),t}})}function j_(e,t,n){let r=new Map(n.map((e,t)=>[e,t])),i=new Set(t),a=new Set(e),o=e.filter(e=>i.has(e));for(let e of t){if(a.has(e))continue;let t=r.get(e)??1/0,n=o.findIndex(e=>(r.get(e)??-1)>t);o.splice(n===-1?o.length:n,0,e)}return o}function M_(e,t,n,r){let i=[...new Set(n)].flatMap(t=>{let n=e.graph.getNode(e.sources.get(t)??``);return n&&n.childIds.length>0?[{sourceId:t,layer:n,previous:[...n.childIds]}]:[]});r();for(let{sourceId:n,layer:r,previous:a}of i){let i=t.savedChildIds(n).flatMap(t=>e.sources.get(t)??[]);i.length>0&&(r.childIds=j_(a,r.childIds,i))}}function N_(e){let t=new Map(e.sources);for(let[n,r]of e.components){t.set(n,r.rootId);let e=[];for(let n of r.nodes){let r=n.path.at(-1);r&&(e.some(e=>e.length<n.path.length&&e.every((e,t)=>n.path[t]===e))||(t.set(r,n.nodeId),n.mainComponentId!==null&&e.push(n.path)))}}return t}function P_(e,t,n){let{graph:r,checkpoint:i}=e,a=new Map;for(let[e,o]of i.components)r.getNode(o.rootId)&&a.set(e,k_(r,t.readComponent(e,n),o));return{graph:r,nextImportedId:i.nextImportedId??L_(r),recordIds:t.recordIds,components:a,sources:new Map(i.sources),componentIds:new Map(i.componentIds),savedSizeNodes:new Set(i.savedSizeNodeIds),propertyCopies:e=>t.propertyCopies(e),keyframeTrack:e=>t.keyframeTrack(e),motionPreset:e=>t.motionPreset(e)}}function F_(e,t={},n){let r=vg(e,new Set),i=Ig(t,r.images),a=n?P_(n,r.reader,i):Gg(r.reader,r.blobs,i);a.graph.figKiwiVersion=r.figKiwiVersion,n||(a.graph.documentKind=r.kind),a.graph.figSchemaDeflated=r.figSchemaDeflated;let o=new Set(n?.checkpoint.loadedPageIds),s=I_(a.graph,n!==void 0),c,l=Zh({sets:()=>r.reader.componentSetVariants,layerOf:()=>a.sources,isBuilt:e=>a.components.has(e),header:e=>r.reader.recordHeader(e)}),u=e=>e!==void 0&&!a.graph.getNode(e),f=({contentIds:e,ancestorIds:t})=>[...e].some(e=>u(a.componentIds.get(e)))||[...t].some(e=>u(a.sources.get(e)));return{checkpoint(){return structuredClone({nextImportedId:a.nextImportedId,sources:[...a.sources],componentIds:[...a.componentIds],savedSizeNodeIds:[...a.savedSizeNodes],loadedPageIds:[...o],components:[...a.components].map(([e,t])=>[e,O_(t)]),savedVariants:l.bySetLayer(),droppedRecordIds:d([...n?.checkpoint.droppedRecordIds??[],...r.reader.droppedRecords()])})},savedVariants(e){return l.ofSetLayer(e)},layerOf(e){return a.sources.get(e)},loadComponents:(e,t=()=>void 0,n)=>{let c=e.filter(e=>!a.components.has(e));if(c.length===0)return!0;let l=r.reader.selectComponents(c);return f(l.dependencyClosure)?!1:(A_(a,l.dependencyClosure,()=>{M_(a,l,l.dependencyClosure.ancestorIds,()=>Gg(l,r.blobs,i,a,{edited:s.edited,onProgress:n,loadedPageIds:o})),t()}),!0)},graph:a.graph,graphPageId(e){return r.reader.pages.some(t=>t.id===e)?a.sources.get(e):void 0},pages:r.reader.pages,archiveRecordInfo(){return c??=b_({records:r.records,resources:r.reader.resources,slotContent:r.reader.slotContent,blobs:r.blobs,imageHashes:r.images.map(([e])=>e)}),c},loadPage(e,t){if(o.has(e))return;let n=r.reader.selectPages(new Set([e])),{contentIds:c,ancestorIds:l}=n.dependencyClosure,u=r.reader.pages.find(t=>t.id===e)?.internalOnly;if(u&&f(n.dependencyClosure))throw Error(`Page ${e} nests a component that was deleted after the file opened`);let d=u?[...c,...l]:[];A_(a,n.dependencyClosure,()=>M_(a,n,d,()=>{Gg(n,r.blobs,i,a,{edited:s.edited,onProgress:t,loadedPageIds:o}),o.add(e)}))},get loadedPageIds(){return new Set(o)}}}function I_(e,t){let n=t;if(n)return{edited:n};let r=()=>!e.isApplyingImportedState&&!e.isApplyingDerivedLayout,i=()=>{r()&&(n=!0,a())},a=e.observeNodeChanges({before:i,created:i});return{get edited(){return n}}}function L_(e){let t=3,n=[...e.nodes.keys(),...e.variables.keys(),...e.variableCollections.keys(),...[...e.variableCollections.values()].flatMap(e=>e.modes.map(e=>e.modeId))];for(let e of n)/^0:\d+$/.test(e)&&(t=Math.max(t,Number(e.slice(2))+1));return t}function R_(e,{signal:t,onClose:n}={}){let r=!0,i=()=>{e.close(),r&&n?.(),r=!1};return new ReadableStream({pull:n=>new Promise(r=>{let a=()=>{i(),n.error(t?.reason),r()};if(t?.aborted){a();return}t?.addEventListener(`abort`,a,{once:!0}),e.onmessage=e=>{t?.removeEventListener(`abort`,a);let o=e.data;o.type===`chunk`?n.enqueue(o.bytes):(i(),o.type===`done`?n.close():n.error(Error(o.message))),r()},e.postMessage({type:`pull`})}),cancel:()=>{e.postMessage({type:`cancel`}),i()}},{highWaterMark:0})}var z_=new WeakMap;function B_(e,t){z_.set(e,t)}function V_(e){return z_.get(e)}function H_(e){z_.get(e)?.close(),z_.delete(e)}function U_(e,t){return{original:()=>new Uint8Array(e.slice(0)),info:t,componentPages:t=>g_(e,t),recordPages:t=>__(e,t).map(e=>e??null),patch:async(t,n)=>D_(e,t,n,await Cd(n.compressionLevel))}}function W_(e,t){let n=U_(e,t);return{original:async()=>n.original(),info:async()=>n.info(),componentPages:async e=>n.componentPages(e),recordPages:async e=>n.recordPages(e),patch:(e,t)=>n.patch(e,t),close:()=>void 0}}var G_=new Set([`original-archive-result`,`archive-info-result`,`component-pages-result`,`record-pages-result`,`patch-archive-result`,`archive-error`]);function K_(e,t,n){let r=new Map,i=new AbortController,a=0,o=!1,s,c=!1,l=e=>{o=!1,t.terminate(),i.abort(Error(e))},u=e=>{if(e||a===0?l(`The archive worker stopped`):o=!0,s)return s;let t=n();s=t;for(let e of r.values())e.retry(t);return r.clear(),t},d=()=>{a--,o&&a===0&&l(`The archive worker stopped`)};t.addEventListener(`error`,()=>u(!0)),e.addEventListener(`message`,e=>{if(!G_.has(e.data.type))return;let t=e.data,n=r.get(t.requestId);n&&(r.delete(t.requestId),t.type===`archive-error`?n.reject(Error(t.error)):n.resolve(t))});let f=(t,n,i,a,o=[])=>c?Promise.reject(Error(`The document closed`)):s?a(s):new Promise((s,c)=>{let l=Ht();r.set(l,{retry:e=>void a(e).then(s,c),resolve:e=>{e.type===n?s(i(e)):c(Error(`Unexpected ${e.type} for ${t.type}`))},reject:c}),e.postMessage({...t,requestId:l},o)});return{original:()=>f({type:`original-archive`},`original-archive-result`,e=>e.bytes,e=>e.original()),info:()=>f({type:`archive-info`},`archive-info-result`,e=>e.info,e=>e.info()),componentPages:e=>f({type:`component-pages`,componentIds:e},`component-pages-result`,e=>e.pageIds,t=>t.componentPages(e)),recordPages:e=>f({type:`record-pages`,recordIds:e},`record-pages-result`,e=>e.pageIds,t=>t.recordPages(e)),patch:(e,t)=>{let n=new MessageChannel;return f({type:`patch-archive`,patch:e,input:t,port:n.port2},`patch-archive-result`,()=>(a++,R_(n.port1,{signal:i.signal,onClose:d})),n=>n.patch(e,t),[n.port2])},dropWorker:()=>void u(!1),close(){if(!c){c=!0;for(let e of r.values())e.reject(Error(`The document closed`));if(r.clear(),s){o&&l(`The document closed`);return}i.abort(Error(`The document closed`)),e.postMessage({type:`dispose`}),e.close(),t.terminate()}}}}var q_=new WeakMap;function J_(e,t){let n=q_.get(e);n||(n=new Set(e.map(e=>JSON.stringify(e))),q_.set(e,n));let r=JSON.stringify(t);n.has(r)||(n.add(r),e.push(t))}function Y_(e){return{derivedBounds:!0,onUnresolvedProperty:t=>J_(e,{kind:`property`,diagnostic:t}),onUnresolvedAssignment:t=>J_(e,{kind:`assignment`,diagnostic:t}),onUnresolvedBinding:t=>J_(e,{kind:`binding`,diagnostic:t}),onUnsupportedVariableExpression:t=>J_(e,{kind:`variable-expression`,diagnostic:t}),onMissingComponent:t=>J_(e,{kind:`component`,diagnostic:t}),onCyclicComponent:t=>J_(e,{kind:`cycle`,diagnostic:t}),onMissingSlotContent:t=>J_(e,{kind:`slot-content`,diagnostic:t}),onUnsupportedVariableType:t=>J_(e,{kind:`variable-type`,diagnostic:t})}}var $=new WeakMap,X_=new WeakMap;function Z_(e,t){X_.set(e,t)}function Q_(e,t,n){$.set(e,{bytes:t,checkpoint:n,diagnostics:[]})}function $_(e,t,n=[]){$.set(t.graph,{bytes:e,session:t,diagnostics:n})}function ev(e,t){let n=$.get(e);if(!n||n.complete)return!1;let r=n.session?.checkpoint()??n.checkpoint,i=r?.sources.find(([,e])=>e===t)?.[0];if(!i)return!1;let a=n.session;return a?a.pages.some(e=>e.id===i)&&!a.loadedPageIds.has(i):!r.loadedPageIds.includes(i)}async function tv(e,t){let n=V_(e),r=nv(e);if(!n||!r||$.get(e)?.complete)return null;let[i]=await n.recordPages([t]),a=i?N_(r).get(i):void 0;return a&&ev(e,a)?a:null}function nv(e){let t=$.get(e);return t?.session?.checkpoint()??t?.checkpoint}function rv(e,t){return ev(e,t)?dv(e,t):!1}function iv(e){let t=e.session;t?.pages.every(e=>t.loadedPageIds.has(e.id))&&(e.checkpoint=t.checkpoint(),e.session=void 0,e.bytes=void 0,e.complete=!0)}function av(e){let t=$.get(e),n=t?.session;if(!t||!n)return!1;let r=!1;for(let t of n.pages)!t.internalOnly||n.loadedPageIds.has(t.id)||(e.applyImportedStateDuring(()=>n.loadPage(t.id)),r=!0);return iv(t),r}function ov(e){let t=$.get(e);if(!t||t.complete)return!1;let n=t.session;return!n||!n.pages.every(e=>n.loadedPageIds.has(e.id))}function sv(e,t){let n=$.get(e);if(!n||n.complete)return;let r=n.session;if(r?.pages.every(e=>r.loadedPageIds.has(e.id)))return;let i=r?.checkpoint()??n.checkpoint;if(!i||!n.bytes)throw Error(`Missing reader checkpoint`);let a=F_(n.bytes,Y_(n.diagnostics),{graph:t,checkpoint:i});for(let e of a.pages)a.loadPage(e.id);return a.checkpoint()}function cv(e,t){let n=$.get(e);n&&!n.session&&(n.checkpoint=t)}function lv(e){$.delete(e),X_.delete(e)}function uv(e,t){if(X_.get(e)?.(),X_.delete(e),!t.session){if(!t.checkpoint||!t.bytes)throw Error(`Missing reader checkpoint`);t.session=F_(t.bytes,Y_(t.diagnostics),{graph:e,checkpoint:t.checkpoint})}return t.session}function dv(e,t){let n=$.get(e);if(!n)throw Error(`No reader recovery state`);if(n.complete)return!1;let r=uv(e,n),i=r.pages.find(e=>r.graphPageId(e.id)===t);if(!i)throw Error(`Unknown graph page ${t}`);let a=!r.loadedPageIds.has(i.id);return e.applyImportedStateDuring(()=>r.loadPage(i.id)),iv(n),a}function fv(e,t){let n=$.get(e);return!n||n.complete?[]:n.session?n.session.savedVariants(t):n.checkpoint?.savedVariants?.find(([e])=>e===t)?.[1]??[]}function pv(e,t,n){let r=$.get(e);if(!r||r.complete)return!1;let i=uv(e,r);return e.applyImportedStateDuring(()=>i.loadComponents(t,n))}function mv(e,t){if(e.runOutsideEdits(()=>pv(e,[t])))return $.get(e)?.session?.layerOf(t)}export{q as $,fr as $t,Lh as A,no as At,kd as B,Ri as Bt,F_ as C,lo as Ct,og as D,yo as Dt,Fg as E,io as Et,gh as F,Xa as Ft,pd as G,Wr as Gt,wd as H,Oi as Ht,ah as I,da as It,zu as J,wr as Jt,sd as K,Br as Kt,sh as L,Ui as Lt,Ch as M,qa as Mt,wh as N,Pa as Nt,kh as O,ao as Ot,xh as P,Ya as Pt,Cu as Q,yr as Qt,Em as R,Li as Rt,K_ as S,co as St,Zg as T,ro as Tt,Dd as U,hi as Ut,Cd as V,Pi as Vt,fd as W,Ur as Wt,ju as X,xr as Xt,Ou as Y,Sr as Yt,Eu as Z,br as Zt,Y_ as _,qo as _t,tv as a,rr as an,Cl as at,B_ as b,fo as bt,sv as c,fl as ct,Q_ as d,Bs as dt,pr as en,vu as et,$_ as f,bs as ft,cv as g,Qo as gt,fv as h,us as ht,pv as i,ir as in,Ql as it,zh as j,Na as jt,Fh as k,to as kt,nv as l,Us as lt,lv as m,fs as mt,ev as n,cr as nn,_u as nt,av as o,_l as ot,Z_ as p,ys as pt,od as q,B as qt,mv as r,sr as rn,gu as rt,rv as s,vl as st,ov as t,mr as tn,yu as tt,dv as u,zs as ut,V_ as v,mo as vt,N_ as w,$a as wt,H_ as x,po as xt,W_ as y,oo as yt,Ad as z,Fi as zt};