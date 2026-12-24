import{Xt as e}from"./layout-EOZrFZQL.js";import{t}from"./arrays-BCOu-Xh9.js";import{Ht as n}from"./management-D9yr0Ztg.js";import{n as r}from"./records-DOC-KE5R.js";import{d as i}from"./subgraph-B1gIGKDx.js";import{m as a}from"./coordinate-C3YslYCV.js";function o(e){return typeof e==`number`||typeof e==`object`&&!!e&&`length`in e}function s(e){let t=e.getUniformFloatCount(),n=Array.from({length:e.getUniformCount()},(t,n)=>({name:e.getUniformName(n),slot:e.getUniform(n).slot}));return n.map((e,r)=>({...e,floats:(n.at(r+1)?.slot??t)-e.slot}))}function c(e,t,n){let r=new Set(t.map(e=>e.name)),i=Object.keys(n).find(e=>!r.has(e));if(i)throw Error(`The ${e} declares no uniform ${i}`);let a=[];for(let{name:r,floats:i}of t){let t=Reflect.get(n,r);if(!o(t))throw Error(`The ${e} needs a value for uniform ${r}`);let s=typeof t==`number`?1:t.length;if(s!==i)throw Error(`Uniform ${r} of the ${e} takes ${i} floats, not ${s}`);if(typeof t==`number`){a.push(t);continue}for(let n=0;n<s;n++){let i=t[n];if(typeof i!=`number`)throw TypeError(`Uniform ${r} of the ${e} has no number at index ${n}`);a.push(i)}}return a}function l(e,t){let n=``,r=e=>{n=e},i=t.kind===`blender`?e.RuntimeEffect.MakeForBlender(t.source,r):e.RuntimeEffect.Make(t.source,r);if(!i)throw Error(`Cannot compile the ${t.name}: ${n}`);let a=s(i);return{effect:i,layout:a,uniforms:e=>c(t.name,a,e)}}var u=[];function d(e,t,n){let r={name:e,kind:t,source:`${n.map(e=>e.trim()).join(`

`)}\n`};return u.push(r),r}function f(e,...t){return d(e,`shader`,t)}function p(e,...t){return d(e,`blender`,t)}var m=8,h=16;function g(){return{programs:new Map,blenders:new Map,kept:new Map,keptBlenders:new Map,tiles:new e({maxEntries:m,dispose:e=>e.delete()})}}function _(e){for(let{effect:t}of e.programs.values())t.delete();for(let t of e.blenders.values())t.delete();for(let{shader:t}of e.kept.values())t.delete();e.tiles.clear();for(let t of e.keptBlenders.values())t.clear();e.keptBlenders.clear(),e.programs.clear(),e.blenders.clear(),e.kept.clear()}function v(e,t,n){let r=t.programs.get(n);if(r)return r;let i=l(e,n);return t.programs.set(n,i),i}function y(e,t,n){let r=t.blenders.get(n);if(r)return r;let i=v(e,t,n).effect.makeBlender([]);return t.blenders.set(n,i),i}function b(e,t,n,r){let i=v(e,t,n),a=i.uniforms(r),o=a.join(`,`),s=t.kept.get(n);if(s?.key===o)return s.shader;s?.shader.delete();let c=i.effect.makeShader(a);return t.kept.set(n,{key:o,shader:c}),c}function x(e,t,n,r){let i=v(e,t,n),a=i.uniforms(r),o=S(t,n),s=a.join(`,`),c=o.get(s);if(c)return c;let l=i.effect.makeBlender(a);return o.set(s,l),l}function S(t,n){let r=t.keptBlenders.get(n);if(r)return r;let i=new e({maxEntries:h,dispose:e=>e.delete()});return t.keptBlenders.set(n,i),i}function ee(e,t,n,r){t.setAlphaf(1),t.setShader(n),r?e.drawRect(r,t):e.drawPaint(t),t.setShader(null)}var C=1e-6,te=.001;function w(e){return Math.abs(e)>=1-C&&Math.abs(e-Math.round(e))<C}function T(e){return Math.abs(e)<C}function E(e){return Math.abs(e-Math.round(e))<te}function ne(e,t,n,r){if(!n)return r();let i=e.images.drawnLayer;e.images.drawnLayer={nodeId:t.id,world:n};try{return r()}finally{e.images.drawnLayer=i}}function D(e,t,n){let r=e.images.drawnLayer;return r?.nodeId===t.id?r.world:a(t,n)}function re(e,t,n,i){let a=e.images.supersampledOutput;if(!a)return!1;let[o,s,c,l,u,d]=r.multiply(a.outputFromWorld,D(e,t,n),i),f=w(o)&&w(u)&&T(s)&&T(l),p=T(o)&&T(u)&&w(s)&&w(l);return(f||p)&&E(c)&&E(d)}function ie(e,t){let n=e.images.supersampledOutput,r=e.images.laidOutByShader;e.images.supersampledOutput=null,e.images.laidOutByShader=!0;try{return t()}finally{e.images.supersampledOutput=n,e.images.laidOutByShader=r}}function ae(e,t,n){let r=e.images.detailScale;e.images.detailScale=t;try{return n()}finally{e.images.detailScale=r}}var O={min:0,max:1/0};function oe(e,t){return e.min<=t&&t<e.max}function k(e,t){let n=e.images.samplingDetail;e.images.samplingDetail={min:Math.max(n.min,t.min),max:Math.min(n.max,t.max)}}function se(e,t){let n=e.images.samplingDetail;e.images.samplingDetail=O;try{return{value:t(),detail:e.images.samplingDetail}}finally{let t=e.images.samplingDetail;e.images.samplingDetail=n,k(e,t)}}function A(e){let[t,n,,r,i]=e,a=t*t+n*n+r*r+i*i,o=Math.abs(t*i-n*r),s=Math.sqrt(Math.max(0,a*a-4*o*o)),c=Math.sqrt((a+s)/2);return c>0?o/c:0}function ce(e){return e.images.detailScale*(e.images.supersampledOutput?.renderScale??1)}function le(e,t,n,i,a){if(e.images.laidOutByShader||!a)return!1;let o=A(r.multiply(D(e,t,n),i));if(o<=0)return!1;let s=e.images.detailScale,c=1.000001/o,l=s>=c;return k(e,l?{min:s,max:s*1.000001}:{min:0,max:c}),l}function ue(e,t,n,r,i){return re(e,t,n,r)?`nearest`:le(e,t,n,r,i)?`magnified`:`smooth`}function de(e,t){return t===`TILE`?e.ck.TileMode.Repeat:t===`FIT`?e.ck.TileMode.Decal:e.ck.TileMode.Clamp}function fe(e,t,n,r,i){let{FilterMode:a,MipmapMode:o}=e.ck,s=de(e,n);if(i!==`smooth`){let e=i===`nearest`?a.Nearest:a.Linear;return t.makeShaderOptions(s,s,e,o.None,r)}return n===`TILE`?t.makeShaderCubic(s,s,1/3,1/3,r):t.makeShaderOptions(s,s,a.Linear,o.Linear,r)}var pe=f(`image adjustments`,`uniform shader image;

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
`);function me(e){return!!e&&Object.values(e).some(e=>e!==void 0&&e!==0)}function j(e){return{exposure:e.exposure??0,contrast:e.contrast??0,saturation:e.saturation??0,temperature:e.temperature??0,tint:e.tint??0,highlights:e.highlights??0,shadows:e.shadows??0}}function M(e,t,n){let r=v(e.ck,e.shaders,pe);return r.effect.makeShaderWithChildren(r.uniforms(j(n)),[t])}var N=4096,P=-1,he=2654435761,ge=class{colors=new Uint32Array(N/2);count=0;keys=new Uint32Array(N);indices=new Int32Array(N).fill(P);shift=32-Math.log2(N);add(e){let t=this.slotOf(e);if(this.indices[t]===P){if(this.count===this.colors.length){this.grow(),this.add(e);return}this.keys[t]=e,this.indices[t]=this.count,this.colors[this.count]=e,this.count++}}get byteLength(){return this.colors.byteLength+this.keys.byteLength+this.indices.byteLength}indexOf(e){return this.indices[this.slotOf(e)]}slotOf(e){let t=this.keys.length-1,n=Math.imul(e,he)>>>this.shift;for(;this.indices[n]!==P&&this.keys[n]!==e;)n=n+1&t;return n}grow(){let e=this.keys.length*2,t=this.colors;this.colors=new Uint32Array(e/2),this.keys=new Uint32Array(e),this.indices=new Int32Array(e).fill(P),this.shift--;let n=this.count;this.count=0;for(let e=0;e<n;e++)this.add(t[e])}},F=4,I=4278190080,_e=16777215,ve=4096;function L(e,t,n,r){return{width:t,height:n,alphaType:e.ck.AlphaType.Unpremul,colorType:e.ck.ColorType.RGBA_8888,colorSpace:r}}function R(e){return(e&I)===0}function z(e){return(e|I)>>>0}function ye(e,t){return(e&_e|t&I)>>>0}function be(e,t){let{ColorType:n}=e.ck,r=[n.RGBA_8888,n.BGRA_8888,n.Gray_8],i=t.getImageInfo().colorType.value;return r.some(e=>e.value===i)}function xe(e){let t=new ge;for(let n of e)R(n)||t.add(z(n));return t}function Se(e,t){let n=t.getColorSpace(),r=L(e,t.width(),t.height(),n),i=t.readPixels(0,0,r);if(!(i instanceof Uint8Array))return n.delete(),null;let a=new Uint32Array(i.buffer,i.byteOffset,i.length/F);return{info:r,bytes:i,pixels:a,palette:xe(a)}}function B(e){e.info.colorSpace.delete()}function Ce(e){return e.bytes.byteLength+e.palette.byteLength}function we(e,t,n,r){let i=Math.min(ve,t.count),a=Math.ceil(t.count/i),o=new Uint32Array(i*a);o.set(t.colors.subarray(0,t.count));let s=e.ck.MakeImage(L(e,i,a,n),new Uint8Array(o.buffer),i*F),c=e.ck.MakeSurface(i,a);if(!s||!c)return s?.delete(),c?.dispose(),null;let l=s.makeShaderOptions(e.ck.TileMode.Clamp,e.ck.TileMode.Clamp,e.ck.FilterMode.Nearest,e.ck.MipmapMode.None),u=M(e,l,r),d=new e.ck.Paint;try{d.setShader(u),d.setBlendMode(e.ck.BlendMode.Src),c.getCanvas().drawPaint(d);let n=c.getCanvas().readPixels(0,0,L(e,i,a,e.ck.ColorSpace.SRGB));return n instanceof Uint8Array?new Uint32Array(n.buffer,n.byteOffset,t.count):null}finally{d.delete(),u.delete(),l.delete(),c.dispose(),s.delete()}}function V(e,t,n){let r=e.ck.MakeImage(t,n,t.width*F);if(!r)return null;try{return r.makeCopyWithDefaultMipmaps()}finally{r.delete()}}function Te(e,t,n){let{info:r,palette:i}=t;if(i.count===0)return V(e,r,t.bytes);let a=we(e,i,r.colorSpace,n);if(!a)return null;let o=t.pixels.slice();for(let e=0;e<o.length;e++){let t=o[e];R(t)||(o[e]=ye(a[i.indexOf(z(t))],t))}return V(e,{...r,colorSpace:e.ck.ColorSpace.SRGB},new Uint8Array(o.buffer))}var H=128*1024*1024;function U(e,t){return Math.ceil(e*t*4*(4/3))}function W(t=H){return new e({maxEntries:256,maxWeight:t,weight:e=>U(e.width(),e.height()),dispose:e=>e.delete()})}var Ee=100;function G(e){return Math.abs(e[0]*e[4]-e[1]*e[3])}function De(e,t){return e.independentStrokeWeights?Math.max(t.weight,e.borderTopWeight,e.borderRightWeight,e.borderBottomWeight,e.borderLeftWeight):t.weight}function Oe(e,t){let r=De(e,t),i=r*n(t.align);return{outward:i,inward:r-i}}function ke(e,t,n){return(e+2*n.outward)*(t+2*n.outward)-Math.max(0,e-2*n.inward)*Math.max(0,t-2*n.inward)}function Ae(e,t,n,i){let[a,o,s,c]=[-i,-i,n.width+i,n.height+i],[l,u,d,f,p,m,h,g]=r.mapPoints(t,[a,o,s,o,s,c,a,c]),[_,v,y,b]=e.canvas.getDeviceClipBounds(),x=Math.min(y,Math.max(l,d,p,h))-Math.max(_,Math.min(l,d,p,h)),S=Math.min(b,Math.max(u,f,m,g))-Math.max(v,Math.min(u,f,m,g));return Math.max(0,x)*Math.max(0,S)}function je(e,t,n){if(!e)return 1/0;let r=e.canvas.getTotalMatrix(),i=n?Oe(t,n):{outward:0,inward:0},a=n?ke(t.width,t.height,i):t.width*t.height,o=Math.min(a*G(r),Ae(e,r,t,i.outward))*e.rasterPixelsPerDeviceUnit**2;return Number.isNaN(o)?1/0:o}function K(e,t){if(!e.bakesExactly)return!0;let n=e.width*e.height;if(n<=t)return!1;let r=n/Ee;return r>=t||e.distinctColors!==null&&e.distinctColors+r>=t}var Me=H/2,Ne=H/2,Pe=64;function q(e,t,n){if(!t)return n();let r=e.target;e.target=t;try{return n()}finally{e.target=r}}function Fe(){return{adjusted:W(Ne),unbakeable:new Set,sources:new Map,scans:new e({maxEntries:Pe,maxWeight:Me,weight:Ce,dispose:B}),target:null}}function J(e,t,n){let r=e.exporting;if(r)return q(r,t,n);let i=Fe();e.exporting=i;try{return q(i,t,n)}finally{e.exporting=null,i.scans.clear(),i.adjusted.clear()}}function Ie(e,t,n){let r=e.exporting?.target;if(!r)return n();let i=Math.sqrt(G(r.canvas.getTotalMatrix()));return J(e,{canvas:t,rasterPixelsPerDeviceUnit:r.rasterPixelsPerDeviceUnit*i},n)}function Le(e,t){return{width:t.width(),height:t.height(),bakesExactly:be(e,t),distinctColors:null}}function Re(e,t,n,r,i){let a=t.scans.get(n);if(a)return i(a);let o=Se(e,r);if(!o)return null;if(t.scans.set(n,o))return i(o);try{return i(o)}finally{B(o)}}function ze(e,t){return`${e}:${Object.values(j(t)).join(`,`)}`}function Be(e,t,n,r){if(e.adjusted.set(t,n))return r(n);try{return r(n)}finally{n.delete()}}function Ve(e,t,n,r){let i=e.images.exporting;if(!i)return null;let a=ze(t.hash,t.filters),o=i.adjusted.get(a);if(o)return r(o);if(i.unbakeable.has(a))return null;let s=He(e,i,t,a,n);return s?Be(i,a,s,r):null}function He(e,t,n,r,i){let a=je(t.target,n.node,n.stroke),o=t.sources.get(n.hash);if(o&&K(o,a))return null;let s=i();if(!s)return null;let c=o??Le(e,s);return t.sources.set(n.hash,c),K(c,a)?null:Re(e,t,n.hash,s,i=>{if(c.distinctColors=i.palette.count,K(c,a))return null;let o=Te(e,i,n.filters);return o||t.unbakeable.add(r),o})}var Ue=64;function Y(e,t,n){let r=e.get(t);r?r.add(n):e.set(t,new Set([n]))}function X(e,t,n){let r=e.get(t);r?.delete(n),r?.size===0&&e.delete(t)}var Z=class{targetsBySource=new Map;sourcesByTarget=new Map;get targetCount(){return this.sourcesByTarget.size}add(e,t){Y(this.targetsBySource,e,t),Y(this.sourcesByTarget,t,e)}targetsOf(e){return Array.from(this.targetsBySource.get(e)??[])}takeTargetsOf(e){let t=this.targetsBySource.get(e)??new Set;this.targetsBySource.delete(e);for(let n of t)X(this.sourcesByTarget,n,e);return t}forgetTarget(e){for(let t of this.sourcesByTarget.get(e)??[])X(this.targetsBySource,t,e);this.sourcesByTarget.delete(e)}clear(){this.targetsBySource.clear(),this.sourcesByTarget.clear()}},We=class n{graph;fontGeneration;targets;shaders=new e({maxEntries:Ue,dispose:e=>e.shader.delete()});unresolvedSources=new Set;sourcesInProgress=new Set;findSource=null;constructor(e=null,t=-1,n=new Z){this.graph=e,this.fontGeneration=t,this.targets=n}prepare(e,t){e===this.graph&&t===this.fontGeneration||(this.clear(),this.graph=e,this.fontGeneration=t)}clear(){this.dropTiles(),this.targets.clear()}dropTiles(){this.shaders.clear(),this.forgetSourceLookups()}forGraphSharingTargets(e,t){return new n(e,t,this.targets)}resolveSource(e,t){this.findSource??=i(e);let n=this.findSource(t);return n||this.unresolvedSources.add(t),n}forgetSourceLookups(){this.unresolvedSources.clear(),this.findSource=null}addTarget(e,t){this.targets.add(e,t)}takeTargetsOfSourcesAround(e){this.forgetSourceLookups();let t=this.graph;if(!t||this.targets.targetCount===0&&this.shaders.size===0)return[];let n=[];this.takeTargetsOfSource(e,n);let r=t.getNode(e)?.source.id;return r&&this.takeTargetsOfSource(r,n),t.closest(e,e=>(this.takeTargetsOfSource(e.id,n),!1)),n}takeTargetsOfSource(e,n){this.shaders.deleteWhere(t=>t.sourceId===e),t(n,this.targets.takeTargetsOf(e))}};function Ge(e,t,n){let r=t.patternSpacing??{x:0,y:0};return[e,n===null?`plain`:`grain ${n}`,t.scale??1,r.x,r.y,t.patternTileType??`RECTANGULAR`,t.horizontalAlignment??`START`,t.verticalAlignment??`START`].join(`:`)}var Q=new WeakMap;function $(e){let t=Q.get(e);if(t)return t;let n=new We;return Q.set(e,n),n}function Ke(e){Q.get(e)?.clear()}function qe(e,t,n){let r=$(e),i=r.forGraphSharingTargets(t,e.fontGeneration);Q.set(e,i);try{return n()}finally{i.dropTiles(),Q.set(e,r)}}function Je(e,t){let n=Q.get(e);if(n)for(let r of n.takeTargetsOfSourcesAround(t))e.redrawNode(r)}function Ye(e,t){Q.get(e)?.targets.forgetTarget(t)}function Xe(e){return(Q.get(e)?.sourcesInProgress.size??0)>0}export{g as A,fe as C,A as D,oe as E,p as F,f as I,x as M,b as N,y as O,_ as P,ue as S,se as T,ce as _,Xe as a,ne as b,qe as c,Ve as d,W as f,O as g,M as h,Je as i,ee as j,v as k,J as l,me as m,Ke as n,Ge as o,U as p,Ye as r,$ as s,Z as t,Ie as u,ae as v,k as w,D as x,ie as y};