import{Gt as e}from"./layout-wFXMNeFj.js";import{t}from"./arrays-BCOu-Xh9.js";import{Gn as n,On as r,ct as i,n as a}from"./fields-DWqaAmy4.js";import{a as o}from"./management-C44t53f0.js";import{d as s}from"./subgraph-Dsps0Xmg.js";import{C as c}from"./pieces-D-BMrtNF.js";var l=1e4,u=2147483647;function d(e){return e===null||e===1/0||(e??0)>=2147483647}function f(e){let t=e.count===void 0?e.numSections:e.count;return d(t)?u:t??1}var p=Object.freeze({r:1,g:0,b:0,a:.1});function m(e){return e.pattern===`GRID`||e.pattern===`ROWS`||e.pattern===`COLUMNS`?e.pattern:e.axis===`Y`?`ROWS`:`COLUMNS`}function h(e){return e.alignment??e.type??`STRETCH`}function g(e){return e.type!==void 0||e.alignment!==void 0}function ee(e){return{...e.color??p}}var _=m,v=h;function y(e,t){let n=f(t);if(n===2147483647){let n=t.sectionSize??0;if(v(t)===`STRETCH`||n<=0)return 0;let r=t.gutterSize??0,i=v(t)===`CENTER`?0:t.offset??0;return Math.min(l,Math.max(0,Math.floor((e-i+r)/(n+r))))}return Number.isFinite(n)?Math.min(l,Math.max(0,Math.floor(n))):0}function b(e,t,n){let r=t.sectionSize??0;if(v(t)!==`STRETCH`)return r;let i=t.gutterSize??0;return(e-(t.offset??0)*2-Math.max(0,n-1)*i)/n}function te(e,t,n,r){let i=t.gutterSize??0,a=t.offset??0,o=r*n+Math.max(0,r-1)*i;return v(t)===`CENTER`?(e-o)/2+a:v(t)===`MAX`?e-o-a:a}function x(e,t){if(t.visible===!1||_(t)===`GRID`)return[];let n=_(t)===`ROWS`?`y`:`x`,r=n===`x`?e.width:e.height,i=y(r,t),a=b(r,t,i);if(i<=0||a<=0)return[];let o=te(r,t,a,i),s=a+(t.gutterSize??0);return Array.from({length:i},(e,t)=>{let r=o+t*s;return{axis:n,start:r,end:r+a}})}function ne(e,t){if(t.visible===!1)return[];let n=_(t),r=[];if(n===`GRID`){let n=t.sectionSize??0;if(n<=0)return r;for(let i=0,a=t.offset??0;a<=e.width&&i<1e4;i++,a+=n)r.push({axis:`x`,position:a});for(let i=0,a=t.offset??0;a<=e.height&&i<1e4;i++,a+=n)r.push({axis:`y`,position:a});return r}let i=x(e,t);for(let e of i)r.push({axis:e.axis,position:e.start},{axis:e.axis,position:e.end});return r}var S=new Set([`SECTION`,`FRAME`,`COMPONENT`,`COMPONENT_SET`,`INSTANCE`]),re=new Set([`CANVAS`,`SECTION`]);function ie(e,t){let n=t.parentId?e.getNode(t.parentId):void 0;return S.has(t.type)&&n!==void 0&&re.has(n.type)}function ae(e,t){let n=[];return e.closest(t.id,t=>t.type===`CANVAS`||t.id===e.rootId?!0:(n.push(t),!1)),n.reverse()}function oe(e,t){return ae(e,t).find(t=>t.status!==null&&ie(e,t))}function se(e,t){if(!S.has(t.type))return`type`;if(!ie(e,t))return`parent`;let n=oe(e,t);return n&&n.id!==t.id?`ancestor`:`ok`}function ce(e,t){return t.status&&oe(e,t)?.id===t.id?t.status:null}var{statuses:le}=a,C={READY_FOR_DEV:`ready-for-dev`,COMPLETED:`completed`},w={id:C.READY_FOR_DEV,name:`Ready for dev`,color:o(`#14ae5c`)},T={id:C.COMPLETED,name:`Completed`,color:o(`#8a8a8a`)},E={handoff:{preset:`handoff`,states:[w,T]},simple:{preset:`simple`,states:[{id:`draft`,name:`Draft`,color:o(`#b3b3b3`)},{id:`in-progress`,name:`In progress`,color:o(`#0d99ff`)},{...T,name:`Done`,color:o(`#14ae5c`)}]},review:{preset:`review`,states:[{id:`draft`,name:`Draft`,color:o(`#b3b3b3`)},{id:`in-review`,name:`In review`,color:o(`#9747ff`)},{id:`changes-requested`,name:`Changes requested`,color:o(`#f24822`)},{id:`approved`,name:`Approved`,color:o(`#0d99ff`)},w,{...T,name:`Shipped`}]}};function ue(e){return i(e.getNode(e.rootId)?.pluginData,le)??E.handoff}function D(e,t){return e.states.find(e=>e.id===t)??E.handoff.states.find(e=>e.id===t)}function de(e){return e===C.READY_FOR_DEV?`READY_FOR_DEV`:e===C.COMPLETED?`COMPLETED`:null}var O=new WeakMap;function k(e){let t=e.getNode(e.rootId)?.pluginData,n=O.get(e);if(n&&n.entries===t)return n.workflow;let r=ue(e);return O.set(e,{entries:t,workflow:r}),r}function fe(e,t){let n=ce(e,t);return n===null?null:D(k(e),n)??null}function pe(e){return typeof e==`number`||typeof e==`object`&&!!e&&`length`in e}function me(e){let t=e.getUniformFloatCount(),n=Array.from({length:e.getUniformCount()},(t,n)=>({name:e.getUniformName(n),slot:e.getUniform(n).slot}));return n.map((e,r)=>({...e,floats:(n.at(r+1)?.slot??t)-e.slot}))}function he(e,t,n){let r=new Set(t.map(e=>e.name)),i=Object.keys(n).find(e=>!r.has(e));if(i)throw Error(`The ${e} declares no uniform ${i}`);let a=[];for(let{name:r,floats:i}of t){let t=Reflect.get(n,r);if(!pe(t))throw Error(`The ${e} needs a value for uniform ${r}`);let o=typeof t==`number`?1:t.length;if(o!==i)throw Error(`Uniform ${r} of the ${e} takes ${i} floats, not ${o}`);if(typeof t==`number`){a.push(t);continue}for(let n=0;n<o;n++){let i=t[n];if(typeof i!=`number`)throw TypeError(`Uniform ${r} of the ${e} has no number at index ${n}`);a.push(i)}}return a}function ge(e,t){let n=``,r=e=>{n=e},i=t.kind===`blender`?e.RuntimeEffect.MakeForBlender(t.source,r):e.RuntimeEffect.Make(t.source,r);if(!i)throw Error(`Cannot compile the ${t.name}: ${n}`);let a=me(i);return{effect:i,layout:a,uniforms:e=>he(t.name,a,e)}}var _e=[];function A(e,t,n){let r={name:e,kind:t,source:`${n.map(e=>e.trim()).join(`

`)}\n`};return _e.push(r),r}function j(e,...t){return A(e,`shader`,t)}function ve(e,...t){return A(e,`blender`,t)}var ye=8,be=16;function xe(){return{programs:new Map,blenders:new Map,kept:new Map,keptBlenders:new Map,tiles:new e({maxEntries:ye,dispose:e=>e.delete()})}}function Se(e){for(let{effect:t}of e.programs.values())t.delete();for(let t of e.blenders.values())t.delete();for(let{shader:t}of e.kept.values())t.delete();e.tiles.clear();for(let t of e.keptBlenders.values())t.clear();e.keptBlenders.clear(),e.programs.clear(),e.blenders.clear(),e.kept.clear()}function M(e,t,n){let r=t.programs.get(n);if(r)return r;let i=ge(e,n);return t.programs.set(n,i),i}function Ce(e,t,n){let r=t.blenders.get(n);if(r)return r;let i=M(e,t,n).effect.makeBlender([]);return t.blenders.set(n,i),i}function we(e,t,n,r){let i=M(e,t,n),a=i.uniforms(r),o=a.join(`,`),s=t.kept.get(n);if(s?.key===o)return s.shader;s?.shader.delete();let c=i.effect.makeShader(a);return t.kept.set(n,{key:o,shader:c}),c}function Te(e,t,n,r){let i=M(e,t,n),a=i.uniforms(r),o=Ee(t,n),s=a.join(`,`),c=o.get(s);if(c)return c;let l=i.effect.makeBlender(a);return o.set(s,l),l}function Ee(t,n){let r=t.keptBlenders.get(n);if(r)return r;let i=new e({maxEntries:be,dispose:e=>e.delete()});return t.keptBlenders.set(n,i),i}function De(e,t,n,r){t.setAlphaf(1),t.setShader(n),r?e.drawRect(r,t):e.drawPaint(t),t.setShader(null)}var Oe=j(`image adjustments`,`uniform shader image;

// The plugin API's values, each from -1 to 1; contrast is the panel's, not the archive's 0.3 of it.
uniform float exposure;
uniform float contrast;
uniform float saturation;
uniform float temperature;
uniform float tint;
uniform float highlights;
uniform float shadows;

const float GAMMA = 2.2;
const float3 LUMA = float3(0.2126, 0.7152, 0.0722);
// Highlights act above, and shadows below, an encoded luminance of one half.
const float PIVOT = 0.21763764; // pow(0.5, 2.2)

float3 encodeSrgb(float3 l) {
  l = max(l, 0.0);
  return mix(12.92 * l, 1.055 * pow(l, float3(1.0 / 2.4)) - 0.055, step(0.0031308, l));
}

float3 decodeSrgb(float3 s) {
  return mix(s / 12.92, pow((s + 0.055) / 1.055, float3(2.4)), step(0.04045, s));
}

float3 toLinear(float3 s) { return pow(max(s, 0.0), float3(GAMMA)); }
float3 toEncoded(float3 l) { return pow(clamp(l, 0.0, 1.0), float3(1.0 / GAMMA)); }

// CIELab over D65 with a plain cube root, which has no linear segment near black.
const float3 WHITE = float3(0.95047, 1.0, 1.08883);
const float3x3 RGB_TO_XYZ = float3x3(
  0.4124564, 0.2126729, 0.0193339,
  0.3575761, 0.7151522, 0.1191920,
  0.1804375, 0.0721750, 0.9503041);
const float3x3 XYZ_TO_RGB = float3x3(
  3.2404542, -0.9692660, 0.0556434,
  -1.5371385, 1.8760108, -0.2040259,
  -0.4985314, 0.0415560, 1.0572252);

float3 toLab(float3 l) {
  float3 f = pow(max(RGB_TO_XYZ * l / WHITE, 0.0), float3(1.0 / 3.0));
  return float3(116.0 * f.y - 16.0, 500.0 * (f.x - f.y), 200.0 * (f.y - f.z));
}

float3 fromLab(float3 lab) {
  float fy = (lab.x + 16.0) / 116.0;
  float3 f = float3(fy + lab.y / 500.0, fy, fy - lab.z / 200.0);
  return clamp(XYZ_TO_RGB * (f * f * f * WHITE), 0.0, 1.0);
}

float smootherstep(float edge0, float edge1, float x) {
  float u = clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
  return u * u * u * (u * (6.0 * u - 15.0) + 10.0);
}

// Temperature and tint move the colour along b* and a*, 30 at full strength. Contrast moves L* a
// stored 0.3 of the way: above 0 toward an S-curve from 20 to 80, below it toward 50 at 0.8 of that.
float3 adjustLab(float3 l) {
  float3 lab = toLab(l);
  float weight = 0.3 * contrast;
  lab.x += weight > 0.0
    ? weight * (100.0 * smootherstep(20.0, 80.0, lab.x) - lab.x)
    : 0.8 * weight * (lab.x - 50.0);
  return fromLab(lab + float3(0.0, 30.0 * tint, 30.0 * temperature));
}

// Exposure as strength w: the colour, desaturated to a quarter, goes through a Reinhard-type
// curve with gain 100^w per channel and is saturated again by 4 around the curved luminance.
// Darkening also lowers white and holds back the saturation of light colours.
float3 expose(float3 l, float luminance, float w) {
  float gain = pow(100.0, w);
  float scale = 1.0 + min(w, 0.0) / 16.0;
  float darken = -min(w, 0.0);
  float resaturation = 4.0 - 15.0 * darken * luminance * luminance / (1.0 + 5.0 * darken);
  float3 p = scale * (luminance + (l - luminance) / 4.0);
  float3 curved = gain * p / (1.0 + (gain - 1.0) * p);
  float y = scale * luminance;
  float curvedLuminance = gain * y / (1.0 + (gain - 1.0) * y);
  return clamp(curvedLuminance + resaturation * (curved - curvedLuminance), 0.0, 1.0);
}

// How much of highlights' strength reaches a pixel, from how far its luminance is from the pivot
// to white: about 0.59 of that just above the pivot, easing to 0.31 at white.
float highlightWeight(float luminance) {
  if (luminance <= PIVOT) return 0.0;
  float y = (luminance - PIVOT) / (1.0 - PIVOT);
  return y * (0.58594 + y * (0.02724 + y * (-0.98021 + y * (1.04097 - 0.35904 * y))));
}

// How much of shadows' strength reaches a pixel, from its luminance below the pivot.
float shadowWeight(float luminance) {
  if (luminance >= PIVOT) return 0.0;
  float t = 1.0 - luminance / PIVOT;
  return 0.14945 * t * (1.0 + 0.09266 * (1.0 - pow(t, 1.79578)));
}

// Saturation scales the distance from luminance: by 1 + saturation below 0, and above it moves a
// share of the way to the most saturated colour in gamut, at most twice as far out.
float3 applySaturation(float3 l) {
  float luminance = dot(l, LUMA);
  float k = 1.0 + saturation;
  if (saturation > 0.0) {
    // The furthest the colour can move from its luminance before a channel leaves [0, 1].
    float most = 1e9;
    for (int i = 0; i < 3; i++) {
      float d = l[i] - luminance;
      if (d > 1e-9) most = min(most, (1.0 - luminance) / d);
      if (d < -1e-9) most = min(most, luminance / -d);
    }
    k = min(2.0, 1.0 + saturation * (most - 1.0));
  }
  return clamp(luminance + k * (l - luminance), 0.0, 1.0);
}

half4 main(float2 position) {
  float4 color = image.eval(position);
  if (color.a <= 0.0) return half4(color);
  float3 l = toLinear(encodeSrgb(toLinearSrgb(color.rgb / color.a)));
  // Highlights and shadows weigh each pixel by its luminance before contrast moves it.
  float original = dot(l, LUMA);
  if (contrast != 0.0 || temperature != 0.0 || tint != 0.0) l = adjustLab(l);
  float strength = exposure + highlights * highlightWeight(original) + shadows * shadowWeight(original);
  if (strength != 0.0) l = expose(l, dot(l, LUMA), strength);
  if (saturation != 0.0) l = applySaturation(l);
  return half4(float4(fromLinearSrgb(decodeSrgb(toEncoded(l))) * color.a, color.a));
}
`);function ke(e){return!!e&&Object.values(e).some(e=>e!==void 0&&e!==0)}function Ae(e){return{exposure:e.exposure??0,contrast:e.contrast??0,saturation:e.saturation??0,temperature:e.temperature??0,tint:e.tint??0,highlights:e.highlights??0,shadows:e.shadows??0}}function je(e,t,n){let r=M(e.ck,e.shaders,Oe);return r.effect.makeShaderWithChildren(r.uniforms(Ae(n)),[t])}var N=4096,P=-1,Me=2654435761,Ne=class{colors=new Uint32Array(N/2);count=0;keys=new Uint32Array(N);indices=new Int32Array(N).fill(P);shift=32-Math.log2(N);add(e){let t=this.slotOf(e);if(this.indices[t]===P){if(this.count===this.colors.length){this.grow(),this.add(e);return}this.keys[t]=e,this.indices[t]=this.count,this.colors[this.count]=e,this.count++}}get byteLength(){return this.colors.byteLength+this.keys.byteLength+this.indices.byteLength}indexOf(e){return this.indices[this.slotOf(e)]}slotOf(e){let t=this.keys.length-1,n=Math.imul(e,Me)>>>this.shift;for(;this.indices[n]!==P&&this.keys[n]!==e;)n=n+1&t;return n}grow(){let e=this.keys.length*2,t=this.colors;this.colors=new Uint32Array(e/2),this.keys=new Uint32Array(e),this.indices=new Int32Array(e).fill(P),this.shift--;let n=this.count;this.count=0;for(let e=0;e<n;e++)this.add(t[e])}},F=4,I=4278190080,Pe=16777215,Fe=4096;function L(e,t,n,r){return{width:t,height:n,alphaType:e.ck.AlphaType.Unpremul,colorType:e.ck.ColorType.RGBA_8888,colorSpace:r}}function R(e){return(e&I)===0}function z(e){return(e|I)>>>0}function Ie(e,t){return(e&Pe|t&I)>>>0}function Le(e,t){let{ColorType:n}=e.ck,r=[n.RGBA_8888,n.BGRA_8888,n.Gray_8],i=t.getImageInfo().colorType.value;return r.some(e=>e.value===i)}function Re(e){let t=new Ne;for(let n of e)R(n)||t.add(z(n));return t}function ze(e,t){let n=t.getColorSpace(),r=L(e,t.width(),t.height(),n),i=t.readPixels(0,0,r);if(!(i instanceof Uint8Array))return n.delete(),null;let a=new Uint32Array(i.buffer,i.byteOffset,i.length/F);return{info:r,bytes:i,pixels:a,palette:Re(a)}}function B(e){e.info.colorSpace.delete()}function Be(e){return e.bytes.byteLength+e.palette.byteLength}function Ve(e,t,n,r){let i=Math.min(Fe,t.count),a=Math.ceil(t.count/i),o=new Uint32Array(i*a);o.set(t.colors.subarray(0,t.count));let s=e.ck.MakeImage(L(e,i,a,n),new Uint8Array(o.buffer),i*F),c=e.ck.MakeSurface(i,a);if(!s||!c)return s?.delete(),c?.dispose(),null;let l=s.makeShaderOptions(e.ck.TileMode.Clamp,e.ck.TileMode.Clamp,e.ck.FilterMode.Nearest,e.ck.MipmapMode.None),u=je(e,l,r),d=new e.ck.Paint;try{d.setShader(u),d.setBlendMode(e.ck.BlendMode.Src),c.getCanvas().drawPaint(d);let n=c.getCanvas().readPixels(0,0,L(e,i,a,e.ck.ColorSpace.SRGB));return n instanceof Uint8Array?new Uint32Array(n.buffer,n.byteOffset,t.count):null}finally{d.delete(),u.delete(),l.delete(),c.dispose(),s.delete()}}function V(e,t,n){let r=e.ck.MakeImage(t,n,t.width*F);if(!r)return null;try{return r.makeCopyWithDefaultMipmaps()}finally{r.delete()}}function He(e,t,n){let{info:r,palette:i}=t;if(i.count===0)return V(e,r,t.bytes);let a=Ve(e,i,r.colorSpace,n);if(!a)return null;let o=t.pixels.slice();for(let e=0;e<o.length;e++){let t=o[e];R(t)||(o[e]=Ie(a[i.indexOf(z(t))],t))}return V(e,{...r,colorSpace:e.ck.ColorSpace.SRGB},new Uint8Array(o.buffer))}var H=128*1024*1024;function Ue(e,t){return Math.ceil(e*t*4*(4/3))}function U(t=H){return new e({maxEntries:256,maxWeight:t,weight:e=>Ue(e.width(),e.height()),dispose:e=>e.delete()})}var We=100;function W(e){return Math.abs(e[0]*e[4]-e[1]*e[3])}function Ge(e,t){return e.independentStrokeWeights?Math.max(t.weight,e.borderTopWeight,e.borderRightWeight,e.borderBottomWeight,e.borderLeftWeight):t.weight}function Ke(e,t){let n=Ge(e,t),i=n*r(t.align);return{outward:i,inward:n-i}}function qe(e,t,n){return(e+2*n.outward)*(t+2*n.outward)-Math.max(0,e-2*n.inward)*Math.max(0,t-2*n.inward)}function Je(e,t,r,i){let[a,o,s,c]=[-i,-i,r.width+i,r.height+i],[l,u,d,f,p,m,h,g]=n.mapPoints(t,[a,o,s,o,s,c,a,c]),[ee,_,v,y]=e.canvas.getDeviceClipBounds(),b=Math.min(v,Math.max(l,d,p,h))-Math.max(ee,Math.min(l,d,p,h)),te=Math.min(y,Math.max(u,f,m,g))-Math.max(_,Math.min(u,f,m,g));return Math.max(0,b)*Math.max(0,te)}function Ye(e,t,n){if(!e)return 1/0;let r=e.canvas.getTotalMatrix(),i=n?Ke(t,n):{outward:0,inward:0},a=n?qe(t.width,t.height,i):t.width*t.height,o=Math.min(a*W(r),Je(e,r,t,i.outward))*e.rasterPixelsPerDeviceUnit**2;return Number.isNaN(o)?1/0:o}function G(e,t){if(!e.bakesExactly)return!0;let n=e.width*e.height;if(n<=t)return!1;let r=n/We;return r>=t||e.distinctColors!==null&&e.distinctColors+r>=t}var Xe=H/2,Ze=H/2,Qe=64;function K(e,t,n){if(!t)return n();let r=e.target;e.target=t;try{return n()}finally{e.target=r}}function $e(){return{adjusted:U(Ze),unbakeable:new Set,sources:new Map,scans:new e({maxEntries:Qe,maxWeight:Xe,weight:Be,dispose:B}),target:null}}function q(e,t,n){let r=e.exporting;if(r)return K(r,t,n);let i=$e();e.exporting=i;try{return K(i,t,n)}finally{e.exporting=null,i.scans.clear(),i.adjusted.clear()}}function et(e,t,n){let r=e.exporting?.target;if(!r)return n();let i=Math.sqrt(W(r.canvas.getTotalMatrix()));return q(e,{canvas:t,rasterPixelsPerDeviceUnit:r.rasterPixelsPerDeviceUnit*i},n)}function tt(e,t){return{width:t.width(),height:t.height(),bakesExactly:Le(e,t),distinctColors:null}}function nt(e,t,n,r,i){let a=t.scans.get(n);if(a)return i(a);let o=ze(e,r);if(!o)return null;if(t.scans.set(n,o))return i(o);try{return i(o)}finally{B(o)}}function rt(e,t){return`${e}:${Object.values(Ae(t)).join(`,`)}`}function it(e,t,n,r){if(e.adjusted.set(t,n))return r(n);try{return r(n)}finally{n.delete()}}function at(e,t,n,r){let i=e.images.exporting;if(!i)return null;let a=rt(t.hash,t.filters),o=i.adjusted.get(a);if(o)return r(o);if(i.unbakeable.has(a))return null;let s=ot(e,i,t,a,n);return s?it(i,a,s,r):null}function ot(e,t,n,r,i){let a=Ye(t.target,n.node,n.stroke),o=t.sources.get(n.hash);if(o&&G(o,a))return null;let s=i();if(!s)return null;let c=o??tt(e,s);return t.sources.set(n.hash,c),G(c,a)?null:nt(e,t,n.hash,s,i=>{if(c.distinctColors=i.palette.count,G(c,a))return null;let o=He(e,i,n.filters);return o||t.unbakeable.add(r),o})}var J=1e-6,st=.001;function Y(e){return Math.abs(e)>=1-J&&Math.abs(e-Math.round(e))<J}function X(e){return Math.abs(e)<J}function ct(e){return Math.abs(e-Math.round(e))<st}function lt(e,t,n,r){if(!n)return r();let i=e.images.drawnLayer;e.images.drawnLayer={nodeId:t.id,world:n};try{return r()}finally{e.images.drawnLayer=i}}function Z(e,t,n){let r=e.images.drawnLayer;return r?.nodeId===t.id?r.world:c(t,n)}function ut(e,t,r,i){let a=e.images.supersampledOutput;if(!a)return!1;let[o,s,c,l,u,d]=n.multiply(a.outputFromWorld,Z(e,t,r),i),f=Y(o)&&Y(u)&&X(s)&&X(l),p=X(o)&&X(u)&&Y(s)&&Y(l);return(f||p)&&ct(c)&&ct(d)}function dt(e,t){let n=e.images.supersampledOutput,r=e.images.laidOutByShader;e.images.supersampledOutput=null,e.images.laidOutByShader=!0;try{return t()}finally{e.images.supersampledOutput=n,e.images.laidOutByShader=r}}function ft(e,t,n){let r=e.images.detailScale;e.images.detailScale=t;try{return n()}finally{e.images.detailScale=r}}var pt={min:0,max:1/0};function mt(e,t){return e.min<=t&&t<e.max}function Q(e,t){let n=e.images.samplingDetail;e.images.samplingDetail={min:Math.max(n.min,t.min),max:Math.min(n.max,t.max)}}function ht(e,t){let n=e.images.samplingDetail;e.images.samplingDetail=pt;try{return{value:t(),detail:e.images.samplingDetail}}finally{let t=e.images.samplingDetail;e.images.samplingDetail=n,Q(e,t)}}function gt(e){let[t,n,,r,i]=e,a=t*t+n*n+r*r+i*i,o=Math.abs(t*i-n*r),s=Math.sqrt(Math.max(0,a*a-4*o*o)),c=Math.sqrt((a+s)/2);return c>0?o/c:0}function _t(e){return e.images.detailScale*(e.images.supersampledOutput?.renderScale??1)}function vt(e,t,r,i,a){if(e.images.laidOutByShader||!a)return!1;let o=gt(n.multiply(Z(e,t,r),i));if(o<=0)return!1;let s=e.images.detailScale,c=1.000001/o,l=s>=c;return Q(e,l?{min:s,max:s*1.000001}:{min:0,max:c}),l}function yt(e,t,n,r,i){return ut(e,t,n,r)?`nearest`:vt(e,t,n,r,i)?`magnified`:`smooth`}function bt(e,t){return t===`TILE`?e.ck.TileMode.Repeat:t===`FIT`?e.ck.TileMode.Decal:e.ck.TileMode.Clamp}function xt(e,t,n,r,i){let{FilterMode:a,MipmapMode:o}=e.ck,s=bt(e,n);if(i!==`smooth`){let e=i===`nearest`?a.Nearest:a.Linear;return t.makeShaderOptions(s,s,e,o.None,r)}return n===`TILE`?t.makeShaderCubic(s,s,1/3,1/3,r):t.makeShaderOptions(s,s,a.Linear,o.Linear,r)}var St=64;function Ct(e,t,n){let r=e.get(t);r?r.add(n):e.set(t,new Set([n]))}function wt(e,t,n){let r=e.get(t);r?.delete(n),r?.size===0&&e.delete(t)}var Tt=class{targetsBySource=new Map;sourcesByTarget=new Map;get targetCount(){return this.sourcesByTarget.size}add(e,t){Ct(this.targetsBySource,e,t),Ct(this.sourcesByTarget,t,e)}targetsOf(e){return Array.from(this.targetsBySource.get(e)??[])}takeTargetsOf(e){let t=this.targetsBySource.get(e)??new Set;this.targetsBySource.delete(e);for(let n of t)wt(this.sourcesByTarget,n,e);return t}forgetTarget(e){for(let t of this.sourcesByTarget.get(e)??[])wt(this.targetsBySource,t,e);this.sourcesByTarget.delete(e)}clear(){this.targetsBySource.clear(),this.sourcesByTarget.clear()}},Et=class n{graph;fontGeneration;targets;shaders=new e({maxEntries:St,dispose:e=>e.shader.delete()});unresolvedSources=new Set;sourcesInProgress=new Set;findSource=null;constructor(e=null,t=-1,n=new Tt){this.graph=e,this.fontGeneration=t,this.targets=n}prepare(e,t){e===this.graph&&t===this.fontGeneration||(this.clear(),this.graph=e,this.fontGeneration=t)}clear(){this.dropTiles(),this.targets.clear()}dropTiles(){this.shaders.clear(),this.forgetSourceLookups()}forGraphSharingTargets(e,t){return new n(e,t,this.targets)}resolveSource(e,t){this.findSource??=s(e);let n=this.findSource(t);return n||this.unresolvedSources.add(t),n}forgetSourceLookups(){this.unresolvedSources.clear(),this.findSource=null}addTarget(e,t){this.targets.add(e,t)}takeTargetsOfSourcesAround(e){this.forgetSourceLookups();let t=this.graph;if(!t||this.targets.targetCount===0&&this.shaders.size===0)return[];let n=[];this.takeTargetsOfSource(e,n);let r=t.getNode(e)?.source.id;return r&&this.takeTargetsOfSource(r,n),t.closest(e,e=>(this.takeTargetsOfSource(e.id,n),!1)),n}takeTargetsOfSource(e,n){this.shaders.deleteWhere(t=>t.sourceId===e),t(n,this.targets.takeTargetsOf(e))}};function Dt(e,t){let n=t.patternSpacing??{x:0,y:0};return[e,t.scale??1,n.x,n.y,t.patternTileType??`RECTANGULAR`,t.horizontalAlignment??`START`,t.verticalAlignment??`START`].join(`:`)}var $=new WeakMap;function Ot(e){let t=$.get(e);if(t)return t;let n=new Et;return $.set(e,n),n}function kt(e){$.get(e)?.clear()}function At(e,t,n){let r=Ot(e),i=r.forGraphSharingTargets(t,e.fontGeneration);$.set(e,i);try{return n()}finally{i.dropTiles(),$.set(e,r)}}function jt(e,t){let n=$.get(e);if(n)for(let r of n.takeTargetsOfSourcesAround(t))e.redrawNode(r)}function Mt(e,t){$.get(e)?.targets.forgetTarget(t)}function Nt(e){return($.get(e)?.sourcesInProgress.size??0)>0}export{x as $,De as A,D as B,at as C,Ce as D,je as E,j as F,u as G,S as H,C as I,h as J,g as K,E as L,we as M,Se as N,M as O,ve as P,ne as Q,k as R,et as S,ke as T,ce as U,fe as V,se as W,f as X,ee as Y,m as Z,Q as _,Nt as a,gt as b,At as c,ft as d,dt as f,xt as g,yt as h,jt as i,Te as j,xe as k,pt as l,Z as m,kt as n,Dt as o,lt as p,d as q,Mt as r,Ot as s,Tt as t,_t as u,ht as v,U as w,q as x,mt as y,de as z};