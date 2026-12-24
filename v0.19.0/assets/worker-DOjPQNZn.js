(function(){var e=Object.defineProperty,t=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},n=(t,n)=>{let r={};for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n||e(r,Symbol.toStringTag,{value:`Module`}),r},r=Uint8Array,i=Uint16Array,a=Int32Array,o=new r([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),s=new r([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),c=new r([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),l=function(e,t){for(var n=new i(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var o=new a(n[30]),r=1;r<30;++r)for(var s=n[r];s<n[r+1];++s)o[s]=s-n[r]<<5|r;return{b:n,r:o}},u=l(o,2),d=u.b,f=u.r;d[28]=258,f[258]=28;for(var p=l(s,0),m=p.b,h=p.r,g=new i(32768),_=0;_<32768;++_){var v=(_&43690)>>1|(_&21845)<<1;v=(v&52428)>>2|(v&13107)<<2,v=(v&61680)>>4|(v&3855)<<4,g[_]=((v&65280)>>8|(v&255)<<8)>>1}for(var y=(function(e,t,n){for(var r=e.length,a=0,o=new i(t);a<r;++a)e[a]&&++o[e[a]-1];var s=new i(t);for(a=1;a<t;++a)s[a]=s[a-1]+o[a-1]<<1;var c;if(n){c=new i(1<<t);var l=15-t;for(a=0;a<r;++a)if(e[a])for(var u=a<<4|e[a],d=t-e[a],f=s[e[a]-1]++<<d,p=f|(1<<d)-1;f<=p;++f)c[g[f]>>l]=u}else for(c=new i(r),a=0;a<r;++a)e[a]&&(c[a]=g[s[e[a]-1]++]>>15-e[a]);return c}),b=new r(288),_=0;_<144;++_)b[_]=8;for(var _=144;_<256;++_)b[_]=9;for(var _=256;_<280;++_)b[_]=7;for(var _=280;_<288;++_)b[_]=8;for(var x=new r(32),_=0;_<32;++_)x[_]=5;var S=y(b,9,0),ee=y(b,9,1),C=y(x,5,0),te=y(x,5,1),w=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},T=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},E=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},ne=function(e){return(e+7)/8|0},D=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new r(e.subarray(t,n))},O=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`extra field too long`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`],k=function(e,t,n){var r=Error(t||O[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,k),!n)throw r;return r},A=function(e,t,n,i){var a=e.length,l=i?i.length:0;if(!a||t.f&&!t.l)return n||new r(0);var u=!n,f=u||t.i!=2,p=t.i;u&&(n=new r(a*3));var h=function(e){var t=n.length;if(e>t){var i=new r(Math.max(t*2,e));i.set(n),n=i}},g=t.f||0,_=t.p||0,v=t.b||0,b=t.l,x=t.d,S=t.m,C=t.n,O=a*8;do{if(!b){g=T(e,_,1);var A=T(e,_+1,3);if(_+=3,!A){var j=ne(_)+4,re=e[j-4]|e[j-3]<<8,M=j+re;if(M>a){p&&k(0);break}f&&h(v+re),n.set(e.subarray(j,M),v),t.b=v+=re,t.p=_=M*8,t.f=g;continue}else if(A==1)b=ee,x=te,S=9,C=5;else if(A==2){var ie=T(e,_,31)+257,ae=T(e,_+10,15)+4,oe=ie+T(e,_+5,31)+1;_+=14;for(var se=new r(oe),ce=new r(19),le=0;le<ae;++le)ce[c[le]]=T(e,_+le*3,7);_+=ae*3;for(var N=w(ce),ue=(1<<N)-1,de=y(ce,N,1),le=0;le<oe;){var fe=de[T(e,_,ue)];_+=fe&15;var j=fe>>4;if(j<16)se[le++]=j;else{var pe=0,me=0;for(j==16?(me=3+T(e,_,3),_+=2,pe=se[le-1]):j==17?(me=3+T(e,_,7),_+=3):j==18&&(me=11+T(e,_,127),_+=7);me--;)se[le++]=pe}}var P=se.subarray(0,ie),he=se.subarray(ie);S=w(P),C=w(he),b=y(P,S,1),x=y(he,C,1)}else k(1);if(_>O){p&&k(0);break}}f&&h(v+131072);for(var ge=(1<<S)-1,F=(1<<C)-1,_e=_;;_e=_){var pe=b[E(e,_)&ge],I=pe>>4;if(_+=pe&15,_>O){p&&k(0);break}if(pe||k(2),I<256)n[v++]=I;else if(I==256){_e=_,b=null;break}else{var ve=I-254;if(I>264){var le=I-257,ye=o[le];ve=T(e,_,(1<<ye)-1)+d[le],_+=ye}var be=x[E(e,_)&F],xe=be>>4;be||k(3),_+=be&15;var he=m[xe];if(xe>3){var ye=s[xe];he+=E(e,_)&(1<<ye)-1,_+=ye}if(_>O){p&&k(0);break}f&&h(v+131072);var Se=v+ve;if(v<he){var Ce=l-he,we=Math.min(he,Se);for(Ce+v<0&&k(3);v<we;++v)n[v]=i[Ce+v]}for(;v<Se;++v)n[v]=n[v-he]}}t.l=b,t.p=_e,t.b=v,t.f=g,b&&(g=1,t.m=S,t.d=x,t.n=C)}while(!g);return v!=n.length&&u?D(n,0,v):n.subarray(0,v)},j=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},re=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},M=function(e,t){for(var n=[],a=0;a<e.length;++a)e[a]&&n.push({s:a,f:e[a]});var o=n.length,s=n.slice();if(!o)return{t:N,l:0};if(o==1){var c=new r(n[0].s+1);return c[n[0].s]=1,{t:c,l:1}}n.sort(function(e,t){return e.f-t.f}),n.push({s:-1,f:25001});var l=n[0],u=n[1],d=0,f=1,p=2;for(n[0]={s:-1,f:l.f+u.f,l,r:u};f!=o-1;)l=n[n[d].f<n[p].f?d++:p++],u=n[d!=f&&n[d].f<n[p].f?d++:p++],n[f++]={s:-1,f:l.f+u.f,l,r:u};for(var m=s[0].s,a=1;a<o;++a)s[a].s>m&&(m=s[a].s);var h=new i(m+1),g=ie(n[f-1],h,0);if(g>t){var a=0,_=0,v=g-t,y=1<<v;for(s.sort(function(e,t){return h[t.s]-h[e.s]||e.f-t.f});a<o;++a){var b=s[a].s;if(h[b]>t)_+=y-(1<<g-h[b]),h[b]=t;else break}for(_>>=v;_>0;){var x=s[a].s;h[x]<t?_-=1<<t-h[x]++-1:++a}for(;a>=0&&_;--a){var S=s[a].s;h[S]==t&&(--h[S],++_)}g=t}return{t:new r(h),l:g}},ie=function(e,t,n){return e.s==-1?Math.max(ie(e.l,t,n+1),ie(e.r,t,n+1)):t[e.s]=n},ae=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new i(++t),r=0,a=e[0],o=1,s=function(e){n[r++]=e},c=1;c<=t;++c)if(e[c]==a&&c!=t)++o;else{if(!a&&o>2){for(;o>138;o-=138)s(32754);o>2&&(s(o>10?o-11<<5|28690:o-3<<5|12305),o=0)}else if(o>3){for(s(a),--o;o>6;o-=6)s(8304);o>2&&(s(o-3<<5|8208),o=0)}for(;o--;)s(a);o=1,a=e[c]}return{c:n.subarray(0,r),n:t}},oe=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},se=function(e,t,n){var r=n.length,i=ne(t+2);e[i]=r&255,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=n[a];return(i+4+r)*8},ce=function(e,t,n,r,a,l,u,d,f,p,m){j(t,m++,n),++a[256];for(var h=M(a,15),g=h.t,_=h.l,v=M(l,15),ee=v.t,te=v.l,w=ae(g),T=w.c,E=w.n,ne=ae(ee),D=ne.c,O=ne.n,k=new i(19),A=0;A<T.length;++A)++k[T[A]&31];for(var A=0;A<D.length;++A)++k[D[A]&31];for(var ie=M(k,7),ce=ie.t,le=ie.l,N=19;N>4&&!ce[c[N-1]];--N);var ue=p+5<<3,de=oe(a,b)+oe(l,x)+u,fe=oe(a,g)+oe(l,ee)+u+14+3*N+oe(k,ce)+2*k[16]+3*k[17]+7*k[18];if(f>=0&&ue<=de&&ue<=fe)return se(t,m,e.subarray(f,f+p));var pe,me,P,he;if(j(t,m,1+(fe<de)),m+=2,fe<de){pe=y(g,_,0),me=g,P=y(ee,te,0),he=ee;var ge=y(ce,le,0);j(t,m,E-257),j(t,m+5,O-1),j(t,m+10,N-4),m+=14;for(var A=0;A<N;++A)j(t,m+3*A,ce[c[A]]);m+=3*N;for(var F=[T,D],_e=0;_e<2;++_e)for(var I=F[_e],A=0;A<I.length;++A){var ve=I[A]&31;j(t,m,ge[ve]),m+=ce[ve],ve>15&&(j(t,m,I[A]>>5&127),m+=I[A]>>12)}}else pe=S,me=b,P=C,he=x;for(var A=0;A<d;++A){var ye=r[A];if(ye>255){var ve=ye>>18&31;re(t,m,pe[ve+257]),m+=me[ve+257],ve>7&&(j(t,m,ye>>23&31),m+=o[ve]);var be=ye&31;re(t,m,P[be]),m+=he[be],be>3&&(re(t,m,ye>>5&8191),m+=s[be])}else re(t,m,pe[ye]),m+=me[ye]}return re(t,m,pe[256]),m+me[256]},le=new a([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),N=new r(0),ue=function(e,t,n,c,l,u){var d=u.z||e.length,p=new r(c+d+5*(1+Math.ceil(d/7e3))+l),m=p.subarray(c,p.length-l),g=u.l,_=(u.r||0)&7;if(t){_&&(m[0]=u.r>>3);for(var v=le[t-1],y=v>>13,b=v&8191,x=(1<<n)-1,S=u.p||new i(32768),ee=u.h||new i(x+1),C=Math.ceil(n/3),te=2*C,w=function(t){return(e[t]^e[t+1]<<C^e[t+2]<<te)&x},T=new a(25e3),E=new i(288),O=new i(32),k=0,A=0,j=u.i||0,re=0,M=u.w||0,ie=0;j+2<d;++j){var ae=w(j),oe=j&32767,N=ee[ae];if(S[oe]=N,ee[ae]=oe,M<=j){var ue=d-j;if((k>7e3||re>24576)&&(ue>423||!g)){_=ce(e,m,0,T,E,O,A,re,ie,j-ie,_),re=k=A=0,ie=j;for(var de=0;de<286;++de)E[de]=0;for(var de=0;de<30;++de)O[de]=0}var fe=2,pe=0,me=b,P=oe-N&32767;if(ue>2&&ae==w(j-P))for(var he=Math.min(y,ue)-1,ge=Math.min(32767,j),F=Math.min(258,ue);P<=ge&&--me&&oe!=N;){if(e[j+fe]==e[j+fe-P]){for(var _e=0;_e<F&&e[j+_e]==e[j+_e-P];++_e);if(_e>fe){if(fe=_e,pe=P,_e>he)break;for(var I=Math.min(P,_e-2),ve=0,de=0;de<I;++de){var ye=j-P+de&32767,be=ye-S[ye]&32767;be>ve&&(ve=be,N=ye)}}}oe=N,N=S[oe],P+=oe-N&32767}if(pe){T[re++]=268435456|f[fe]<<18|h[pe];var xe=f[fe]&31,Se=h[pe]&31;A+=o[xe]+s[Se],++E[257+xe],++O[Se],M=j+fe,++k}else T[re++]=e[j],++E[e[j]]}}for(j=Math.max(j,M);j<d;++j)T[re++]=e[j],++E[e[j]];_=ce(e,m,g,T,E,O,A,re,ie,j-ie,_),g||(u.r=_&7|m[_/8|0]<<3,_-=7,u.h=ee,u.p=S,u.i=j,u.w=M)}else{for(var j=u.w||0;j<d+g;j+=65535){var Ce=j+65535;Ce>=d&&(m[_/8|0]=g,Ce=d),_=se(m,_+1,e.subarray(j,Ce))}u.i=d}return D(p,0,c+ne(_)+l)},de=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),fe=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=de[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},pe=function(e,t,n,i,a){if(!a&&(a={l:1},t.dictionary)){var o=t.dictionary.subarray(-32768),s=new r(o.length+e.length);s.set(o),s.set(e,o.length),e=s,a.w=o.length}return ue(e,t.level==null?6:t.level,t.mem==null?a.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,i,a)},me=function(e,t){var n={};for(var r in e)n[r]=e[r];for(var r in t)n[r]=t[r];return n},P=function(e,t){return e[t]|e[t+1]<<8},he=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},ge=function(e,t){return he(e,t)+he(e,t+4)*4294967296},F=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8},_e=function(){function e(e,t){if(typeof e==`function`&&(t=e,e={}),this.ondata=t,this.o=e||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new r(98304),this.o.dictionary){var n=this.o.dictionary.subarray(-32768);this.b.set(n,32768-n.length),this.s.i=32768-n.length}}return e.prototype.p=function(e,t){this.ondata(pe(e,this.o,0,0,this.s),t)},e.prototype.push=function(e,t){this.ondata||k(5),this.s.l&&k(4);var n=e.length+this.s.z;if(n>this.b.length){if(n>2*this.b.length-32768){var i=new r(n&-32768);i.set(this.b.subarray(0,this.s.z)),this.b=i}var a=this.b.length-this.s.z;this.b.set(e.subarray(0,a),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(e.subarray(a),32768),this.s.z=e.length-a+32768,this.s.i=32766,this.s.w=32768}else this.b.set(e,this.s.z),this.s.z+=e.length;this.s.l=t&1,(this.s.z>this.s.w+8191||t)&&(this.p(this.b,t||!1),this.s.w=this.s.i,this.s.i-=2),t&&(this.s=this.o={},this.b=N)},e.prototype.flush=function(e){if(this.ondata||k(5),this.s.l&&k(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2,e){var t=new r(6);t[0]=this.s.r>>3;var n=se(t,this.s.r,N);this.s.r=0,this.ondata(t.subarray(0,n>>3),!1)}},e}();function I(e,t){return pe(e,t||{},0,0)}function ve(e,t){return A(e,{i:2},t&&t.out,t&&t.dictionary)}var ye=typeof TextEncoder<`u`&&new TextEncoder,be=typeof TextDecoder<`u`&&new TextDecoder;try{be.decode(N,{stream:!0})}catch{}var xe=function(e){for(var t=``,n=0;;){var r=e[n++],i=(r>127)+(r>223)+(r>239);if(n+i>e.length)return{s:t,r:D(e,n-1)};i?i==3?(r=((r&15)<<18|(e[n++]&63)<<12|(e[n++]&63)<<6|e[n++]&63)-65536,t+=String.fromCharCode(55296|r>>10,56320|r&1023)):i&1?t+=String.fromCharCode((r&31)<<6|e[n++]&63):t+=String.fromCharCode((r&15)<<12|(e[n++]&63)<<6|e[n++]&63):t+=String.fromCharCode(r)}};function Se(e,t){if(t){for(var n=new r(e.length),i=0;i<e.length;++i)n[i]=e.charCodeAt(i);return n}if(ye)return ye.encode(e);for(var a=e.length,o=new r(e.length+(e.length>>1)),s=0,c=function(e){o[s++]=e},i=0;i<a;++i){if(s+5>o.length){var l=new r(s+8+(a-i<<1));l.set(o),o=l}var u=e.charCodeAt(i);u<128||t?c(u):u<2048?(c(192|u>>6),c(128|u&63)):u>55295&&u<57344?(u=65536+(u&1047552)|e.charCodeAt(++i)&1023,c(240|u>>18),c(128|u>>12&63),c(128|u>>6&63),c(128|u&63)):(c(224|u>>12),c(128|u>>6&63),c(128|u&63))}return D(o,0,s)}function Ce(e,t){if(t){for(var n=``,r=0;r<e.length;r+=16384)n+=String.fromCharCode.apply(null,e.subarray(r,r+16384));return n}else if(be)return be.decode(e);else{var i=xe(e),a=i.s,n=i.r;return n.length&&k(8),a}}var we=function(e){return e==1?3:e<6?2:+(e==9)},Te=function(e,t){return t+30+P(e,t+26)+P(e,t+28)},Ee=function(e,t,n){var r=P(e,t+28),i=P(e,t+30),a=Ce(e.subarray(t+46,t+46+r),!(P(e,t+8)&2048)),o=t+46+r,s=De(e,o,i,n,he(e,t+20),he(e,t+24),he(e,t+42)),c=s[0],l=s[1],u=s[2];return[P(e,t+10),c,l,a,o+i+P(e,t+32),u]},De=function(e,t,n,r,i,a,o){var s=i==4294967295,c=a==4294967295,l=o==4294967295,u=t+n,d=s+c+l;if(r&&d){for(;t+4<u;t+=4+P(e,t+2))if(P(e,t)==1)return[s?ge(e,t+4+8*c):i,c?ge(e,t+4):a,l?ge(e,t+4+8*(c+s)):o,1];r<2&&k(13)}return[i,a,o,0]},Oe=function(e){var t=0;if(e)for(var n in e){var r=e[n].length;r>65535&&k(9),t+=r+4}return t},ke=function(e,t,n,r,i,a,o,s){var c=r.length,l=n.extra,u=s&&s.length,d=Oe(l);F(e,t,o==null?67324752:33639248),t+=4,o!=null&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(a<0&&8),e[t++]=i&&8,e[t++]=n.compression&255,e[t++]=n.compression>>8;var f=new Date(n.mtime==null?Date.now():n.mtime),p=f.getFullYear()-1980;if((p<0||p>119)&&k(10),F(e,t,p<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),t+=4,a!=-1&&(F(e,t,n.crc),F(e,t+4,a<0?-a-2:a),F(e,t+8,n.size)),F(e,t+12,c),F(e,t+14,d),t+=16,o!=null&&(F(e,t,u),F(e,t+6,n.attrs),F(e,t+10,o),t+=14),e.set(r,t),t+=c,d)for(var m in l){var h=l[m],g=h.length;F(e,t,+m),F(e,t+2,g),e.set(h,t+4),t+=4+g}return u&&(e.set(s,t),t+=u),t},Ae=function(e,t,n,r,i){F(e,t,101010256),F(e,t+8,n),F(e,t+10,n),F(e,t+12,r),F(e,t+16,i)},je=function(){function e(e){this.filename=e,this.c=fe(),this.size=0,this.compression=0}return e.prototype.process=function(e,t){this.ondata(null,e,t)},e.prototype.push=function(e,t){this.ondata||k(5),this.c.p(e),this.size+=e.length,t&&(this.crc=this.c.d()),this.process(e,t||!1)},e}(),Me=function(){function e(e,t){var n=this;t||={},je.call(this,e),this.d=new _e(t,function(e,t){n.ondata(null,e,t)}),this.compression=8,this.flag=we(t.level)}return e.prototype.process=function(e,t){try{this.d.push(e,t)}catch(e){this.ondata(e,null,t)}},e.prototype.push=function(e,t){je.prototype.push.call(this,e,t)},e}(),Ne=function(){function e(e){this.ondata=e,this.u=[],this.d=1}return e.prototype.add=function(e){var t=this;if(this.ondata||k(5),this.d&2)this.ondata(k(4+(this.d&1)*8,0,1),null,!1);else{var n=Se(e.filename),i=n.length,a=e.comment,o=a&&Se(a),s=i!=e.filename.length||o&&a.length!=o.length,c=i+Oe(e.extra)+30;i>65535&&this.ondata(k(11,0,1),null,!1);var l=new r(c);ke(l,0,e,n,s,-1);var u=[l],d=function(){for(var e=0,n=u;e<n.length;e++){var r=n[e];t.ondata(null,r,!1)}u=[]},f=this.d;this.d=0;var p=this.u.length,m=me(e,{f:n,u:s,o,t:function(){e.terminate&&e.terminate()},r:function(){if(d(),f){var e=t.u[p+1];e?e.r():t.d=1}f=1}}),h=0;e.ondata=function(n,i,a){if(n)t.ondata(n,i,a),t.terminate();else if(h+=i.length,u.push(i),a){var o=new r(16);F(o,0,134695760),F(o,4,e.crc),F(o,8,h),F(o,12,e.size),u.push(o),m.c=h,m.b=c+h+16,m.crc=e.crc,m.size=e.size,f&&m.r(),f=1}else f&&d()},this.u.push(m)}},e.prototype.end=function(){var e=this;if(this.d&2){this.ondata(k(4+(this.d&1)*8,0,1),null,!0);return}this.d?this.e():this.u.push({r:function(){e.d&1&&(e.u.splice(-1,1),e.e())},t:function(){}}),this.d=3},e.prototype.e=function(){for(var e=0,t=0,n=0,i=0,a=this.u;i<a.length;i++){var o=a[i];n+=46+o.f.length+Oe(o.extra)+(o.o?o.o.length:0)}for(var s=new r(n+22),c=0,l=this.u;c<l.length;c++){var o=l[c];ke(s,e,o,o.f,o.u,-o.c-2,t,o.o),e+=46+o.f.length+Oe(o.extra)+(o.o?o.o.length:0),t+=o.b}Ae(s,e,this.u.length,n,t),this.ondata(null,s,!0),this.d=2},e.prototype.terminate=function(){for(var e=0,t=this.u;e<t.length;e++)t[e].t();this.d=2},e}();function Pe(e,t){for(var n={},i=e.length-22;he(e,i)!=101010256;--i)(!i||e.length-i>65558)&&k(13);var a=P(e,i+8);if(!a)return{};var o=he(e,i+16),s=he(e,i-20)==117853008;if(s){var c=he(e,i-12);s=he(e,c)==101075792,s&&(a=he(e,c+32),o=he(e,c+48))}for(var l=t&&t.filter,u=0;u<a;++u){var d=Ee(e,o,s),f=d[0],p=d[1],m=d[2],h=d[3],g=d[4],_=d[5],v=Te(e,_);o=g,(!l||l({name:h,size:p,originalSize:m,compression:f}))&&(f?f==8?n[h]=ve(e.subarray(v,v+p),{out:new r(m)}):k(14,`unknown compression type `+f):n[h]=D(e,v,v+p))}return n}new Uint8Array([40,181,47,253]);function Fe(e){return e.length>=4&&e[0]===40&&e[1]===181&&e[2]===47&&e[3]===253}var Ie=n({Zstd:()=>Tt});function Le(e,t){for(var n=[],r=+!t,i=0,a=0;e.length;){var o=nt(e,r||t);if(typeof o==`object`){for(r?(t=null,o.w.length==o.u&&(n.push(t=o.w),a+=o.u)):(n.push(t),o.e=0);!o.l;){var s=gt(e,o,t);s||$e(5),t?o.e=o.y:(n.push(s),a+=s.length,Ze(o.w,0,s.length),o.w.set(s,o.w.length-s.length))}i=o.b+o.c*4}else i=o;e=e.subarray(i)}return _t(n,a)}async function Re(e={}){var t=e,n=(e,t)=>{throw t},r,i,a=console.log.bind(console),o=console.error.bind(console),s,c=!1,l,u=e=>e.startsWith(`file://`),d=!1;function f(){return kn.buffer}function p(){if(!te?.buffer?.resizable){var e=f();te=new Int8Array(e),be=new Int16Array(e),t.HEAPU8=j=new Uint8Array(e),xe=new Uint16Array(e),Se=new Int32Array(e),M=new Uint32Array(e),kt=new Float32Array(e),At=new Float64Array(e),Ce=new BigInt64Array(e),we=new BigUint64Array(e)}}function m(){d=!0,Pn.A()}function h(e){throw e=`Aborted(${e})`,o(e),c=!0,e+=`. Build with -sASSERTIONS for more info.`,d&&Sn(),new WebAssembly.RuntimeError(e)}var g;let _=()=>``;function v(e){if(e==g&&s)return new Uint8Array(s);if(i)return i(e);throw`both async and sync fetching of the wasm failed`}async function y(e){if(!s)try{var t=await r(e);return new Uint8Array(t)}catch{}return v(e)}async function b(e,t){try{var n=await y(e);return await WebAssembly.instantiate(n,t)}catch(e){o(`failed to asynchronously prepare wasm: ${e}`),h(e)}}async function x(e,t,n){if(!e&&!u(t))try{var r=fetch(t,{credentials:`same-origin`});return await WebAssembly.instantiateStreaming(r,n)}catch(e){o(`wasm streaming compile failed: ${e}`),o(`falling back to ArrayBuffer instantiation`)}return b(t,n)}function S(){return{a:Mn}}async function ee(){function e(e){return Pn=e.exports,jn(Pn),p(),Pn}function t(t){return e(t.instance)}var n=S();return g??=_(),t(await x(s,g,n))}class C{name=`ExitStatus`;constructor(e){this.message=`Program terminated with exit(${e})`,this.status=e}}var te,w=()=>On,T=e=>{var t=e.getArg(w(),0);return En(t)},E=()=>Tn(),ne=e=>Cn(e),D=e=>wn(e),O=globalThis.TextDecoder&&new TextDecoder,k=(e,t,n,r)=>{var i=t+n;if(r)return i;for(;e[t]&&!(t>=i);)++t;return t},A=(e,t=0,n,r)=>{var i=k(e,t,n,r);if(i-t>16&&e.buffer&&O)return O.decode(e.subarray(t,i));for(var a=``;t<i;){var o=e[t++];if(!(o&128)){a+=String.fromCharCode(o);continue}var s=e[t++]&63;if((o&224)==192){a+=String.fromCharCode((o&31)<<6|s);continue}var c=e[t++]&63;if(o=(o&240)==224?(o&15)<<12|s<<6|c:(o&7)<<18|s<<12|c<<6|e[t++]&63,o<65536)a+=String.fromCharCode(o);else{var l=o-65536;a+=String.fromCharCode(55296|l>>10,56320|l&1023)}}return a},j,re=(e,t,n)=>e?A(j,e,t,n):``,M,ie=e=>{var t=E(),n=D(4),r=D(4);Dn(e,n,r);var i=M[n>>2],a=M[r>>2],o=re(i);bn(i);var s;return a&&(s=re(a),bn(a)),ne(t),[o,s]},ae=e=>ie(T(e)),oe=e=>{var t=new WebAssembly.Exception(w(),[e],{traceStack:!0});throw t.message=ae(t),t},se=()=>h(``),ce={},le=e=>{for(;e.length;){var t=e.pop();e.pop()(t)}};function N(e){return this.fromWireType(M[e>>2])}var ue={},de={},fe={};class pe extends Error{constructor(e){super(e),this.name=`InternalError`}}var me=e=>{throw new pe(e)},P=(e,t,n)=>{e.forEach(e=>fe[e]=t);function r(t){var r=n(t);r.length!==e.length&&me(`Mismatched type converter count`);for(var i=0;i<e.length;++i)ye(e[i],r[i])}var i=Array(t.length),a=[],o=0;for(let[e,n]of t.entries())de.hasOwnProperty(n)?i[e]=de[n]:(a.push(n),ue.hasOwnProperty(n)||(ue[n]=[]),ue[n].push(()=>{i[e]=de[n],++o,o===a.length&&r(i)}));a.length===0&&r(i)},he=(e,t)=>j.fill(0,e,e+t),ge=e=>{var t=ce[e];delete ce[e];var n=t.rawConstructor,r=t.rawDestructor,i=t.valueSize,a=t.isTrivial,o=t.fields,s=o.map(e=>e.getterReturnType).concat(o.map(e=>e.setterArgumentType));P([e],s,e=>{var s={};for(var[c,l]of o.entries()){let t=e[c],n=l.getter,r=l.getterContext,i=e[c+o.length],a=l.setter,d=l.setterContext;var u=i.destructorFunction===null&&!i.argStackAlloc?(e,t)=>a(d,e,i.toWireType(null,t)):(e,t)=>{var n=[];a(d,e,i.toWireType(n,t)),le(n)};s[l.fieldName]={read:e=>t.fromWireType(n(r,e)),write:u,optional:t.optional}}return[{name:t.name,fromWireType:e=>{var t={};for(var n in s)t[n]=s[n].read(e);return r(e),t},toWireType:(e,t)=>{for(var o in s)if(!(o in t)&&!s[o].optional)throw TypeError(`Missing field: "${o}"`);var c;for(o in a&&!e?(c=D(i),he(c,i)):(c=n(),e&&e.push(r,c)),s)s[o].write(c,t[o]);return c},readValueFromPointer:N,destructorFunction:a?null:r,argStackAlloc:a}]})},F=e=>{for(var t=``;;){var n=j[e++];if(!n)return t;t+=String.fromCharCode(n)}};class _e extends Error{constructor(e){super(e),this.name=`BindingError`}}var I=e=>{throw new _e(e)};function ve(e,t,n={}){var r=t.name;if(e||I(`type "${r}" must have a positive integer typeid pointer`),de.hasOwnProperty(e)){if(n.ignoreDuplicateRegistrations)return;I(`Cannot register type '${r}' twice`)}if(de[e]=t,delete fe[e],ue.hasOwnProperty(e)){var i=ue[e];delete ue[e],i.forEach(e=>e())}}function ye(e,t,n={}){return ve(e,t,n)}var be,xe,Se,Ce,we,Te=(e,t,n)=>{switch(t){case 1:return n?e=>te[e]:e=>j[e];case 2:return n?e=>be[e>>1]:e=>xe[e>>1];case 4:return n?e=>Se[e>>2]:e=>M[e>>2];case 8:return n?e=>Ce[e>>3]:e=>we[e>>3];default:throw TypeError(`invalid integer width (${t}): ${e}`)}},Ee=(e,t,n,r,i)=>{t=F(t);let a=r===0n,o=e=>e;if(a){let e=n*8;o=t=>BigInt.asUintN(e,t),i=o(i)}ye(e,{name:t,fromWireType:o,toWireType:(e,t)=>(typeof t==`number`&&(t=BigInt(t)),t),readValueFromPointer:Te(t,n,!a),destructorFunction:null})},De=(e,t,n,r)=>{t=F(t),ye(e,{name:t,fromWireType:function(e){return!!e},toWireType:function(e,t){return t?n:r},readValueFromPointer:function(e){return this.fromWireType(j[e])},destructorFunction:null})},Oe=e=>({count:e.count,deleteScheduled:e.deleteScheduled,preservePointerOnDelete:e.preservePointerOnDelete,ptr:e.ptr,ptrType:e.ptrType,smartPtr:e.smartPtr,smartPtrType:e.smartPtrType}),ke=e=>{function t(e){return e.$$.ptrType.registeredClass.name}I(t(e)+` instance already deleted`)},Ae=!1,je=e=>{},Me=e=>{e.smartPtr?e.smartPtrType.rawDestructor(e.smartPtr):e.ptrType.registeredClass.rawDestructor(e.ptr)},Ne=e=>{--e.count.value,e.count.value===0&&Me(e)},Pe=e=>globalThis.FinalizationRegistry?(Ae=new FinalizationRegistry(e=>{Ne(e.$$)}),Pe=e=>{var t=e.$$;if(t.smartPtr){var n={$$:t};Ae.register(e,n,e)}return e},je=e=>Ae.unregister(e),Pe(e)):(Pe=e=>e,e),Fe=[],Ie=()=>{for(;Fe.length;){var e=Fe.pop();e.$$.deleteScheduled=!1,e.delete()}},Le,Re=()=>{let e=ze.prototype;Object.assign(e,{isAliasOf(e){if(!(this instanceof ze)||!(e instanceof ze))return!1;var t=this.$$.ptrType.registeredClass,n=this.$$.ptr;e.$$=e.$$;for(var r=e.$$.ptrType.registeredClass,i=e.$$.ptr;t.baseClass;)n=t.upcast(n),t=t.baseClass;for(;r.baseClass;)i=r.upcast(i),r=r.baseClass;return t===r&&n===i},clone(){if(this.$$.ptr||ke(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var e=Pe(Object.create(Object.getPrototypeOf(this),{$$:{value:Oe(this.$$)}}));return e.$$.count.value+=1,e.$$.deleteScheduled=!1,e},delete(){this.$$.ptr||ke(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&I(`Object already scheduled for deletion`),je(this),Ne(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||ke(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&I(`Object already scheduled for deletion`),Fe.push(this),Fe.length===1&&Le&&Le(Ie),this.$$.deleteScheduled=!0,this}});let t=Symbol.dispose;t&&(e[t]=e.delete)};function ze(){}var Be=(e,t)=>Object.defineProperty(t,"name",{value:e}),Ve={},He=(e,t,n)=>{if(e[t].overloadTable===void 0){var r=e[t];e[t]=function(...r){return e[t].overloadTable.hasOwnProperty(r.length)||I(`Function '${n}' called with an invalid number of arguments (${r.length}) - expects one of (${e[t].overloadTable})!`),e[t].overloadTable[r.length].apply(this,r)},e[t].overloadTable=[],e[t].overloadTable[r.argCount]=r}},Ue=(e,n,r)=>{t.hasOwnProperty(e)?((r===void 0||t[e].overloadTable!==void 0&&t[e].overloadTable[r]!==void 0)&&I(`Cannot register public name '${e}' twice`),He(t,e,e),t[e].overloadTable.hasOwnProperty(r)&&I(`Cannot register multiple overloads of a function with the same number of arguments (${r})!`),t[e].overloadTable[r]=n):(t[e]=n,t[e].argCount=r)},We=48,Ge=57,Ke=e=>{e=e.replace(/[^a-zA-Z0-9_]/g,`$`);var t=e.charCodeAt(0);return t>=We&&t<=Ge?`_${e}`:e};function qe(e,t,n,r,i,a,o,s){this.name=e,this.constructor=t,this.instancePrototype=n,this.rawDestructor=r,this.baseClass=i,this.getActualType=a,this.upcast=o,this.downcast=s,this.pureVirtualFunctions=[]}var Je=(e,t,n)=>{for(;t!==n;)t.upcast||I(`Expected null or instance of ${n.name}, got an instance of ${t.name}`),e=t.upcast(e),t=t.baseClass;return e},Ye=e=>{if(e===null)return`null`;var t=typeof e;return t===`object`||t===`array`||t===`function`?e.toString():``+e};function Xe(e,t){if(t===null)return this.isReference&&I(`null is not a valid ${this.name}`),0;t.$$||I(`Cannot pass "${Ye(t)}" as a ${this.name}`),t.$$.ptr||I(`Cannot pass deleted object as a pointer of type ${this.name}`);var n=t.$$.ptrType.registeredClass;return Je(t.$$.ptr,n,this.registeredClass)}function Ze(e,t){var n;if(t===null)return this.isReference&&I(`null is not a valid ${this.name}`),this.isSmartPointer?(n=this.rawConstructor(),e!==null&&e.push(this.rawDestructor,n),n):0;(!t||!t.$$)&&I(`Cannot pass "${Ye(t)}" as a ${this.name}`),t.$$.ptr||I(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&t.$$.ptrType.isConst&&I(`Cannot convert argument of type ${t.$$.smartPtrType?t.$$.smartPtrType.name:t.$$.ptrType.name} to parameter type ${this.name}`);var r=t.$$.ptrType.registeredClass;if(n=Je(t.$$.ptr,r,this.registeredClass),this.isSmartPointer)switch(t.$$.smartPtr===void 0&&I(`Passing raw pointer to smart pointer is illegal`),this.sharingPolicy){case 0:t.$$.smartPtrType===this?n=t.$$.smartPtr:I(`Cannot convert argument of type ${t.$$.smartPtrType?t.$$.smartPtrType.name:t.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:n=t.$$.smartPtr;break;case 2:if(t.$$.smartPtrType===this)n=t.$$.smartPtr;else{var i=t.clone();n=this.rawShare(n,Et.toHandle(()=>i.delete())),e!==null&&e.push(this.rawDestructor,n)}break;default:I(`Unsupported sharing policy`)}return n}function Qe(e,t){if(t===null)return this.isReference&&I(`null is not a valid ${this.name}`),0;t.$$||I(`Cannot pass "${Ye(t)}" as a ${this.name}`),t.$$.ptr||I(`Cannot pass deleted object as a pointer of type ${this.name}`),t.$$.ptrType.isConst&&I(`Cannot convert argument of type ${t.$$.ptrType.name} to parameter type ${this.name}`);var n=t.$$.ptrType.registeredClass;return Je(t.$$.ptr,n,this.registeredClass)}var $e=(e,t,n)=>{if(t===n)return e;if(n.baseClass===void 0)return null;var r=$e(e,t,n.baseClass);return r===null?null:n.downcast(r)},et={},tt=(e,t)=>{for(t===void 0&&I(`ptr should not be undefined`);e.baseClass;)t=e.upcast(t),e=e.baseClass;return t},nt=(e,t)=>(t=tt(e,t),et[t]),rt=(e,t)=>((!t.ptrType||!t.ptr)&&me(`makeClassHandle requires ptr and ptrType`),!!t.smartPtrType!=!!t.smartPtr&&me(`Both smartPtrType and smartPtr must be specified`),t.count={value:1},Pe(Object.create(e,{$$:{value:t,writable:!0}})));function it(e){var t=this.getPointee(e);if(!t)return this.destructor(e),null;var n=nt(this.registeredClass,t);if(n!==void 0){if(n.$$.count.value===0)return n.$$.ptr=t,n.$$.smartPtr=e,n.clone();var r=n.clone();return this.destructor(e),r}function i(){return this.isSmartPointer?rt(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:t,smartPtrType:this,smartPtr:e}):rt(this.registeredClass.instancePrototype,{ptrType:this,ptr:e})}var a=Ve[this.registeredClass.getActualType(t)];if(!a)return i.call(this);var o=this.isConst?a.constPointerType:a.pointerType,s=$e(t,this.registeredClass,o.registeredClass);return s===null?i.call(this):this.isSmartPointer?rt(o.registeredClass.instancePrototype,{ptrType:o,ptr:s,smartPtrType:this,smartPtr:e}):rt(o.registeredClass.instancePrototype,{ptrType:o,ptr:s})}var at=()=>{Object.assign(ot.prototype,{getPointee(e){return this.rawGetPointee&&(e=this.rawGetPointee(e)),e},destructor(e){this.rawDestructor?.(e)},readValueFromPointer:N,fromWireType:it})};function ot(e,t,n,r,i,a,o,s,c,l,u){this.name=e,this.registeredClass=t,this.isReference=n,this.isConst=r,this.isSmartPointer=i,this.pointeeType=a,this.sharingPolicy=o,this.rawGetPointee=s,this.rawConstructor=c,this.rawShare=l,this.rawDestructor=u,!i&&t.baseClass===void 0?r?(this.toWireType=Xe,this.destructorFunction=null):(this.toWireType=Qe,this.destructorFunction=null):this.toWireType=Ze}var st=(e,n,r)=>{t.hasOwnProperty(e)||me(`Replacing nonexistent public symbol`),t[e].overloadTable!==void 0&&r!==void 0?t[e].overloadTable[r]=n:(t[e]=n,t[e].argCount=r)},ct=e=>An.get(e),lt=(e,t,n=!1)=>{e=F(e);function r(){return ct(t)}var i=r();return typeof i!=`function`&&I(`unknown function pointer with signature ${e}: ${t}`),i};class ut extends Error{}var dt=e=>{var t=vn(e),n=F(t);return bn(t),n},ft=(e,t)=>{var n=[],r={};function i(e){if(!r[e]&&!de[e]){if(fe[e]){fe[e].forEach(i);return}n.push(e),r[e]=!0}}throw t.forEach(i),new ut(`${e}: `+n.map(dt).join([`, `]))},pt=(e,t,n,r,i,a,o,s,c,l,u,d,f)=>{u=F(u),a=lt(i,a),s&&=lt(o,s),l&&=lt(c,l),f=lt(d,f);var p=Ke(u);Ue(p,function(){ft(`Cannot construct ${u} due to unbound types`,[r])}),P([e,t,n],r?[r]:[],t=>{t=t[0];var n,i;r?(n=t.registeredClass,i=n.instancePrototype):i=ze.prototype;var o=Be(u,function(...e){if(Object.getPrototypeOf(this)!==c)throw new _e(`Use 'new' to construct ${u}`);if(d.constructor_body===void 0)throw new _e(`${u} has no accessible constructor`);var t=d.constructor_body[e.length];if(t===void 0)throw new _e(`Tried to invoke ctor of ${u} with invalid number of parameters (${e.length}) - expected (${Object.keys(d.constructor_body).toString()}) parameters instead!`);return t.apply(this,e)}),c=Object.create(i,{constructor:{value:o}});o.prototype=c;var d=new qe(u,o,c,f,n,a,s,l);d.baseClass&&(d.baseClass.__derivedClasses??=[],d.baseClass.__derivedClasses.push(d));var m=new ot(u,d,!0,!1,!1),h=new ot(u+`*`,d,!1,!1,!1),g=new ot(u+` const*`,d,!1,!0,!1);return Ve[e]={pointerType:h,constPointerType:g},st(p,o),[m,h,g]})};function mt(e){for(var t=1;t<e.length;++t)if(e[t]!==null&&e[t].destructorFunction===void 0)return!0;return!1}function ht(e){for(var t=1;t<e.length;++t)if(e[t]!==null&&e[t].argStackAlloc)return!0;return!1}function gt(e,t,n,r,i,a){var o=t.length;o<2&&I(`argTypes array size mismatch! Must at least get return value and receiver (this) types!`);var s=t[1]!==null&&n!==null,c=mt(t),l=ht(t),u=l&&!a&&!c;l&&!u&&(c=!0);var d=!t[0].isVoid,f=o-2,p=Array(f),m=[],h=[];return Be(e,function(...e){h.length=0;var n;u&&(n=E());var a,o;try{m.length=s?2:1,m[0]=i,s&&(a=t[1].toWireType(h,this),m[1]=a);for(var l=0;l<f;++l){var g=t[l+2];p[l]=g.toWireType(u&&g.argStackAlloc?null:h,e[l]),m.push(p[l])}o=r(...m)}finally{u&&ne(n)}function _(e){if(c)le(h);else for(var n=s?1:2;n<t.length;n++){var r=n===1?a:p[n-2];t[n].destructorFunction!==null&&t[n].destructorFunction(r)}if(d)return t[0].fromWireType(e)}return _(o)})}var _t=(e,t)=>{for(var n=[],r=0;r<e;r++)n.push(M[t+r*4>>2]);return n},vt=e=>{e=e.trim();let t=e.indexOf(`(`);return t===-1?e:e.slice(0,t)},yt=(e,t,n,r,i,a,o,s,c)=>{var l=_t(n,r);t=F(t),t=vt(t),a=lt(i,a,s),P([],[e],e=>{e=e[0];var r=`${e.name}.${t}`;function i(){ft(`Cannot call ${r} due to unbound types`,l)}t.startsWith(`@@`)&&(t=Symbol[t.substring(2)]);var c=e.registeredClass.constructor;return c[t]===void 0?(i.argCount=n-1,c[t]=i):(He(c,t,r),c[t].overloadTable[n-1]=i),P([],l,i=>{var l=gt(r,[i[0],null].concat(i.slice(1)),null,a,o,s);if(c[t].overloadTable===void 0?(l.argCount=n-1,c[t]=l):c[t].overloadTable[n-1]=l,e.registeredClass.__derivedClasses)for(let n of e.registeredClass.__derivedClasses)n.constructor.hasOwnProperty(t)||(n.constructor[t]=l);return[]}),[]})},bt=(e,t,n,r,i,a)=>{var o=_t(t,n);i=lt(r,i),P([],[e],e=>{e=e[0];var n=`constructor ${e.name}`;if(e.registeredClass.constructor_body===void 0&&(e.registeredClass.constructor_body=[]),e.registeredClass.constructor_body[t-1]!==void 0)throw new _e(`Cannot register multiple constructors with identical number of parameters (${t-1}) for class '${e.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return e.registeredClass.constructor_body[t-1]=()=>{ft(`Cannot construct ${e.name} due to unbound types`,o)},P([],o,r=>(r.splice(1,0,null),e.registeredClass.constructor_body[t-1]=gt(n,r,null,i,a),[])),[]})},xt=(e,t,n,r,i,a,o,s,c,l)=>{var u=_t(n,r);t=F(t),t=vt(t),a=lt(i,a,c),P([],[e],e=>{e=e[0];var r=`${e.name}.${t}`;t.startsWith(`@@`)&&(t=Symbol[t.substring(2)]),s&&e.registeredClass.pureVirtualFunctions.push(t);function i(){ft(`Cannot call ${r} due to unbound types`,u)}var l=e.registeredClass.instancePrototype,d=l[t];return d===void 0||d.overloadTable===void 0&&d.className!==e.name&&d.argCount===n-2?(i.argCount=n-2,i.className=e.name,l[t]=i):(He(l,t,r),l[t].overloadTable[n-2]=i),P([],u,i=>{var s=gt(r,i,e,a,o,c);return l[t].overloadTable===void 0?(s.argCount=n-2,l[t]=s):l[t].overloadTable[n-2]=s,[]}),[]})},St=[],Ct=[0,1,,1,null,1,!0,1,!1,1],wt=[],Tt=e=>{if(e>9&&--Ct[e+1]===0){var t=Ct[e];Ct[e]=void 0;var n=wt[e];n&&(wt[e]=void 0,n(t)),St.push(e)}},Et={toValue:e=>(e||I(`Cannot use deleted val. handle = ${e}`),Ct[e]),toHandle:e=>{switch(e){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let t=St.pop()||Ct.length;return Ct[t]=e,Ct[t+1]=1,t}}}},Dt={name:`emscripten::val`,fromWireType:e=>{var t=Et.toValue(e);return Tt(e),t},toWireType:(e,t)=>Et.toHandle(t),readValueFromPointer:N,destructorFunction:null},Ot=e=>ye(e,Dt),kt,At,jt=(e,t)=>{switch(t){case 4:return function(e){return this.fromWireType(kt[e>>2])};case 8:return function(e){return this.fromWireType(At[e>>3])};default:throw TypeError(`invalid float width (${t}): ${e}`)}},Mt=(e,t,n)=>{t=F(t),ye(e,{name:t,fromWireType:e=>e,toWireType:(e,t)=>t,readValueFromPointer:jt(t,n),destructorFunction:null})},Nt=(e,t,n,r,i)=>{t=F(t);let a=r===0,o=e=>e;if(a){var s=32-8*n;o=e=>e<<s>>>s,i=o(i)}ye(e,{name:t,fromWireType:o,toWireType:(e,t)=>t,readValueFromPointer:Te(t,n,r!==0),destructorFunction:null})},Pt=(e,t,n)=>{var r=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][t];function i(e){var t=M[e>>2],n=M[e+4>>2];return new r(te.buffer,n,t)}n=F(n),ye(e,{name:n,fromWireType:i,readValueFromPointer:i},{ignoreDuplicateRegistrations:!0})},Ft=(e,t,n,r)=>{if(!(r>0))return 0;for(var i=n,a=n+r-1,o=0;o<e.length;++o){var s=e.codePointAt(o);if(s<=127){if(n>=a)break;t[n++]=s}else if(s<=2047){if(n+1>=a)break;t[n++]=192|s>>6,t[n++]=128|s&63}else if(s<=65535){if(n+2>=a)break;t[n++]=224|s>>12,t[n++]=128|s>>6&63,t[n++]=128|s&63}else{if(n+3>=a)break;t[n++]=240|s>>18,t[n++]=128|s>>12&63,t[n++]=128|s>>6&63,t[n++]=128|s&63,o++}}return t[n]=0,n-i},It=(e,t,n)=>Ft(e,j,t,n),Lt=e=>{for(var t=0,n=0;n<e.length;++n){var r=e.charCodeAt(n);r<=127?t++:r<=2047?t+=2:r>=55296&&r<=57343?(t+=4,++n):t+=3}return t},Rt=(e,t)=>{t=F(t);var n=!0;ye(e,{name:t,fromWireType(e){var t=M[e>>2],r=e+4,i;if(n)i=re(r,t,!0);else{i=``;for(var a=0;a<t;++a)i+=String.fromCharCode(j[r+a])}return bn(e),i},toWireType(e,t){t instanceof ArrayBuffer&&(t=new Uint8Array(t));var r,i=typeof t==`string`;i||ArrayBuffer.isView(t)&&t.BYTES_PER_ELEMENT==1||I(`Cannot pass non-string to std::string`),r=n&&i?Lt(t):t.length;var a=yn(4+r+1),o=a+4;if(M[a>>2]=r,i)if(n)It(t,o,r+1);else for(var s=0;s<r;++s){var c=t.charCodeAt(s);c>255&&(bn(a),I(`String has UTF-16 code units that do not fit in 8 bits`)),j[o+s]=c}else j.set(t,o);return e!==null&&e.push(bn,a),a},readValueFromPointer:N,destructorFunction(e){bn(e)}})},zt=globalThis.TextDecoder?new TextDecoder(`utf-16le`):void 0,Bt=(e,t,n)=>{var r=e>>1,i=k(xe,r,t/2,n);if(i-r>16&&zt)return zt.decode(xe.subarray(r,i));for(var a=``,o=r;o<i;++o){var s=xe[o];a+=String.fromCharCode(s)}return a},Vt=(e,t,n=2147483647)=>{if(n<2)return 0;n-=2;for(var r=t,i=n<e.length*2?n/2:e.length,a=0;a<i;++a){var o=e.charCodeAt(a);be[t>>1]=o,t+=2}return be[t>>1]=0,t-r},Ht=e=>e.length*2,Ut=(e,t,n)=>{for(var r=``,i=e>>2,a=0;!(a>=t/4);a++){var o=M[i+a];if(!o&&!n)break;r+=String.fromCodePoint(o)}return r},Wt=(e,t,n=2147483647)=>{if(n<4)return 0;for(var r=t,i=r+n-4,a=0;a<e.length;++a){var o=e.codePointAt(a);if(o>65535&&a++,Se[t>>2]=o,t+=4,t+4>i)break}return Se[t>>2]=0,t-r},Gt=e=>{for(var t=0,n=0;n<e.length;++n)e.codePointAt(n)>65535&&n++,t+=4;return t},Kt=(e,t,n)=>{n=F(n);var r,i,a;t===2?(r=Bt,i=Vt,a=Ht):(r=Ut,i=Wt,a=Gt),ye(e,{name:n,fromWireType:e=>{var n=M[e>>2],i=r(e+4,n*t,!0);return bn(e),i},toWireType:(e,r)=>{typeof r!=`string`&&I(`Cannot pass non-string to C++ string type ${n}`);var o=a(r),s=yn(4+o+t);return M[s>>2]=o/t,i(r,s+4,o+t),e!==null&&e.push(bn,s),s},readValueFromPointer:N,destructorFunction(e){bn(e)}})},qt=(e,t,n,r,i,a,o,s)=>{ce[e]={name:F(t),rawConstructor:lt(n,r),rawDestructor:lt(i,a),valueSize:o,isTrivial:!!s,fields:[]}},Jt=(e,t,n,r,i,a,o,s,c,l)=>{ce[e].fields.push({fieldName:F(t),getterReturnType:n,getter:lt(r,i),getterContext:a,setterArgumentType:o,setter:lt(s,c),setterContext:l})},Yt=(e,t)=>{t=F(t),ye(e,{isVoid:!0,name:t,fromWireType:()=>{},toWireType:(e,t)=>{}})},Xt=()=>{},Zt={},Qt=e=>{if(e instanceof C||e==`unwind`)return l;n(1,e)},$t=()=>!0,en=e=>{l=e,$t()||(c=!0),n(e,new C(e))},tn=(e,t)=>{l=e,en(e)},nn=()=>{if(!$t())try{tn(l)}catch(e){Qt(e)}},rn=e=>{if(!c)try{return e()}catch(e){Qt(e)}finally{nn()}},an=()=>performance.now(),on=(e,t)=>(Zt[e]&&(clearTimeout(Zt[e].id),delete Zt[e]),t&&(Zt[e]={id:setTimeout(()=>{delete Zt[e],rn(()=>xn(e,an()))},t),timeout_ms:t}),0),sn=()=>2147483648,cn=(e,t)=>Math.ceil(e/t)*t,ln=e=>{var t=(e-kn.buffer.byteLength+65535)/65536|0;try{return kn.grow(t),p(),1}catch{}},un=e=>{var t=j.length;e>>>=0;var n=sn();if(e>n)return!1;for(var r=1;r<=4;r*=2){var i=t*(1+.2/r);if(i=Math.min(i,e+100663296),ln(Math.min(n,cn(Math.max(e,i),65536))))return!0}return!1},dn=e=>52,fn=9007199254740992,L=-9007199254740992,pn=e=>e<L||e>fn?NaN:Number(e);function mn(e,t,n,r){return t=pn(t),70}var hn=[null,[],[]],gn=(e,t)=>{var n=hn[e];!t||t===10?((e===1?a:o)(A(n)),n.length=0):n.push(t)},_n=(e,t,n,r)=>{for(var i=0,a=0;a<n;a++){var o=M[t>>2],s=M[t+4>>2];t+=8;for(var c=0;c<s;c++)gn(e,j[o+c]);i+=s}return M[r>>2]=i,0};Re(),at(),t.wasmBinary&&(s=t.wasmBinary),t.UTF8ToString=re,t.stringToUTF8=It,t.lengthBytesUTF8=Lt;var vn,yn,bn,xn,Sn,Cn,wn,Tn,En,Dn,On,kn,An;function jn(e){vn=e.B,yn=t._malloc=e.C,bn=t._free=e.D,xn=e.F,Sn=e.G,Cn=e.H,wn=e.I,Tn=e.J,En=e.K,Dn=e.L,kn=e.z,An=e.E,On=e.M}var Mn={t:oe,x:se,g:ge,i:Ee,l:De,o:pt,b:yt,n:bt,d:xt,y:Ot,h:Mt,c:Nt,a:Pt,k:Rt,f:Kt,j:qt,e:Jt,m:Yt,w:Xt,p:on,u:un,s:dn,q:mn,r:_n,v:en};async function Nn(){!c&&m()}var Pn;return Pn=await ee(),await Nn(),t}function ze(e){let t=new Uint8Array(170065),n=0,r=0,i=0,a=-1;for(let o=0,s=e.length;o<s;o++){let s=e.charCodeAt(o);if(s>127)continue;let c=yt[s];if(!(c<0))if(a<0)a=c;else{a+=c*91,r|=a<<i,i+=(a&8191)>88?13:14;do t[n++]=r,r>>>=8,i-=8;while(i>7);a=-1}}return a>=0&&(t[n++]=(r|a<<i)&255),t}function Be(){return xt??=Le(ze(bt)),vt({wasmBinary:xt,locateFile:()=>``})}function Ve(){xt=void 0}function He(e,t){if(!Number.isInteger(e)||e<0||e>wt)throw Error(`${t} length ${e} is outside the WASM32-safe range`)}function Ue(e){if(e.length===0)return new Uint8Array;if(e.length===1)return e[0];let t=0;for(let n of e)t+=n.length;let n=new Uint8Array(t),r=0;for(let t of e)n.set(t,r),r+=t.length;return n}var We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et=t((()=>{We=ArrayBuffer,Ge=Uint8Array,Ke=Uint16Array,qe=Int16Array,Je=Int32Array,Ye=function(e,t,n){if(Ge.prototype.slice)return Ge.prototype.slice.call(e,t,n);(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length);var r=new Ge(n-t);return r.set(e.subarray(t,n)),r},Xe=function(e,t,n,r){if(Ge.prototype.fill)return Ge.prototype.fill.call(e,t,n,r);for((n==null||n<0)&&(n=0),(r==null||r>e.length)&&(r=e.length);n<r;++n)e[n]=t;return e},Ze=function(e,t,n,r){if(Ge.prototype.copyWithin)return Ge.prototype.copyWithin.call(e,t,n,r);for((n==null||n<0)&&(n=0),(r==null||r>e.length)&&(r=e.length);n<r;)e[t++]=e[n++]},Qe=[`invalid zstd data`,`window size too large (>2046MB)`,`invalid block type`,`FSE accuracy too high`,`match distance too far back`,`unexpected EOF`],$e=function(e,t,n){var r=Error(t||Qe[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,$e),!n)throw r;return r},et=function(e,t,n){for(var r=0,i=0;r<n;++r)i|=e[t++]<<(r<<3);return i},tt=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},nt=function(e,t){var n=e[0]|e[1]<<8|e[2]<<16;if(n==3126568&&e[3]==253){var r=e[4],i=r>>5&1,a=r>>2&1,o=r&3,s=r>>6;r&8&&$e(0);var c=6-i,l=o==3?4:o,u=et(e,c,l);c+=l;var d=s?1<<s:i,f=et(e,c,d)+(s==1&&256),p=f;if(!i){var m=1<<10+(e[5]>>3);p=m+(m>>3)*(e[5]&7)}p>2145386496&&$e(1);var h=new Ge((t==1?f||p:t?0:p)+12);return h[0]=1,h[4]=4,h[8]=8,{b:c+d,y:0,l:0,d:u,w:t&&t!=1?t:h.subarray(12),e:p,o:new Je(h.buffer,0,3),u:f,c:a,m:Math.min(131072,p)}}else if((n>>4|e[3]<<20)==25481893)return tt(e,4)+8;$e(0)},rt=function(e){for(var t=0;1<<t<=e;++t);return t-1},it=function(e,t,n){var r=(t<<3)+4,i=(e[t]&15)+5;i>n&&$e(3);for(var a=1<<i,o=a,s=-1,c=-1,l=-1,u=a,d=new We(512+(a<<2)),f=new qe(d,0,256),p=new Ke(d,0,256),m=new Ke(d,512,a),h=512+(a<<1),g=new Ge(d,h,a),_=new Ge(d,h+a);s<255&&o>0;){var v=rt(o+1),y=r>>3,b=(1<<v+1)-1,x=(e[y]|e[y+1]<<8|e[y+2]<<16)>>(r&7)&b,S=(1<<v)-1,ee=b-o-1,C=x&S;if(C<ee?(r+=v,x=C):(r+=v+1,x>S&&(x-=ee)),f[++s]=--x,x==-1?(o+=x,g[--u]=s):o-=x,!x)do{var te=r>>3;c=(e[te]|e[te+1]<<8)>>(r&7)&3,r+=2,s+=c}while(c==3)}(s>255||o)&&$e(0);for(var w=0,T=(a>>1)+(a>>3)+3,E=a-1,ne=0;ne<=s;++ne){var D=f[ne];if(D<1){p[ne]=-D;continue}for(l=0;l<D;++l){g[w]=ne;do w=w+T&E;while(w>=u)}}for(w&&$e(0),l=0;l<a;++l){var O=p[g[l]]++;m[l]=(O<<(_[l]=i-rt(O)))-a}return[r+7>>3,{b:i,s:g,n:_,t:m}]},at=function(e,t){var n=0,r=-1,i=new Ge(292),a=e[t],o=i.subarray(0,256),s=i.subarray(256,268),c=new Ke(i.buffer,268);if(a<128){var l=it(e,t+1,6),u=l[0],d=l[1];t+=a;var f=u<<3,p=e[t];p||$e(0);for(var m=0,h=0,g=d.b,_=g,v=(++t<<3)-8+rt(p);v-=g,!(v<f);){var y=v>>3;if(m+=(e[y]|e[y+1]<<8)>>(v&7)&(1<<g)-1,o[++r]=d.s[m],v-=_,v<f)break;y=v>>3,h+=(e[y]|e[y+1]<<8)>>(v&7)&(1<<_)-1,o[++r]=d.s[h],g=d.n[m],m=d.t[m],_=d.n[h],h=d.t[h]}++r>255&&$e(0)}else{for(r=a-127;n<r;n+=2){var b=e[++t];o[n]=b>>4,o[n+1]=b&15}++t}var x=0;for(n=0;n<r;++n){var S=o[n];S>11&&$e(0),x+=S&&1<<S-1}var ee=rt(x)+1,C=1<<ee,te=C-x;for(te&te-1&&$e(0),o[r++]=rt(te)+1,n=0;n<r;++n){var S=o[n];++s[o[n]=S&&ee+1-S]}var w=new Ge(C<<1),T=w.subarray(0,C),E=w.subarray(C);for(c[ee]=0,n=ee;n>0;--n){var ne=c[n];Xe(E,n,ne,c[n-1]=ne+s[n]*(1<<ee-n))}for(c[0]!=C&&$e(0),n=0;n<r;++n){var D=o[n];if(D){var O=c[D];Xe(T,n,O,c[D]=O+(1<<ee-D))}}return[t,{n:E,b:ee,s:T}]},ot=it(new Ge([81,16,99,140,49,198,24,99,12,33,196,24,99,102,102,134,70,146,4]),0,6)[1],st=it(new Ge([33,20,196,24,99,140,33,132,16,66,8,33,132,16,66,8,33,68,68,68,68,68,68,68,68,36,9]),0,6)[1],ct=it(new Ge([32,132,16,66,102,70,68,68,68,68,36,73,2]),0,5)[1],lt=function(e,t){for(var n=e.length,r=new Je(n),i=0;i<n;++i)r[i]=t,t+=1<<e[i];return r},ut=new Ge(new Je([0,0,0,0,16843009,50528770,134678020,202050057,269422093]).buffer,0,36),dt=lt(ut,0),ft=new Ge(new Je([0,0,0,0,0,0,0,0,16843009,50528770,117769220,185207048,252579084,16]).buffer,0,53),pt=lt(ft,3),mt=function(e,t,n){var r=e.length,i=t.length,a=e[r-1],o=(1<<n.b)-1,s=-n.b;a||$e(0);for(var c=0,l=n.b,u=(r<<3)-8+rt(a)-l,d=-1;u>s&&d<i;){var f=u>>3,p=(e[f]|e[f+1]<<8|e[f+2]<<16)>>(u&7);c=(c<<l|p)&o,t[++d]=n.s[c],u-=l=n.n[c]}(u!=s||d+1!=i)&&$e(0)},ht=function(e,t,n){var r=6,i=t.length+3>>2,a=i<<1,o=i+a;mt(e.subarray(r,r+=e[0]|e[1]<<8),t.subarray(0,i),n),mt(e.subarray(r,r+=e[2]|e[3]<<8),t.subarray(i,a),n),mt(e.subarray(r,r+=e[4]|e[5]<<8),t.subarray(a,o),n),mt(e.subarray(r),t.subarray(o),n)},gt=function(e,t,n){var r,i=t.b,a=e[i],o=a>>1&3;t.l=a&1;var s=a>>3|e[i+1]<<5|e[i+2]<<13,c=(i+=3)+s;if(o==1)return i>=e.length?void 0:(t.b=i+1,n?(Xe(n,e[i],t.y,t.y+=s),n):Xe(new Ge(s),e[i]));if(!(c>e.length)){if(o==0)return t.b=c,n?(n.set(e.subarray(i,c),t.y),t.y+=s,n):Ye(e,i,c);if(o==2){var l=e[i],u=l&3,d=l>>2&3,f=l>>4,p=0,m=0;u<2?d&1?f|=e[++i]<<4|(d&2&&e[++i]<<12):f=l>>3:(m=d,d<2?(f|=(e[++i]&63)<<4,p=e[i]>>6|e[++i]<<2):d==2?(f|=e[++i]<<4|(e[++i]&3)<<12,p=e[i]>>2|e[++i]<<6):(f|=e[++i]<<4|(e[++i]&63)<<12,p=e[i]>>6|e[++i]<<2|e[++i]<<10)),++i;var h=n?n.subarray(t.y,t.y+t.m):new Ge(t.m),g=h.length-f;if(u==0)h.set(e.subarray(i,i+=f),g);else if(u==1)Xe(h,e[i++],g);else{var _=t.h;if(u==2){var v=at(e,i);p+=i-(i=v[0]),t.h=_=v[1]}else _||$e(0);(m?ht:mt)(e.subarray(i,i+=p),h.subarray(g),_)}var y=e[i++];if(y){y==255?y=(e[i++]|e[i++]<<8)+32512:y>127&&(y=y-128<<8|e[i++]);var b=e[i++];b&3&&$e(0);for(var x=[st,ct,ot],S=2;S>-1;--S){var ee=b>>(S<<1)+2&3;if(ee==1){var C=new Ge([0,0,e[i++]]);x[S]={s:C.subarray(2,3),n:C.subarray(0,1),t:new Ke(C.buffer,0,1),b:0}}else ee==2?(r=it(e,i,9-(S&1)),i=r[0],x[S]=r[1]):ee==3&&(t.t||$e(0),x[S]=t.t[S])}var te=t.t=x,w=te[0],T=te[1],E=te[2],ne=e[c-1];ne||$e(0);var D=(c<<3)-8+rt(ne)-E.b,O=D>>3,k=0,A=(e[O]|e[O+1]<<8)>>(D&7)&(1<<E.b)-1;O=(D-=T.b)>>3;var j=(e[O]|e[O+1]<<8)>>(D&7)&(1<<T.b)-1;O=(D-=w.b)>>3;var re=(e[O]|e[O+1]<<8)>>(D&7)&(1<<w.b)-1;for(++y;--y;){var M=E.s[A],ie=E.n[A],ae=w.s[re],oe=w.n[re],se=T.s[j],ce=T.n[j];O=(D-=se)>>3;var le=1<<se,N=le+((e[O]|e[O+1]<<8|e[O+2]<<16|e[O+3]<<24)>>>(D&7)&le-1);O=(D-=ft[ae])>>3;var ue=pt[ae]+((e[O]|e[O+1]<<8|e[O+2]<<16)>>(D&7)&(1<<ft[ae])-1);O=(D-=ut[M])>>3;var de=dt[M]+((e[O]|e[O+1]<<8|e[O+2]<<16)>>(D&7)&(1<<ut[M])-1);if(O=(D-=ie)>>3,A=E.t[A]+((e[O]|e[O+1]<<8)>>(D&7)&(1<<ie)-1),O=(D-=oe)>>3,re=w.t[re]+((e[O]|e[O+1]<<8)>>(D&7)&(1<<oe)-1),O=(D-=ce)>>3,j=T.t[j]+((e[O]|e[O+1]<<8)>>(D&7)&(1<<ce)-1),N>3)t.o[2]=t.o[1],t.o[1]=t.o[0],t.o[0]=N-=3;else{var fe=N-(de!=0);fe?(N=fe==3?t.o[0]-1:t.o[fe],fe>1&&(t.o[2]=t.o[1]),t.o[1]=t.o[0],t.o[0]=N):N=t.o[0]}for(var S=0;S<de;++S)h[k+S]=h[g+S];k+=de,g+=de;var pe=k-N;if(pe<0){var me=-pe,P=t.e+pe;me>ue&&(me=ue);for(var S=0;S<me;++S)h[k+S]=t.w[P+S];k+=me,ue-=me,pe=0}for(var S=0;S<ue;++S)h[k+S]=h[pe+S];k+=ue}if(k!=g)for(;g<h.length;)h[k++]=h[g++];else k=h.length;n?t.y+=k:h=Ye(h,0,k)}else if(n){if(t.y+=f,g)for(var S=0;S<f;++S)h[S]=h[g+S]}else g&&(h=Ye(h,g));return t.b=c,h}$e(2)}},_t=function(e,t){if(e.length==1)return e[0];for(var n=new Ge(t),r=0,i=0;r<e.length;++r){var a=e[r];n.set(a,i),i+=a.length}return n},vt=Re,yt=new Int8Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,62,90,63,64,65,66,-1,67,68,69,70,71,-1,72,73,52,53,54,55,56,57,58,59,60,61,74,75,76,77,78,79,80,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,81,-1,82,83,84,85,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,86,87,88,89,-1]),bt='v7#a#AUMS?4}raR[&M`)5x"o`R!z3J/ys[8,}E9~a{J*qKM@+TeExF17)CDAGO9y50!}vD%b^ji:c6J6s]7&u~?`UxkB8T?/m+9LqjT_zOKB<n1h,0^F_2=I|Q$YZ0ys^j$>3MBH+*SH9S]{G+K6a{JVW,F5+_O;Fk]Ot2"QSC%1e]xfp*WH2C$LW7!calC8JrXE$cI9U9$S87xIOlPuUX]mJ+^PCR:Yl@`v8E3m1:FB#:2%Fk^tl(wIW=G]m(5F9XjR8D1O{Po[F(rk,}O.ay:RED@6ly`+W=7{cl`Y,&.VC$"Ph&p0P?f@wqo6D>T%r}p,nahMrW$</]6.>&x>Z&@#*Kb_?qqN5e+Z5|&xX~W`A1q#0*15o)k[<mr+aN^RCk7W/kmg6,KH4nZ7M9M#g]io2BBS7Kn0Op>T>7aob_8#9O$%q^oe5SUlI}W_iFeb41o6`}QStQ&Z|)t+.jf![v"zeT+tN]oG73S%KaC;SEkR?i)l[_2]:crkXc`KHx|.yyvB~&X|A|^Z/1Y^{~tcfgIpe}&E.X*rN;Cz7J2av0G#+CGbh{K9R,oP,m%ySIz4l^+LMO7.L;U29QU9&iX,vfY2*DyVQzsr0#I5*zsr,#ZqZ71y<I5R<Ia8Eg]ODspMZe/g?lCs2E$Y3STe2vD7@5VMv:3<][0%Y2/_J!TlI{Xr1]_y/Gcuu@o"e#g8#=Q>0i3&[ZwVo}u6~$%7IbPM?P9aYiflPH!x+KWB{3i@JTV%%LQ1Z38XBF,=$o6[2cD2jC{XM@;[clW&"^&6]cF!om@jevOgHlAOlRzqr,$E9dqcK|V)r,o&.h<9Zcyg~.`J9|~bYe#|,ZB&1L9d`{y.AncB6UT1&nSdV?[3j9m.^a^de8apzgLow"UXT;bUXRiCm5{9lbORfv/p7P(j;cn.fK*@"OioE3v[GLS%NlF$U<o+Uv<=d]x=s=[5Rb2ghT=>Lo9PMRhk};`^@pH$pb_:X+LL$wll.G(Nr6Ae4<"AH9W1+@8Fl0=q<!,?/Ndb43E)sQbQp#O83tN4yt1%#XBZAR}<v*E+H1O11jg"9Qgfr<~LBj^Y40dl&X#qB8G~/I+I0^M7g$Zg=_%341NI$*7leu__}]VHBw!!sm=2$%AiQeX9Ant3NQAY.UAIk{RGXGlG<yJ*Hxh{|Bdl`!nHOTYt,&/&+5[o1R0eAsPwj{@{wK+*H:2T~oOfIlwO7;SDlBJtT?wK%@BjWbLmIY(j=+i*XB$&/Z]Z_M|Qn0afwvpcC50d^0=jHw}{Z{DW71goadrtl}IU5vLZ.Ul5s)lU.Hg/ZfnX"naS+.:#E`7V:7mP"7~t~A.OJLbQ}`>hAxp63/b7@x"}E76Iy7#5=7k?E()89XyJ]Nw}33{G6?SV}NpXcS<MiLILR`!yqC](33$x^<v9zh{B=SclIFcbaT(<1!{!??OP+gk7F~^s2&+&#e#x7Sx7y97v.Da/qgsw>U)E"<)ER!uJ3.fl<Y~$RR?CyYzzNxpz64!QVuE/`Y%eLwmwn^rk3o_gV;xf=#.{dG=}lJ|aR)P%;sAR5WwsACJWv(N;zFMm8:IkEf!f=3`[<_>oy+mUi4qVLU6I&J>L)q{*Lm}i?%G[ip`:FYqG[x)1"niTb%!J"n&^)m_Y55|xxT(<vin6N67wXndJ|ysh6@z.jvn_W]5Y7V:HLT^>,)xUf{g1AiUm/=Hyg6dIByO1!ELVqD+{(i%MMHKYG5%Fa7$Ezc~I>dsBH5%FwG0(]6`3zy@HY0U,p7u6Jz<V@)Wc^vJDV9;,FX,+.bEEh?m=4Y0WvGmA{e"A)w$lM8GR`nl}n`=7Ri.vajvjT,Udedo;Y7a2cPR:InwwX<;xqaZX6J=rW2eh_m~*sUKr_!:XAndj$3j%i8If:/)Q4Z&{*g]0{ix<wc&.I^LNu7(y]2Bw^#bU2Tao|a}VZO|Ubk7W(q20%.Mm#f;4Q]2o_gdHS~{lf6/cWz7WIG7%?ANV_:(/m+,9cju^/mUN*y]_6_qJ^{{e6fr^GT][|n6>/ixUc_N6VMprz}3S}JcTg}f=P#z6s&G4f7>ZF%fg;>O79cX:.Ya/VR^^[{^%BGw(!>iFy8#lXX5s_@1Z~g`7CK5p9d9_f7aPz{;@DTJ=|r=u(DT~Ea3moqNLlQFw(4<<EBR7Pkh@:8Zsad,l.*t3?:l#mVH8r@rkqHG#_g:@ioPf#MFk`n_^P|wE*{!N{VS~k{5;VRcT,^hUcFll&{NeRJt^F6!QPer^TyAp2}b@eGEb#gGpjTZ:Rs}8E=#pvSD}W1twSJI}}Rf,rEJ:B*wMHb==zwWsZ9)5/I/Lt}:8|Oo*p,4>K8L:asH#n3y3o!s?92TWL(Mx@0Zv]8{.Py$:K2k(7H5jh1/==@@#!G={K|jhC;T_K|!g,^C~F29Q{Hco){dIS~P&WGp7pp2:mIb59fJlw<<CS~Gt1%[0l(*V!:D3eq$|BVg;0aCf~uUl*(,QC1D}>Myg6lE{^KprY;?(,@7#3Yacve$l]WW&!&2B!/EUI29ju0~fvtW^K9x^sQ5&`Sns:]9^W.:In7r(a?el}BpeX:^1_SM_D9ZTL$v%Pv({"HyzHXH&ux##8|06>X;m~jxl/2NIf*y4l(.M0^HUHNd8a}/kDL7py45,wl+Pci1kFP=Wq$_|&gU$tIUJz4J|LoR)?cd_F8alt+j6aZ8E.Xpcjkj~cm_jz4mIXXq59#q3S%q6!|tamgyF7>M$/RAXX:TuMot}<O&@w+V$wgRH#j{1c=i1WbH.92e,2gc0Zr_7$0c;9$?!;s+Pg_r2Fgs[3mI}w,naf!Pw_^FUm7(ad`aWMIgJPYC[3j`tZ^6@(chCP]d:6SRP=cf~LuEpF`;pf9Q;c=v&il_V{muo_^8#gV"g!{`ouL5ac{_{FUJi2cq^IlZ|@X/cf@9z=c,+NY!,m(8Qj.E|S[4}YZjRv~%|B#)e/9u1faE|faU|*@"Ly0R|;fhP#{=kFPKtw?`s3g7Qv,p6</d9wKCkxH{4G$!G{p^qZ:DuP(NrYslHLe7:1KY>0hK.*t<}kWWsaKky]}wyD%,CprV<:+$>:^><||wk*Eg>IXoP6]GL<]NGfTW/PzN7J?om,kV*E~e#J5,GN{c/[v:ft/?vzU7k]XaLXll54[7f(__?<VEr"6eF5Sc?{H9r"$n;8rk&xNqU7kv)Obe|ei<Pe|ZB;W!HXlq)Ob[Vedl5;V;WU/:u:f4_}D_3PFXlR*ng&</_~wS2._32RJy/awoaR=qC7r`Z5`:V}M3^]KJKM@ku?$;TI?jQ9f;_OBg^h|z,5`_K5Ku:3v?$g|?zme!r!U"6KF6#k?0N!r&."6~E5Sj?%{9rC."6=E6#h?C(:VLm"6qxcJ._gr=V=TW+jCtTW+fC>gM@Dv3EXl@(Cxw=]>t*ubZ|P;u:Mw:f,_^i=VGlu:Gwd2+_K=<V+l"69E6#f?;Y?V%k"6xE5Se?ST?V8j"6lE6#c?;Yj#t?Hkj#A5"Fdw1J~bjIXlzXGHGobXKLF1~*)$R?evi#V?,0ig`>nB!L5`o.&Tyn;tpG;(3;_35Hwe9J?J1_jaIb*T}4TCzMM@7*v.![;4avKftn@t)FNOzfS9!k=4hC!LyOc.t5ig">:uAKbtl5sP,job[>S)BEug:]9fynEu7IKWUs`EvnHu7I`*}Y+$G)hEBSr3`Ewn4)5EnlQg#<xni55CGT}_qy4J9=n;[28nVu@JUsFxk==k|4:v@K[r?zk=p/[X4F7W%/t5jgq/nu=KK{~*,$S)yF:s(XTQznouyLLD3e,TX){F~vya]2N?FDxS)IFkS25nW*DIuT9JQ+3K_>ZD5a,jz9gy6k<?TC/SZd@2O?PDebk.x9m#94iZ[GpJ?{,Te)3G31i:$<g/#B0Z`Z$m1nV*{HOT]i}e~>J5JEa9nst)hpR)mYaa"]yueFA&CT,hQV{ioQKfJtc^{u+%l!a?:%GevFS:aB|^G<6_EF60U~m_[P>M:GOw8KtMkgJ#_SP]atL:G#P28(s"JU[YMX{^3`n%$!u8SK8@%=K477HSypOnA60pAPN>AevCn>Ea|{C@|i!*$l}[.uu#nsS>|g,je$W$C9=wnF)q&%@#gCpG%S]ZD*$6*{#Bn;d*C<=GQ],&sOEa?5maFl3GM9hpoeeo/Z}StO{euq0IaRM@ASIh,}<Wy7tADHIy3m"1:1@lQnQU2<OW$jQ^SUw3+gK^niF9kb*e*2)ZpLD^XSiVS=buqy]/oys.z>aI$B.narKmj932*mL%fhWJi35usz:%jy,Qc2Y}R)F?6H!of9mp]zSWB[:3_yNng%%C~<}E5ihe.UV(DyBo]x^5<zj^^=eUAF+Lk$mT/$H5S9Y/m_"h.j1k|t9_"hw*5r*$lW>eGe;RnP;3)D>ehd8OlhH>4c>G%9~*kD>eCqw?"(e<(rtIFg8y3rtILZ~FpBnP0M)F%9Ag0F%9=p.Klh*0<e%9d57vaCa.f55H,_s09IOZ(i&+ZjzK`w5Hn<wigAv+v1VA0XgRcy959MgxD1QfgA=k2K(![DyWTJ4fjK,![Dh5x#eM7Z1H{#,%tMTPA&jeF*Z!9IOZs5E39IOZ!#R</YYPHtbRC&_V]97H/W@X>Moz?3.gT4Z_g%Y=w,.2&^@Bnf/TBbH.B>K(p?/?/iC>q7(oBqtz],5TK@YNKa_#|R{nze:Z>Ma9,K!j%;)_Aqcs,2H_^%C`D#8nMbwkL(+F/CsZl>p_Pku5P50#U]oya7%y)C0Yw~uwH9+(k%qb(x[0`{RS@8]iKL/zeYXV4]^?{a!dy=kpS+)ewg:(!U:Eo=b_vfvJ26E=@{~=C9R}os.J3(bHw(>kJG__wX2lcBGgf0WBG@R@WU.]j9^OpegTHAx=KTitg(Ll@a$5?uDLPBbyfbe+_;~XIbO<UEd>NHZcN6b];nUhP;flP.h>y:6SZK:hduYpnf[#b]f(e2oviz6kQ%A>L2q^U~{ei6Yg@Guza7owDhvb~;B>dC@#5:b*]YyfVp)B7(!#fd*H!d7,b%()IpHg]n=2Mz3pUtW~IMvfMo=}MCr18k`hIpfVOF>E+{2t]B61b;8f"ZvfL]ukb6kf=+r]aUB7=PF{ANG)3&*k0vaw0!"[^%DgZM!pQCvp"|7648D942M{NeQeszAVP;@j.ZaUc<J1:h2Z%Lpg({]QlsmHOa`Q)e?y)kz"F4>5HhUeI#&B+S~12Gsr}NXr:ZCWeky*/Y{e_bbpV}R%7fZ?a,*+GE$=qpLw~ne{PZ7g~u]3uKpxA>#nf9;{q]Pxg]uw=M@aiztuD10d?kSt#v&fWVc?DPg{1.+KK?9ccda3RCD<"r0@}oyLgc[$y@O<x5JkT^=n"gLhQeMkC86ov*)N#}xfay_L$1S[O{S[I$oV!aO$Q:fYObw=Y:AZIj9v"X2>0}<^dTH6ib1c;@;~xgDrP44VW%X1Ir"Qg9F|#cwN|[H%&e9#Hgnx9`g,lzf@FU]yQ$ej#`A&uxUSZQX*Trg]2>[;HSbYo?r]b1cp[XE;z;DST50.4U)pUW~OB2ks@3Y^c6ujs:,0pNkpe%r!W@dB)O+KwrHjOzc=tQM:Ab!;A&5:D.ddj{G2PemSCbv0gD.H`:Jw]S75)]4|xf4c=ME]0NgxqN";gkr*aCyhhDigK;t=jZEK)t*R@C,NnB=4nw%/?BRI~LA{*I(W?Xqn>&9J9v<:26:%M)Ep/kjz_e&(Gt8}9Z?D"%)_8;?S5m{qe"RCZK^5hZ#{k.@j2sPb"81+~B*i$yal+s_g<Yj$sEbdTSf8ao8j2gbl/2<ckG_U_R%W>|~IjC>l;IC8b]ebLkxoJkV8q2SJ.@TIOlA;ttRsw7B;LzVjTv{CpC1XD}jdB8L:}WAR<z_8*P>dr!j*YmZ.B8fwB8*Pr29nAe[0*IRsHGeIq7)S1imli}>MYZ26$SX55R>+}T1EM:W^)wfK%k26$SKXD}YO#iIZZGLo7:26BsOxdHaT8SCXW0q4/BrO|WwDWc*R[z3nMM,xmGuc>tFHH3}<E8aoBztS0BLw8u1Bsq1%@lZ<Dpro8Xl(=L1C&4F@a~4:(hyrguQ#Pu]7C":l];%f0`nLi1L50#@On5uc1#J(3Q(E~gFCk(QM1#x7QS^<U8wqedtePozbS@]Y8e9]oS[!ZLg{0#XypH[wh7l"le1RZHufk]kf:^_dVsg0z7ygUVE_3j{K)]Xyt}#v*?z;bdPVX3s0M6"P>hMN:@YLvEnQixTgTkse$/c8n:Kewh{A[Byi0(h.TvB)TrRpP</gqMPeBFuIxE`m)snfTqP$$7Na+33(eqd{x07H!w7H.&m?cm+gPW3ypfZjo/8n|SX:qwvxirPh$etSy].<`S87jdV9;[.<mpN,*?}7T~J7kfUVtt+ctmN5GU(}=BvO90]r{b4Tzetv4E5r2f?hGPV,eT8Ed,E2FH<gOtJ5gXW<O{qJV9sV9;<cDB@Qj7=9muz:4R#i/u}<pNYB?Uz_&:<ODF<gL}rpQ(^C!K7x$;U$@l3Jc7"Zf^$,=xf2%;7O!5lF~;as}]WY3VrPG=(nKDnXl@`P=h]g"pO7XZ]mGR7:j{/7=D=4ljARLl4R3X(5VDgX:%>h&;g4>c}mWec4<fwf@C<gc4|O#E@Ql9nS*q)MQ1Dbhq^#Hg8fuN/Mg]Ph"8JtMN&uveDS6;jy.RCbuH/c2vsx@<z~0SV&.)R+/)%:S"&g%$3%o8HGteStnHtEs&^ws%igJkX(%qvh{A^O5;rke?U]9a/!$>y+iD1%m/2;T>/RY>CH:lvy+iXvU7R`Z7og7),:m7EYeaZs.T{#d2>Oq7isuL6K0~+IW2]B,Si_mQfoUt2;GSHP|yZvjYAWV@Ljc65:aIRcLo"1D#0v#Yb:uf@*!b/R.#gpDlH;O@Xv>**8p>(I/}V@Q:Vj?7ZJg0<+36D]5`:VIkUV@g.2<zPUw5Imj[yndYw``;ESv8T_WJCPFoQe^aWh:~dH@7dgPM^<Y_$,TI8EC`[dm7d9awWI%p]lZR9XjRF;65g|ZE3mwS4<$na@&.Nrc@p`1;[3$%_YC>{lb6`sk9s?_Wr5)0N8Wm{O~)WO;#:?b]xfqw:7+5<<a<QUl%mmh&fhx<cyb{t4e3^4%>!Cw5@WZ^B_mJdc!hm%^`aKE;c<1JuR|EKd*B)mGw^#dC!9a.O~R,PqduH.]/H(]Q"E(&:{ct[UU,3XfcmjQI3avk?D;qgu~{(ofaG%eAd&ekH#y2$;WtM=E1Z2&5"^gO!.)SJzqrMH!MEhzxxi=|z+4Y=#0)jWy)/E|Q3T`mL{FoAgm%vB@NSB?UQ#O1hP@jF`o/WFW00Gg]e26;?(!>6f$t*$z%01a.i6f#sEXP(!%(hZ{/&vSuH,UBnNpF@nPu?&,8Uk62iXe8aUn!u1~MpTCDjiI;fM=*xLE(%PR9_H}Wmlbd|0]o!n*V]mTg6,#+Ac3}(@iwECENQy+GVvx_.ak58Cd5?CGB#[)JBQ&{.%tr#*PtmU?hwimSk0/gq/fXiqAT5xGX!`WFH"[YG#aMZsWZ7bB)V%cL;Nekf6;6QtZxpY1x;5T@WB7}3hP;{Q*7A[!m(dl+eXbQYO!1#<6ONe_GYbRFynAgIlH[pXbQA:Gd[/qKlf9z^DRP5:5,Wdb7f=j#.Xq5j.{[|<x_)zJ]Hvn/OsC+t07[=AVU(j|!IY3ylGjWU:S5J|+PP5a7cbSBQ?6WMorP%kAiPlD#8G*h%%`oCg{EtM+]!EmV;WfL!ff1TuNJ8UtK,l$w`h@<T^[qi>~KFre$w)HUd%d."tJA"%@L5;IsG"87Ru.g9^j$FY~<NKi2NIO0tCC!hba9]gd8laS<9,7x5:PgPor<F5;cL)+(*&.BVV&cz3K~(,vx3~w%#V9#O%*g43!KAgr"uxO)Rt!dhZRy,Fn0b$sAvSbQ#dtD:Gi7+=#n<OezknX`%@{OTqSnl$:.>lD0M6sveP!e9;Wdh#[Rk(5Sd!e=S<Z<<3]Q9nOd$EN>PWJ)*pAKzBT.$k?GS!6[dp%`G5^=L]}s"U4)#&g53h+*^Jv$c!0p_FxvV^ifvt5tRszEHskQ<v2wZ(wj^#][N5F=!:l0%6s1D;TB@W;O^<w#>_ddpI=$o:A@,C=$t3lC7c@;r]X#P#]*0a*SUlB`tTaTy?gf3%eYt__#(eLw^#bUo>(t>V<Naodtb21{<:yCOY9K~`!!CtBX^%O`jY_pm5K_`]Aq~6b:0${]:3c_o!Yh2pW^}g>MNQipcNx]`%Y3o9pcTTc[|fir9;LZH)</Q_(ekry&B>c_nGyj}A=WM6v$wRmoLg%<g>.ra+`!p%{0_[5pJ:ZY[Md8*ZA{~/}5Kp,yL.,=P:LTP:*;"p!=kKhKPQ1OIT=*ikbQg[dzqry&:TV]5{Fv~^16,fT,:Rap/g;onn(+Fk8v058$k08Z>#aTt6n^l!<7V=1]U|},qQT.&xH8?NT$rkr^t%`{#N{V#&)Vjl!z?_u3W3<3zoG>B_vFel?YDeD&*on}R{97n^=9e14H5eJq@H(S=64>:+NP^Eu.9xi5#JUJ"2U,@loq^1}GnEMd>5Q.gM*wXFy:3$qzvJ91UJ<]!pUm2g&GX8Hyf6&e*llM11FL~DML}`4^@Hz>C2b$BCm94zD>qNseysNZ>|:/bZ&{;k/7G#xdh{mH47/52cPQ.gIG":a9u1nQ+*t}mI1X(@exp,O|8#]482C~M71%[0$(@I/E/,JNblw.43^[4pe1my3tWRfv+i$iVpVuWRLN1]lE(DMZf]_[u~sW^R:g=j=Izm@j@<9uI;5f}I9QN8#=b_2&9d%A46@+Esy2lHC_|IE(QrTC,h#d^/kzg!u1n1nB5=94MLQzasZ&I56=={z]$T[+br0h}0+~:Fm;(Ycb%AH9Z.<a_{&vTrgkYx#/Au<,Qe35A2d^$>cl>sSMCpf=d|>_RTKkm{An$>7;c:*KV}R|y0<w]@Xx2$)&*eWl)5f?k]Nl,:#yvim#;H*4%$gfaC?/<m;y=O<.?$l*<E3q/w!JT`1HiT26b:%Z/w%21.Yn>M1&3wVH+7fxqL1wAOi][<3z(g@k.$KTyfgKFwvq//rzS(#>D>QC>|0=k@#Zq%tV7;a;D6?_#GuZ*N.&%:)K&Z85fO&kt;<62/xxh%o2M{Vp!.C/!*2T>t/FGY,5Nb<10OL5g7Alx/"o85uqg8Al!ZC8mY5Jz1<}P]ryTIyZ&w[5A15%$8UiCzQog.hKHhC8*x4wIU|+9z+5eO]/Q0mZCMWERen%18q>0=:GCN|pTT4ZkV.mCS#Roi=diQ+MswJf343lB,(}c%}Tv}~[U_X}Auv{DuS!g;>CxL52jyNm>4^dOShRHX!.3a7!<gk&]kfC!%h{*I{NxCxLU1d>Loewb05pd6Y!n06=;:c1faS93]fMi,vyGFjKV;xevg"f&qYIt8D(f<+=@3{MrK&%J]F~nlK4^Lz_cX8RT2_fk*>g6H,E;evSt6.(f8zr9cz92q#I:b]/qG:>utE&ii/LfY+_fxTww<bOR8p$CMjY&l0Sb2h,FNqO{ZdX@+`dhx.[JX74Q5E.Oo!OIa7aAN1@ffMrd{t0"2v?9c6t~$XJnJAZO?|2P^rU5U1$Duz/vHF+m$b5J%X29%ZY8z}ka7G!9jFP`N*^EV]I}yi..dzTg1*}BskQbs"Qly0hc4V2*U1w7Ju]%QEr55p)=&XaPNDCN#*8y4Z(eYP!ly^5px6K/]v,#yD9J?//XxbD%Y=L3+02vZ^a[${.H{S+RZ$fHJE3J@$s1{dJ2.4o"8AS^CA1[a*epq[I1O=fmRApg16ab0_5L%&>F_wa%Z@Z.*:H_dxCln+O~LcymRV?,H`:JwVhK;sg,y*LB5;4)uw2Lpy4H&TYkzkO~`EM_7&yC3ShnPozTNRa.!k>b@]e[u=f?:9XeQnc.;d.02vM/gX5r+r#m+],}@tH/Y8eP&sg(+Roa,do&oBz0%:af9jQ(9ML$c!%V+6Q{4SkZPnqky@zD5^a!?Dj16bVPk,EuNl@z0zGb,pj5U@yYi}OlS`6>7<tL0D#}p/Sm`HaNk1VZ{UZ9&)`3j>g&d:U3XW@Y7|ns;}(i;kN4+&7i@$Nhcg5ZXtb:U?1hRp%Xzbu)}]Yn9sHmx:;x&{l)vn0+_+=`!sxuqh`b]+};^)v}UA>q~}y+,z@()t+)v8o^;WEF5k2hsE#^oyLDKxe7:aOX8D(2g{K].Ke~dvVApEZY%L@BNS#0D,XtYhy%$Y3w%2/**e`0q;wO[}`)yv4!v!UmX"AHj!/VVH`HZdzVe?=DrSohq}g/xCyZvZ[k]i5XZ!=z*G<!MrW9ROflu<OS_"WiQfs:OxU2Nj,1RkEuQ0y3w2dtL{p1Np=|RkE5j;XG6S2gbF{0<)SEkITqJOuo:QX2<@vd2`[A_FK6h"f6||,lPlSgp78tH6p$G`7ZeR?x%kcB&U@zrs3Ml9w%;sykSR+=O+raer$CSxHS5qS7%,cWh/gtbxNU/?(5%Y[4>XyskMFDSvrn7ll)w^#g]9bBJ4dPV3XrB!d1#sqVf:HFEVvB_&We#N{d%a/>]7ScdH|nlD2v"aKUD_^syKlFXz+}70w/^QJ]+Ctp59<RSqt^J1y%R>[GSYb!IMil9fGkH]Z!05L6,9s{d;#GvJKbQM$D$aCSFeM9ylQT.dQb$A$IVCZnmL`W13a[+Tb|q0hb=bF|>5$$>vOo{J|y+=|AW::~M_^u$fU^G/kolX}|pf3OF"&j?O)`TS!xbL{3]$}GoxM[n3^tv>X3Vb33)D_Aq:"6B{:iFG9}T1}:zdHmVMo^^Yhb2Np[_jv02R1_Swo_QOym"R=REn:&vH4Z}i[d(GpMaI;L.o{5wkVENz!K8Ae,[9S>#,Z8?6Gb@#zK3As=6Gm/O4eU1G)(v>K3S^SCkoS#JI&#5ea3=I?^_s8^0SFt0NKQx~d*7lf&V@Fue>x@2N8I;4C{^57`[;ak7)26w9~j7og0L65j.4;cKz+5Uw1Tu?Rb{ngy5&_zH3|4JV<6(^DtJ:upmz9g~|iGjc42JZcJO.!Bi7Q2>=3}OZcm?,?hNGNTg[h4<H):k8A<?s]OpnE!bZ.!pe%:o:5W5hZ{n8LE1t65$MAtPB;0;>6~YB>{iKE<*s<`wWSbdkN!Gp<5m0rZ9QvkLgSgRj[I)BJg`Ul~F3_.]OP!exg#M#{OR3ELFMg[iSr+5XSZB:byvS4vVPX}txHTGrS.uO1JaC5D#[B~<)OSk8xCMy4K/5(W$lC=%Dg(.FA]T#+b{7_IqoTx84.(@EqdLy4uI#j%afM5&/F4>D5PKC4ApgXziV6Bt.Or0O^/YJV<hr<e)9,,F<rmZUEZ4%(c+s8*OYw)&=Vh+fD0WV=ETy4$C(niA2XDzdHtu]ZY"SYtHCt(53##*&1xjl9%pFM;bA|oONHiZ]N@a*qU7]O,~vKgg"7oziZR3qJjt;RwvK1kG>+t;WMG>~e.0wHsZf7eqAy^V}UjUV(7G%?Cins1.OE92iT(=3jal^^2wN!_l3QphD1j&C`^Qm]]!pJprJw>R&B>y_dKa"hF85^8w_&_.AioJgo4EnF#jDP8lD`^J@0nA:OKP@Hu0bmWyr5p*=A>H;O&,R5HG=7`&_#jtqXi4W@I@xr$>jDLbWm1}mo@Z"/F5](P#?C>]#vYM,b`9#Z9e1vB2n?1SD.1=O:7$a}n0/}Q[I%CiR5S19?j>(6/5#[$K=sC2UlFPZZN$M@.2*zV8Tz2rF(W/DlOeUS?O30E][NuS2>j+U,<)]1h7E?Z:iYc>>)~j!#65~OwzOWAu<:26pHgxC4}k;lBO*s;2|n(2tEYa6Hv&xc5g5_K.;3txSuJ"c;i!;RalW#^fETZ<,dm9j*NmtxgPmQsbSy*2]6ASZal.jFV1L?twUH4TW7"dEpygMu7)a|gYGU7M%*qRqSyrA!/}I_erqvv`O:8V[b3??K,g$MqLOuEs~RYpBk$+3)vV.cZMU1kp|OBLXaJz.NV=sc"fni7i+Ff]?z#Y{Xa`B?xz5:JCw?C1NagY|f1,,YpzD]C.z9s|xgH.Fn1Fy*S6k5(NSeq<XavVK]N|}P@;)aN29`<RfouhE3I6[&_L[Cu6jYjQa5oL6;>OLV^V}eQXPaD]r<4pvMQ:PoaGF6H^bV)|JJdNvx`6#zd{YS%3p@]6Ege]{5+@a;y/?n1aAJ`{CO7Z+:LM~cV{G26`628**`"2J>BMH.WGM3m$u)S.E4r@MSw[J{DH!rEsBkc{N%_&A2_77|xfYo;(=sS8[v;9ux7QPxl*+NQM3Vb6[Z+ZR?FgDGq95RBs&G`LGzw%]oS8f[>?:N2vZ&y.bh`?Z146cR7qoqW29o(]}1<;IAs!=r[*)Z+3r.jSh{AL(&"!K6a:8Ln?Poc?$_1npzBNHFC1Kf=w[)lHLeV7cR}n?;?LuNSAS,,gSq932``~C27Kr<JbZC+#|K~n>O:tuf49%|CK]OU]"ouLS1<D1bBJM_bTHl$]EI@HoFjb^x<5Y<CB*s#vuWs*:Xo?gzf@HU83+):]c=~@_z:m7+ye)19#nJPAPM"8b]4r6f.mYuAS"{=/`5Y<c%.^B.lX:|0]0H|>jK+Me5"fT%qcajuoD{C^OUP]xLQ05j|[263,,]Y$llR<bF+>%d$u~Sw?_]9io{ki]S3%6k}GfYy99vr94zX@dBY4&_DH_xyDkyQV.gmqdVaM]oxPScwq1:*KMUYndY|qf5NH3/4:rC%5ADb%w7=t`R%Rx7.T+BHY@o37vI<Oq>*gGosiD(B&WFZ4b~vx<TB~1U^h]M1jwtNg&kEq:#g5s6^G4XDm}P46~jsI%D8l5jZzq7:=A_&Qr2]Id%V_cmC3Nk_St%Yg4&bCn{NeXL3y):]m3j[B=Gi5(VjpBB5UZ(@iuv@B!fu5&cf.?{<<{Q6,<<+*5lvag2ufcxF{G=$=lD[02I3t#]8cE/Ok^^vkvfOkc@Fpgf9$j+=gl8r<`a{Qan]%CMclYQV(=7FU0#d|V2;]m,+@IOO9|6cRidT7A/+K]kI6z/t%H:{ad7DeV92oD4,f1o|G;]Qp{b[$b%J|2o?#*8#&jkR;?m#M)vk2VJY{P6IAE:wftVH`X~^~K$15fl3oQgN+2oVZg=Q/N)T_#ZM"[edCY${g2(O:C*xc=q!G6}$m+^,L9&A9hLun}JY!cOgw]4cvMVg]X[4m#T3(X%I5{.FBu/emGPggj>tK1]0e|ss&3/qA!@>g@q;)W|bnWdYT3]pf:Ax42W^:hE#{!:0#rNx2ary`QV$(;RM?zVU0/Y{l8=8qyB4:wgEY8q8=$]D#%C&{/[#:f]z@n"mphGbVg]Pp_xAGuZjM8ZmZ%7:g!b4il,hD!lBmG,*#ATHSq%+.KaEMe8Y7<gWT(8Aev]iw>OYz+Y%7AeJUupFH|G/Y_OV?DGwZ*t.xo,=#sv1#:d9Si)$jEryi?:&x_<a2k>nN|a{c]50C96=]J^rbbmG6T8;NG6O_a7pG(%dN^KF+M8fc@n[ztH^c93_4`z=y73A8h37?(NfYO5rRO[VTw<_{#XWd<7=ZIN&8Qajf|(C:$j2`4PuEyj[<au[o>d?fAPB;^G5wSzFTh+Wz6|;6ia^(DKYpPO0pFSG,7!c,02$(%8hdIXIUQ]xLc&so*Psv|E"3:j!v&IVDEa,TDyYMW0=llHH2}T]#;q5O5;*Yf*qqi*HEpz%ZRT:ke]ppui~7m0mk}5oceY<!u&tOfw>MdMDGsNPp*b6BVk[ZNO{y2Sc{izr0lq5R)a}Q?+ge1z[z%8l*XEaD2wF,DGK)lNmfM,#[;[8S&0VfoDy.?e<!20nqkMA+M#".zcGNDdGNUa{cxzpGV*CV?_t%(zs4&u;*#{uOXy%_SieD"2qGt0l`M<@06o}8Y_lr{pD@/jp*Vp*eIXI%r6Ru7R~b0N"f1!^%_OMx$v&IjZX2Rb^M_7MoO$T5BNpp?!5Rhs=?uocp%|NTbm]W]CnIo7^c3Nr6:uG04nb3Z`K26[b693O_>*y*.N[:muqSuv8SMrYq@7x|W[U;~+clrcjQ+*`aXO"(vVp?1l<aP`nx2SEehM#gbm@gEnQZy9JM<Q@_JRvh_pVo7w9Y<;*64~$oeQf%d[OU:,Yzd%#dxVOy#2Ro;IRu@2Bz{r7ZnF9WL|mQce1Zk>U,xu&QxzMf48VE9Ss?XLiJfie5|(_tT_np1#4JIMpu|)SE.&mb.a+6omW.NN.nGx(UH$}!"NTl2LD)12h2=GqhZWpt)[;[NP0[1tAwwSj#rHof&=lA1>zFNI!#V1]wB_AqB&B>u9.^BDfK?M3+jz^an9nGEN1MU,)w>_B#2.)v"w%Kmn_V_5}K"[T_!vh7K9{rHl=XB^PyZMxIvyUw[Dwb[z}M*+RoF3*N{Ztzj@IUwb6oPY=AUD2@f,d0D3=}r.+^3bwvIeJNn*2HolI80HYDIa(FGkseBX"F5o2cs7v.h]6`5wAh*GeC1oHpkD,y*LAM?kPTe&x81BGv[^WG^nO0[5{cpzf5TDAZ`dfY9wpLna?teV<1iV0ZY,nxiQ1c_SZ@t#Vz:g`2DbmL1w"o9@9HvmC03iB8Y{j8Hp,GT2]bk?[ZBG{cy<PXeoDcZm>4d`E4}VC2X,if{O!2jUtOe<F0VT_5)+&fBJ)TZM+F2SYXCV0zvx5SjmDNfQ?5o)KMw+dYQYjJV0s7GM^crlRP"dG*%jmJ>Zgfv]L,tHSZTCc,Y3sSM,K|D#<5_ZDhW0r:@/:ryZd*jy;d,&*+9EUowz74yc.!y2ec5SoOt0:2MNHUR8^*lPC;iMi<e2>4P`hcj!1H,GvOyVNh00},/WP7Ix<feoR]GZWY9jG,7o7+Lb^V".+uBfi+^VHxL#h(Cr26B4[&2c>V%Lqd#+H|bXh@JM4TP?F5N`nld.4:RPi0ie?YycZzS?_MMbCQDbWKYHtQ]tSwa>LbO6KK=TTg&Z)v5z>):bPVAMc%D06&41Z@0=fHBqCydNZ:)G4ktZnlvlMMvCxLz=dH(GOp+F83BjV="y^;@0syNdeS5eb&f.yrT_,&a|"M1Z;rskdUdO$24M;10l=<5l5_fp8zN]/}_mNb7Ixv!N|1fyYnQ#{I1P=7My1M[zP}"9wZo9TIBp%efHy2GJUV1lQ1XOv7T`k>2q%w7gkV)88g%`srP>Br0o42<njNL/G5VbsMJ&6T^W$79xT_&9iG7dlXMyvb*xo@^Fw7y/aaK@Olt]np!*jP6wiQN0~["o@7Y]&iO&m.9;,g*+/g+j4zSW+VO_wz%Z{0a%,:X,Q{e::OgJ0>>u~Dc7JdU,>yAiw!f7esN]?+o?E|^R@uiWSKaub/lUyC!=o75:/3Qpi]}7FdP:+ZDWB8A6[5Kd*Zbai@~ooz^cQ:T4XHs70ZFk^^P{2qcY;MelV,F&>q<dOKCNwz/xMY6ojTUTFi&i9Nce#2@tCv6`C[CMJ!W+I<iT/S*SEMGKOub%fH@?1%6k]zEIcT22r..MEZ>M6R1,4+)x]!u&Z[_4Gwf#u@n8H2n*vV:KP$q"4ddq+IQgh%"2L#8ahhV@.+l+[>&VyT/F%o9cUV*2,1hJ"dWx*?fupF;Vb|L?pu.FRX&C^K7r0_V)[C2LiupF;V4T7.^SAYakWon*4qWe]O&vdqo]Y1u@Z0MhMpFk{^90RDX:I0UP>^3ccH.ONbJ&Txdr06P_)?{dza]J*slX^OmXiG$7b3LbBlxwI@qFDf#!$DA,DD$i1N=Y!O!J"5`c?vg@#9=?0zTs6|Q>@+DIu60n=ZOKtCLYpMW*FNa!B#.r=]w+!N{/pujQr>S+b:`Nwz~b:c,B09_,~N3[?DQzj)QhZ7QIl1c}k>[+/:v0Y@jxlI@]?&vIQ0~])LU4Bm&/FNa!iwz;N.:doFm+"=*M&FJrhj(rzN"UP{B]X1r4swDzUf6`]KnHaJratX^xXr0zIyLa;5Z[BTpbd.Ak3h=+j;gb)4iO{y8UM,`c*t1)qmcwH#v+02MTGUCV0zXHaVDaINP?co6YawMYMaYz5u*Nxs+V5J<Ew8=?<IaRVi1ZEzvZvOPoCwA8_c[z:u"w[5.MeFX6cYMI{ZYnM6.YvPoHw]gz~7LNNM~k4q;MuUoc>dCdPhC8L`sSwbH!`GYW)Fx+(zMfiJ>ZOPJ>2HU`uZ6|ZE>|(e41@wYaAS:rtyAkM%7KnqwXA;CVj88LA7ij$MIeQ0]1wY^V5oKJaEL.)ga#8s8fqLp[BByJacbzqmAqB!>McXkv6L$+(wFf$?zzD]ae8L3+}:uL`W`Zo{$38IOboQ:t!?Gv:J52[l=]:@?g7Jd:Y8`_ni#2lJ3"/Wg.clznXx%c[SGkL!Ec#2dOHa4ZXIRP.yOMvaNT}l(d36C8$2os?MZM8Z$xGi4>Ak2|vyx*wu`AkX"BWcnfWf1>H#l0sHx<!CNEZ`dJ"@kLW:y*^PptI37ob,YnJj1|Paf94>`l|"<fjXCvd/h*K9IxKR"oBvX7"W2>VXk>uLq:W!YXku<Os!?(.*c#?(e!?(f!?(.h&t!i&t6(nBjm3S*29yuo?5wLDlzZ@kl%II7|&ZKcge9gm8"7D#}{R51/f3Ec#47ZVY&w!g,ork1j_Ct4CS+rHra{7de&uS6t,G:O7%Z_8I4jiYc7#U<Oy%jll%L,xY,?Fpads6Awj37dh;Ob7|I}"t5NrNS/sM;R[wu/UT,Zg54R2Y?)Y8/5Okrd!d8eed>5/I/LSXU9cc,%+zw6Xux[]{b2c2_PGtSnz)R1u=1FBb4F4+~+VChl<6r._IdN(@j;Cb2Z4R3XqwMq8n*ony;BszaRtWkMJ4(^mSa+;j;%FYvm9vpm919)C2=VJ<!V%7e3W3ZZ@Z{LaL875bq7P@3SQn)K8+}6rXBGg~PyUChlx7og(0}DbdgJx4SsA8W_efO6V8_WJ2a@ES5HOfeR9Lz=YXqc29N<#Z],M8GPwSA}FU^>c:)4elq+kEaN5z&5FDehx1fFCJU0!WV6hY7TmbN>fkXu4Lv**0tV[nsM*}Y2L#evb}:|^Ju^g`6{*vXF:[u2}ee:YLkt%Q/vvt~9u8nLeCj!alVNN"sY41Z;UUkE.){Fi#y:"iODbS>H2kPTK7P=sJ;l|.$EvWY4+8=Yk;s5!WNy(LB~%)O~{4#F(c|gvL}N+{S`G=HqX7{14(NYedVtp^)/}:OsZC(i>2YE^y/I{0.18S!!5FPN@!>S?fw6*nIn{e:|$y+_k8}0|9Go%UD]E:LbZpIR=Q&>E1bc)5v/_gC28U6b=}2iO*F#p9c318F4j5m^$UU9%0NPHyHZ81:BX2y]T%WBh7.pufzpB&ibK]L2*2zK<6z/"J.YKBT:]<CS{wyyxM<,!uye"H={DiUzzJ_X}<h|@YYva_P8MnAEkmTvTT[.Y:vhmr;Y&PB<36~3XeUFfY%chuh!,U*{M$Y~dbQdeR?VH5EqkQ&5I5Nkh`TC>OkD2.fPAs.R92,_ojM.~Rh_9ve?_]2lm.`,A)CJNiNxk!_j.IW6N1lV6nQoMH!w/72>08Zuf*i*HZm~222aFdMfH2RzDl0]mH_7F(tL37Rry&dK4|gS5+<=[r}1(74p3q3_JNF,D/!elNh0VXCSSG0IAAz$AAuI7nyi,uTS]%td@QouXpm03P4P7nEKdEc*eO=i{C[QpB.I|)~RGXCt$TI%J1y}.Ons,iCJ.=$u+;WB2pd{t:`IC>XVPzB&NLn~st.F(]p{s2"_TtM<0D1Y1jlnbi9"&2[_|XcpIpdr)5AR$|Z[holZ?K99F$W_f3:[d#d&){=]C7$/10^]j#kgBimOU%X>(J`=b*:L~G:wQuyY}m}*d1k+pidnl<4H5,Ug1adku4D&>Oyp!r)2Og}F2aQ!qQPIDsBB8;3hWrR$sZFaS6ia_I9Zqc=R>)9`|m8Fu+e,Z;]dxm<?;4vG%w5X~75Q]OXJsZ5+&9uO~X+MYBE3[g.[4;>[+>{Hok(r`KGe"V!</S#G]y0QU<F^:YYmVqf8(GLx%t6h:t_C$+"Q*vO:I<SBK#E]9p^"``Pb9B&MNE0{+%bzX=X;g0TiD_??g}~]x)+~*mnxB`&OVN^D|;#^1?w(y{tshQqwT{FZ8(4</t1`aU.w7}Is"`*P)DHFdx_3trZ<I{2#noOCO[qB>qs##9oL5K2Q]YG:Q@.66?k0>v=9d;mX,F@JRo2Q]YSQ?Qy(Mf/M_kJan)Wi5+~K{JJ)]Y"o$nHh)X@}*qNM9&@FI+Z4sUHzk!QBZxtgdxYI6ZUo"gxJoMgFEhnGrFLxb^mMCPRD9]dqo*TIU#IBVvV|l}^mi[.5"[m0FQT+X3^/kn)u0.f[O,Z;"F;^=4Ht:8nh|eU:?uJ4A~%i6f;&6Jh9w.B*K~!C}CZcl8x0]uG0K!9POB*v%u6B=$17R_?rKEjf"ieC)QRt1c(~jcAZ#kT=eqe4otatG^p*%Xk3dt]es.u9:[`)!*?[]h>lCa!y}{K^uKe4C(foGY9IU!1%"nYO:dt#Wy<BsrQ;pN,>+C|$P;@$$to#w}0P:+aEMTLPrj;YV0ZAZd6m74`F2mGsVR/wZye(J;+myHrMY*`vkQ]?_VNDO1v$a`$vP4pb2NuAIo<wZ63p^3{J:}J"S=2,K|t]Td<A`8eU$T0K`JhSyzvel`WMna"814K?uN*PFH5i)+?/U&"Z8P;T}3N?Y1&3S0p:NtL~}Dn[%4f}Rxzl%QqEL?x}:BG+_T=o{.c}f<YQr6/:V](?D}cnY,~:z?7kpF.y%2Vt&#<TnGg8#CPF./U)uQoM489G8&2f)x6],OF&?j!Pz]FM#)__W:hib)%42)J+IUvimEi~XaNc)>&k#lNQHhv!;$C$sLR$qh6s>zw1j%c%OLpNNWU:_eYa"[0*?{6JjUePYTId&I1`$qps`O5#C]weHbeI~WPk1BW!BD3Zb*a8rPME@)R3y3knW.$6ene_uwX{4|$%./6Y("d*[FOPEV%sdK{H$y;W8L.@nqg1j}oFZDa^fE5)RI>"dZ:?yd*@#3gtoVNoihgM%9EO=^!*aQ_(40A]%R5]W%q_mqE_xX0:}1m>Ak}K0z`v+Fh/*_s:7yB#9^3Ss%H=9}=YX@VDlzYrnifZEdw;tTXscuV&v|`F+P_MM`n5?>#KNg./k}NqIxA)b6CS}+TKeN3#.mZd|wrGU]f`IfH)Jvy$<Dh+a8":JV(Eg@xZqD7M%U7HmM4^q4XNZICCU<1!D1TL)?a;B+_?oG5hr!D]QKF)my<Re!w98#QjOeKP^/L{OYHv_1~Qy@&VB*[?_}L!@jPR*}~m6yP0H`gyCj/9n[a8oUq?k0h0:r4tPqvh?=g*NF|i!?l,M:ei$r80vS5rV+5;zu"7Q)42d92<!>B)kL#!of+(S^V?FJ91U@y(yMB!c)dZ5H<P6XC>y&a+M2~u(10kC25~G4wBf?775YR5s9>|(*ov8Yh5A)G]PYj~y&[|t3U97pX{>%~yX$fA8pj2nN8GLdJk^2u1UrV<<!:50wfT(hUr&j&?l<sjsG=s=M#f:O$fP/DpWGcoE8mc!CFu=P?U>|EBVCdwX]6e]b"ut9uT^hWSoT#q^n!{t@65i4EP^<f)i~6#1+|97}e>u^J2%>#kA;Q.v(Zr>_?ktw7.UI[_YcY4Y:bq^qBPtcN/<|"h5PsdpVRzQMSYY_895,HOawIv3%ef^Ll2o0IJgq~I*U=/.M6kq.?MdasibqTzCZdX&+cSjOvKou:6FNGG;^3KW/HrCS(3z<To.VJ@]AVeYC>?44*$K}~4z)`Xw!mL()|4^<EgiW/2k$#t|`l2SP@r^RryTJFTRwcW&8x5`=#3tAj||Jx2f|{"D/lw2ZtxrKNKl;aAyYzv;4hj2"M{*[x#2t+p[uKPZkb89Y*C1GzWqKqjXHwp<!$)Sc^6J&KZg$X>wU4q3yxoEeo!,7MdSP/1Y*_,JMt`zcsofcXksv#NSJx}ZhDp)kYc_Pj=f%tHk"N;t.`dL?4bT=<xe|0K.0m92w+2HN/u&pze*ILGES&VO;d?A@^oH[;Fi*}pZzY@pWKm[13_yn{>A44K*~r|LDHgD4@C4qq@)U+>S8PtN(7MMF/}<_H!Kvqh$ox8b)6MZ~Z;4n7H1TBS,LBq1?#+&UYDeCEvw.iuleoOhwFu2i6n|YRf$yx1tX(h@k~s^:*[:|V@JgrBQLa]X,?F]n%|v2ZQc~ZWIq%S7E*dZI5jl"&6da<rS%]:_{0W}4MO*}E!i6L5s8?oB_+aM<uu4i5"%O`iZIxrCjqb~sj^<CE5_6W3#<rWAy"^M,E%a|ECk9Gs$<;k>:}{q*[n~DorHZs@!C+R!m3Kphn_pWpBSw"7fms;`v%5`}Y0XmQ;lky2oc3uTWl:A~a{EHJHF64ml$)Mt%OuFYv]XkPPg4!{L2+t,P";6EZ~<6N..iJAy,)?r;R/]gy$;n3_u2Jmb?G:bFU:KfKW(6mMDEvD}dF/?$F3nS89G<f*et8$L(`J+;&R#7!gUT,R$TqQn]`Z9z/[?UbBX1%3XUt}*{/?#QzQ}K]kUbjBjh=nWBd{i*]m!+QVGx4V9/EvKg[N!@*$pJAM:7dE6vnj6}FWV7S8ScKqEgYCJi:jc1nq&cIr!4:3.@mC[mrEV$Uc5+Y{WQk.[uKJ9y0&G>xZ_C_7ZhRRIo?`7yPSB^"kT|6~]@`/;w7j^93R#4utHQR$fEJ<hJX:_CXR,~kzS8S@QV(B(oz]NS)NIYA)"a*7_7>)8sWtc3SK4dI#Fu}NHp|F{=Haq?UUiJaZ&[YsGn9JmjZ=B8p;AoQI)NZ#YobDfRaeJ_wuFfMp2;l)&bEkFXnvB9c/]sD=b:vzW|W!&6KO^8n3tUoM[f2>OnrVV`#dq7*"hP,T#|NH|R&1K_ow[E8f`)@:S"X^T=rZU.O^^f&C};J|{Xju*vxgMK!OC80v>hv8I6FS=DbeZ6f*E"4818p#;hF^}9}G(P`HrSCn^Pu!/uaejKG;^*^XOx"vW2O*bag?9>RuF8#T`cFABY,*V?.?QOe67;9ODx$IBg;2UKgqJXmu03Wl@B%#sgR8@j$Tn+5sGu&S`N;kOqe8S*x8b1*1x@>b0vPt7yh>T)QA1G_"Qk,Oci/SRk/WNKlvXgpm^LGD3R>F+P?bD^=Y4m~e1ao/F;v%1.5k=dX@`D;[&qGJOg=/=dR&+#wfknN!3ldwXxoL^6nnN[T%#L~{xGIHV"dlDU~&,<+AO<=/Rx`X3s+LvdQ.)ZYrwoFmIcg3kohL1+XHDm7d0!2?j`76A[M)0lm3u(!UqaJ0XfoW_,4je]&ufZIW>Vl)]2Q#Y>aOrZehg0);J;<C%4bh|w]@Ab98&Uhh>|KHF:?,M7q`*T3+Pdb?KbRX.c~@)2=YY5;Pj/Kbtkzd)C{jjA}p>/]<Zt=ACc>+]rGP+}$k(aRmhS,>,BJY5yFWLO*iO%PVZx!hUezDZ?9btLP~fgRi<l;B.kTt9P~V(pX`AZ:=Y4V$bf>DAz0<`F_B`B3ZjSiMK3QMDDyI1],XTOoyQ>4bh[sM+z67:4V5k?vX4ceo2K_B5HaR#fA}{EOz{}w][ogQZ!,WAaC,ziq3n/Khtwb,k)pOF2B|_|gx:C$xmMZAn?^H&7HLle7D=Tk)wT;z"vUD*FGd{e{jh98TnDh8n#lXOK:UZYO1Oogc`+SdG&51k[Yzz@tjGZ_4,r,fPi^M6jt#*^bZX~~BrO>y/U4iQP($,+ytv^QE?Kah"q>5ORDQehFPmV!EDv0u#ZEki/nd30pU3Qg}g)pG:$MZy:miMKNpTQKL&Nh/FRI#/47U<w4pvNWAKoAr,LW5OMi!e4[C<RFMpa`kAYn<`.FhU6uOC;u{h6;ZKMf^W_,A8,R(8)91@AO6t;S6~/1trm0sP[%=7XALe~KvJe_4..v{*ba)2QPJ9(r*DZK;;4kIQWjF|OH}meu?xz8vR~6E^j*I=Bn/^oY9uz,2pn0VT3oGCH,UI5~N^obc%vyE33uY@fsr=T3n97bF"=$Z;AXgMud)z}R|[3H(!(m,Y08AX60zmm^}Y/XKl9SFZr6,k4JvmY,Wo8=j5RHe~RE.0c?U`^!2(jK;weK|nZVB>Dy5hxt^=?heFRp3^kAG|t~N)SFQHmb:!rMbp>b@G{RhfR?:x;6IWmOKh><W(+NR=Gs[s>ZKG5fZY/Uj:^^(=Z`u?(J.sYj+OcpMJBD*MLfIOhEY%qy0~BTr!~jj~)WWfItUBgA[UM{93QveUE=mK=W/+8U,rCnz>ORbN!CgmHqsxPA6)@XTq@QdjS:ET_vIt.WaVoE2R3vQ+@k,0sc[_G/k<mZo<W~RY/}|c$CbO?nN/x7b8iGCLQ3c(Ja,f!`j1H)zSw#(]]uoMg9Ns"h/!dZOKb{%XJOd2,;NyBj{0c"O&|+T;x1zn!d)j:g#yn7w:/fs9cDaS&}1fw0+3i!y}"EhYv}5QU&F!Cit@W.c_E)F47nhf$Wdc:0Q9{6{P!D.Vt|y~i29ta?^e|ne]ZD>Wt#glCxePVTh;;&lj}7+qqhlT83#@+x9~h5{|LPjZnvs*I)$)^&H;I&S#T4;gfx)6YhC6#(t/w!h5O}:6!gSm@QFzPI!4:K@|PhVOC,QA[$mNl,Z~z,G*qmn;ymu$Cmfn;<(:*_DIi4;GA+"l8]"0hop}]"mPPHig)eK;Qc1Aut*_Et&!<#O?SUey/5;2(`$#X`<FvCxXgC)UQ)1;@LH{EP4{E!@S+BzIK5:Pv{Rr0NWg+q~8dIlhhxDgPGUKe/h[~@A6iu49Yu{5?EijcJM*uNBvw}eQ__41w1re}T#oC<Xmdw$0_Ac<grYBCvu0GZq@}+_$FKWS{5"nM>7.e|URwEwv8Om3m7IOAei3aea"OFX8i$$K9`L9d7xI5[jK$i>Aca@@6C~:jW<_*Ko/XW+uRnFE0B^H.?,;[}`[umU+&4c2G>d<qOKE5xax(dr}j}n%</M_~hcdSMRGUbr<v07de#NB^|kUM`.0piY1,P/,;_O}bLT&F@a/Miq&i{&T8a7x^`M2[CPz}Aeuhm;vu#NR0@iT89?[8Luk3hIM8+Ku&Dz*qe)sRw,^TIc_ym+5zDP!@,Qb9pH6JtwT`?2Z3S26;K?m:.oCeC!tPHB1QP8oy]6r|@$L$O[G/{>[~J$r=^V*g&/Ys>J"+u9)qe$A~*w=EI0#l?H9Ixl5hQNEY!j8xQsKi@ajsbe{S5NP1OkD"#gRnr$XKO7>7/$GX*E<eh)cAhjL7$um`s}SB3o!e_pGlm]0z^H:CaIBp)nT:9$y:@k=zP:oG^eec?Ch@tIgXYi/,3tyfzFnoSfJ;Pd>jvmCo0;k#j0pW]X5yxePSy$6wnjgciwUrUE%[nD1.1%VB$w%BYi|GI:VOju#+Ge7=E<n##fHNC1/BqU_PU[12+Z}IT=jHao|{o*}?QP1Y&ck]gW8[I]IAgUM[}MWaY(%A0@9@or99O.$1++1k<mx[bYWpN*2@K#CN^OY:7F`0MxhE?uXh^@$54+}Z90+o:$&<E?K&d=S|*C>NKR;fGa?5KJ!2H$"DHv/<d+w@iNU=MD?kj^sVanYD]x]cT;b1:T2Pc13"fcd#r1tgv7C)?D6h:`%,0Zd^QlZ|C,j+iG7T}SHML"~tq+,iaWQfzn/TttvZkGo#&wjL0MpSX;"q/$+K94Ew|_vP(7RIgfrDsJ(q,1e+9M5yMk/jv{*VMKN"3=jADB+x[i.=zR[*;:hT7C<1/Gkq><SQ[{ii!jdZ*~(rio!YtzQ%sW(Mbxr.Gp((h(z;Vp#m[I"ZZ_0fiC){ID@reLA/~eKT.F.b1Kcn<m^f$u9#$wP):5tyxxJM%*bRao~Eb#NPD*Z),"{1QM6];VDarKae/^DH!$cVn8Qm0$_%#D~K%tw|}Z@f;K<p"x_|Ko^@/~ABSCE*zGdUn$~}HyI9v<x1PCb4m/V62iV[+&:e*#}++Td>KECkIZ(B:JoXj~~W5!%#wZgv`?;FxLnc$x;+ho$][(s8m);X?I<SIBjC/6@r5}HP%D}cGsJis1]jv+{lH7U=oW6J%(M)J3nX5LI@VU:Uknf>";kb&+/G(0!<cH.2HD?u&$#UXvFG?v+]3AwFoF>p+Iaz`#6gL`<#L?=Uw3foN0rz^*FHkcW|P"4w,@f/n=jXb}f"Q7zAE3e90ca9nv0cu#oMfhzkY)g&ni.E>?vGk<j%TfjOZB7Wf+u(ny]NJlUlj^VIJGHVt!=P<5keg#bgW6w8{kJv:^7qBl`[A:(RNSY}Sj2"r2{R/OjwK(^RX1Nf*r3s?Zv:49NLY.Xvwo0x)gpjR%1f$NfF0SB.uH=k4d?demFp.Qvb_iguU1(Yq?1p4KqK^JJnN"Ay)>GNC=PCb:0{n{1aE)ma}r:4;c9e"L]kpd_c9WM`f_<Gef$NJE07C+trs%N#(f&h#e[g[VOEgytR+hl;@z<`nAHb@{**Eq|Ix[:?KSN#!E86MWc.&uV1Nrx3?Fzw|2L,/IjvmBgehK<vQ_}&3P,2~Tx1pC[7!Vqu0B`^L|;slxQ?&VD:.9f.}fF:HIC`eC4G41h*7!2m:_cFM3j:bX|z*FP*^XL1:/hF4,|<:eVaY*1/jyBL]De|zQnTneovDPrGnk4p<p*p~E9}Z!r{/l<{0h+T+&VfOo$De9<TxZ4zb7a>{X<(uDGMW6tx]n`0g[<wsISp/or^=y.dHG?W]dQSY_nO,h=>$(Asu?lz1EPz)$0n&3JiA)_yegku>4*PBf<x8M~::D6*BW68j&oS?&u2YH:>6+1MA(*_{YI3uoMLM;R{o/LBU%jce>gGav%=)UC>*bi/L|DueU!fu:Z9u&qYh=S0zZY4!/eOO&k)qFd&_Cy>Q]Yo?:3F0/tIqDap;cb$$!TTk33B%#:l{Q>!~equ#_z{p}VC9yJ:O8jRo<op}/}V@jRB)bD(LyNIu/IFd<vK?SGReR%!?MXxvj9/d&nZt_UsIesvVb~Y*lG;:fm*w(.r5n0~Z!YDdihzW,BL<GGlX/_I1X[F!KYP"uO__dh$ZUKf5%t,E,;0YH.gYq=MfH>_<aj{jGn@gHXy"oU07oO%$}!aRg{jU3v8uz&hk]wy:q1T!g;q"K2{XB06Bq_JS$?qUHB|Qg&aA>BemK?~V[sHb@7S7ja8w(#EdF{0Ooh}:2i/Wu#,0@A0kTJ,+]]P]R9Jks6Uxiw;1g`l#i+`]vZ49>Ps_o%KccX!.V|uS!P.UC=)5;8qoEESTUjJ%nltYo]RZ;:hQBVyKUwAKL~&}2m?&i`u/xvZCrB9OEHsdh^LWc/8jo]x$V<d847WlGda&%y_iS!l[Z%daq(?NCy*]d!aUr.Extr9.wq#hfJ~?aR?;l7[wAb]jt8&FCxf@QK97Zv_`.4t8,s@k60+s%YgZ^okzq/[P%H}xZBL;S6QC7)d9b"83a;dio+LxTr`9Umd%C_/U8:4%6c*OsMS;Y7o32)yY~FvkM;jfT(.UJ(Vb/HRN)sFnL*a(%CV4_M+6&Oq43_#+;3kq,G9/:Gd8@Tz1H[hCM]j6czT{u:k3lExaBG"|mKn,m9=+NBgkF+KJk&H464of2*#@=fL<*j!S9eO#2mU"v,V.3ALO:I.>qOY+c=Y$ORfLkI>+*U}l";2x>B.7B:]{OiT`9a&aBT|Djd4#q?([[U>]j;mbRurZKkB``I;n{X;!xD3r3LCSU9]B%U^/RbG9Ls9o$?wpq~HauoW1{m&#Z`Wf4LpJ<+AZ=9F%JA%bwYFt,Ky[O:MY4aBz{n2G}<:Ey&{eLu4,U9]7<V!z^X4/)@6PH$Qe7}yF1pB]/kV)aM+WB]k]RP|&TT+0C][9tqUmEl4I^U^czvS/=*)4ZgC(/+xr].+us^zn,b;H[rIm4Z_cm}H"Y`B14nD!)wxm;d4v[,Bz)UW%Bn}>{v8f(dJ4D&Gp`GsA:BOr1Ls:n=[u%"c/gviO4b;:ql*.=lkH<6ydo}6.ih?msQLJ4lC(#AHGsZ`OK={eKvDr@@w7+*wKuUb38g^?`Ng"$Zn11K8/ht5}?0.c<$gP:)eS03{rza$0NFRRe3I$2Szy5s4]c9m<Nc)r^3U0cZ"f:);Pw8cO|),[LGh;jZ~$wxO@HvIF*kH@JH*&E=%{z2a?4)`4o+ez[d?`{r1ZP"y[I;*pjP3/<[wa)a3B<l_2;*ep4qIfWYba+^qv/ST<^._lgvj|y3v"Tb25S]]]46LN9%V]f5:cQ=1G~)2@UCwXCa9yU(Y61nVnTVicLJ^Zf,ruN|}3[|z9`"b|HxZg%qEa}}gKK&Q_yJdA2VhgG~y,Aoy`i`j}NZ7ar1mlJt{H6b33]g7Q@X@?TtmwYw2yMzrlBv|YLL&(4Wxv^:Sl9d}@xIOFrbWioZh&>Y#k&*=,cg*hT`]|_(NaG?eC/+<uyx_).CKgw6=F}]V89l5sF:]$5<mQLUmdZHO;),jH!/l?>aoX{.}f#NvXQkDHZtSz)|}.x@4npQ]YM9%E~549yd}Hr0#ZD6iWJ(:fTOUwSqsDW<3+9pizeZ3wnoBiTVxh]~eSC*hg=}9o"YW(cR7U/*6_GZHOyWY?vFAm{LHCF+YhvV5OF"sLI~]M,Ia=Ct]+plvjWC9q7o3"ZXw<)Q@%XjF}i1l_UAHshCmxRl/7c5uk?{+jL%QxgFN))7<O&Y~GwZ~naas[V^AY$^Vvdhm@hFe}ZLd0?1@4ozN0B!W$ZDiSf9(GIqCxvQ`LtfS*{ZjNiW"&9,.1{R{vY!Gk"|%epb;#@Gf%uQW7JyoTvhrP.ag*+4&y%S<?^_nW0Fb.?W@j6eZ>dWdd=C`:$pWGns?E}~!n{8PTB1R|MNw^fwWF6%v_M<y.1;;EAT`Xxr*|7nw3^{[w"{i^u:2o~kikHY`HyWu2O@hsmX5G@TU7_^v[Hg}8r.{FA>?q`Qi7JN*/IoH,$#mtCK+yD/5)Y"/7~U[M(DgzqNy|0gGc:S&"L&yJ}_Z*456_s4#U<^K@B#^t&snXe=8:JUzfY%}I8d6dd;/X,alx(.5S:D.,lAkM@3It8SmYU<su"T0h7Wre8=S0:lP*D{T=CertQFy(]8XOOAbv^Gouk1K/T:;%e|Vo&hdn[xp(XX$!F_(Y|WxJP;Brhu+,zR^{wOq3?[Y((LRgvL)$<9%:DRM,J$Vp!u|i47"yz"$fp~9T|K.N!|o)*J%$_4;_#CvurIzuk;<H,;*h*1cQGfxU{La/J]2A#(g@K[#IRyRc<)CQZyHE2_fV={:DO$,@K[!=gsx9jP(CKtB`vhaRx>MVKED&:?3dwauZs48wF95b[$<<d[X,V+qz,^OwbDPAd:nO(GIq;8D6w4@,8{NS*{|Qap5V[1+7ob7Q9jz5c3{`t6nbFapAI@A+2,1Yd(dc%(^:+rNDi3;3w4~UBBLB3D@A}R.djzDE$03(B]IMsJ*2TE,Afw9lq[^Jg]WDy~L[WNl81=cWaiV8GyMbW_0N};yjyjXq%K_>yNsm97,A6c`K2ww!@0yjt~r_Dz+J*`k2K(_,izNQppB%TVNC{qLL`gYNL9CMgo0S)N:fI:Z^OD_7y~(V=2$tTWYhBh*PN1Ou4HQ?lL$r[,<AMn"3o=DPE1i+iLrjFAs_fq&)V8:|$W_[sM[?zkC+t~L_PRA:,jvIlvXsGnm&qcpFCxT<A{cQBnu"ts.N1nzTTE!MkXFYy8BCYKt@.fMb!9?jP_WTTI#<dH5liu^6wiRm.B<ri4$BI7h$XmGTX<b}sza+7:%mo/#$n%6Wqq$H0m=b$I,$JH2E+hCE^qGtF~fvg0zc+jNDJmKqH+x@:YisB=kgn?wO[4GhTk!<pa?T<:g}rFS$mh4DA4a1B^@,Q`4E*Q7L7D|OUpS*:xvsS`K(ML.]6*hMf4{:Z1HPL|;k&n?$.?cOCbh|>B2.OCVAvImGDcE;iUL<35AQ.cU$E{&_hWWjEs10)SDo/vw_<UDATv`MBVp=HY=O{~t<.X]<CUm$/q=?Hj&4)R=FnN3KQKkuf&}#wUOHMtBv#geFPucq_i&8E(]f%M5G>]pEJ,w`xPShFZvQ0a"UaZD#12upXXat>vRHE4U]PV|"4KXi_>.?untde(](t@N7[T/5Z^~uz7;K&tl/Q@;IUq;|>iuCB9/|OE@e$Gsf~S^x8n,p]c,lqb^I;J5"V6::#%HU/8K3|~l2wOZ!2wI1&q]o;<+b/!B#Y=qL/3!$de{}P7|>au24a7i5+R$q9BdM>qj(Ro42QuftmQI}$ybLN3wkSbLtFnu,;%?_SN`"]/uQR^x4m|S[zez?zmL_z@roAB:bYT6IN3iC"vJyDP`9]E*{w?,fhgPwNM,@c0YvB^%yp+77Lex$}""%wEv8zBi3waa/WB.>nIMC+6Y9N1e|]ZB4KX%$4]1G&tBI[vCvO38y.jpo&6t)u^B)!Y$Zne`JRWZ]@@}cURG[4/$gLm_<=WQbVzDhl3No5/Rw&F_6w#HUPP5%H8XOM9j8XT5waaouHWO>~Q3#3EBTB&@5kk9XaS#>sZLE}C0p0O:Y0H6PBZ~#a3[&f$M?99A6h7VL]]qyN]Nt?"|~3X2A!>JoQ],.QYXwg?oyhgD>(alztxY1I~lt2YsU,2F:hmnD,Z%p`1I?FC+)B42#bE!FQ1)$xKBnxEWYV6%[h7NyDh=HORw"e9]/<!rE$8YgnIOEL*)hU`&|]c2V^19Rsi{,4Z+M/#YVh6(9ibTeoi:U%<,*h,+*@Ik8LA#Ct+NgERg%yQ}St]c]NIl@$ia0O<Xi213k.Ws[bJ`e&TAYeC0D|6DJ)LK;e]P6*GdeRBb.y"mqm1HD677m$UGYBhcr+1c;mJ=am+wv+j=K:MS:VxW3c:o@jLa(6k"XhC=oJBm7af3]G2!,s<*`wILCi6E:<kGQCF$)8IQj0WLg]>v(d7DZIW7f1k$r^#i22hRX3;zG:;zi8bb!)NC,P*/x5VwC=y5n[_8p?]8GzIDN?<(aFf><,Ps*MrMB[eb$T(!Z1L7~E"(K6/F.+goKT=B,{VX3S3Y8/}JJ=+X,h|eDi!.yiM{DL8Ud"%<fQl|X0>j7}05[?lbI%`BoJ8#X^O`#?|L#>m:S^qYDw|s=FCG0BNrcAVsZYt%m!z<H]mb5r:)N1c^z`Ur7E8%g2GY{@e&W~`)bi$Bl1,5RW6>0XY2).{1vF/)t`@&x^8vAI"wBl.2ss~"uMaZV^2xya2`8q>]A^(MJu?Re[IDRsM]Pq)WuL{e,>903x$NnUz8n>@!tOBXArT%(8_>]g2$c0v6mX#Ze!kq}`+pI[Q&w+G*t[K9I%3M~.nNtsKvl4$FTNiGj~ul{L:JJIh)bUX0cM3SY7L^q@>Gp+B_CsQNHW`YO_&3GeKDU(wU#euUX5f]"j)expTDP&.;?rZ@p!;u1o)Zd45j7O.m"tU?{/cm~nX4!&au"88dH{08xzD]7b4.&${qF;P>XOew*kqO1U&xyb!9mFzO1Qh/Lw5.>;r`U&rJ(wBH=x3YQCqUKuIL+H&=Uh%$.wk{>bBTP{8kgG1S"Ez8i4w&8E~RG5)~UHY9bAx9CRW~%Ybviw^H_?N1i?OFG@{F%0XG/]h*PZyUB=Si=uVF%Y2Y[fHCr0+h4Nmia|=:Uf~M{|=YdN(zoNq:Uv+GHV`)#jqZOIn;s/iRV5A1A!viiV9(JN2oRXuX0uDa"(lrF[M63_@/5=mEkt?U@z5<lnr90^khn/aKFfKI62F,sKVMP]cW!t27)^uns1"*`0i3L#f7Ff(6|ZXR=D(m/)/V6)SFSK?xx15Bsm7L>tSh04vxblX2TRT`IZ#*pJ,]JQNlH[f<?^_0rj/`Ri:n#D`#%11U=M:>Ze((GxX,S5~^/dvTM#ib2WOYIxKG]N1TROIORUVUI$J^]/wg#!>gVPYW}x8%uPIe[(^>mRc8o_j)a2ExjOf/,ZTis4~.ClJ0}K+Z2@*T{,B|y}X1(~j29jqz!R;8%r(^`,~If1X!Rk=zFfhO&YjcdGQen;?ZBD!v`7B*_cB`LprH*[6`%5=u_~//MTtDk9g@VHQq4/$H=D%i#)MnkJ]@c:GT3iKJ*PIWk^(FuZ%rjO?y*{<,:GXRk+/#A.L][(/fwM+JROB|D<.XMOYozuWtqvaX4]x2/5YuVNa*(d*f(r6*(g>mF(,s[VTT5xcAZ[/`CMV.Y_<ybyn1{Nm&WvZ$wt7J1`oQ#q2`}O1MR{.qsTgfIq<yivSf{Tjyue;0!S;q1{{lT2!4mstC"$a{p|g]|yEHLulluM=He{OGzj:[IHBF!XvY.WRqe=7cqj(o<J|z6e3p&0[{p|{}vc!c3m<TG6un3MCrpM>#U"i:%:SWLD(b}``&d*t1~4uNc?f+lw2fw`S{6vCQh5"_/ai+Pm|Fqcm^JEJ+<hLx<W~KAP!W,T796/<(&wD/fzeG|O3=}DD;d!z(XChmPh5RNTGdrQl$6vW5,2B"hp0c%@<Rm`s?_dOoi$:ED_9s`:2C`^Udgt7C_JNm1w%3[Q6T]Qo$wtA[{Wh]iHWh}@p%XJQuaG^X7e~]5O,twJAXV2u.z]hB`gYBr2.D5/_+vf#wL(Zef0$&!T%G5B/;!=2n,@_L"));7dIV&SMz;Pn49okg]>c@9[b>$P4cPp7rK=,2T64u3C*Zs"xWy"u,2d2;?/G`cZ!E2O|G&E?^8d_suN*?WF$Rjya;Qa7+RYRq8}^hF0KaNTM8u5:WLXx#CvkDh]EG~jA%QT,r=qyV*:|44.TC`qqoDPMu>mUksyyr;t8E;=L,Tvi*Cer~,5S0Ln[y/i>L@:Q[Ifk278HxHhovtjI$MHpbn0l0;e2d+8#NOJ/BNejZme|rmly&SOsd9%*+)d^g{K/~%!rdABm=ZEg>9}}vv5,5m!^"W8FRLRp4Ad7{{wA,.5O*PBqKzHF$_U13KQpShv^6B#e19jnW1yOSV0yG8S;([G2CT$9Wv^^5My,+%eZ25#$skFv2U&wyxFTYyPw;IaYeyXmkM;?oYMTy)&/xXpqS`me.i?A4.aYgP_e@p5e.|tkF^@{x0gH}81Xhux17fmUP!RE9)/vHIjBtkD2Z~naZy#jOXU4I3ewVcRheLrf~`~n2hx!/aJgXQlgvBbsGRAtm>/XFH2jU?$:/i?6O+O"5&!>&bLrdW>.KFCfrf,+T5{JU"A*2E0vOjTXQKdu{74}Xri?0_~K6q_"g5>6MNdN~K8=YJ{B1_p=IQNy/DyOAm6DBj)i7m62U6a7XAKsI/lS&)KSo{z)c=8Wa>N15(>pU[}L?IAwC<~8.(fU6nLD{ynCyF#G)fwxl]n_EMm5E}/q%U2Au^}p>"q]Z=V|1HP)@=>Fj^#O$7eF@iAZ4FuihmRZS>tmH,K"&"Top;]6v`*:440=r2{M&;b+:gNP.Qdh6P2e4_HCW|{vPx*B@lQ6QQ`Ec+^EK5Q,}P<#fl%P<lukTG7G=&<<g0Gz+~3E2Ic19$$7a]9B3FdlGC/GmL#9wd7kMx5R6JL~+osae!Y,WAz2NnsiZ!<3?{ObCy")Jc!^>ccHp_PdG/(8U&>,Y.^W%_`[T5#sc5as!>;/Nv:`v(5LR@!RZ"|/,ooUhd(H$6>T5f/#k5_U=&Oda0Grl~1g.iS:ojg"CuZ=+rcJ;8rEWqR_Wx4SLk~c7"FB>k*$8cy9bL)]T!>?Gt[$Rkbp0xL@g`Q`pLa1h@`:nYJCTs8GKo~aNm_5=e|&1_Pgq*tgO/rzLR]/#T[Z)l4O$_h%E]:,pscBF3kTUUp7L[aED==5SUl$*Ox[o*pD`ue9[p)>s,4N+HSNFSr&/EBnDwIXuZ8)o7;>Qu*&xKG@QK$Xjrq0.Ak0!%DiX~3PIdyfj[2jkid_aB/Me8#C&j{.<vjVF(^|,HTS1ayv0#xKqRLq0%|zmBrZ~r$"bN~cN5L*T7{zu2mE?$2nr<xN$4`v3F5;9b4e]Q}Tn[2VUSH0FOlE2"!?^uf!l*n:&j]uWl;pOhL&:RlF`%mm4u/pPI<:*DOHrVSsx6I^f=d#KACO~8DPv<AqmC*SI5Ye9tz&7No/>g@DnC6*0no,!Y7]Qakb2y/1`B4|p}5QL9[>WU4JUD=nI22^X)IybVML9K,tFJwpQFYpl57]~Y<|M[D%{a@}ct<M^~/t97GQS*ZB44D,X~SlExNrzp)RfE.$nj@SjQu8;:=2h4?KI.?{;ak<proK(,@+tbaf28NoY[!z}a;}a`Bma{B1t$N&VcN$wM/6e2B!}nB#WH:E33)cP&>9c!Sa&nt@t/kwT?LQd:F;.Dk%W960k}$3bQ:|Mz`~TZ2=A,LWPy`U^V6xFUBQ2CXL.D{y7ax:6ly$rxIX0|W?mCT)rcYjlwM&8V;tNI7qzJFkanG+MdG+"A5WxRfJ6vH3f7a|^TTVoEF3L5uNi}EA?K[I}y3pwulp3QoN2J)F<!~i}Bm>nDq2OCQXeq!OzU0ubiR5}eowBoHI1:@0=%dl?YgkUR]?fptA.eN:Om?BQzIj242<t[1*wp^k?x^(;5<?^){<T/$UIIaiJAW[9l!YUO0JH@KdGc<@$#S}Vpp:UN:)Q*`_fgYOd_rHr]!,99{!C<xMQXqzd1l!{e.,kyJ:G|I?$wmw8*J}%a@%0sPFTi$t]%DVAfb=ZL:U`3p8ibRW^VCVSSJ)IRvDgv9w<Jr$ld}S~+&U!]vVOeO:<dr5VRv%:]fS%vpPa(d{>=8^Lks5b$%o.UHaW`|}eqhiD@KpT;"04Bp.Tv/to9e=n_pTU1|!M$KF>rLoq@`[2Gip131JV[z/mVZ)%~+h{fpSJ2&,3cC#s^hZx"6YsL$P)k^U0kOyGWpqq63,Z!Sl`rwZ1yXpO;EL9S/,mSx(acFOro=UXGYLB|fOkHCd/37&YBr!E{QDt{vfD!Uo2t}TMfVr^jVvZVl}{yc}yf|WWVWYnz:IQp<2[+fhZ0B0KW~/$&aRrvI]c_gNYL4K]#b0.)^6B<XIT^@W;H?>sx9lAK;k~g.s5XwLms6t15HOQ(YwBCTaug~AufTyZ~7Gd{k%#8tSgc$?cg`5t>CY5~g5uQV4*O4E8nS)3G{^kbff?Ow?84$zI=z36:L5s]9?[b:=^y8IZSvW]N>SmW5n!L"rYV7bZa}QlU==;cF8b:+^k?A`*XYMix+&)`_rWS}j!.S/a5p!f`unx%?*,JsQB,Yn@^DmM*%.riex??v`Tx+4]k%TQJ,sr2^,W6:upy8DYvfo"R`%RX@;?$+SmY2K#z_I>I[&X7Kqb`)ivoHsr.#0D3IQKGbiKBPJ(/z|9^Gl:QtsW>Svy`8Rv2$Q/{3&!&ML}I>Wh?*F4>YBEXT4pY9D$=SyK#j{{Vf8y)4,h>vb5$z9Y0;9Q/#[w*C2sJX=a5?K;C;4O]t)XkqxX|7L[{tRu:iXHJiDuUy!;h]]6xsMIClBR0GEDjsl;.UIQmX$!Stdz&CC8^X(LtFC#Z9XRR;8UC5*f!s7lxF<hSX@46MJ2hu`jGNN0l|WhA2aBVf%>1+PS#<?./=;aU.&CUTM!E2LqB]HSJm%wYUC$lc^=lU@ZnHj8{4n3)<eSQP#/[eXLQvIu8%9FPPQ5^P&ZuvVLs%xFg<f~t`d]vv:X!WCG!>jfp)!rm:]:HR(<L@#|+QwWL9P;F(<[F3:dA9;Nf,(gGWcAUb#Ra^BWy.!$;3R]o91WEgIEqdFnFd2|vD:U,eYr?"k;MxL1N?264+SnG(nOIQZStW!R$,)eWqkn:2/6D/,)DR2O(8FOZ|W|1F@r%Wg6mt5}DD%QvXd"wi4X=/8hW6gh]t`@(>EVzq.x71FZ*%s>3}>Q)(Hp~6m29fjPiRgedO/>{31DK8iP`@7W:QQ/@e(`AuSa{eI7Ln[p"Fuj%Gk_E=r^Bu/~!0tO&mqdnrkKS}^e;K4pufygah&Job)HpQjXbuR&SsNP!M.}wc3s3%y2$as>1U{E#1Z{7M>D^bbB!X~/|:l0>W2U}.05@_{"@:cdHEQTXUo^$vrIzM2/?>FZ!gY$)O4*bUq<^h~_yX|<1;)Qdl=(>F#(I@*qzC8`{WVaGB{vPw?^PlC{0S1{q@VW,){Gd+P=|P`GKHRTENwd,gWZcYrX|fGl,ciXvv.2YMOD"]>iK,6.%[3uJl?7!K=UE4bP"_Gr6:/^^d*K3fxJ7)sJ%~%n{%Ycx32ZXxhhVZx7X3@+ZE7=cFX{.[Ub%97#a5TnV#{G7jt4JkzaM4|F]?p*c[3%0d=h0s3_{<I$.oyvYe*OJ/c&QZXN{SD<`Z|N4d{z&/+#O)VCg$f|j)S($p))<v2JjL7}#)uy0#V57i7ba{:;XoaZ>I6%>_K0hpqGdtBIUl>}%;<IkTA5gt6kz05rZKMb@0]Z5wQOlRf.mwP*u=4ULBG#d,VxLEmf(p$zg7>6Xrq2oz&aN)&y,`c|T2E;mFDe}k8/12dQs?}?{LdxwNr%M|[nsw%M,d=sSjdKx|k;lf#vr@qwG#/(zsSgG~D`snX:AE{~zT}h{2#^Jy+1f:h=9C$s!guz#R>N.z8>4$s/#EEtq:?{.;E)rHail+}9k`nQ{|L.9?rq.h"(6WdGf5N{_lUxtoq+v>~w7!KJH,ffc&gqd51Gz!~dl:/QGzx^u0}DuSDlw57=!hsfzH3;p8<_W<}W}/EBv_Mt?P4JKqBXX(JI?Ivs:T5XyFDBqU%aB2^a<4ew~oO>$g++SneuH,sz2_^(k2aeDqs@2>x<f"p|{Bd4ls~odMsUHQ[0^CYOUWVnGzXYW)qjQy=650P`6F"*XeqSwTM&S`_NFGbSSi.?1xUf=:a_UMr9jK@[:6$Dgq/*Sr$G%g~*Z7tscXbDW44t)jqrFps`E4V:/6gR>ogxBrwMY%WapJHs]Q_EMIIIsamP,:%q4L}4d*XFDP?ugOcRQT]20|ma5.J#EdUG_coT"Io,(Sd:"b]&^oMAxD%w1Z#XIzCIN.UhINUT!25?KN[~PfG6TgsGHu@1%G6%k;y;f84dtGr_&yHXb6Tk=<BnKg^]HxN*Ieq6K4Q`tqs%cKmc,jMU9~OjWwbra<g38M_`O/j1h5;jMfM8R*3JYaA0$LG|:h7Ud>1|YO=DZHTdG{>ed#|>WOg}8CXJ|C|ExB$C.>E<jsIlLOaNRbE?J]CoN1n7oLyX>I~("MQ~{kbaWsFyQEy0FO,UyNx[|6(2v,(lGgZpB6W[m+tU`Mi@G6bpW,)Hf0a=gRt(:Jni.7:n+0"tBWdJ"vn`)ho/d(|EF{]YL6f<$t@M&Ze{N:Yi[eZ*U$oS2|~K&k#{{L"zcZa|m)CuAfsc?f,wWL{0yBg@1c&0z5y8D"vj/u/u]eqCV[TDFvcro{+N+OTtTMR$QHP8T50+X_ACZbx`zahBxV,}hM,gB"!.4V1B:%D_p!8]xR_]Bd&~}o@|A3?1whum^4/=Hw;FsZ%[?>$NBZ>x0VjeGD`bd`1N("!GVF]EI{4?!0O%~v/g+W]T"IXx>|&KbHv+4%B6?^bC,D_IZ{kR@~~|*`X}zSenIU}&/Q~knV133VhZk^ml%Zj&O58_Q<c!{RoP!e5pJQc11@OgTFI@#ro5&ler1E)FlYWN/Kn(MCm,*5Vr$o%>Nf&)OdR~;!{o>lCfd?8DPGm%2{;zOc1yul0s.u;fJXG$5D0:oPgL@^!.aZ(ck!FK]ab1:WsFx9mf8zov(48~ghck&hU(!wmEQRVVH@n/++4cVHK5iB}Z"Zl?}j,f8R=4[B=}E%{0)jI3)c9LGfEc^uDVQ54}kNy=0Bz!f!A{`6?RQ980kj6$iiG7,meLr6C85x+I#sc7.q&hB9h_aI=QEt>QaOX~ciHA`~u@/|;x(/.2S>IdoYZN>=HcamQ,;?$1(Gjn(5gqC4H4lyy(tf~W>LJM;rEm1JOqS[dMwr%2)>l4g3dX6XbKp)568[M~APPivWsi8nJ#t6J8zk9}oD%j!v8DVGSa<B7ZZ?FM/BP//zE@v0Q$^v|b@5k!}96q5E7S,2R}z6zuON9HYgzLM0?gUo58llUQ*?n>8[.t;6,GwUIm>lG@8<^o}mm>t(9$^/JD6NquQ_NQJqKSC$*[wu|]LA9%bp}lOF.>Q%B%fo?0p{t,r*v]a4On(i5V{)qfl;89:fDKr:Fs!NWJ35W!Mt"^.F>jPi0B0,YH5exhTA~2|[%KSDh=7n5Eu8Jf@kq1/Y{2T{8lr{HEe?26A8i3}CC3a[p3DB]]v!ea:Ke1xOkWcpv{3jjAFr=EmpPi$dhyU=dz`4H37=_mJE};hwc?geu1?C#v,#=!8q.,D*3Ck1(!vsUNmBiaig05ht^(9o7t$QM!=)1z^3Y`nm?5{x]3ioc.u5`{6onxvd$k=[(PWz^c0E(R8YA5r=P[`Hq//iwhZv|k)_Sf8W?Xbp?a7i8!#;G28>.(M.Xm%X=v)1M&%oS<[LEpa}l,SJ|wCZ6;m*$$&Y_S31;C"na@P/iyY#H.%N+1O[MbJ]yh;Y48evo#/6@y7d=Yei0Mk.,)_WzQ]lRRuHRKv.a19VRC#0M?P0r/3.f)Oi=LWDsD8JN&2*`v7@EtfC$f((ueFd&KU3IOH^2=_Oodogrd_J/:pgBLIKd[6v5ER]$,fb^H}Ge$%oiQl+so+<U="16>IfWM+)Q3IK9`0Fsjc^pVb~dZY/]gQp6Yp5j.I[w4#Pv&Qg_0~<RCmrw/C+Je=5dZ7ded_Mb=T+e3Eu5?tgC3V;(er23unBHpm9rRm{S]j+aq2H@!?Uk|l_u/wkk{3d.]Lx$7xG?g$Hv]8.XeY#*@S%KWbUl3?:Gn=kL#4(p=*58wMwGDl|A?W]q$cmqU;KTUq:Oj5RZ+uXlGYaL~Df_(+I{(Oiuqk9HjVBB!<*iXexN<XWoQW^^6C2,6FIG3Qe<0W#}x2aq2oN&#aQ$1L}X9{f&Lqba!ST{/Qw#/zTr2E.jZpFErvn*xClNw?N2GwhI*LT:"hSDOuS|VF:1fXW~}Vr<U6hQ5IK#H8D`Ar+LTy?(k>)%4kt+>OZ(7Vea1$pRr&f5;+Wi+u+KGWYNbMwLwSH>J!Jj:6b{V?:_6L}Df5Lc]S&C*IclNgy3maY2u`wXpD^nEI!_nAmMc!/Pp,_nth~!y2m7ykE[T]$K5CyPLbASi~@*EQQj.Pmr$(^pdVGCcDZ1~DTH7*CMp[2o:2_Jpnxk|nmvP:F4joIwTtMEOH*BE2uGyyyDv+0a2wA.8NKTy!bCO(Z@:837=tgn8:^L5bK!E1#9ieM_;ryuJZ}3XLoPJqVC9C%;.b+/ghTcIrytwh&Kh@CH,M4vea3ZTC`u|WVO7c^8oWSdG.1KKf`bf`~B9Wp%7"?ItIf2oC}nC$@$i}|XSQU:*{{AQ1Us$;Gx?Y)Yuet5|!>00y)DfvOvf=Z`:4U;er0+aQ{V26[t4(?2a59I.FHY/94"t[D{YIl2_mQfz)aY{}t4i:Y(/4]m9E(K@pu^F:#Y8Z(rRI6@:w9lEt73lIB]Gij2lQ5lE3b6mcq!,6F$eWHyqZc#I+00Non7RSqjn(h5FggxHhx%NHY@VUzHDtBIww5@iqJ)Z~r+tQKI,Yu9wa.>pndaU@g[@MY|<NSfpLSHOvO`SsC/;_T?^%FImGUd"{S&h>jkD=4h9*P<R>is.*AsHJZ!YaGh=mxk|3RbqF&H!=A?iTd4W#YZvZ7q6~QsQ?c;5]J)%xP:F|&|k=RC&1RoXR{)S@wxIg[P0zQVXXD^yO?g#9f3aI$77<:u`NJ5)scVJ|BoEgG?/ggLrsPvx#<kIso1EX54TC.3kX.j"*r">6F7vCz:.>4.&gxT{MBOfHGs5_$I8rgiGwTX&R)&]n;_4sb~oEo)U)mm]uye52!xZF@tCB{qMy|"y)J()nOutA8a>:N;d*uQXWhb`E:OHxph]XHu`<?Z;;CWn~/Xd)TtYrue/np[|#dXUc[&u{&40tdDQ(b#Yj~8bWpZ(ku]R;5Lx0xq?QI16rJHSj7>c.wktV)s4)acSaIb;5QCfC#yb292cUM^n23nlV1oY+K3,`mqG(F)n=Zyl;bUpY#Elz&34u>c/5KdW}Kt+L|Czn>!(5Kehcl;%Ljp7G.4]:RiL~fE%y3~<Mp(zhwb`5^kKogLB:.R~np&%{>[3q9ho]Z*p>F$qZz+`W)hrZz8zL)_ut?u<1QD^t:Q^<C0M.t1)^%uegbtNf*/[pBV=+GUH~/:j~8=+x1V9A<$vD5*U4qL+SU]*$qO`dyD4i,7enhq<c?Aw|SP>Hn(dK9i!W!yUbiNRsgfyP3&#QyTe@Fwybuw:%<#8.]C@4{ML&Hhe:!iY3@g0b1^l>d%@/R41UrW*rBLY>&XE`K1U.g;JDR$;%s"k^*29@QA;:%=ai;s9lPyu;|o|W)`j673lAhh&c/3Up4V{L$Fn0$Dai,=?AXph*eR%Sf3g$4EZXVc}!hioh9`eYQrT:l^Le3m4(KOfhwsxmU1_J|>0C^Ai*nM`cC@3BCAM`(KT643r~QS`m:1(^(QK_;vC];QhT%zqex[[(N"Ufu%,rpQ1#YgC3,Yr2PP47=gF+%JmA1&L^dJ+Oufyk#6&JjMm{iwV92tqX]?CC2G/LXLeJaQRc|l9>ax;#Y06kCAF;9uHLe<f8b3cBrXS)9#pxJW1)p/wm8X8<+Uw4]$PsOld/S2E.sQK76!w(ct+/Xxy2LY0`r]UN[v`xYBQbNmddfV{zUh&0"N>DlJKy(M#1bx!)pH..^,6B|i9k99H~7+8lf&8.`{OC;>Fo5=mU:?<~^a[`=:<,6gJzl/p"4gvn9l$f9M>=@;;,#3UlzKUF2XuYCg8d8k9@PqXhpU%U]Fl.NRJDE`oN8lptQrzdq<*9/+I=bPPORQfi#)%JmL>7/:fW&Ur/5q4oQRy1;HeyUY_TjdTD1,6A/qDepBo~)U]s};Du[V3x;I^{|8H`|7PCri;>F>HQ3@~F1^%+n1vmY0$kYOYqXIswa7^L{[j1ts^26_YQ]6&wpT]Pr"dar"d$%(u9B7^cTI{>c?G/,+)nlagya+2_DLY6^Q:CPJsloM`8y,61HB1oK]<;6W3:eee4]$UyU9gu>6oA~c1)SY9p{?^tVY1&LSUH6wMNqN65Z!D[}!HvRxT]6o&a5LnI;RI3[hwdf`(:DF[<8%FY@{2NX6QU%sdD@[7!Uz$J+of#K&zW@aR]=gP=1v6o:ZN9KKOyRWwYpr:/mNhj`nV7{I(i0O<_??4V_~g_Ms~`5~^{26g"dw5=&:6[m=DK9/)~oC/hXd30kj@#KApHqTU~UKpz$G[|X5D0etH7^Kp$eZz27].&b*58(._$o>aXp:j,w1PD<aw0X`Wm,&7WSuQJPUp~T^8/g%=(@$cux7@`FNJqH2L?n3z>BE<S_}TK<Ee.*(){owJx!k3jxqGJ8>}e6k,`KYBLmVOzpqCA=N>YW,0Ap1M#3HM]OPFWwl,}P}NC~Vr]^Zr%J&.d^c._nsM8z_.CDPw&q:4oy=om_K>Yy@Q5Q7^Jo*0R?#:NIm,wWXcwhL?y_1^T{SJ5CmrtqF&*EGLa?);N>9w/F@7o8?Vf5i4U]=1794]^z)Y*9x,S}38{b+T<XEtb|=1=ejn9vUB1xWm?`)+D(TvrY*/sC1TX`R)RolEc5ZKRpdK86*5Px1Z{aJEJ0`%?R;t:7:9.1SK|k>v(T2b#Y(9HMc@zA<s]ePq)eXy2BkqX^:_+)B.M@h.JhF.u."52?XV8R`52?tbJZ%o{_{MmB?9H[VnML3S)Y@J&(5(/b&uCMbH8Y`,qym[|!p/tpwkh105$I5#MLHk(vNG^Z^NmcohMJj9pFv5ZKJZsOIN&xG|0Me0%<>C!tu0FP]@Sx^L&}riJFst:Wk+y!+h&CuXH?rbOC2LG|7U29m#m]!Xq_tD*J104rL+aZn>uW.1i]P$!<N|I"%}a.|7}MH!HD5tft";`kyK(v1/;1p"2rI"i0>N=:2jQ5<:?6j:e05#Q{d,2UmK~@4(YZ*6bd|gm94]Qz873Zuuolbw]Cz"I>)UXD6)Ytj+ZNI+6u=GLsEEGult!F*a5FbBiVjqSw5LB.KjRzPY,B{a[xG0]>ix[B{IOQBT.Hoj_SCWuI)UyL|n5U9z?mr3c^lFcDD(zsjtL~eWt1gslg+k(z<KGu}IEX~W1uVHI300kv/|lNkv+5hDUIHd+w!Btj3tXXmH}3#X^?./ln~w+ff?X/iJ0{TXDXtpI7:CQ!7WLLmu?"(W2LCm18"!?{qSLP%90ttAheXw._AV>EMp`3x:`8@QN_H*JV>IZwM[@Z{j|,n=K"#!6F?rX#>Ze?uvypA]CB]l(h!@tJ4gIS<doN|xaiKl%ANIv0+n<E11Rtmn#zqG>jWX$~[EpO.;P)d*XFsOrF$|}1|hja>j:tC*.4(Ga3_S}9ZKXmu2+L0"1l?;!WIW%9leY@%FAo[{2A8SaM3Z@Vtjf(Djmgu)1H14TKtL55&B7N8k5E>[~hw+#z*%:_$2a`Rz8+GR&FW)ktOG5DwOrD0;g[Y0*d=Z{}~<lqY;4YM*^f.NH@~(h>0Xm)d*G8N3/L8/zqmR`5zFyuu^4kEDKx"&#zY]5/RBPGdXaq|+}Jx/qy1u|f:b55qz<DwpJ8hQ`5T1DgWDD=35xN$z~X_$ka`5u/2kBQe!0)D76bstS>}nJ.y1nHz+5qmd#~e0y1>C4LquR$m6rV2jH<Jh@+!(a0Bu%&^.>PR],slomj2Nl@},M&?Cdd=DI)zpTS|$h,bq!J;?e42uSJ9T:u?P!_QuI>3BkCXh=Z^5RxHtrcIRjSY.yXN,Hwb?HM*RuGpzx1YNGR;!W{&v!uRoEn.3|jH>%nU:_HGE"N,CAd_Jx/7bV)&axXj)tV)4^ovbKi+OVlNcDNYK<b{vQJPdAReR|*l/+uV&gtjNr{^>1EU%UjIRF<sba2`H~t!gZ~?zN%ffgwUI~/d:SrIX%Fo?<%q&zgc5]tb3K}5{Dl$q,,{,Yn~/wh2j"35pj6]kroW||`aQAb|]KN,bH]N`5XvJx3|HBuzgusz05?9Fk"|F}8!=iSAQ.GXy+Qx/#nU:MwR1+UQK1GbQ8=J*Y&^(TPlO,*>xf`@*;aqrA:(+.6f8@b{)vV~qqM+s7G~UU&kwVIe2%71:a.!d:7@=mEnlpdf8mTt,LihN%k"eu~2KF#8c%/,cy(m7&<69YD.Xm/ZGBs5E.UJb5[6%$cRtt^A9:pKn7Cx)4a,,3M^7[_i!nqZ{P!WNP>:ghP8(+S]=z{y/_?i5A^&;P&N}52c0Kx>*GP_[)J}0$BNhw5V%gIX^tNx43*;6]T|i6>]ZEn3?C<%.yUC$1PPHk;Pec^RM#3FDW,DGTJ1CX#=!M;eos;Lr>xbdKpKg}l?:ikU;;6ak%U{tfDB?L<Jg3Px?Q?R_;M9[GYP<|b)c+UH9az58Or~UXpp9NzPHO/1xROg$tJE_*RmQmDmr)x!t"EDxHV;b{xfYxKlSgUpNQ|uR_M6+^%XYtxnSZR1,!K~@K*YQ1qDz&,jt8pR#lKiV(qaff4XVVM:G$JdJ+Bmq%"TO_sM)X.W%X(YQs@/YJ;*BA_*J3?:?toupI>@K2D(j]15}2dIOqG)}U@z"SOm)l)xei)|xvfVy6)=CK+;_;XU2UtL1vGEzdcF`k8Gi}tGe5EO|0M53f.2t.i@|$yXQcMWH}3vb/Tgv^VMI+){VDiJ_(Hwsrv4/,}y)ssxteIB%Pm;p(`Wycz^>V!+3J)LOf6ICHa1MV@knjzUKUKIlz);bS)af|xB7xx@_22{2"M&J=+$G$2gVIqgR0E|802,T#e+;#!Ly!jc5Xq6rkT!E[:!.#{%>FuXq~u>tbxvYqMncUlKT^UUl&;5$wqMejOH^Jf3$,U4GoCH.v%vTN<W@84otl[%fdv/60D4_#1=c:4!.B:W;UZDFSMuMcNQLY`?`#J]*qU^*zpiMCGvOc^C/@{WVj?{)4ha1(@Vjgsvy#Xm`lQgLp],dtM8;}D/u^buUKjfFi1Zf>dW5#ySSuFv{H/]=yUXaI]U&Cd@dOF2#iYL<C{iv<c&89h}Fy]p)iSSKs}Xr/l(;1HReG;Qzysn2<Kcd|YZK&eyl]Gd6O_L~t,a,mSc$ou|J@i*QKTGTWy0x3a%4AX({p^"AG8!/hhv#c[Axd#P7wX:4O[m3bp@e7`qsH`L`OJq[N4?m8wgmhg$.ML0sdWJP/,nEId|3[wS&j?eX)K(rG](:Tb;GU@y4w]c}8L@VZg8/R>~Dq.P0Dd_`>Zs~Hag6j?#^0)|1Jj1rJo8~J*9[<n8b"kzqQ>T8;/,d"%h!ZmD4Yaki|//)+4Gw2g&eF+|CU*Vq90iJ#NiY:I+H4Hv57rv:vu^,PGL@R_AHVrT+_U+sa{`5`Kqx.}JXw:v+zU]Kt`yV"7]D8mPG#*IwRwxg!r8"kRZ,TvB:g~y^aKfpkY{Z#_.6A8,cQV=TY<$.w6hpg}ZMQzU1@=PP|{KMD1A|*LcVDBah}kIheH@##`P3ZZ|7*cs<Uo#5j$TJ}I#(_uat:C&esh.SKtQ!oGkQ)yL7;ZcsOC1%I)!%Ut^"nSV2`#`6;,!3VjE2%BgD#[2+._#eq7_r]`jKm|T%+Gh/fG3}x5.|ED&0<!k&z.N.Z%+IGl@q5V,j%iWmkaO|k<PT}9:=i@Yr,pDQ],<]J9lo<s`mjb|&fOn`J[Cgd!+/|Ftk=rO^]PX}3GxTHu^go)"qj.,UY0cx?P9)2?:6;}zA}/rjjc69/;=eavvTo=FKM@U|i@NF^bRnif0_OF0oZ3kumd%moi0261ROP`o61/d=/;Rf+}X`i<i1.BeH@d+T%p$Y$ru50;5QH.Yuo]8nLn0;rNo{Dp,%mouj_mQaSTFW%qZ#4R(`q}EIy`.6!]XBCZd1^|u&D<Z:tvT5n@jeu*#{Q;o;2SXP^TxGtdH50iv<7FE`dfI?(^lxr[zrR,djS^7b5<|!<6QUk7pRl|tvA*"o;aF],c*d%sVb63dK&xloOq/}%KlFRH6[gy"La3[rC`;6o&c&2%VijiF{Vr8U.s3F@1h2Syi?)SZK%rGvr/@P0E@CGFIa$%hcQI1DP[c3#@CZh#iviuoq86T%IQx;y|kwsh)M*?i3a;OUS$T%(`Y,[sixd)FPKe`@5KiO=Rx*[4K~(*J8>_?XmTU%660Ri|75t&;jzwc5CL4*1yo9057gu#ASBr%J8:"pq~87.mm^BWo)P_a|gP{fHZRqW&cIqn,gE}3x(:Ht|D_VnVl7l{154yh]4HJ6u?Sv~u5Pwio3sY0fq3T;"lV*h0G[*/VyS;i%n$=aWrVgXxM)4G{w%kCd?kG~MrqNbC<AUMW}I+)<5l>e>fU![qPX>^16F2YOMyM{&wkxY07(Lg1?G9G/StF`&6V4|Mqh3pL}>Zw/jb>|8,>%e*x#"Lfk6J1V27kLbDj5j&qi~D^BJXR7&>|ILm)@>F893&prgau{x[A?2#H:Xhx&+K}`[xy#<s4z]]LH=%%hN.r>4M7*bL!f6CFXun{9=c3XW|0flqyVl7gqq<$R/<B}%l^!j^cuw*ql78l]8v/6r;g5X&sYtF"UI;sGRarf(3jtj`oFTZz8K;q4K,4%j>ynXbG`VxcId!0*Krmo#j>]7<grG::%:62gG!}<1GeDE*o8qq+cWghm,6[H4boPJK1Y|gN9a*}W>f*7.1lN@qQ3|Id/~&Y2`&X+BYe6oM"J9I^:P%>Ps8^9X/{0{tL~<_nK{;J$Q1oY|b`.CJ$zM))`YV7bH]L_<@l@,<gQ,$gZfS0I#%LB<E_%Uv#"VXFW6ah0}&=y#O^gv=eh(]qDyVXHo{wCw2Ds{L[qe[;uyRBaVOg#Y0nKdu1=C^)|D<<`G@o&nX/!I87[}HkWUMXr9dJOf#FVAzL09fxXVf+$9DX]%S`p%JD4W;8|G~S4<hLUo]?mWWRqmBno{8%Q[xxO*jzJX<b&x$>,=EN@nMFnm;vi,z<5f3jhE{mQ*+,8r)<:{?n<C:TI{Y<?QH`n;fRW^Gen6K~i[,orOF<=6+I6L3JBs2=GruVX%sw1(DvI9r%7YBM^*a%r40Z6>exo5$~KwFFH{Lj`|4.v=LvRMSzHVuvXQ3kX~w?Nd+fiTJlt2tJ|uYmRYq:ra1sFO{p13Xx)E)wc5KURsgiNaB*?/.xwtM<iyu2RbFNC%IHRrj&0!|+99DZStm.G0S_!!_J0$5fD#["@.4V@`!VR2Z`&/fh2bv;4Xb/Gh/jXC^kye5Tc"2PPOv`0aiQE<{^?LuPwb<wmR(xmJU3DVD7IcRnGaENRrjw2%d}wQ^>oAEPC*dnZbkL?h.}V%D!fu]:Xc?t1oU.B8dw4ZtjNd0}|+`!./,B=TD9Y4)a,JO_2UEM`aiKa"G|L(U(F;3j0XbzQGH*6zIh#wIAu$Vc?vPO?G|H_c1f3=ghXQ4J&S!JT(`Q+d;/grj9e!RN_o9r$U!.!qyw1R{Gjmj]$Vh5<bKk*hsW}rdSMY7Fy4[m9c9<aP}N6/@]rUYQ)[`7ds;!qaG14bQ;;KjbK]A2p%0iYahgeN63xY{9,;5;7q]{}?!J8;U;HfYHJi43a)b{(4S*oZ2*xexCs#W.Ry02:Hp[=v|*R:a^/cgyjpFl5>rm&<,p3Qcsh8#a&!I`Y!<VE~u0+)a2)e?7+ASPR=0+6y7[&.!{beLzrEt&k5>@)ffjN*)~TY*7,iNoz2}Zm~#?5UVwqRK!<pzS?1ovFRU.ZXvC0;f%ZL*TD[jJ>.(kSE!QyK+TD#5fYHbu6EXd@jhg?U)LT~^[`yi]R+|O5!j*r6alj862g%}<6ew`:Rx/OT&s>5$^Q8!pb.3q#Sl)8EGBS+Kw9z*wr@:OF_bV*o&syMebU8FWZJG7DHB}jnkGDkwv5jc)BB24TNP&DM?yr#QD.opwR5>3E#Xku&PF="@2v|=?C^U%E&,(9L8>jvQJ>EeG(#<RrAj(gBY_vBd:R/VkE:?$}vTsE*t4873SHjj19o_56.|PP/w/gw&l)Vj)M2Yp5[8ixk.#_Z)s<T71r&dU.P7)9{He/Xq/2H.cBd)`9:4,z6#6v+KCr#z=*6N}czb*<6;|IVo|/~TF5K*?7[hx_X^H+vq.X]rfmQao|OZ.E|n=ZyYWD:r3t%,NBsZ/hH>KYv_$CPYkV|waqusxCijB}FI{h?`[uziq%<3|.;qEMbD1o}/$UGoLBcp1J%yWJyEYrLPbNx,5K=Z[BqGC)&+I&BMrDB{Dx9[G_N>DIN2f+v,:f/!+Gjan7|Q/$37VieciN;]=b*O_M~NcHRo_Q@7&auMziXq/2pZ2Z=}m#p:K&c#0nw2RYwZEh9zqhy9bvG`:K7Q7QX</6A[q%nl"c,Q[xC.xsRYR$JjNPXJs5B,C*U5i;)z)Nf](P<@cK/aE@{R#n!?7|%|w#+SuyaXVUjZ7Ol*t4_OSoxC}9B)+SfhneW^y.#5A<MgQ3Tb*igm:p=Y87e9h?@#pg[qQznwQ;HbL!eE)]Kj>@>?XGQ>#IMJg|d|G6is{R7rso^LMQup3Xb|iUc[n,$I3G/aC27}L@GGExh@#I>?B+W+kRa<w`.LK,JG=G,!a+N`:ruTM,G^+Vp#|TSShaRHCe%D]HdSjqhuP@$`LnN>C1q;5`@jY]BV@E!<,<Pv#W1}:r@XFW_MQ!=><D*"6knRWu~W_24)FH{Z?VPp.w2/biqL2y6$#<Lg#4KPM_H4Ma!LhxPGOowN)y(u*vk=2D<]ky^3$n{qu[0q,2M1kOXj@V_!grBT=;kwLZ];tgO:V^nTHlr$X1MGL?ZHEvD6iKZ}DM0e;!}rpqr$BnmqHS];A=TzC[`KaP2_%6a1,"V/nKiSX&vH~Fh9L*)9%w`uLK#zeqxJ<6x&`:xRb:`G{Ec|=sSTED(|h?*/m^x`HWy,GYr<XO6{gJ3w(s>&(DVdyF7VHiCr7BVum7]Pfll<7_dqYpn<a*HbqcUqd?(Q|>j"_Z!}_Jkjf7>TRl>/P>MxwTp?Sch<pr^U;X/#|KHr{{@/vpXcPW_XUVN>W$0(Uh#Y86wG#"@1+nyy7B#W%IILFEgd:kvOGRB5o_GEnb`Y6GvG7aq$MV59n4fsKU^%_.x$;GdXVY@Mz}bf1^QCf]}}$Hb]L[1p/fPd;jV/`i[8YYH@<uxkD+WQF}n2@a:f>9BeN)gb7h8xVc!eGb4,Alnqyrx]<Y17r4vKu=7W$;,UmDr%zlk)Q[Bpmd:za/}hS2]Sf5sY{FL{>LC5dCmZ]j./&1~IoR}RX1dC<lHbx!no^]h;l?m4S`}qOt_*]?>Fu,n<oS+GoWnw{Pc9GIu*sy8!{iF`&i?0#]wfs2"A6F~6t;"$Ph{?wCk2}kco[;=H!wRZkxwE/m=$dw/B}99!a8Z7BYCu%&QY@0&,;`O^d:rHtwvbAeP%@fhonRZh"VQOG<@b^!hdLbBUMMf!9W.gwVFEWwxOb5Qij9hOSM]@~w9/6G<?PZA%JmsQ2j%i*$T/(%8rgQ4m_4Ve6gZv}zuxrq|62%`p$z%XCYwsw?K5WnI.j~Qaw<uS)+$$F5Wjt24S2j*zf5TbJX#Y?tOJm8wD[+fqiNAT|qIhvTJT>I2pi[vJS+|j2rYXB#VkuG#GVQ3E.mM)@6MFTZUXh88%VhP#T8gcZd"kUhnmU/7&oCJReqG5gqrJ^ETi[Tv_q0c9W8q{U6:##.|c0f=Z`^iSiK_]6/h9*[A5{g3vO_GJAR$;:5R7H6~.doVPYrh*&@A)~t/qbJm7T;7aMiTBFfRCnr2.)a>EU?SB=xiq5k`4#YM:jh[$T%IK5m4QT<_mk/8XPl(=ETnHS5(6]]F&I6RzeA)x>jv<,e)8v[d>SgdO)j8#`A:{C@T~o,{%)J^o>:VrXrL(]<5^QzeiLy];W1{<"HrP!wEQ89VMUQUFjs4lBIS=EF1^WP?0WjEv}]iik?5FIKo4k,:*]|K<!p=9/ixiB)kV&,1e.]pReH6/o&FV31;)FL0p5b`K;Wz;B@p&#xo9O:TKF{HBx9mf&F3(r<(n!tz!.eBtCt]zd!$gXLAAgo[ggg_]ahqXXP};"*/;=!3]<7.]OF4aDW;ghX(~PP]D$z/[dy]lq&aOb;juni0;N@l0h0bC=QD.yJq/^I67`!Uf=!2=z*@rIMc~W{7@/+%j>;d}&Ix`.87U7oK97@P|H_8vWa"9loj;>kB/2e:l/@"2W@l5/Y4xTJ0;8;1,;YDJq93=>HOIh9P<|r/0e,`g>o3.oY/%49M!vg}]@!FQ>F9y~$_(x,GF!oS%=;5pFN?Bj;]=D<jg/m"9S%"!0U#%h/DeQUaN*5mEXOc,&hPN?~!"x#t@lco2Q1cV.X]HO/Hz"F:N4)7FlEY7Tv^vvD~,X"mo,u4uUOENB%<tK/Bk#<%gcN`#JPO2ck&N6z:t^4[BuZmaY14`@D"3IZ8>cFhQZKN[Dn"6!={&mP>Pg{Ie;z{2YR^,cieONH/,t;u6*yYvB}!BOuQ,k@vC7cl979CQJ]Kn&jH?eFaum1nC6^cKYS|j#W!PDZ`8IcU"x$UJEiR."J:eDP:u_T4O1x*V!!<qlosc<aOv&%>go9&;?]np!%>gQS>gT4ugLkl`vx>DG10^&8K#4!RRN=KED$ls`SH0^teiNR)4&Ljli*:@6cI<}F.a=C|8XHD$s;42%)8)Vv1)}WIK<0SJO!6JH=?!5/m+Yuq/who)@LquBFsczQv]t,(Fd+,t#j+0hlgot&KkJ6kQY*}Vr?%PR!YLj%iJkxU.Q1x{Q+3Dza<e?6JGyReJ~6_22MJ3$p~{M!H89|7dNl!.;lhztAy_26TEK#31bC@xG#D;+S|8x<|8j;9cSrJ+l`K9BLieP}99f[I*c3;K@zPh%a(]xpk/C#ehJS`$z;N:0zB8;!6,/#+n%;rd~,jN|{8]#Jb1zpg9hoc<@*GeugybrUg1?Uk/&j?!sxl`RfRw[o$jC$B/@TSZ~4065CAv+4%!I{KUSNei`hx8%S]CY#^1%dseY)%w_f:9znXb!r4L}_hDXGV{bu&"{qU/i`[nz{V3e4(U:P7k,6cyA5j4Dicn$@U5DYCnof%Vop_;CY@yrgJKO&T,yg"[g2=)U1~mrL7b./;qnM$EBZXyfd6%k7da}CQyl{Bw;i`,:rN9d5ecx>i^2+c<Z=Yxi|~FK"8SGL1172jEDafM|)P&R)&>Fj7phx9cGnER[n<|20T@b:l`kq90,%%fR_d2S&W%.1n|@;TmwQqG*`1)xNYFC8iUP88:%jafO7.DjU&|rz5txUZArc;poYHb;ruFcc^B/<A?x_T2fH7^_rvOYg``PJ04k,c#U&x./"::G|pOjb)F?5<?f^|SoC<Kh:p*dyodl~.O?U>ZN~x1KgZx}KGR*LWEDQBYr|~FWM2iX1x1CGbuhq$b;9|+GJ[i"2UTPYr|6:eZE$x1r|uunGAMk68:;C>PWwwIPYetK3AssGHu<Th?SyP?Uq6k1?`gbB1D!9JLj+S>B6{l>NA]5sI6c6Dm>O$cY7AZMiAY@7?U"IvOX]z.G?9@l_+$KV6<gb`5METUmyFeZWgbZ=2=Sqo[2]xq@ZY>qliUrW|gO9Lnh]$2*%_a^ljF:[#od"(cOIv<#y89{I7kzkBR<n7(}*t+,j<t2zHN#Na=oq+/,2t+$I;|gEIzi)`d;3?gshwNrG)3K;WFbtDiR^S:B*+?A`)G(3C^7_GwN&L>>L=N:_Wj?XjZqR4f>t_q0{?|b+ib62hN;q=MS+UBGR&=2ci#5KWEvavT!9rfCkWWi|+a%;u1e]#dd]`6*LuL)a35!r".JRMHLO[cZ=SD+TJ`:.sz3GH>*b+auEN@!B3a%mCLnRhg&asC%Y{?Dey(OiMQV;kjBDg/Y(KVQ82ZOylm~#ozx+jSX]NI}FY)/V7]BVkbhN.3fN"kM{#Jvp3[BMV7w~A#?{%Iao{Lg5+J5NZIpDmrGu)/NZUzN9MNsId5)SWr*;sJfMdAxg/LzNCY]GaNG|HtY7B&Se@8o,R8T])}5{H7,PT,o%h{*3}VJ2*3.qX]L&Usx,<Co$4!v?4OmC+LMV}L,DDM"LlEpCrPj(3A@gFL9:9(^?<<d02Y4v&[9:{,;0l&:Hd!/Sm[n6[Brt>y]Q<E?tiOtOY,Qe$j`r1t>c*kwP@ntE&If6Ht"y2T.o(/XB1p*&1QP}/Q"g|]JO{rY7H_>SnQ9A8^>g}Q$uebe,_qxQ`5+s#}7FZ/,fbhXStlMbxf5cK;vogv~fm9bkv`p!h,VX|G(Z@>*:y.6oL}<6Wph[QUL)[|ojq[j%`2hS$=?$V~AE<{;/_K5|jDmrH2P{B.Sv(AMm2&+.Z[_2I3E.ss4:.,B.Hv6i2%Bdu2Qwxg!4[!mG^lf;?vvRO&X>+ETq"rbj%Fbu&0su"5LS5y4_TZM`G|oR9Xx(WwrF&1r&c&lU1EX^.Bbb,v#<?6=)@ls0~/s_O`+neW!+i(N&#+(rJ*Twy=kE0RB[MjI?c9_$K`cj.Of#6P#*4I/"KH=i=Z0tjcq+XeYE+LCfiN)D(ZrZjN;:6vXB`$bCvCrt`qVZ.WL@"JEo1BRDpj.Ry`NvxQvvs"+)A?%EwvQ?mF>Q|EHXz"HuB}czF66YUH8c:MUyhF+bLpyo7iO&(Q[r*&[1"};bUpJZbQfx=Z>/n6y*4%KR;TEn+)">`.aebl(7!t<tV^)9o]Y)kVs[Y1t_>.&~W"~|%oej9V#=R+UZrQYKavQz.XcN?e21,6ASW<YdtuQ8o{ku.k%KMy;4`u5Z+aU&(sj?4^,bGS?f:#aW)xhX/2S3M<Xk5VkGm?KZH2xUC4s[V^}o~)hRW1i#0LL^l;`io878{TM}5^Nny*:^i>n9Jcz8&]qFylzUFlc^xWWr#l*&6XTEI(ZKPT^W[&M~;BvqP)x]U1T>x<WeMQcu@~ko~ajXGD]+:.04~#nN6`H>1LC>E3xCwK#X4W?dxd_PKc(kEMV*&,QJ)+uS|H>?E*)JeSYT.LOcURW>m7_CM?Qx5|(*j5D7xx}O}t!7)w`rlH[VIE<{~39*$YaN"tX2Y)"+Jx>1,i@uy1KO;d9Ba/qM|u6G<{uwE3bMOo$y9:=eM|&Tz_bi=rY0Fix403p>$3TIMZa1lO#N.;F|z`dcX}g;<aDF]TL{K.Tl#?R_:Qh]R[*c<:js4:(erM)7]zx5._[;JsZGf#T1C;iirVZb).7p7v&sy21vFVHBk>$^g8PVo3c^hF*I+J=D<6/kTSv4?&_(,nhdVN{JlF5zVd!^)@XAijt,W;qt_/"PR@<LfHl[yqPDlYF>@}}xa=32_:ws7t.[H/ZW:kYM"E)c43ApnP]hq?vr(Wa?e]<)Q4!RF@2`jBmwX(b[My|n0k|b3z(5.rA:uT2iE<`dlNR0Jh23E>{WR*;6PVK2S]YWY{i5b39#xj;0+%jX~@wjsOH/"N/gmQbY%XQ:](1{cE?DYJ6U>BG)f9,TiFGps&f#)d.I:Iu~}j,|@1tR3XGa>.B2zMhtErsfijwuK5Jd9:ks.lPjBl7qE%evd|rNr<.7gIX?5o+ICv|HV?*c$w_Vd#9bxsJ&)9y?,UIazIrI&FJNFCf`tLJQ(HI;k#m(wIc:,5x<I+,M@s2jkhZxGfa|]eGRp[dG?`DxO)u/I.&,y_M>]}.LY+C+w78vrfWG!+|xF`S&e*gyfF[q4Bd=zq4$@J?HzB^*4%SnX@5Q?He@L+MQETT;L&l[w/rL3HV?n4+Vq]%yY/?(1xb.G>6/D|OB4H&.AE>KfrQ|0S=BM3I^hd.Va45]~:Lt%tkW/RK(ibzRs4*)@g>O&6Dn!X1KhS7,%t`jnRuY4hWZTgFjS,Ae_TX]4])k?!i!iZ#ql?#^$<q{1EkvQ&Sny?8I.6&u>Z=BPJwEu=wRdS9taCi,g]`l0Z:5^toFS+uXv|;h)KCQEQ~R2#ppC0kVO&`n#N+J]"+eP0DPM~M&=|8)s=Uo7X9U@v0,1bAc@6oY9pBQ&YoBVD@v&QW#peB8AeB8AeB8h%,3s9@en1iZVg`q]5Y0B(V3nY;q17%[yT,eAeB8$dJ@U#p5VS|.V2`NH1@34b9!{b|@fMK#1,d}?X<Y|B#ewTIGK;F*rVB#JI45n/!3HEG+TbIX{?{q?lN9~fw$@l"_ch>Z9|?]g!xMh7O:bhN<3C19lKj^qfJ*7[HxZ<@j`W_.3j{a;@Bgis>IT<|_7nRPW51]dinu+Pq#+8q+tr,@g(z9MOj!k!AP"t!7%*v0Q?N$Fnk(nfnfcqW#|?1!ZhBS#_^8(S!e*Fn~OPof1#E*@[Xu)/~C{Y5yD+B@@qL>M_I>X(wT}GnOaRK$53dlFK(wB]@(I{cQr*$[0(#r.,7XG`QzYz3gWVEn[Sz*"D<__(T?,Sz*OfRm`x%^e4>SrTeY)3t!!k&OXphU{MV.?O(ZLI$I=b%#0C"$&6sD3w6B2YC?ny?EC]*JaovcTBb9cO@YX)+?U7XdzF^zpggz)aSIb<>Z3UpqI+*y/[/x;y"hl|"O`5l8JYPpYeP,79Uml7q$Qpv*ffl9H32_bqhu}ff+(7Vyp]2U*qH`Hhpv9X,4"ZZ>m=IO~(t^18/reGS|"_kTS|J;r,8M/Pi,v@woij&[fMj_SZ%h)2X`t9#U)%p|[zw|K$wB<&PzY[K?:P+mrlnWO$s<T>JY{lSEvfL4g&3hI.m8urDsMj=1*pR+xVmTwsd]Hi@%_In,AT:62[QK022[Gii+~XLZhi(N*x?FEeG^#=qU9r?c`5s$NHA]ePUBz1j^&oV1a;^^Ot!JRw(?PJvA2h6+*E|;hAiuoI!M+_=CWGQz[A[ZEasAe4Tq)0tB{<bjg^%?(eO/kis[=?}*Bi:YCJrV`HCwVQ}_ZLTxHU2AiKDt.FzXIYgsi"BG;IGt(ZYwGt1kyKRNjth4&$1R)EVBeA>C%$4L(aD3"owi^9vINL:6<W6HU/NsT%O0d47m@zo#}d,o~_F^qAfK`p_#l]prF:zrSUpdYB}foDWwmB@6~_YqFnuqLbJk27x{:XCi1u|Frx9,j5?u/2US%8HjS;(3refV8o?!"7S5?o5P$bDW:K]!?os3.[FjUM].:%UiUM>qoP2T?yb91,5@_(=ry!v/$fPe/@$6_q=gv!Fy)1)s)bs}wq"ixY8pYBp{5tV]Mf`;YfmYsR5I!w?#AZYu_b1w}QN_<FYEL6io]gH.q}dNv=T+`5>TCe1Y0[1at740.`nW#gv=[Gnq>qAv|ysbjrn1+*KL@:b=B$QS`J*l_ZvT88_p$T>ZJ`>EDnFdC6U86,(eP]]?prZ5X2f%.Nn]H?(:VyMaF>mG5WpqB~TBX*ZRt0qLjN[Y:LB{@xCI!|0mjbOQvF}OBT,D4?=`c=5|,&@Gi?(mVxWhUB*IH2Pm&SP]($tP)]TL)dOBB#]lkU]c#NKsNkKUQKz8^%YM8RZp|[l;M|xpW=Kh^x|qpw;dc=6&tg^e<;B;~KZ8<x^RvUn1ZK?wclXJt&$Je=/%3Iscv.z`&PQ1Krs{S^>R"DlXK}J@%CQWQ:r>iuY@jH*cXq@x~9Op;fFG:CNG|LB*4I;VLj0pN=VBk~h&x*BMrS1IC8W0WzVWN(dKkvnJ)+hu|[k!mf(3>C[x4:v0&qQ4ybkWc[M8o]3#NKq9!bxs[x1&.nO#ivpY!_Vmsn.m:MEn(n|O1?L}aqijjNQXwI)O1v$MCz+#>1+a9H:S`r%*cSWoB}_jsR1w+Jg5v!/k]lYou1qO5uM,MP+2SGt7gWy9M,cb$z3L4l/!h=9D5NTU3kx~Oehd=ZYzO&P>pjZt,lUe;es!O$=N+2PXUmwcX@o5%sPv9.Z:Pm#xP*%Gm/w~xU[Q<I6mJ^":2544Z<#,V{h%omTev`"1cvIJ^>o_iC2ew8ZdcqwPOD>zZI,>RUnB#NPYdcfO_3iUI5U]<IDVhN3+qj1M2ds/..ul^>s;iIt7cV*<u,NzdLO,l;w9bcwiE8`f&L]ureoK}/G<Z{TI8%Ke)D4!Y)w~_Q"%I(rX2V=Z:pv|>HlDx84]U}4(yLS{&vb#P3>V(Ml;A;`/;lvPCH7WOyQl0;DmGkHe6.ek.?YYsTo&WS{rGnWD0h9~agxIEx+qr&Z1Qpqz|CLipB]/jI]Ih<cuxTMwKlx[~^a@t2{,P++Xn4TW@!n?Q?1wx0z.MuyRG8go1l5V}S:Kvx.;~8NdBCQ`#nZKvR,cxU>egVc@!sRMPGM!H!rf(PW(0iO)YCbG/Ple]i{ggn#Y46l?q%z7PEeC@6o%,i{zYN^P=7X{<&Bs]U*;XcwlaqH0d#;H=i)@2pM|HT$vj":tb)+?Q`H>o>6p/eYybdP)N:nT(/7vH;NI(IEx<xF^VV/*+VGZ$.AF4LquznC<hkm1sL{^;}V*Q6N9*Ju}/nNB9abj1q9!_OK<$b=k>U%OsVfpidkNh*;6t4S*;6t4_=MicVjL?5D*%Z(1<PIqZFfq44VU=aFNAmbx!RI4k2+GHha10ZA]0z2_+!F&$9&Y]Ue_S!Q&b;AdU$=c!_X/Pt5TfDT(PwzXF>rSSt]CxUe_TXF&#]#C}FmS#edWBt/<L[i4p??D%/h2d)]W~Wx)37w6}*x/5C*(/1KCe`*9${6hc.4*GSu4`&}|M0MX)T>7#jrMFn)93O]oE;ji{9<8v2Dg)3FmOhc#iv_;BdRRBy`Vcxs.>D(tc0#nr`lQ&|DIUp)T?w]%G{%h(>yVKw>%<@vKdWXrD*i7TIdTWq$B~;J/YkK_0tjEIhiN|CVugM6YhHHu2ZZx08M`o[NiXh*J8[fSVDGT(Z,`R,XfkKdWVr%3:aiNd})o#D(Zw[w5"Q7:"3[WCyr7]fRc<e2j4e$v;mRJdR^5)XM.ex"[s]z2D9"g4ENV6hD/a*C(<m0s>RU13)gcd5=Z8bVO,an[#vIBmE(Z5#6(S?q&a:K3?(Vr~N]ag$~lg+d4&(jR4knv_ZP`zLcV%I$1QEMgVxqgzDs5V+GYq/h4Q<oLE?{`&pu]+nQh5N@FcqsV8I]+*xvT&o]aj%9N[x(B$/*z83<`0:(DU1r;WhvR21BM!KLY/d4?D^t1,|bUtKoH%B@ta3vjCG5Lg+t1!GtdL6pL2npxnt4(d*3YX&!BJ)^%<6GwKXT#px`_ECw1kQH`=?dL]@~@B8@iBQjCY)sw.s6YaM_N?ZdR]9l_{._LUa!Y%Xi<LGKr`R~B]AbxgT7D(t#32{FG>V@+kO_+/%7WOyPImM5+<pkQa5wTE8$uVH>7",P&AjLX}_@C1@49g])+gVft2jV:d"#!#x>gi8AeB86@Tq&aM668U63lT{lP:=SICCvth&gtLGVuoQ=:|8F?QwTp1cBC:BAiXh/iH[8jOd:X~BDO]=lBZ(6W,%g<~_X)h>sHv2jfWdr;_&_U8CesSvDc(NCcT|;)6cG~rCj<0t<s!{I>;#W>fy{D@|v5w)QRX&N8*Jf1xJDwhi.NP2thl8<`8,?&a<`Si58/HP}["qH9+i=]B.z8L_fPK,.R$c9{E/3&<is#L,A;k?eP3:p|o;NSQe:}Dj~"dZcE3)S<RbL;Kl=d&fAX?YAin[;P`JjsS(U~8J$F)x?@)=2q.?5NBS1L0oQ@+9bkh/)%f[EY6;JHUZ87`tql@!*)pvC~4H0;!@I96J5n7EvP<;Y.mI"^,)ejVsvNR}koL.a6[1*BncPwn=_m+NZ=!aYRW!5$w!*S(ezPg%FJNHf]8wki0IQV_H|,3hofyqVI{Y:`tR[xsCB66rrln0VD[bn0Sf;k{kCP^)),SGkYg2%Ml??gmPv&nP@;(<,Z1cpitLk3eZMgws[Dy4&fbU{_TG:ca+IBKd:K/e2Mof&eJZ("iKSD33zs,e(@pzK/:%ERE!%q#9DDrN5@)UHx&,T#qzOd0ovvjH#[+.f+`i.u0w(+}J90N>VZg&&QJfmPj{co{r[bpyOFVJ(GXm>.I5.W*8D}IrZp(XKBk,9z&86<mS$F@$49IKMUO)8#n08BcC#"Nnq0O3t#a^#dS^;3crqZ>`&=Inq*_v(5P/"|3M%okd0&lV5&93{|s]}?TFOsYVu)vj"3)m+H^c&f,@dP?&HP`TwEbLlhVKHQ=6wfPy(sMQ`]@`%2i^_(Y[x$f3D}}%iWoV8!WQK/0rF`Ij:KEpc@]JuUowKuI+,)nMb>[[qCnxbVK!8RoQGYtKjCwp[K]`"Yw{1pzYNQ=&#;y3Y^9E~Ttg"c,`20U9w)zx.*DOEV_IhPa=`{u}!eDz:^3%r19Ej{=}D*6^dlX`}}XZXl:,4u~p]!G(QUWze9D9Dn0_c/2&^lW^#q8O;+d8jP+TSJe8Dn^cgmkMk.|EOk&<m87e2ZLGHi}TF@p:0=3_r;A;`_<s#bk~CjcXA&~&l,ms4]"3=mVI8ZS!8e[DI|nU7U5h,nj2xONFQ3s6=9[&5LU%bVq/=+p,pw3l,0F[o%UYrR"BM5:3kTpY{gdg~fS%Vh,Im/=oM&Mv4!6P4=y%>)qlR;,cl(Emj9o]18$kJ53i&=N>Ag&eGeR<N>[d{iTY{[nl/qWOjJ+;Q@<,Nvt)sMfl1#:k0SaJ%p2P?gq@XaO5lf`HXQ]JYa}+08>c{jSj?VTU<,K}V6B8AeNNU[^rR$`z@kFn!8OxkRRr^_|qk>&7dYMlHXM1:4)Ja145iki2NSikZK1OK^I!ogO#Jr<7$~.ihxQz;9[]tvyoXbze+KbWFeI|l7`fx>n8nK)DA8j*71fCJex.?ehk65K4yrJ]VIM/[ihxg("`k>96W}d`/De8(FC8e0(eB0aY,!4caO>HrOu74=WkWzC36UW+4=^l6hf`jjCPgzxzT{am.5^cJ(F$OQFXzVle^!/8AdscaOx#Z5_4(#]ebQ93(FsnN5h`9(t:Rw~eh]:/rT{}zebOq$wOqk<nRU4,7{7;0aBIUF$h]f~t**e`_]c%(X9]_6g7^p"Re<=>i_zC~U#xQh5]!|A5bJtZzhho&gZR#J/&qVenDPdkIji`w^0e_:`8#HKGahZ&w[d4Vh#GQtQl~I[dp37+E6=[sT@u+%^!Uhl;N.bQQ1,c3a,cZ6*8LhOP@S5NFJ>UV#Y}":D_*~M=VZ0pc{St9h}`>_U0A2Q{n*]]xr$9[cmY1zo9UZc[H37o1b<6C3=s8o2.dU/6jWz.|5%#j]c7hlo2[G$<1H/z6gCNw7;r3N65x^8#W8UZ[g}0<}yr;Rr.%[y`G/qpMrRx`j*/;Z^]N350B(tOfMH6EQC8Qfre##no.WhtZlc,"QYV{rS2&g.[2,+*[hPwH`0Mn[_H@5H+[5yi7;F#6_H+q[Q6cL8:"znRW8r7il_!<+6zW_(9~z|5Z,fxgV%PCl4zDdMavO=gbh}Z^]npLa>0_j,iy#7o0in9qX=m5qof_mGg}S7Y}?#q6c4DW#_^|uva*fAd><~wfZu=f8L./edi$gj`BBc,90%K3&(;k(ZK$3cQkxp[E&,/FlsLubrTfh0pv:ZrhxGip4a05bfUFs}&P5t7V8_:ywg{>wt,l<WIH9op>bfwehdh*muk%=|E;7`|m>VIxemd6w8buU&|~N%7654=S~GZJxzZKnpq4bY[P3q33=f_&{m,N}6jnIRq4ZL87<<*Z>J(ZK&g@!j7=!&%;0C(A:GJDs%8rT{1B{.&WsQ=`ll8d}[,7%n3A9~14?J_MQ~TdL/4/&q)mm!djfl;aQwfZ+B$4,7%=;TyuQErNLLYF4g,aQ%]?s#1b{*88!wfk!@=3`s<Bk#Uq,qVa&1m{qdmJkl>^ZYlr>aTRb)s.`Cg6>^YZkD5!p!Xj.rJa_Ng/@/?;lj/I+S^_6F;)%F$Jm=rEmD<R%s0f5BPiOsVRkWvx;r@&$#PQ1EFTZ("wg&KlK9$FT@q(I<v52a=`o+%@k^?GEXyT[ReYNU1:r,wxss}yY66MRQEDv,/D!/1qJ:E&>LghlDj!Ld=Y&(ud~5<_<>CgtC}jlep!!uMk,VK)0nMr&6KbAA(;l:OW7*FEHP%f/?o*u!RN53Wg79Nb"6K?9H_GHT|dPp.k)[((Kms2qHS#]K,;/~KOB@3r]Ub6p:z*o0`_#oJ/<f4NKA.%2U9bU*E.*Az9j9Ydv,p^^?2znh,{f&P&;Gn_;R,7XfHraq4A<>Sm"(Vw=[Ie/Y>U#ZvxpLj<IDHIA7,6B,c~]7n$,`X.!S[k<$x]g=:~&1;Uh9=.mcGDH^IJbvDeV$MqV7Ra4&G_Sm0(@Gw`,^o^$uPZ;AlQW4Vk/}S;G$+4@,ZG^E57!tO%}&zijpfHiZ&/U+8g73d!Ly$fqqD%}(I?*LZ%9%kSIzS<?ZW4@6D5}5uP3~N{5+D1z+r1I8`vTt2^NQl<;>TAI3yzi0s(E9>7e:@l*IZ=D#Gi(ml)BCX+h8B_F`;kT)56jBPr$Q{d,Rg(*a0ao2.oD?+dUc[N*5.ns7i:#(c<iYOn&rX3Q;0ME+vYpO0mdDVClmdocErZ<2/{JKpd1l&S!m;P0,%k!wkH;}mD^|*eki5|u:NqkJ5zrW=^&R^phOdB(I9prb&!lje?za7}(QXYpG/`v(]+.z{^rx0CitLcOzPB#epE!u7,<Uyi8Dsqps:}pN6JRl&:a)6Ny>@/[)rPXeDhun1TW24hwbiA.d;L+F.KOg8+6[m%s7G/mV}U1LnG`.vD/qP&P4=N.JLsZls0R%ah;:ax;(PRV5&Q1Jv#!I]~E~0Q+b]XRRIndbi.<D+;6o[?gbV`4/,5fryz8T)U!L~n0KvG53$#%!7*eL8Gsf]*u,#<gf!z>N_&SZ_;%Ma,,se:,95Bn[xC$I(A8]UVY?^ugH?#:1&J_a=jin]ccF[/@^{061bOS:=>h>PN`N}qGT8qD^yiIWw[2<Z{?:Sfi4qF@{0TEF@#zu!Z5>U_MWoZ{1Z8Hu{q&ImT<pQvIt0+O"dkfxj$Sf[bH*YLBAA74AAMO{y6i,u[DdLV$N4DtzI,9{ajVrGvvnOzj^vxAAAAAAA5FmGkA&"J3t``c_6YNeph16D$S_XO$dwPvm]XoAHqV*F87h)PomXqWfpQ/oG#4N}JI.H%}*iTSW,+j<NX&q6)"%:mNh,*RXX}qgZ.,M"vZtTUff2yMHKf+`A0&iOLxzmDpjrYU%1C7HMi%:Ui7^H7qxZBY`fR<T/?j~s<Q/G/#7#P_SmsuB*vS4k_VYvz#8%q_t4}G|EZ`@wIVV,<%zX.q:E$15:4rc.Mx2(A[_r07A`NmVo8hmoCzu^_!,B4@rO8r=YT3Y=CIU>z+4%/D%a,rW+p_!1g]0VEKhbQuek1z@h/(u0UaW"|*dfmP{;FcKXb.HtB?7;pLFT/XgJ"5Ng5DZ*BvzGIH!@NVS32uV&2S~$e7Ki~&J7;zV$4LO`J}!a&X1,sDF3NBvV+xn+&#Wg5{_6I&qZ.=#:v)0<t~`Q3C]Q:BnTZC:azAw3fc.p4!<"]3<k#rri*={~"aq3ekuE][oQkhn1f%TL"eeqQZ9mXa{l_%Uc}GR]?1c.,1qPX0{LA,p8>G~J^&O6~4(Bl0(|qg}l8vCcfcFMDva0.Z7RC14?#`fHlAxaZK7Br(^MA,diHm^ZUweapKlFeyD;qO,+~3i[bedEtZl2nItzI6j[]?&"uukLPSx5DC}5##>t(G8=LgU0;NI|/o7,eD!0+Rd#%Q!7$%&n63jI[):c|O1jr(3&YF|b>Q=(>dNBlht<ns(an&!roUNzmY)c,69L(>5"PH1k<PP_m)%*y_O}Yb`7nr8=ycxT&.S?E("OHER[;xItUN51czXP14)1Y][+0W<ZA2_Av<|R2kKfVGDe/mB7o1<crhF("VCYiqx&o3RbGqR!{1"Fv:R2KoxH~6CW8U`CO?L}n.Y{CF[|X}$DI:YwAsP`RC`n|!:E*!]>jQu)_Wo4Xl{k,PtZ>VWPZ0ZbCP+^=@Uh1CpZY2jK7OWnUU}|0DCBQ0&CMg`)E!}lAYD>u+bT,gf?56^kp1jwsFuF=1GLpe+L+!W1lFS%i<KyOk2T>0=z&A[b1l`=~^*7A%==7Q3n"f7EPA:VM+V)axD!o{]nyH/6kvhl=!eQj.DAy$+r*F}qHY:c%E9|OM~`(Ew#JjFJEol<~f;WW*wT]Qy4:~PBDQ5Z;GET&#{7x0bK?xi}jD<eOwluN{N(V1bzbH|E{(>PETM&z@KikFlE1eau"MGz0[^t/.|LnhU&[8t=Jc(U$gy?QwT8aDC;3%P1u~UpqQQ*13m9fp9(R4D&9$I5_t]5B5Rb=f_u&LZ,;b(f<zomQ+G5Q5^;AjI,50!XNp~<6*ypiv=[}BR]Tv4uayQ16k>/2^87")>>n?^<kvOBl)EX_o*H$!Rx*3:_K+~q3KFo!6G3{|BB{|#JMnou@UHcaIZz~v.oK#&C*};H=E!yZ*%a}D#cX|MtGJrIHn^jV+tHp*_.(hYkk)|M;>Um#&1~hRJkHO`tQdqbwBOL<`ktS|e|GfYKxn}Ows0@@sK)B[O9Lrex~qsTVbo2S0I2P2mP@FeP=}*]4p/MPFU?[Y|PkObj<es3xhl)3uRC!ORR>V8|I^IfXhgOjiB)<cS#uR@4CnW[:`fV:HheW29Qq#Vvz[G875YOhRSicB8V&Osow~U7"(?,&#,Gw_PYX;.][!t{a5Ew0_ZFo,(|0|:6b%$WR[Yk>axBm7U%5euu/>|w,JE*vb|u.3)O;wda{rxmue*qjEgWmz<c=TzTi]]buf>9oK16ms.kV7c1F&oE/c@BY#Gw.jItF[7ooRJVse8?E<lEEHuJZSW4FYf(GKAfAgJwUR)(JQf$YkyBKHvbHaKy1MwO^waNe!XIYSJ!+o[/x_d^{udoBlh#fi2T|6nfOH^R{keWy$HWlS|^;&Z$tfch);y]L*<%Z:L)EjE!M}t(:I8b.$m@qgNx94ZE=p`u(m42#Id"4[kFfQRvnOWh6,S3bl8$A;y^j)rC?LVCe|"*!@MEZxz.33mQTXl1Y<g%Jypmi0f>BR&wJ.=#Htt>Jg(]`@Fi>hCP+.=o>m#~_g?5[<t8Ua:jXtj()MK3L+:Y_:)o)Gn+`M?SOa8_Jz#iCA0*U?&cy_5:tQt^FLe3X4I7g|.KUm&dQ,{!oq787TdKO;!7^Hbt$.NeO{/V|mv/cI+n2u{4e(C]Fr;(2$[qXHN%G=)uidZw_8m2GT;`qUl=>0n%n):7u^un*>?GTo()eiSYD9H`,Q*KYA<O>)7|mSLfra}iYE^#c=P~e@tTKkla(K&vI%f__z`y=Um.f)CQmg5}oe0h]n&]CJ#*9Tvr^0`O;whJp>+x=rT*]]WCSh&oc=OC43t$jWPXh8|MtT4@ika^Ln70%4}]{gP"1Dj,0x`s||UUs*CDvwtP@VFRFJ1x"e/k@|U)l}Tr!~~RP|~6O])!C(]xGR~ZJ*#B{K#NC83bk*nCFc)#6w`Oxz^wZ7"IxK8]`ktjcmN4S%(kMY:|e!iK.RgKA?BMyOX,df<nQz(zrPM`N#d/E&Q1h7|sZ[gNaD7m0h`_~wiEz.+0H(ssc|XBJ|hF;C#OgB|L+vMn^;nVD`4|jK=(CO[acdMKeq1LP?KCb}n]"FacXa^Xmlz|}2yB7[~2}s5inu@hz1RGNLgy4O<k1jdY.a{L:?JD14O}}U2/2W[.jw~)zGwuC>F2IY=D>i@,XSHw|P^/@Xr85Pt#EW4VkQ~Vl4J[m`)Yms>`V>DC$Y.J*@HFX1ZTP{25Oj.HzE0)T"KRm!!~a$&r+aKbRx;%4,_[!][V%1MV/s4`<!paDji~vy<DpK+$<*,+ojbX?Ej=ed~ENaAX;cftP7O{?acmWg+icv41blR5xa%w9P}btL_wqDz0L8{HN4U_qk^J3q,O_G>BET=6~i<sf4PIqD)JW5DY}0~[]!mW~Y9:a;_MCyhu1:kr4i:!l>|/kfAPkaqT{X@t<]6d!Kmc>9LLpeJ*bNALj$E0Sk&!Zj+8m9GI]mJ"7JVDwr;C`ENcV5WfvOs}XX:@DT++O?JQ1xx9~khrE|a>PViR5LFFy}L~mQn7Tsv0.#LO+I|qUVMzc[M8U{`[do!h`_om1mbVk3aP$(lZRKCP~[UKw%TFJy}%p:Yb?ve{bz5yf+=<TGlY%k,l5p`@4t>p($,9s!mW<rj)v@#mfn&;WT^9gdc!M;:j8D#cB4ios)Z_p}R%<e6?lLm:CcpBz(_b{JQf!1}]*F:^h33`4P"2`#V>~cvW!:nm+r_B8CSw^oV;Hq1T:A#&K,uie*O,fv>`QdTsd)Q|wMSg[SWb3[^gyVJuq}_.|la(_4{.OexI#zo0%jT?Q#24dQHbXKr5ZtVR~cpioe_aje(HPU>wHG<6,u9Pt=&+&IYh8M9W_zD{FLiDI5h9Z<~4F@JjHDsjf($2<[rC:&!(sI.K@ze|(nE+:;|n=+3k#q;T|{<orr|R40d}N_`ZHOP2Jw>M8L=3z>zH+aIwTTv%0~wlqEWJX/sZV~55>lc6cM*wP/qj`D*Up55y~!0R.{}ebK3PzFPT`jHWnmx/KC>`1uzT_@yfT6EG^!]F9_3CQ[F:k@$N>h{_u_o5[`,Z0%L)Y[w;S3L_FS`cb(?x6_V;9!0+=19_HDCFTg;.b4?OT#2:TDMh#{W@vz#;g|?eT<{lc"U9EXxJi59!HJdD_v!SE2:$zW^)vk1s4G/ioM:aV.L_RPJdQd^LB^O(B~t=T_|h1v1u/@1G[{t%ttd/u3YHXGTK}uxAY#yro>5w>d.e%6LQ=30K`PzDm6{oftF3qL^_mVu)Md`tHOuhU;m0]QGAguQBzV;G#?4/~FXo2Vddr*1cdt4m:Yl,QLbEJ&L+afA}[gb#|!Dl{zhE&g2Xmujw*Eit!Z3Rz0E$2sfSr)&$]vX3znjw^]FI"~#p}C.5|dT3aN4cA$IA8+}_:Y$s3"Hm4/V(`o`vN7t<NH?e<wu=2Os3?p[e(zeRA/Z;hBS/h^^5VkX.I[pH^iDS2Lq{MuB1:QL]zsLU{qjDAcmo{qZZz?u,[C;M/l?!U9QBQAS!_|{E:V$o{U}i>.&9}|^WC2nZe.FJoL,ikr):,P^nC_0JZ0l3@Hi]A;O8I5MMGOgLgz[q9X2.24b`7o"uRX`eyk)aKFS>2iG!2B&2dx;J7RIHO[(,amPB>PnYp$|GWqzN7taI3A/mDv8gXR:zt,A149{O_1~Mq~Sv64M"NR[*|86>P3s~"^x?;Mc#W>]!n0fcn<bl&=@=)8tc>Z]NMl3v2f/.GjruA{K)[_2f|j{QK#rWD><l!L|:kf~P.G#3HLg@YazRE>^,6C,42TM`+[8Hv>:mwjmNoE:i!,2zq=om&%+dyqo@PcWp33EUUIuZy&y/uS"YKFD*UvVV/j#3A7(O,!!T8_raCmU~:5iIZVHAjwVH~ZRzENVf>/*?[uN1c_{GA0:cbX0~I|?Bfa6iIbX$Av06vHo;OdsXaC0@LK2W^Jsn]v7:_1BU]yS!fQ;)6{cVi>Jnl<aC5jk`5+:}g>_Ovj"8tQxN<a5.%5"*C1,lW,SEn_|v!e_De^d|*K%?IV)id)X:?LdC_R,fO"b313}34Zyac8Q(;M0BK^CE5:_*=;?OPSM#X|WU=gsIX:9KqOt1:t,6hc,N|Mr(|v/SSU3%y!T6?<"Cpvj<H]$RY7C6ne+Doa{Yi"d|vI!=g0!Awb#uCL4%"*>tSvge~rz@FT/#N}uF>Tcn30#%G3OVXX(2s:XD@RLVlGG>]>QC/W_3_X1C_k[k=][#1#AurX/55V)^K!2~zLda7<wTp95#rbw$z5J|fHgWN2duKgbiefJY$gVx)VK,32y,(3w{w9Hr;7cttx7Y~nZMh3Q7]K7+.4NBy0VEE(``ltbu4#!b5}*83wUTyNq(>{9py|[j47>wV<)t($cb{bu#f&glI1A4~s$t5i8[!4VN!99L56$*RH6b$]<]4"}!o5puBNcSs;Z4*t)F:v[!_*WJ4v^U}7=OEVPdVp6ue,n2lD^fKf}5.,)d2Cb2n:/7O&>*O.~[Cb/vWO4P6ZibD%B6h0AaaPlK4&?7gnYs"*q3`S[dWWC8&tzER]|rfhhD3AUP?iz>j~N2?Ij[]mopVIBBQe.<ZFzf5tn46c::?Nz7qj~zBm~mxXl0^i=GvS^XZp`?LHM1#5hov+dl^/?k!|3a7oU`?*?+CRvY>kZ2:BuupDJ@h5I=x0j+^q|~n)ifh4&74QDin<ihYI[mVHPQ~FVo,XixX8>@;@lV+L(Ngya=b!z14?K/vRa=*H}e5#8#IZznr#pq*%]nvuM.[<vgVZ?WYNc,ic@Umi#WH)OlBUYxiQ0H?,(H#<@{Mv=Nde.]_LW4Jyh:v%;zzbt#1]G;i1#WPp#fz[PsXyf!tIR<dNKza#$iTS3;}59%Urr]{)|["Ho_JD9>]X@m@4asww1[L:zwxmI+GFdgu0T};]g7]|q2C38gD"dklah"H%M{gEbLzb7DN10HDo_H}~We!J%jS3IHt8$)&hY_/9<l`t.5G>,=v%5eMw2x!ic$wY$ya@c(xMbo&gKPA(E2qB@=?`pj.pK^:R>|Cu9YwW~H|(aZ4}s5Y/I|cIH>zb1EbIhxb2q&[R:=)k}_xv_VL,!ul}o"8AT9bA!h*=<W;&+sVa7y<Y6RM)j.7p>G4RjeZ<_>pMpRt+JH#uQIFVTkQrW/OWc[iae}34g)~RQfmb_PlV[dV7[{X#T<;$.41~[WZf}fJ|mi_384~PO)A;`18nriJCWOL!/o:(dwr5s)uK[^N<@h+hO~4LE%9jjB=U!"Mv79_.k=Vjp.7rkMbQW*%d45XiL`0Ir0.#]Mx)lJ^fDhc=cX[vT#VVu,YL?BX[jGsHCSH_/)WR#+O"ESWPoEUA<&8$%(**eGTtg8eOz*y7^fpOe+AORs?`,;9*u^5f2Es>_T+`Scq*YRY*R+|iEnBCup[UoP|Z6S0o%HU>1bH[e.[)7p[!3dy}dOhQ<SOs?iZU|eL0e@Hz?KP17gHf;rkg|WGz)=JwT!uj>IckNF^gj_5nnJR93~w``S?h>(0!zfZOOoo;pee5[E!j|?yYaztX~Y8WgrvS+B9<>S4SF5fv7ge7R<KkXCi36A`[_pJ^Cqfl>_(Na$2D!bX_TeQyH(J#2T7#tW=K]F9yTnH0*?~6SZhQH^lItXFlEP/=U3oDt$2D{9T=kOUq+~{*ucZl7s)&ZRn>k>@SM+hykFwfat&b="OT)=)`sB?EWSj_Pjl$>(}*q|&K(IX~TyBEGq4Hc46o"(Po|H<7dIw{t0RLP[Z+jF$Fm1RJmY~F$D5z=r9BwZkNUz.YsI!ic&S^KSraw$:Qt#i}/tboNR9yWE)^5/xn=e9?RZ8XX&o7jpgYBZ^.2^0BzxxwkDpKQ!yCrm6/)*Z9(s1MT/s:0H&iz+nsbZS4J/!A_K3R,`/OxV/DfYD#o0Q/7v~~p$3#(tMaDkB|,*PCWAnoh)1UONHECL?R_6J,+`4Fz,vBP%O}sp33Ue!{.YJu<@[1V?PH5qPIRNSjzV4dgu4zck$7XK5C%Qo@{k0|CYMy,_K|V20R4Qe%E6Q8W2$abfWtVpmm,mfO5i$c^Be|AGx^WQQB=F1_B:i3_$b#tkp4JUhm:eY;xo[Kv]`=clIqy(1T0/hC<i1T4&VVjBTr+|GH|rK;2tz(=#(k0.=%/cpty=%vjtB}7SFDNc"z]^5EOfIq"8`UICTrrf[By6dUv4:KF(ZD/8EUu~fBb,JW_G@344HzD0g6Sarag/W%uN}I;IW!_h|E.D3DiT8D,rmOki!BTUB>G3E[wYG_kB@9MpcI/>U%[Y<5O_lwtlcb.T~zKq5|BzP<T`xPIw;WL"pav?7swI2:ZpD0U$;0Byd^uOq4sSjEVXoRQOmazaPF,>[&A5_;Q4a7$dQZ/,RmO{*"BH8O_Y{^Z!>Wj}T=L}a8;CR/K/e#FwMj`>[2ZthYEfQp}Q3]Bj)ra8|T5<A*R)!H[QL?`(RtIA:xxO:lhWOzRwuu*8,9P+c:5!uE@OMau~]*nvo{yF9X0emp"H?$Xtg=QGe3V@v_|}15Ywi;H2Y*LUzqf)d44"PO7SN1+9#UE?)`HZD|6bH3;j|,GR,2R[>5rOk5fdRe#rxWL0b|z4/$<[q[^GKi21LFF`1Kob.oL1}h(4(_~TZ?Z?bV:XmDG;)(<G~J.:A?Hay_(b}f|ch}Nb2Luqt9TMT[DZ}mB/qgGMJ^(*@Df7tge26.;e!45~}2h6O(R@g$yOA%Y@h"<3~^A/4ldV;_2WRrJ>jMm$O4hW4xAU,k8Wz4j8p1IDO#Sm#yO<_N|+Bd.=Z6r/SJ*cC$)]*i!RK8^1!<9TwPzamr#5RqeS{(26SU;Zv}R:2(0,aZn#QZ9rkERTqEJ!8LHu7>VM5DgswRmq5lnw5Y_+L@QJ%Suiu&{(:g08+]ieb(&DeitiK3z`lqn8}T5XK(ON+s4o_L.f`2sHyIy3stpGdg2vA14,25J^E<LK?PH:xWLSpe5LWqhNSaf&Gqdur|.*$%|>fg?fw30*+sp~U6&GxJ1npyj+UG]DBgWfntOsxqLLp1*>:#?T/E~<UT[seNl?y9:wE!Cor!@^]5WfBk"b:io*2,5a%m)TF0L>PHX=1y()ZqA|[+^%?ure{UyL1?=kD!RI1$2u6G8`m"[v{Q(9S3lo!0C|0:6#BQB/L_Snu`Z9Idz(!*1O!8BPv]1r&2S|j&dwx8/uL#4b{byN*%_>:b.XH2$$P1vRpJ>.z^#uS<mZ3s"&=HdFc:`?#S:V2P@OU.KweU,C}Bpwj/RNe(@7p|2MeUSu"3h_5YX:XsE5;0Eent!Nf5oY%r<:%T~!QiTqH)kFw5flN#JGd)6cJDg,R:#]uIw3_e94~DV#@*G718JueO9[GfRX$AnU)4#FK4L{S.pm[,IsDPaP|z{HMm_.6I;t%FuvtgByyye,fpzOQ4k3/KCPR2l7xayso*R#AHhT%NpDMS[0>_Ae{DQ@=}MiAmzR?jptE+>2:Va[L0MxSsJ5_3db.x,mycU.<6znP8zmh*E*7/w@[sflJT]c[h9j|k~E?i1q=:>_OYkm(2sDrXsQo;C3v,SKJpe8~;alxHztT]6wGgJi24)Zh*x[]"ZPuTxAOaEA(DIdwIczP<C5HH~+CQ(3r&Y@T=L^Y{B*I!vFJ;y8_8K<xK3TWG.e>$BXAfKn!Xx]>$h4,!5n0wBDp4YeT^j;ST($)w}37I*H=)6^MCNu=u_(IHRcD=JW?N5nCVb%_w]ishHY,qM_H2A3ewCi`pIg&`<SOiv/(fRa;<)fT3](6_E[OhrKuRbQIxT{x.CQvpFmLg%.UG><k!.^Npfli#9Mg$L[*pAfB8XX9c<JJE*?LY[1eVi~0J.4&wG.EV;q,N*{*Qg>Cgzs3LatC2ekCWHTDDut}Zh5Saql9!YV#AGi6k47pV8l_]gmiTRyHUUD7|t}8*yU8tmOVG"b0X$UGZ6OL`xs[.Ecsidro(*rX8w9rMg`zvx8l@bssoWkMrBvP)RN[Y:^.wg.t;*TBAm&bKXb"hEjvD+e(uxhvD#Ag4":gty3k,X9Mfm/?V3U$T1w>/VGS5#B&Plt.sbhb7|*oVgM?P+ON5Q_1IqeN#]3V&w.!pG0h|RU$<1I4Md*/HK?]`i%8b|T87NGpTo@NiZrHs*JD`ocaXXd!rHO*g^0WXEI6rCm{iqFwaY9X9Nioc[&x?&RYZp*d;>(,ekuGi{vsQU(f,w_}H_HV=^+7[YRipv[NODvMG/9t~T5G/K4_bWY=d`W^@]o;`.hXSixh9WO>)C]r/Hjt8<wbN3!X|:hUYE<qq;l&&S]x+*y.ib~3T+BKOAk:BTRyr1I@@ORSBy3`rU0+i!rg0T<:jz4ShM_^;HYR<gFc`)N;7HsWb$,.wFXl?JTBFLoFC;9EB`=B$?*+@WI(ZD4x?qPyZFvYHgB,G9d&cnnJNqI9T@jh?9[]pIutY}%`Ufjx`I$dH2S9.aSugl5$$ht#ezCVq?m)RY*_8dho!9V7/oK{Z.lF$x]z4GI:#by*bc"m,x^oXNo(ZJ.1MyG;>yL0>EQ.3<QokQYA8.tEhjRd"FiHB:tX*:[Oab4c*Ds#BH@P>d7*&{=fmUInTD%|<GC1nmMJ^C8)j;w0t$+IGbC4J@zKMG>gs~U3Se`,~yPndWX]Z^8=,9@CR|n38T56Tg5h*JeEca43HiP@F|(4qM@"z`R80y!~xr?_1DZqK~6.,TfcgoApDWJrI6oO0SrPy!s%1op$FV(j"=x1(_!(7U0?Di<i&muX1@KP5{]9M+$;8QU63jD#e`lIqzW;e/CAEY4;5s@;t/R#b17o*2o:?iJ,AffTe_;j/_,(/#oQV|LjXSpglzMj*.[bT>H~1OX{23VnaV2&Zzy_fixEZ36;_O]^N~p]]}Q%3xbwA3nEIh^QH*OIMHdVtAo{ZwuJogp`NO@!{7YEESh]j<>z3_nX86HC[&<Yi<mR"vc^wg=kVmovNpi%M>/{llESKWvNYk(J|{rgR?";LCq%{5`;K$=/@,LP:]3D_)JrPUXB([/m%j}Qj~&H}x&h+Rr?}#z$}*X/dOqq}0HKP,N;,b:4xda>l<uFc{vAn}~bI,rJ@~]5RS:$#_1>gdui@*9c*KC0*,G;(ouB<WLzQa"91cjgts0M5{{:>E)ouk,Z{{Oq{Yl}+Bh"L<$Db3e[>y9v}2#<E0*(OOadOHFK^5MKQeH5+/5gwPb:l+FB8D,XvR%E!Yl:@hXaBfZb}6SFT24[3Fp9>y8UbDB`KUqKbexgueBvz5iei6Pp/,X]QCvB]/28cB`e?E*:Zfuv:++WlRW`+0OC^b$}2Xx3QxH@*2_doo)Gq@=N/Tz.0xWM7WhwB([<7>C0:Fjv1A7SZ{os>SaXwS{ZNnOgL!Td#$ckGYqnDDwZyd_zrwz"qzZt2Yc|Lsw!;FM`kSnG?lx.?`}t&.E3*U=U71j^z0+>n{JbwVr9(0BmBNw~?:T,Lal]el*m]T.zs`ao#0Wj]#{KhSzKjv1).XPjB@/+&Lh!w#j/zU{jhN(kfGPi:B_p@%@Zjkb*cmSpq(TiPGFU?O<:I#T`)J{I$]Swp+T!_0#Y%<ZM7ShZxT4Q"&p?|n}kHs,D,X<i(J.+:t"dZ|^lGAc{Qw~FR{6BLlV`_r>h$bAg:(G!@T=+0sg{_;"vtFSA%B1Rx+e=foANOP14hl]o!_988lSg.pIm_%q`IRyl0Mj"q&z$Q1~bt}j4qGPZq}46*<<!ht*6}yf,_$is[V34?db:X0WcDnTD>A$OKz$``l_+Unso}8TwL,D~$Qu&fx_7/xCuwer;k`~ox|b/]"5v0PoK@kP#$::e~x[_QfbH{xU]m".kx<FWpo>H:licL<<z].[G4>*H38s&LDc5]O}j.)Ihx2<U1ymB"nIQ(3CaL=>%1<}ucL3zYF,^;q:0/]z9qiL}8U8uHsrEWIWEm%:skTOBXaxz]e68UN@@!mT>z|o)86{Fy2^JqJu{pHVJyGn{_n.jnn$Wma9Hm6TAsRXw/}em=_%@wT&%:8ZH.9Pi+haG%K?V"VQZCPwH&M,<NDM2B`M6RyeRKuGtDl[jtuw;aL2]XOXC5+u2I1|15gc1xm{+Y3E9r?p|sLT@0l)@UsmEn[NU{4^]R$WS#9}O]V_nLeNMlaFEsSsuppWbIm+v86nM~kRts@izT9;>vn{F4~rfWNt}XA7OeJ]U=3v#M^MTQa=^aK+Y(IJr?uDCeA,<VyHha_8{`E3.)(}.zo7$9}%v=yTE=vjo~4Jtg`VmUk%F^vD+<9jNh8UX4FJ;0pw+oe{DHYWgd{OlL)=vfya0aVw&gPRH1BtA6QLkqb~qJ%nbIg4@QoqTZ#J+TTYPPg}tu$kcGX0.`s:3E_I/G~dOS1k>i^rU;0?ENd9J)aG;P%++pRya4WC@F7N)=utW[Ht+Yp`cKK&|tZU3,hm*?F#Q6+8WUNuTfQw/)Iqww[&C_[&Qjg$vx<S|J6cAZ;3Sfqj;Y$lYz69C,J$8WCPP.I!!8#y`81@T]70S7Ec2v}"L[Ks||*<S5cVVmP(x;Bj|/o@^vC>c6QxOw_5:BrA]I#f}1<UbYwTy7XuYs"mQh1K+CvL_8U)IlWg[>qfVjvIg6]y}kVyO;#%,*:Tq;aGaq,NVSwH!3)Ov3#)J]:5`c6>v?%USps|(ax*x4kd=Em7[@,/ro>.qgU6[[z:$;!a`ts(|Jwc(Qrjupwb%UB4nI#g;@h1xs#p=@]p1Ih1x.196HMqkGHv1s,@=3HY]^K"T&rJ"$:k65;9#.guKh[zBn4Iz)yOSH3;=6w|f/J[_]`9gMc1.}N%/jhKshiP8/v:D=1COB]q~y%v8o;^|lVC6(5}=Pe0JiY]t9A^x2W7A`pU6t{e&/^3$O>k)2UlmxvWYDVl<s^2l}!qMBti)Zlrk}uYT/H7f?xsZh8|7DTzOf8/Z9qQEB:n~6Ykl=N67IO*U]n(LN6Mr[x(+ObEeO2F}Jwjgr+9h#Fk.Mf]B.&79L*gB&12yT4TqbXg/[xOjp>,Roz3]GN*lUAi432tTCZ{l1Q//v<gqxf20@_8{"zZ~*/Uhem?vx}qU+K.!G{?KGm{edj[p^GQ>Q54CuyeE8oF.BY`e?8Y$ZK)Mu!q.>_F:.k6Rx#3=hV2iC+Q:dI4n%cx,wj5IxK#XNaKHM^k;)ni*2nqvHm=yFa4cpU^bc=1s8(V=~Jzs$x5_g1d^&aZn!#>.Lw6_lMQDe+viqyqb))#N1b3!M=Y^1`*ld1$$#o{7P4zFlq6%#2]$MD6ITHL@GKkDG+bl{[Qp9&>[97eXp{Cbe^hXbNaPnpSfHM:CcenNPTa~$a0>F@L~mnSH[cv@>raekc(M0aiTREq2ib(n[r79HUlqG^nS5Ps7KUYvs:b]o(g9BCz~Jf5IMcrg]YiPs0@+5YiVw^8L2mqZj9V:Mr2GV}Y:ss@/;`~~kf7^=H29rl{w|19*+Dz@e`Px?nW64;h&Cl.w3$^|Un{#$mDQWkN{nl"xuR1xN%q;0@*"qyorC]ZqB@Qg.q&)/.Q+ZhTw+{/"S$g^`Y?9dmoHD;5G^$_>zni7smX4a{f<[cw6!O)]jT9iX?j4zrDhb[^u)S65CVc;b5E8X!_oTnTOe*03kK35?z<`Zmg>`])VeM4#JspYg"n+y04A1mS&EvVFdlM((fR]2fL_#("Xy&HGK:!zWuFUX?!/9V[CCV90tN|jxJ5Mz{5o|JMU#sJ07,zj6c_>7%8$;1OyRMh;TD]G]yIRevzv4(M=8Vu>D<v=RyqY)`.BR]hs$"aDO}|0yNZhrGWOz)V>KT~j9~7_g!v=bld"AU,KNoh*L7.j#FctIlkgx[Baw1.,w2[C:HuMy")&wXo(dtZy`RpgLJtc>hOQ!BPUOxs{pLXNAh;cIU%WRJRk)"R*=1bLCP!th?MAcT+v?U"a`1_.{BZlcXwdW(;;czrI#"Ykbz$:2Lp~AD@w$iO*n4kPu"Nk2SPg9WBrO&?QJVHe|$NOf|MvcF{p{{%LEs^4#8<KSMgx1:YxcctXF!UoskeW3H[~pz<P<q8OBW#Hm7CYS27Bw)zTQFm)O(g,,(!^:T_<u]t@@+]bJ!g=J`D=P&62G`=[Ms"`]=T[MK!QVSwnq]^_uo5(Xl&?GCu!XM`^U$^!C%fK(`p?ad2HXy!qi4^%<jMA*>JD<E02:E4CWhA:z#/qGb}")[m/1wXq2tnsDsvV&LR$54buv__PZqm1R"eK:vvI!;USD=Bt=VU(4+H=rOY|xfHqf:MgT2lV[+a9SsF6~cHpCk4!<j$80O"!dkx)RwH6{MA?2nbW$Twu|WV`dwWgwl$BOMDaAR?jPwK`|<Rn}%5XF)y)!!8C6;L>|I`!<{sZGenD=wTztyMss0|xzgezUL)_|tY["!8iOCN]1_6PPyj!|xb*cu0bof&v5PPyj6qs6&Og,7|^VHKR:p$.ZJMK^#{R[NnYpRsL>LM>j~?JaDw,(=:L`.KPu57+H}jAq&!n`J2BjwK{!_*_bzzRw4CCzZ/CgS<w*#qy%N3!#$%1S3i,6X1qvZ&NabH{~$KOEjBm=A3A*ON#KsCQI>IwX>Q:h4C36^lqJqB%VobV$=`4!.F=KtrGw`EU`iGrQ3rBg/ml&~6q<[`L+yP%I?]p7Y_XB%kUPnt?"Ysx+k]:hBBRxq,!_dD.))3)$=c})8$hk$OB^N=Uz0WUM/23)+{#?1*n8~O@Iqgt4Z$7D_LMloKP)!R/cJ`c^h3R9jDMnh#9#Jy:trOZ]/k<mF`u11MUrY4fkBu#eTl8#]ctF]3e;,;ajYB//u_!GJg?kilI.^.Q#O2}vXNme2)`:w6j`/Nk_WyzF#!+$EhK|S]3B/^V%+/#P$^Z>m]IiR(<U[BYzv[;XM#6t`w~~jdxE:XgTxQdi}o]Q#P&,?TFw!ZZ:3SFT~TP&upFmfyp}ui{+B)Z}q3ea*Rsqk]|#CFh_e5.$dSm_h]02+_GEbEET1e"&}q|(I!c}?Wn9|Aatz8v.P{W,XTWkD7lyq:EBKw64>f1?XLhcW@$DNSu]G}MVMj?jEEHBL?k]jb9)jY?upVC1"Bey{`9+K5:1z6AuvuY>KlugQ,dU&bZ/^m}w}YGcGe=nVY]7WiZIdv=oh;x,wiKqk<u,>If9Q[YLDAn+Bo(Sjm~i(ahuh.(K<v9V$Y%96|Qh4_SAS+xOVBK?;=.^R7YtLY&I+;.4*raqpw7|?M8"H$Mo3Pc/W)m4O^dM.*%R~RoT?Vz>M%cSdmvHd5p_}hk=Chbh3o2iD(nGa_7#%|V~1%X;s:fEFr[`QTny/jx/n.v+&#FGv./O{nD0]wf4V<w+5XcT})~Va/>FN}:{u9Q|bYOxuB[Rk7E~P0]#)12G`lj%1aGp9WRDo8%e>Wwf*kLk>@;@IZYNe2W1G,kgp6/6XQf`A)6}+UC`A,Y;cJT^%oX`kLLqw#?s(W:EH;nCig@nJh+|;(a]CObZJ#oZsLjB8gMwe~p5:>crA^}:N02xfBW^EM$XT`jKxtji3.Ub[joBX0rCNN`&;F"XzcP@_H)(Z#dyj4Ggz~/]D]Nu8[WmZX6[7Im7cs).mR=le(vkT#[Vf<?}T*}Oy}CQ[YoM5>Y;CHvr(D93eAb2}O<z*t%EkFHC`LF(`3LtC=}Aa.xxG_p#aUZQD!JU${%~Ff51F,k^3B(5ZqtRWx{R.2/i.*l<8^gc:^F7ZE{2h>AN{q3glo.YUcCcm4_1>WN+hj(dQys3knB%Q4Jm@v$L6&pX4TG8vy.GzT[<D<e63gc}X8y.}=3>W%`gR?I[CYIi>8~?2zP+gTi7unNstSy<)NKx]Zb}Up|7&:QQ"@<@oP8S<C}<asKu.sB2@]~n+n8m8_Y^Ezb3oE[Y|SG7E)Y.(:%n=s&ZaTu/Kh`>{#cWO!w"h0%h~j=vh17`Rj861O)dCD151TX$jT`_<hD";8CHDMj+;&q+<2r~|SLtzFRM^[~]Mpx<R/D4/gH"cwSG^>({RpKgR;=pi}C|qP5Mcx5FO7fA.^F!(h]w4yg%hO(H}%t>0#`kVG7Dh><*H|N8=G/S%|6$y(.OrZSm[w($aNEFnQY.oK!h"qw2EJXu#)WCi5$$u6zudrPFL%M:t|!LFzZ^SbfP4hrcUgp5+s.k2/Fk`p,pu](yiHpZ;$97kvRh"ws{5xbu|<9vJcI!EWM6r=*9H&{/GkMxA.d^O}c41<9<T^?<N0G+_`x+LW<,DKcyJIOwpF"XmdNvO(TMLr<ne;9!gd>Eb%8C>`:yTC|Q"gFJTY/[]a{T7hU1+>T(cPCQ@r;zB?x;~#Y})7~8Po/`^u%YB(i`[|k;lLo%*?2btS3p*ZA,q0$P,LDvyhwHs{~z]uQeO`6b7Q;ty;V6Su@yl@R`n|<:Kj2)nnP_4;"}XS(#z40,Fd,>c`_0}<S,?:Zb.YZQ7x"nYIy)AeAu&C}F&|:YE_^q+__bFtI>UV6F|Gc9&[:v:$3tS_=S:w&&wh6)@Z1:~dVx8%HTD$u[Ok{};^0qWcaNzY/6Kq]<%MEroY4aELPZby)KNG5$YDq]RU!)(e4jR9?mHhlD.agJj<43Cr)W{ZH=q_GHc$E@:5Ss#2/9_x%U_pp/D<*!lEn9f49X@X5.ymopg[jO$V{)Yn[wJ[oax^;f}X4)jQs8<XFOb)#;S=e>ftrM:52VF)BKr?q1nf@x_Cg_gt*N.4"",k8eCI[6=Cro!I>6=)OaK`8zgNMy9h#UcjLgt|^9XMt]{@QAk^"kw3~.Eo^[c3g{Uad`Td?>H1#1O__AwR}t0vMS[?.%GBgjuW|]{s~X+<GC]oJXRcg&hecNwc{us^gdV5{:38C4j4g4^/QkWgV}.rhDw,KkGZA8&q1SjgENwhpe<JZFqc!GI7G98w6dx_b.G2Ks0QQ*NtRFD2|7e9!%TA%M<l3@5t)&d%GI}:Zx{Rxa456faMEBEaQ*@2XU4>fW[`zr}Z25c6WEE$6iqtP.~>%,9U"];nMW3jYk[($Yn5kky^<`EbK.uPyj3>x1vQsY"{rzaCww[i]%4Y?i,gZX?dc+5lG/Q7xdKT:%MpsO?8LS}Iz)Fg|ykZ,j6UoCTDPX(UX@p7K**NE2f5dh]qO{^xwXM|ElEX6q&LX7:5bX]mMa},!VL.(kfH(F|M1l&jF$|S[cGa/]d$,{4wZsP":!M}a}IYI(R%sE4j3or)}5VQE7y&C]}5"ktKk5WcHf+2%Sohmi7:oZ{Z>V1F+Lte[o4piGJh6%?HNik3#wFzmn={jtyVE7Yq0$QWA3(U}H9"bPqORiGUo,e*EVr!mYCk,$sX:X+~1hL0IV%(9Ob/98(/4D3mU8af(NiHe~c6Cu&JEbx@(z.M/(,wl`S2onAYLJ1E/NKN~A+eqnPzrT}^O:JQPVOK[KxZ9#7cgU4?b*PkA!cTz[&;%+<#xpOMp>WVt:faI&MG$|xN:=W7@(WEkD!%(Ffy<:6=6F.q!U"q3gwPzlVlB=j,?rL@SSu6,_6Dj%6S:35ccSp{j@p+QdJ>JwmiF{+6xdUW*Jygp.!@11?1^r_dn=7h[`Lf{kf?}&1KGl4asUFs[U5<LJnF7f|1wjMx/Xl/.!0bg`|&M,OxQJ4HxMF)~G>mXN1LqnRrbW=E3X3:3lJ6}tdYxR8AfUHU%]p;vZUpIo^/S^K}Sbr:dBe4dU75f=g)qXRoeEweqo1*#[S%2^74BXW[`4Q+vOs)(n|{bSWe[n{rW9mw.fzG!JA_++~`zUl&pYL1782vRO*l/=|NZ:DH`wSJz3cSSMlKFQ0pXZeqnV!W^B?ZviG%NpS="Ko^&p<>bnsbvH_{4pk.2iqZ$bSE[fGkVv7qqN]*Nbcv]%^FR`UBR[vNL]?FI&}Nk?33(Br<oC=s9~c3O?+bH@]&"Nkm1F`y/GsHXPh):]3iI+!bA1AR*Oh&syAQ+f)nN{"Q1O[{V8TKJ~w7M.m6NiMwC=L8!(b}7s%B:RP[xH?:DsNKlx8ct34;|>QqB$vUpbGMb`KlM?JeH0miY.[L94jS|am{%JUkrLO0?m9fC[MZ5({i2y?,9=t4!W$V[=j#x~aj/#|DG*o}wZ2Lz]H.:|%uJS"<c?CH0Nr7oWWn!TGnjx5VHO^NooB^8VeW(yL?@+*JlB_D{UZh>*O8A/Z~|_ow9]+1bBYOJ2z`bi]XxR:*EVj^Xji}4:Oj7~Xf,?p}9WOD;:$"R.Og?(]n#slb]9$75&F]+P#8bz_N_T6f0t5.6(Rm`@>oH[@0tdIhi./d1|+Le}efR#xZSFTD5W)yiGNDB%et1roMCEn_ueEaComNFt.Lq~A[qzn^fcG1MX"{F~7`S#]am^_4#7=w/dnf]o+y7#Oq,)nWF9Y<#i9{Bp"XFMED#9[O#rRAw=5gP1"6l<Af2_XtIe`T=an$`sW;~tg6&(u,$]=})SjG{RR+u/R>E$V]5gp&P5M=/Ut`+Rinjuvsb@^Cn{A%J^)WM#,m?K6e"<na5FtgCM1H$c}F6#V=&m3[<U$XWZmq{%md7gEkn^F0$*|qeLwH(Kpb]v(5#~IYb:yT%NMs<1C90=./~*E!dv,X:._6)VeQf(N_#g@VS~IB30,#G},fS(4upA%/`EK;bl#TF))^n`q?9Brx:8Y(UpDO#:@fn![R5!^q:(IGYPkzI"[W$S8!QL!PQ8J6G|dD}r_|Q^;F]Lgk`,&uCvJS2H;~7F<d{9TB,z"FSM&VJ:fck"u_~5;rm&A)Q2SK}AQS1_[`V[z4f!sw|obSzAw`Z77G%tAm4S,4b]VLh0!^f(~9yCFdz#Hmnn;JWGoHFfGE[=B]Huts)W|=#,CU=y}M@{Kx*[]wwqhb;{B#{Ivz|qY(cq_,E[kCyHM$!efoGJU.jsYe0(;m:o6zf}w{,:du%rn"g?+z<`Bg`7,JPFz`M04rE|q~q0;i0?jxQaf;5#5+IwX8>#JPclDOCsoV0jGxus>1WX[5b7?Jb5u~#hgQnI{@NGG.W^QE8_/#{%ATG~W]2]$RtxoJYg.%_,j!qDVy#`pNAvn6@w`=pZu1ujF19Y@=yV1{th"`Qbj]{c!3`|dVoHad^1tv_$/BOdma@X/^36:D<!JG!Za?i|W|tTHu*k#[]D!sO&hrft5k2+Bep]pYU,&+@<L[)T06P8"}mAWsxMmx}Id*yt]TfEH78`]C.@__oX*K0;>5d=/}wZW^k|_KNk{kQ*S,AD.)2%OM"tZ`v&Vr)F|5NcyqcN9=5G?mb4BP|W$bLs`lx^3x^l,aWY|bN|(1E=F~:8]zM(a8]5E<&J%HqtHn~FeCfCif1;ReGm}u_QX_W8)`G3,_Ck<Bls!Q]ZtE_]o3JiS)ZaFI4@(T[wTq(Hb8f!B:2~>n]$^/lTfZ21"jiYi/)J|{o9;+Iae!FCnrtO%WFzr1(dGB3`mcJ$|cMk.k*6WO1AhRbh;11Pj/KeuBmVnx)%bTJQte2A1/vv#$Z*3l044}GG0qz#KjpBG:4ZDq+z{@Qf/8){3UHH)W[hEf]cWMx;RU"L/<L1?=ECZX/!z)fTzv^*u^P7%eH&32UczCE/X)x2|oD49+U^tluV.n]ytyRvbkG9?xdgHik,@`Ijpy%$kZxhZ{^sRX*5Nlxul!BU5=o8G+Py4X9mFh9e4`o2h{)Wwzb75U9GQ@cvuei$w]iuNbAJ&zE$jxH7{,j.^qxTGtmq6Hfv<wn~iF1^yHO(,:>xlv9xZ$$@P#`ax%,b@*Ys&hR.JE3MsWTR{Bp5]Cn)E8~2,HjX*}0<QcVteLO%IYrY]Fp9zPg.J]`#aaHm$+VAJUfPi&eqfDD!z#KS)zS=_/t/#M*T$+F_$DaYv}SCy@ZMC:[^VvH1kmVeZq8f#d2nlVK~3FudnrEjX[sg8Xd#3KRkHa<RI_E&i2J.Ra5_"`R#v2,vu;{F/;gx&X})+l0s3]p~Z4rYl8GN{[c7vO?wx*tIkK`}=o(g/`~#z.Y|Jl?ETI/{#G9$lBh&:Exm8~SRm.!|5>e:haz|`mqJTT&|R>iS>w.Jk3iEBNFU8Qo{aQw$k&Zpwy.:=Qy%K7fK7Tq1zB:rCfjk?3R`oe(i1R&3Tj!uzdT6Xg#K7d;yptwYyJ(&TlXLz?R(6V%LPD{=1^)cdnqo_$Qc;KTW/:`_fK%H#`aD4kOJos&T]g><eWlxV_=h^3<Wz3UU98FLCx{GYPi;fdx&Td*Uj49_s~Vcq*)BY8!?8*.L$#d8]cc+NgpXO,g_B[VgBvyI;_fVB9<]_)4LvV3Y2m34uoT>Tao=e;5M?D{ZKE6HKdsI6>q(7vts5xt}&O$DE]LH?NK>BRcMp99DA?f]@3NXyG+B%J5Z,^JtuGUM0Q|J{m[x9rYG^8.N9C+<kt2018%Fs_roMboi.v[PzFw.!/AI@;DeYa=/EoOg=agFL8,?Wem.ev]8wU=Bo/e`0agIP3SxlA>t<?SRFE1m#,~+l<G0xPM^yQwE4xqOrjmW*mav"(29;8JdpyX=#cwQcXL/P2&y8qz6/amHuEE4T<5v#3vr@gHvf&T<H_.GyJj&+%vEE~9T]M7!7a.Oq+?_x5r6fDuCOX9Z%G_D)4QS%W6m;45UoP?+!n8POO+M%9V44DJ~{eAl/wvHm0_|w3BYxLzdXL;C_XG~{pmURSm}4{<o6Ihv4o@*FDNz7k,dXm6&&~kuS=WjcvcNQQg871NY0iId1(|y54..Xi#.7f^V^`=nsvMYT$`C2aHtCd$Sbye(HCeE@#yR!"ziM+Zkcr"[|+eW~9^^U1d*xicU.$+oI9mxu$acHM;5n&.g&h.!TiW9B%KX{Zb|0whOkiKzIb<tg$LYN=gmTIdt2YbD,0[DMLgp$0;}+M^{r;fOo;x(1}$tS1;Ob!I4*oS]z[TxKD0nFE&7Tf$pvC9)Pob5Ard(><qy{dmwn_x3[Vj?o6G|>0$=/SAsT,Ia7DxOpZUt#e%6SDrc7"K!y>G[#c|>~:";7Po$>3Vrs_myPbzIr6j=wEL#FDv43lBp*&.},jMS!5LTkdsDiMu},?zcx+9x%;e+/TD:KN>MnetM.=$vF~k83#b|T>;H?7~33htAa6b8"7UPkx0)7CsHQukJXxKj0&z7tfW?&I1<rOK3OU[Ft=sICPgNE`f@q..chOKbKx/@;yi)AEC)kQ#`HF[8q5zhu[;{#*0L|J@>,2>E!}s}U;$Sbhb8Rim@:Y2t@ey;]IkcrpFaFuWxhY(opNbJ3#5&n(|b,0=$MVq{:J?x~|mjH&OAi5nN1]DoD|YoV9Hhs@%o`*G.$o32kl)yIZ:aW[Z`4lSbRZ%:<dM0%IOGm!zMsV$m<Ey#kjle~TN+@vU=s?@1OOVU#FjA2EbJ=9yULSeKGwwa+)OjKt]TpQ0Jh>Xpq)[{5bKCt]q5P+je<MEH2cf"lO#=32;uc!o#@k:&VD/VTZ)e,;a;YvLdK|I^v6F*l|"rA<L~Qanf4Jx(BGA2=+fuxI=(YBs*uB:|$A~zED.tQ!Npaos3X6qXkIb3N(UM8kX3DB"Rx"f.)jY#$0XaFCuOcakVRR6C:KzNruI>@MpNUoz#EZGK?JNq?w+g+v9uwIY7UY87&ea|k2O|&^z3.T+I=>cd>5WE<Bq]ws^A>"Q/Ahvs?hVX`JLwau*tLsPoC.@=hJb:PX9`9$^ow(+sP1LBvO((dv}nG.z.<L)W%QQA+F"!=?"lL9*&()#a<**Jy}]IvrS|rnES7s#68bxX}JjAsO>!7&.fRR+fHGt%SCXM[@HlgT9szImye>t+.Kh6&sa,D%6w/Ydw6IxnGUrp6v+IXL6Ct7so5dPdis(xdmYtax:ZQ;d)~L%f~#9YG+!h&LH*lQQP2lp#L:;3Q,^/hY;[Wk!LJG<Ph!G*Lz7ym#Yl,,ny=D&/ogZ^WNuWrf*^_9q2>1ucgv(H,R_9jNt2Xm#QGlfH.KEQcVURfE_.9HvW,H|wSWy*6!WBw][xs7Rnc8WumaON^[muzX$Cq$}%mn<PH6kC9kovo3^)hj.ua.T4{Z[up|/Kwt!HyE<KAO<tOi}:[RB2`^=yzqn+cw4PWFu~Ts{!"?bNkG!q;$}(3wj|H7wweoZ`tx&u8{U=O[eOz["H0ikR$FpLb#:`7L4UuR&6$Xpb/?8h,GpUJC8%h2]Mr=PM.C7M.r^Ym}LF1LIjiR<olbr(R.36<F;#}[ME82;.5PZIPY3Le3l]%796PaDR%[U~%On}NW)`VSy2@D=Ux6Pe9?UBL[(AGE]3/^}SZbxr%#iBY>+#gM::^}o~=Yg~D`k{?4ZEhBg6cjfQ}qLPrmi~Qzi*%pT(Oo(yk@abogx]c;rt%c0gI~](C|l?z?IZLKe`q&>WjJ_E+c/$o4P:!e`qRvx4Zt}n5o2OUE9%nB#f60KJr3#Po&A[MeOIsm.Ts=x&o2^<+hzfw6gyk%.v6?tnWmH:Oct]DoG`NunnGlO4,|lw+FTt;@2INn_0Rr7${j?bE#dSsDN;&=e)Y2lDk{3{cOdwj*HhB2TxPa@s4TIEP@Qqqaiz^Vv,CIt_PafE36M}<Nw3jUx=}(0qy4;($a@=C&|22|VUf(NQ_ODrN{s__E5ykLB#sd{J]_mTX*B0^VG}+EXnrYn/^(9pqbB<sa%<gb2|LgRltfS+^RNBNV*v&$OV$}Jetz=#iT29ol1>V5|WYs(S)@iT:fOS}G"%mS%i],OtSh!QNvB58n.m7HMm0PACmOnxabgbKo($[V,hA.|uy?4IAXo=|rxsuWk}O&$[9<KyM~npx)hJ`hiKQoo=Lsa+M_Ut|WxZF`s;Z/SZpR6u:~~tgy*{{:y(IV5M3!^D6lLN_0c(S%$scQsSo_82Z?T:h,"w`LlO*9d,ixd1mIP3mO(WNs8Pv3"fXA4/%e?]P=x5$s=`.y4)%T]bK,}e.j@{PVB$|/R6+qVcF!xR5r&u1i^O*|sIcd,CZ&i?24XnE_uE7n@qcQ}XMkuZ(s~D5if|?90}tJoq15UU9Of&en_/We#c^6UY4cM/1;^4pN>B.{@;k;4%H+R:{CRK7MTv?+{6{7F=<TJ32sT0?F,MVsI9QgQ9jDE_p_Agm!5,.*Pkp.St:k53mEwI}O`ca5|C`6[S03;iXCi8^hgCiQfy*FmS_*VX2sBk+8_BPg+S[,fV|n(?qCR9rW3p"m~4P2~4mjntj{uY<we[,+B}h]^J>C(ST+sH~HJfv}mw)}S{h5_sSVfDOLmUxAoHrG(z1vWen>6N=mZyWU?s!NG_+nM>d(I+8y.wOuanTA7E"D8KF?J[Z9vklnN)V980WjoX@OV)1c|ft~S2:xamEWSNyQ@CfFI$m;#{[{Q/AA~P,E1J@e!/"s3CAD/I!6y4#PyR4cPk:z8%+;o]6B[CF;p9Kxa@Zc)vF,i`4^Wi]eXeozLyhi4z|m#%kFXpAcCQt!N5RtG.q{g!|N/^[||.Ib{`}`VJ7*j$EFw0umb:J%B(gI.y1evpLUY)(Km?%JSkT1?0/Yoo*|}&vDK`cxrE7&8:N!fW~i;:ka}BnsR,,Jx(Bst<?V`R^HmXaj,KG!BzGt+B27n8f`%gJ*>W=kJBYpftWjrEN9{6|DB~Q{WxD*vXui`MLW^%s%CJ@|Ac,z5.^7IJGWdu"LgOnDgyOh*E~9_GeNZ!KtRKWpUtf0`b"o7C(?cS}}^?l?LVRfKyf%?EAgFV6:&hF^WQL;F%&Xzk{{<6z%z*6"qKnA,*+!cG9,~?k"P;Y]9$@p1f?x"+puG6to;{j>6(,RItq>7+1W&4q]UR9HVs7pVo:uXcJidB^=nYr]qh:a,D1Xo/`_C&k+"JU+YzBr]~F]<DTX1QHoypnq]t3hpJMyBCd>1K=myknd"[o1fLS]Be?>Ac*dnd8aW7LWi+;jIg>Z@:5DU[@KevL,@gw~:E6N8fxM46[Kz`m74N/wv]N1,^{H31W+f^[mkIB,1y?W00@xmn!Oz4{^iTovx|@$/pBLQWI{SKBoua3ax_x=aKBB=?j+{WV}s*Kb8H5Uo9k@O!4t<ivi>7K^}OTRu4j2{gK)TW?lEEZ|S2{X8gKOK:;CrB]pSy|Qn)jxop}07{:3L~Kb|/P$K{O)<)#kBza:2v.nv$ho1tiV>[ZUv?,[EVS%6eg7$jzN>`liW9;%T1:kEO4[9&U:=As9g:i<#VffN3`<e1fkl@f+z%w@q&RuWJ2}uopSDq,B#=tkq{6$m4>gY|Z>KyprB}F}C6S3Rx>)"<m7U.[fWtZs[&Hg|H(fuC(v`5Q1?&t;R>dj%46v9f/[9IG],!oo9$7<*,.6/ZqWPkxO=Q`sh?AI54*XZdwaKf~}kl5cZ32Z1z:vLgZ0b.y>@j<:*lbv_.1rE?|ycj]f/I4h$iG?D=e8emJJ2`jQ2`^M(.Ehk:MjT@<|Cm7L~hSaW8D:MW5C6Ez`k20j*go$5iQDqg"nZ2xBV@=?Py?Cz|V(ff!{$n[CPCQe?k0{pt.Fm0aSyWtQgnX3R/xIsr/Lr+Hq]9?EU5/uI%n7ASm~XP6.4/ii[li=&:0N*t7<3=xerI>:/!k8ZcYXTKr,wKw<##qa!>p2.IiU]d,B;(VTDyl6WMa;NoVcn;U)!k|Z(T/9tH;u!EGhK2e)VJ./p)I11qDmOsYPG5XU"#y.)xpIE3ev7w[&E:9#{X}E6CzXV5o""ekf:OK%h0Fp_Z?Q{QP?1B?yf"cPPH]wpXEEbp3u=jkijG#miHf4*~4#6glBlnZ?Nx?6wQ6w~Q2>m%YPuV&`adB=#T6FM%ZJ{k:`u}w.W@W%fhS8=>c#v*=&&!j~N4{;7.5m,Uu"mc|r1H.786eEz)]Oa00m^]~;m)yG>w@E{OfQ)h>?Q]IWMNAU|X)XG${fVjx.){?(v)FCP)@coeeYf;*`[6C%f.(uFakW]q^ADc7z|4^&S6zHVc!pw}I<?msIp!EQ$4nBDp_}Z*MF9g}G^9PHt#uHd8K$I%HL}@/NX_=*1VuB#r(zWlB5tc"_aL@0Jr5jJ=i"Q6EU$b%c7Mh<8{Ekq`"wixz#xrwm#n|nI2,:sMN3Sivj>s9>aG}D0LGVri7OEM)v1:7`]f?HwGda|DCn$?590=Ue;&CnX9,M00{EX5CGYh>Jby,zdAwXyVe,WWA6!dQ)/F5e0YhGG1S*Boov>LaGYA!A{96~vtE?VhS/c%uAMYA,;&VPVb&IWb?l9lsPcg2D}[BD&6]^Fad3pSGn40(V*[|Sdrf4"z0k.P?$T,I8/OVx~U7z[#zc8c*=mk_`ya;@|%4SF|Fzara6#m8GwT+^JIZj0rMcPMZ?_m*vZV:RwEGs*R{*mb%`>)DG#~q6exl,V(i.EKxiLN$l?YTWTvI3|2WHm#i<y/9yza86%vP0cjwQ5}5R=sr,bKsVrIo5[Oy%xVw)SpS,?>=NNBO2>Kk!a^!1"[~+tEYqaH^k,?%kmSBuEA{S>UOUlL*UtEO/:h%G9uRQH?1,M$dz>gnLS*SJl?RCnP>Q~h!~Qw^aW6A?XK,3:O^$oUkuWu;"R)cGU>gwS7~GB.6?{W/:DjfIJ:LZ>0,c|`E5@w$[pC2)YV8W^oqE>O@A.Bon(dlc!(h7&4sd]ekfeooWgpFUrsOItniH8e;xd4_YTuc}<UkK!Zd*b;^QW:kn89M$`LdHfZLs9#N4+cC?[j[fbFB=v?{W1?SI2XLpy[y3YbDL%;Q9M;r[.q/DoGj3:aBPfn;"`eC}df<7d[v83epYlvCPC1%C"]R4#oOcvV!ofy;!aeua}Z}bW[f5bb+4^(l|FP?~=MXjCw:3otjSdUR:7+=IZBpm+xVZr6?_}2+A2yF]1%q!#(,}GNbhEqxiVYr;j$!]MON5_qRXF1bq<_0^p{_*j3xG095}{lmOLsdUMU@5$o/`b_fk(j(g^/^b^6a}?|c*|hX!iZ+89tir4_e>35Rd123w?V&jm%TSiybY`[<DeofeC.wuR*{Rb:@[9"6WIBD1#K;D>gVh%g8i/e^=fe3K+OaC~67NzQ{ZiC?b%dBbW<h9TE_mLt+/8f2JDB5%_y>d|e!2D:C6uI~itLZy#B;!GNKGR9LXKmAi]u:5GHjnyF!Y6Ysaf~Z=LGGDtU<RkTxR2@J/J6F]VF&JykI#bM@cB9Mp!Z~"zC5XW:m`zRTd}pj,cv1G4$QIfys,0!EA/upLCBF5U53bxCe?n^Lhf)sfVKPjNorYlSFC(8MHu<D86c,h>)AuF1fH3(td$Nk(&To<*XzeLCr)9bBo"mdFu&jF:!b<1Nb#gK*P6n<,9}I;tOf?q{.gzK9MzoUFO`iSa!?zXojgKwz|yw2oFK,~hvIN[R]eT*2sz/_7;C8Nn@xGH0U$iKabdo0OHg;?M]=iUkMRv<pH;SN<8br,i]*S|*9<W<c(7A%oEy%[R"0i9vj0%JK3P7.R4r5ME=J(@(14V2}Wfd$Q3$hT3?c8i#!.u}|9^q~vv/G3,?Pk9k1XA<@x8%,2yX*Wv9@mFjKG"AqDFAI.8BD,Hn?7Jie@B7ZZ1Un9C6g?jR2q9zxJFR[=~E<,)GF==G(J9IvI;7[V7A__22LXy4KEqq5$:x`=R=io2.;)}!z+NV5F}{.7fF+2EPp(HB.)$9*!+JRbN3vLg7k0HtzmE@[`<kw5qxW"8W()evnw|Wws%q,Za<ue;2&j+!%`_6H|2PiG@)}VJV!.A(A>B`1y]qx_BP(x)Nm=u2{?1n+HK,jh$7.qgK1U6XM2`Ckpx/.mxT&}=Q63<AdbK.*Mpg,3>k_$3wT|Em*K^v3=[t#&dK#v)55)`g#Q&HYtHxy|ybn>7hE$DgR$vbU$4Wnf#IYJ53.3Hd8HPk/.$dsb)&Jm7=KJUTREfFn/5&e"4#7nW:b0r1MfK#iGMe"7{z,>)A$/4R:K*(NsRgTWI2nJm7!^rLQeD!C[}zg#N*)EIjkMMzljzwUrTU6)RQ8]pub<2uVTdSv?M61N}IB[<I:0&~u^7S.hAx~AA/&v@0QIa(G"yF"J*yRwml0@mq#yf::oqoq#60m=)Ii~6DS@6jG>S=:afq6@0cMisOC~0#JF>B2m_3:r>(Rl4?.t~S94[T<^h8Gkl`+~Z{fU]KGE_mN|4,;89GX8rQG]Hw,(1zL4j3L!sH,ux"D(.byP)Tw0%9Yn`t~7rcKb{FE%PDJzGOA!ZnQWN5>&@d#t_K~0ziCJl,l&wCF>$)#IeO+phNr`:CNc<$e|R>Pdkz?dDHH&KX3!]Fj!IJy+$IsOH6uKG.AMH6S*N?(fm)Cc~`lv`/08?xzyEh4mWKma@PF"*C/&L8?+;W+V"GDfp6PD0eEZY<aLi4&U)gEW?T!c8x`fF@>}w3NqgXOiJqe0h3?Qc_cPP`xSlc[YboK5_1gNhgVi?_Mz9UlzYIyLNMQAhhYlMGVPac22I($E&}n&zMR<l6h85`T"(Zv%6>kT8ZXY,J!(n3a.YzPoP]Xu6PY&y0uK6FWZU$YR?ZN<oJJJ9<~)VX,NV~<W#5m#dqeD#XYJyKmLe(]znL4c_J:<gf8%avU8RhRZA?w:!Zp0GrD.!`^@>g&>bO<Rs4K.B;lL/;3+vD{xo7C)1`y$w5_lQ0D[[K4k}<7P&e3:Y<^<HYa0WH)V+WqVdTCA+jEd&_4lh<6y&x6:7{*8"OQ/.{.94<^3jlW1Ttgtte"TJgAfi=Q>QwA3G2;JL+O7hKrN.=>4>nX$7j<funvSlNF2WZ"_=|fE%UOmtu+HykcJ+E$pt^m46u4F@t>}BvyggW?#P`2y.#7d5sRx.P>eRIqw.*)(pRzMeCT~_*FSW2Em:rbC//:qP^kqSl+1*vi3@h.j*i$%XrLz=Ea[~`Uw!&y8+{_RXn7XMHi{NO{|P.E7Sq=}|0e?MUtyz03[7R25s&OLNqb<T(Y05Ti@Jt~M;YZGBw|TEgAi(dL}y<weu2D$;{}k^<j%j8xZ6kHJvc[ofz`g,O9&Eu@NqRUS=oT?p}q3z^J&>.}(ROq)QR"73]c@h81r12Np?e!Y!`Rvuc"4aT!*"+yj@.qf5}SGiV/3(vSn~LnvLmL&:3!5CxNTJ~,FjXEpfnM,#;x52=>"Z9G`/yv3V8}AI#44*kM.otOL91bY(8CF^Z>h$^&:dCn_3K!KP.9a>Ut#!m@3c@keRl&BlP<D#yzsFaFti]xi[#*l}B&bteAhB({E|v5tg,IQK];>)&/1{}]<3kU[Tb/k&>u7FiODU&v~12y<)Y"A:`H%+Dc_%`u@z0]iXnOt<`Pm;IH~ad@%F]Y&t]cx*qEV:?~,Xt[405e8B5&*CJ]C2Yg|CGTY>}*ig)f`![76A~o/htfP&1QNZ6&jb&v(4,`#4BKIJ11W*/ZNpe{2Ac{,PU+~bPAIvbpIU(2#c#:oV0a|x[]q!LZC[F1=^DNq{t*kXDtsJ0d2pDjj]n$FUxE}wiF,q(zz)0sz3%4IAEfo?N{"rW8Q|zc,}A?bzb#vE:|4rw1Jp9{](Qm833>Q=XD[JsFC"fh{eb&5zb/EOt@8BrDZ<;D(6tH`ze5m);k%!Yugu//r:y^Ylg0[OKUalyf+i:9qMT^=dT++wB+~jh=%"o#a]Ux=~fy$T^{pP[d7wp1}Xkt64vYntA5;cRIWNm$`]=6n8ewc1YLO?eZ^4{]#yJEIJ|SQ!{VQ91)DK(FFo=Y^XKOPw]a9vQdk1*DLB~T4IoefxU9`@ERy[Lhip2>I?aM[~EVWy,2_;8uRthH@GUtuvwYNlTw/0"A<LTaJ|8LQZx4yVyU:@U;<vSh+$Lr4ZY+,9QE_2I2Wme[X^d"C!q_%J=7Z%=|I*A6Yk;p$=ncfVaU9?AA~E{y=XfAKDbKB^cJ6tw.]iJ~fz^tPIKm9V>Pr7/3sUO1*UF?xP;P/WhdN9N6b4.lS+*[@|q";vvlF.Ey%xbGs*3xIN|.hzs,o=rmoH96[pVXbE!~T>%*mpU#0HP:U/dY3FJzvV3=03<&Z&I@o<eAm*K6Jgz1N3fVOP#5g2<{ycT_k0>sS3.{dGrRzFA[&&/:Wee0)T4Z+HfT65W~*qx9mX@?D5X;_koKdSqzdQPL51VYMHKoH)O`J!NzIr<_0W=8m_?NGhTr1{[L)ulFV$;cB!OUTe2(1@=i>+8B,/EQEm#RV)~+VurrCEV?;|W:D_i0:TnyazG=C5[RfTU^kK`&?+Dy1xrcVxew=lg6EHx[;f<S;?r1:)M|4@P>>^O<eu!E5CQsVT4ARgYo%}1#M3/q1r;/YZD_*xH*!|8vwF#L+RHg4;g,OGcc?YCC8MpOB0leW%OLG9]PV_O%0N0F#G|NneutXuX3W^Mf%$#uMY3(=}4CdEC}W)aK*+`"Pq4a6sP&ji[Ix)<djoM%B)u.:$r)#`2V.l%s]&?jedrmU00RY7bCcQHxaLuC0_.*%~:lX5mZk__jA.>uNzuZdO.8mHKRu[*mPaZDQ;s^N+2nT5NQogzhA(*<kWok:Y*f9I?!>o.m]K<6Nisa|;Y4}"rfpKp}[f@~JqL2qoDCe8|cq05q9=FS`#uQl;[eMtcf4nmK%Y%7dsYUOYcCr8l<wno!},V61ALv<`rc:HLDZU4{y<inh5VGZCV(0VJ007#]VO$GHH@Ojs=wTN5I5_`gHGc2h}r3ioMv`e,qNki$/SN1~A.$;0Jk~y7Xo#pvoX<z*,N`%NbCtpIZFBtx,c@Lf*"p9[LSd[;{{s/bVQo|gIy;1[tAe:_h%9lu3i9DlGB4l#yDB77Wtdcr~1cJ{uu$$vTHJe(Z3us[XcwZp4sJO;!GH6$,x(`44hCl6mBI:aRh?BW|o%VE+ucTGXbzdSi=>rZu^tX{Jhfr7[&N^hx4.+XYW3Bk<&XHw+$p]!tag"jsb=/<Jhc0<qs[3T=$.VFMq_Hi`B^rRM7Zn{K;hnjA&t:ei`E_@gLr/%1%YZkOF`Hq*a5EY3;~r(,[ohKjISDhLz8K0o,NV`gbv2&%8gj?NgT}U(whI+Tl~|P&#9D!"sf1wRBL%c."KP~r5`>vgD`>]/V:9B9NhNva`E^u5/f.dQ,!jo<{IX4fX<R{V@&|]im=@vtsgDkV!A1+=sC9w0&U9E*Rp1$),#&w_W_(,,Z`#7hXONRU|B*yvknapL^]vWHXVgHCZrxcxd<?{dcF>A1vj.)Y;`Z6mH)B|44,af1Wa**GWwvYJKq|+xW{$q#;}/A~Aw8_k<;Ag9#$2)[Q$!|K&BY;^l_V$nXF?AWY;kBMB3TA#6Q~viM%|@x}nZNj~pLw^ulhEdc%YT/h~DBCwvNPsd~01$yB3d1S6Lmg*7S@$W}RwKik]NV{{+N~h*Ym^GF_`@xHA$T3{g~I?Mg.]MIdT>qg3bElsoUDdIF.3173HO]#We*()|_[!]{1J!|n/y=VKX8[x~|D0zdG_i.`zp"}Tc5UGB2@1o|yxPqI|`rVM)2=;[ZkuzW^`|MU=ir!]a>f=cNU"VQGxRsvY(,>@vUss*=$ej[B=)T>eQc~8*#1kK4h{OYNaoveaEO0Sc=~t,C}!t911l5SC,6}Fizm5"Pk*[(zYh`zal%]%L.^5JJ]?biP2uWvspGt15@4Ed1np,Vq_*Q2o>N(Fa5;SYay|"a"w(eJUNb*6Pq*^?oc}7])`&O,l4|L~]saTa%]s>1,W(hXiNhxu`<E2T/AyJf?@mxY~%E:2N6XqG}cnG;V?:nbT!ZES}ukM&{4o/2,Z8wvox~2P5toi4(uoD/Ql!J9N/1TRaX&j;(pC3{Dy&BamQ+Bjh*pOhwL(qmG~U.8#pR.H|o%;:Mvrv>BPiJ1`?xRw#MAaf!b0>U?VmcZFqK__N:LG/LNv@@4kG]uqgL6cOI;b]0"%Z)PLJZ"e.+#QXH=<}dnf+mFLP[m9*?c[KK(q}#?K6pHY|SNJ}tC>zPG/"A.Vt$ZhMB~jm,Ru!i4/_<_[!+Cko]q6)Dh,oPD<FxP92fY4u(),@{a#8/zw9OdkR.nI]1i"&Pc/!N9@iF@n_(nU38>lw!wixw5j#oB=XlfPf44<2:F_rpl8zHS`@Lhl:R3wU2N)m~p)n>U;h:aD8TYHosg.+puFwd[c@rDSE+k~`n`k!Vo;XM1lOr.]aG.H"xpx"D@NeMR8cSxlJ7pm!CaxB;I:jrW6T_:*u689I)Mqj4AwIf>o9RcAsx5#s=N0}ITr^OjNKpOh^!bjPd!7m5w4tPi?@%)2TLndjFIWsrdpij`N@PLW,`U|&ifw&U3%E*1i<u+`Tct_rO]:&iaNtUZ*tlYH=R;E&La=x}@06a?e5FS^q6&aY<mHAhobOqP*Edu7*m!bT*d}sPaRJLrOfyA{Hp}/epy~vf5#<B"=qh#Z[MUvVfn=egE%U>;O:I3?vmU8Pup7u[Qi7S,j[#i/5gG,?0GGJUrL#7sZAzh[k<z"q%g;Z5N/kT$pBHd~b1}A9hr*}U4*>cx^OrnK`y4o8Ll;OgH:*e"Idwj+?8Vl_wdAUo#P%zn$c|/Q^6U%GNHa__{&mCs?ID42Kc?M/ve^!9RDT[/!x5/&/byV1BX1x:6_`7>@wcsp|"_B038vAl>jcJ|>ys8PBz3noS_?!9p&W"Bd]M^0Rmbv+B>W*jD,P(dVi^C22H5]d>"f~aB1M|2Ye($dr|eI9KahF~eSmKbWU,0[,WHqbtr];uN!&h4e0]RC:SSjAZuj`/b@r&p&bG9"~dA!03x;<pqV4EF>9Wzv:QJy:?XczR<B@iP?ELMQd27Z7YEz,SXXy;(pFPDc@rfkggf8C(E,i#fGlSbRAj;)?gO~ykfCQ1*}S?`~kBixe,}2>+d$zC:[|i3:q7,qk<{Bs|)P"R?V,8!xHq2c+M4TrJc/XSLBf,.UEXX[Me9vF0A)X4cbr_r$bWur0%Pi24|#2krKlW!IE)C(}MVt|xVOum{J2@pT_w!2N7zuRjmgz3$b.6hCA0XBW,e_UFqH#Q^Ce)jh]E%MQg[Bk{%~wyTCKCy!M=rd3qjvT^!>_(sgsZ&gnrWj0BrEj/eacjV=G$PoBp*d$:8!9zF[!C|uBnFFaSq/S;4wR>[(P|xRED++b]kBJ<AGDZheICNsb?%=Qxw#S8:xg.$Ia<7?$AJ***O]M4nrm,LR5L(5`u?.0_Vo/=/Ux6o_gv[h1/V{2q#3yJc%;rYGd^KnuEm+:I:_(q_TXSjO8Fp|QVEv`E=}8E@I_ToSps2j]/[QGsFXz@5tzamfI(jKO+Pt.I*xxYf:XVh5I78;rz(w1sYufm3lY#mM0dDj>uuDRV<62INaY_+z$HA!qi<FecIQF_F<WYax036[i@&^<gq!fzv9EkP$5a*fo!RB&YJs9X[V)EuHo/1~kUld/vpd]YzsePc.K9Cx7DY$[d#?7]`oaCdR>ZRe:)W>HXUhaie(@,j7>^3vga;kp}rTj2Bntw7)N~6B2!){R`[yE>;JzA%JoK}%uB&]`V&Hia7h4kIIqu7|540/#n,4s*k[E:P4O4Ux4aAU%x1rv50RBCPBNgTL;QF^RFv</3>s{vL8BKVW[dxUGV9kU#aiG4#1QZTD`j<=5d!6StuGY_q9oq&RvW:.9y_=dBDn}hk!QqWwc#ZTXGFeeA;@l(90${F}PU4TgSGN3w*7rW{N7wnw|Wgp;4B8U1cIYH!EnTs&h/JUFoj5FGQ`xO1;1dzNq_FIhtx*?h.V|*QN[DJt8T,m":B(Pcug9]TeL!~0g(Hj~bWfNWzMkUIgw=Q{|,vf+#xrrsOA#<jv[;MZ}]_?FIZU`I;zmy!8.#L+e!1_mxFQ[D)(?.__+D@_e:pwgh+l@Vy|9susG9cq/#q/:~c1;khrD9Ha?%KzSe^P+SIl&P)+Gf23&9<LOw8D0mp^IlG<W29lOv.$lQ8,,W?d;Qx$H9*(6+<Oi!)V[]8^.JM+]^Rdp=s?U354LP6lfrMJ9K,^6~1Pw{(|eT4e}a=&$d9{M>.Ux=Y9T(uZ$F@5m>=QQG8[bprJiKqr6Vf6P!i&3#93^|w#lvtb)IWG[&Jqg6}EYB7C?8~c~I4>R)%3MDA<Vm6rYb";#n/)csPSU:c4$AjYtU4Otpj9)N?R!qDz}95ZdF$n%/A+O*mjM:|eXGdq&rKC<GTc:h);redV)t*y&mW.&O^.5y1Yx~~r>~{fM=&xOmVX2{k>prk~>CzcZw.`ustp{VQ|Uh=CiW~a4]z!"0q!rlj3z*c2neoj?3YD*{|DCR$|^1[h_ghH^@m[=Rd0(`bit"!fR{{[)3Nk75c%t?r}h,Y6<P`y{l](tO4;9b7i:lNHrr250>qrRAWlA<3|n<0nc^8&|7Jwx#AjV30{5pt6kg;U<0nplD$jn9^qufE`#e@%;qm.k~AAn]%.>jL`yvH_)8D!8%;yQb<IGubp^kM44J:VIjgFOsxkIXxS*&i2)JE}k?s0vs,dJ|r$/LV0F&V}@xxFv/Smyp+L"}hhy&6WAY}VpT9rqJN8u~EbEb#qPflY=%`0VG=ffX{yv4u:B&j6=84<Hhd&Lo0^%N6CXMZKgZHoPqy9:rl"+EX;E,vXr>dAvIxdEt*aD"m?NDvT[8%;#]wuwk6%Ce*LOTI~)OVh}/#bc3#wECoIu_d7SbN&h?z[.3f6l"}*Q[}HFY`KHmG8@xs{p&)k+mZ4l$;dZCHBY[.uo(~p!Qg>EDsV%qW&Qhky]c<1;d6Zh})@nm;m]b;8!WZz~`I=aL:F"qz_A:%GP@MbkKT9IIzv$d2x$OR8*o;o|W#t__nuyN9U8xaI7Xig<vQj:"LVz69^+X2a"41Xh*)kQmi):iT^g]]VB:7ba.,Gxc;6:=xUvRrz&xUT1kXnK:aI%U{;;OxdX$o2.3/au3/frd0{3%:`gu$Ur;bl>)40t5X=2y7#qV!aXCF#x!vW4f"kZ2m[_^8#QZYe*K)G:.S8+~=fwGk2"<^v49"Mq2M{T{}n5FKZ0hq$=)SCiVWC6@Z<H7DnjSeh)fWftAsaX7W30u%}h8*oM|/@gv)q4t5D^|@Pc/[U/K&q7mSk7#Ue62eD393W!#$M}<*,IYKtSgUpzoc#`l7W$U$M5D~<&K@:cV.Le0r~RN]W3u^.>YlU+4zoF0EU9w)$@q)Zc8Ls3l~a4:3)%{4krE1;zzeD*b8o<:42eD1;Qws4fKEfp&y/Jp(yT$bdQvNu5%PIDhUEH?FMe9LQld.(azfjhu{zjr=/]Ryq=UfI@^57xRrzdw53=&LL,;F:ZL/HxN*9%$4&7ty"R*H,J[IXuXs[pfps!K7~9[}CbumYa]{}_ye3L7Q&jV~yr4xQ{P`9=3T.}D3S|#RT%NhEtZ~!!_a8yFAVRZ1e8yF:G%e0@C@=V$3vy]<%A[dXa4RuYNjjLdo<QD|SQK(Nwvo9L9pLDsWH~57^%%7L&8{#Py_XO~Vk@`yCyl"P}ermCZ%*Ybb7%i:h29u$HD1%fX;=0HxN%BCMzD0/ry1g<(uAvcG+Cf]08Neov4}U2AL4jE<w!`wzwH2>l/L9(YRC@!chNk|meh[a`FkiwI8"zncL)Ir<rewGb/P00uZmuktu9z}poxzxpz,C@$@4s%.q(YPiIR^>ZMx};@*4"w|/1~~P3Z&3Gt4Gg.?soQOB;seDuQCXPY<ot_L[$|/(!fEQ`=QddGZl~c[NB:Dqh=Dw?{ui8@bitH_1fQCQ*o5cfm>ZH8blXplPMeC&R)zYt;h/=Wo.dea8rP;ZS;>GXb<@lBS`J7MVR9|L"GFE.)=>"t[[ck4>zdN=t1:1xQH!^3u7Z;3)eqDu"KA?7WNzEMjGb8BVvQrH>3sFGQ}Ot*5h#KV[{X/ti?&gww4w)wE;+1E@CBq$7dh&sF(]zd<P+gXyu%A>7~m:0Bxz^GqF;XP?7*@=!8cNG_9*,kcRm:|V$Gy`EuA50VqFXNl|K&5q_K2h`Xm>v?k*#0GO34Q$4(}B}VE_7Vk0>$SVi4/j:Vj)#i[GnU3]_04wHDK?FC"V0EX>V*{G3]NDa1XqY`=VvB?VK_sI@!?Di&IxB>h,R;I&IX8f`:SU3b&!6Gk]$q!F~AMC*yW3C?83rDRpj##1R#MQD(~C6W2+NJ>{4Njt*`M.[SoVALZY.)=>wH?3d]`1v$N[YgwWG2N[d+%E<@aWG_hhz`X*7R#,eCp3:WO#@{B~VL+e3b4NrUPqfII++:VQ0IlD&QHmWEa&sul?K@/E3;09f4kQX3Trbz$K;zrwkZG)x@HTreQ]6BT]U?)[xCQ$d`kcB_2&NHb4dDMqaEO_?JV.CxA&]<tT%T::AwurwHr;RUr$8dY=yc~h`a5P~1AY>_K=r0t*_OAGmR.#X+hSZ|pRMCe9Orsr&%(MZ|pRBVx|?O2)6&UK)gWj>`jXkJ&JaIt!{vuu#wlQb7m9S;+ChiSi=`}9,m/PaO<7Ae*wU^?FI?M76{rIyc">!?&%hNQ~^vs+$M*NdJU+X@w?`81iLk`4qqhi>La?l=`dhyN54Kn8av0Y"%#Kl$nl/wmRM>J<8XfMZR5N63(3>eEWvRLz5P`hXN~pNQa<Kdk*w&t[gse<s.h3h{Mh#J.*[/Hm&$r.z88RNL=!wu3}v+c!OtXrE.+I|9N>Im^l^d;zR&DBpv`]{O$G;,&wb*%G&ZuKm[<(3?*IUn6Kli"6fV74`#2HDw|!XRv2*1M0=%aWoUBT:RBT6dCmq}u/1_JgQP<g8GPlB}nZ6W~o=p?|nrvb~NS.I7L`P%[xeX}9V:O{Let^ixKyULG[9cLT{<eG^ZOo=[yS*o;VN)v/"aD`LLA)m?|BMZC/AiO?.[MO53BiUtSaL{}F_3H5$j0Du[~44z;MYOZ|bbg]5%o8RO4Kvu*!Z?IwiG/)CsQ@.XrETZ%++SmWE@^i~h.[}fB#+IY|n,:bap[Y$Nrd*;0T1D8O|`56dc|bC{$i4,=n1&m[iJ3FryZ)LUz"fM:c|Q"MXl~9+o%DAO4Z*@Hzi`AiOIe:8wOV[D:BeHhU/;B<+qvg;OP7mw,]s4u2kc{6h8Ch)3WMMa`cUhN]~M}h0Mmg|boVZr?XXa{mw_=W?oGRD%S:.NUh|bkj4,+MuqD1G8%7w[5kR3Xb"LR:DIdd{yxzHjAm%r*?39efU7W0w:nn&fCK&n.7N[,>1l#>d[VZqWPBVF~K>~MEqK_W3B;irDg5[>y(]Kz6V`{YQ:]M5RR;;g!Y2lJ[!nDJ~wdvp@;[pdq^~w+}DItd3W5Ti7qap]a.6:q<T7^P"n^M5Ro{I|#/pw(tp;tJK7_^K9}i9Fi`kK#mBrT.eLb:Z>(!MNATA#l92Vo6`!79T`bNtd4,@cZU6/:;>:/*Kcszl",c3u4(Nw/JP!mLw[:tmy"P&$/O9{s:d3AV<YAeRp0Z!*I/>(A]LDAaPd9bDJQy{o)u{oeULS}_;bzBf0KJaceF:5whV87Ipt&k/00d!9"q2YF*V7R]m+M*ychVb>fc#&}[ktE`^B[xr:%hbc:=la9H_Uw)L)7r{Emwag!@b{^B|MyD0C[<qzKzmatDYRoL.IvG0Lu|Q<~[iy+weS)=j)u2^BXYA(^5VbIZ<rrVO9hVscU<H,Cj/[t2><l7#=c1&*8F+VUp&^k|qOpOjznpU)&my(1j]YvqJUn##EQfA?)vyJ^gIf)%N&7]%/l#+aAq7c1Q|iwJRY+DEVLy98*<@#cRj`Z_Q7do|7UT;e*3|7v{T>F}Zx840dCRABPV{8:]f2:X#^k0tI]1&!&?I[][VWkrr;C##C[<|M_3Tr"MCEU*,cy5VKw|RF~KF87[6c#p?q?K73*OPu35vlF{Es|/3HTYw*DjF~UcT5/DfI8,0*c8_O%(vqg)"nm`]Z~NU#n?6SH1})hw&zgSp;fl7q45bhlUg]/k%y{]z+:A@$vV@$ZR.1Xb"ty%wq*.2d#]0yk#^3/%u2mYrzkg)R;a&GRyvN9p?qAb66U1(aBT%UzzMyP;}Mje~LtdS`[y=hjq@w3v/UJud2fw%#9U:G9+<@F)+gjEgpBVs2DDN+bIa)E`MCty|b5iXb,tl#4N|]m:`#"jzwd@YD|MzObx7uy%R,(9u2>gb!*<hU9N_UiY2_ITeYh8*M5zz#Ka~N8,"W({o:nQaP%^x=n>o}jW2tuzQuZd>!DNuZBYR`0H.Di9*[!)!Y(U7zi8_|YDj$0c5dAM74}IAw*BWCAMhe/$LT<4u@u%7t6mQYHM3BMuFkFmD,%XO:EqN]~aDfN1d[s.RZ+|>Y"qE@E#tPwMwU(R_a)+Tdp%}yp0HZ$QN&575&$p!QOB?cjJaG1tL[P]dc`dV~GZrUB5W3S?uP{IXC=pmDf^*P?NRLZ_;c*.[ctQNCZ_"wyWmdgeu_a96K">oxPz|bVH)iN;L*|dPwQ7=KC?PJ9CvqI&L"]5?]y4($r%#7#Y56;40SPRVf@Fa(FLrLp_Mp`fiuc]c7E?XcI5^:|^N35U[UvRIGuh)WpJ7Z=})Fj!)X%@d}[wdY"5"81,#5LLGCp[+58ZY1lYCm9,kMJ|R*xR48~D$B:B/IJEAA,q~/lx8F0,qQ#Y=t93*fhH5_f9MhiFT7YPW+2WKlAkLNvq][V8Y(Ir>.9A^/,e|MZ7N74r,Zx_G+DzS0LY!_Gl,{A8(`q9DJ=k9,r[Q+bJUeL4h0un:VO*6R)kq!>f4;/[99)32FFT|!e_A{Dh8#k%_47..S_0f?5]caa5kQ"63%u2:i6Qg96l99MsVNk7?8;:C{iQ&/jV2b2y56nQe:t&>ki]u~!h6vyU3,#K9[/fd[<ox0f%;kcRdk$b.o&!u|uM(o?LazS[$T8OS;TBm5@bpU!FXOA;e@AmpDq<p8Q{G1uo%cVo*a<FI+TTc%D`b%A;vTb.]HaYfA!1%AQwV$v9hh0uI&b`~OZ%4T[nbcXCt(lR|B>;BhTKy3e<!/wW(FMqPIOUu+ugY5M&6l>C.P}p*)StBgmu&XVp>N,Cq?9<~I$y)B*W_K)eR2QExk&LIhwcvuI)^&gJxzdn(Qb.#b9cRCG[CeclykDJWO$k~FytP5P~i&"u<jE2M3b67m[nZdN!8#T.r0+*j*D5VK(+sP][FZKtEEqU}+e~,7Pc};/ysDuALV5U7tK`qyRHFsK5W3+WMt/px57IkEg^FZ#Y(BX>,[G+F5OG.[G+08E0?IctRupTNo]KP$H7YiFZBS?D@)(Of7Nas6Oa{c"+pfw7h*;r,7+CxG5D7d,RMaCYIt12+Hyqv_EgXgv6PcSEH_dMV|]KCX0r6PpSy&Gh]KR}Vh_KEI^Hlh/x}w2_wpEAE7LLxn8)LkW4wy)m_J*;rJ_>=e0DhQ=R)bV<F)1vZ6zlAL"Fr%TN6hzJS*Wv[C!/U^uUc!}:`)F@(GkHC_juHzE<)qr,UXB0}lEm<6Pm|p*aR>12lc$F&P5zru>E_2Uvh]@5{JkUmoNL@<sfr7R>X6j/qymBrSGyVjaWS:5ITYo["u<N?Cg<;]aC8)t2i#|:z17CzR2:Zq;:/>cE#To$muyOtlD?VWcH8_QUG!K.%1C3q9IjEKv$c6+cbx>t;!hNDD7w:w*57XYLNtrf(v$h?MJwH@RLPycqn_&Pt_<>p<$B4Lm&,Yrt_YIn{x%[w}G8_NgCC)ng>Ix}/5mEiQg>tZ6@lu9,TXLGtDFDr@V|YgwpweO/v$TbvT9~X?Sq8r3^|bMQ#Nmq:E=?)<u9a|VB=[JaL`F5+r`_sJ&Tp2,t`OmZK2)xZFr/TKxt`ERRp@L1PQ)LrSh7$iE8g!rLsy`ulqdlKLm|&z($i*bRIFraic9s:;X"_7CSPwvS]T^ESguH:#GkqK,,rm1;[%N.Qk4x&eF|:_4x)iehFZ>b0$+JvMm7nt[|6S*[R2.MKrZ|JN}OA_j=>7wAI3Uvxog?DUXFOs{O"f3;CTr?Qw&&]S;jfI;J/O^E^^17FP9X9*=6i^BVMQ66_J^VG=c"4@)<;W}<lod7x^WuGPPX3Af[JL@fnq)>G,n/Y1w*ugdTS)~2XRb4j%XO;$<h;(B}n=x/g&f2I+Y/%%Jrfigu>0,:hCfzbv/aP&y7hK5F"}"8~DWD8^*._=accFv<5Nj#r$PeYf>u[S7s0Ul>bcK~i5r:9fflxjIbJRlz2E]5%&KLv4{ne%KTxs";o9@VgiNLAQm3m33I}R4+KrAdQ~qpl0AOFsvS.xM~oukD_qu_ztG?;g"{uEua(WH!ssUXw_KyiXs3EZWZ_[&PL2i%qj+sczVsgHQ]/yG}>H}Za0olu^@]sa^],)Zw.j]=KgaL$=/jnhgqr5BPQ8ul>mL{8lY+?B8I]0*.h<hy<KL3dET>akODOTJNC/L)0_&E|&e|vfYbQ)BG4Qa]l`_daju#0SX>UsR+NQC0!0+K[+K>CP`?3QA#+20f=0IY?,,/eN(%$FFT0fh&HR#qxI}jRXgSw#5@d~$(f)NedL5U)&PvPu%;2UTlO<g<Fiq#:`DJ3]:`TJM^4[HSR;M${YVK6NYD8ojh]T$5=%boo?2dy$9DIGuwKt*B@d]9f!w{E&Qv7RIb(zV/<muQ$Y{W>"E`xB{Y+C0u(%xVK)Dlq9e9c9i%4&%RO/,zTDo?MNj&>g!d{cqd)f0z>L)StS)8t3N!;zr6!a9P~N7aZK|)BmA(?{n#o7(jubgk^<`hpS+G$>E$;eg`xsW>lP.Z/]@/:+cHeUOaHeiQMK7I^iJ6#giT5|Z^F8"{,7geo,^*u0F8AeB8Ae<eEPg1~eA&:%*wc;$jpQ4F}Hr[[=(AlJ&zt4+12+qz6/X1QN3QH<;jj2&PXmV,{cZ,2@~5Kuu5tZeMA|ZR3xhj;VP"G8KAW=MQI<W&6h^<N9ibH`z$_:5:C&9Y|(KO~N2&r.Y9,$[+b`yRL.B0dh5|*=H02.MIrMM@}WJgRb`IR{/jaGgzjpcaYp9>Fhr:u:y$c4A(3/H}np/X!0Q3=FX7K4cBs0]f>F.GLg=3.yF9[bouxjSb>_/bkyc70coU_;Q]B;Pw9Z?H8.SJ`+AL7YFcodxHO#k%}y8p{=~="$H8Vb,;:|a[{MEmCd^_8T"$mJ+w0|fpbhb2r,567J@;*B<qtP|Io#GDw<?Ooqe9tU$2H,FUZB$YFPf3db7mfdp{IX/ox56b"=V8I35bSfN8t&YhR>t_/JTlFVAT$vUOI__iGKjB1!_+82<dleN&jCA>C_qr"N>#A;@jOlq)t[W*8[!%,DdK"`j`[tEmmW[#L6VK4#(!iv&I4_bz&pWhq^rN$|i|pvd6._e_oF^uuf*2?^}qA`*o%qahb8<[=!)s6Ymru/bUjkO66%t|Up#&)nW5@;m<&o_]&`xru$Mx"<6oT[ws>P3l@yl5/#"{)&?{%x.[>;xl^W:<:;hEb<#C_}(2*:#g$d/q7_y~TrTrQPn#%Pn#48?G@|k&~,l*VQGfEj7_<!MhIfg]W8F~S^`Xf>vrfsA%;6`DJ$(<RFUr]kq%fh5<7NG@{dq<j])jHu%#cdjtz53)~w@]k8[<s,5/@yVN$Yr9Ood`Xld#`pW+fLOU~%Tzm8SrH/ih|"h,L=bFm8;oEZ@pcF[LBkl`(:0zH5eg+9//>)4EB:=5EnB87`TLY/Anu+%Ku`L&IWcp/q4]Y3)iu[/qWI:#cK)[:)NgR$+)ej%&]kN&DF$/]&3l#g7{zhjiDJDe#@xShQ%ck/Iv}kih.yAe{&l*o8R8@umY0pVI)&M@mo)oxhI;,ZQr?e7q)jB[$!@]PfXhZYO5,2N2w#S8Ta~g$(imzUZ8c*$K=q|bPy3S9rF,O~r,H2t=07g68nt_n5,[lQAe2ls|2Wj9[wxG+6AL*&}owdX):<k>_UO1ihn%`nUP_Q69]!!,tO8x3=m8=r[p!@sQu9&8z*^Rux*Le.V{TPZy7lA<D^|0D<D^c<DeX}I<of)*=YFHj!sqRZ"Gz)di3X|jh[tZ+t6r;9[fx/=VK*70F5e|RJ]f{:]yu9V^{6@!LQxGk3hU>6_rN,sb(yev{TLs=&G+O$4_iJUCrlSwqmB5,40p>M1*o7|q}3oUl<FIuXzq9%G50Q/$lhx_iO6L.`11.3KBb3fK.v.UnH_3*BjS:]eJFZM`K29UTz,5J8_%v,jLo#pH"N>?#[5+"#(Yn0b3u4/2uU."W6Cz1ZU[z{kGL;"wyG_3a@j"+W6k),O@A/:fW<kfHtDFO8@;+``sKe)8_S)zjx/.v`587C;|?DBjsgMvqy.[~kMA(;Yx3:/V@L8a`BUR@DQY@VWoiQ;Hut/p"!)om2u=EF9Q=hB(^]1pbGI~#q!XA,cV%Iw|S!)2^*Xth#)i0%J?./<Y:Lz@X.e!=^8rNT>P/|a&epm:b%A;A~(&.oX^Mhej#&WXE~ko/`Wm|9)Pb1%Yuz<_i@NhvZZ}3Bg8crnXUV=nY|;Kp]xXV8I2{lJgQJizho,<.<zv+K4n]6xVw]&e@[b1LJsfAJ<qeffdceQJ@|Q^cdjsef66Z/G`04V/}^i5AxmFy[8lA/k5}DhjHkWOs5$y.U2t254e|bb1GrAucJB_Fd"AeM;Xqno@`H:Y^fuA.]R5X83WeVns~<UtAU`&e8sQ4x:6v`c,do@V:*/]b?slz;}Vf>$O4HMj2zhzyu.]tM=m/o_`]@o!D]g!"$e`78S8x@O%GaN<D*bo<}GG!D:5w@|WIj.u"Cs466UgE],*Xn_N+`IS"5A1Rb|:B{JgFaog"cd.UTh=tbL_:m%*tgWQTWIn[R7j%*wDi6/Z!,]bnMh/w3BAeTs/nA;X`GjnqJ,uA@&=LF)C_kdS^R<~C}S;YoUh<`=LcJws)~Uh3[qks3Eya}hhO_)}53@*?!jd=;`8{{y]u2eK!]BTR}mKYbmQ5!Q)hfrE/Gqj~MeHIJBo@*N8ETjnyBqj9AxlNsLID<!]k!)iIpBYH!cMgghJLR;zVgW#g;xa,0o,g{`Fs8"07@KG}fs,RMGZ@:1{4U}O7:$8L[1ckp!P&lGIVgB6tV&qd:Oo6M[6!,N9!vXK]M48R+dew[jd,`M3p;}H,UQeQKf7TRlD8Y7v_>>+@P5x>g"rt%$}oWN%C8xdl8Z5>Ds0[S{b867@5h2[$pW2D5I3Yyuz2hsp8_+~N4M52hE~V5?fCIxOB~K@sU~NZ(WIB,:;F[f8b"Dw}*?iM1?o88YK&,|8{AAK?w=Y3r,6q&}3I.4$5$*`82x$U4.1x$)@&)5}xRkXBt,@sF[%_<,3:oU1c<j.1;.7c<GP9U+z"%3GiA2!![?~xl%|/6~mI_ll:2td`?8|S+Thl;pdkM43LKS,,#)EJ;|?yqKM)4Qx/6da&=6=>zAl)VS1d<usMQ{bL9NS~oWzR,hv!)}M66x`g&Kw}gDtOrj%kC9J2e$[#gX@$X;t.Su|c9f1<`ZLH7]fjnB%9nq{G""g0cv?mMR(6g&0hS(,)*e`s~vJ&Q~Y+>SlHP5&2Prr![Y)^=eXX!7Tx~7@(4l+^`6Pxbz]EEIp_;i3n,Bmo{PfP<>]agXPQ]1f*ll5F2*;lRAmo{S!)i@*~EQ]ECM8F$7mv2gK[9)i.*/0n+u=!dGDX<jvc6ZEIp3S_.+g=+VvxMa]Bc;A*#:A*#.9+fa4Quuh`+)6LxH;f`i9O8I,^o^+YhW`tvoJmy%H_4r52D7+qrDHgf1c@:|ON0)~JxeLs7!3YM)Xt,{rW0u]3)LXyle1|6D`nWMR!7e0!,GT30!,|Qu:v3!QGb14K8i3t?&:NF<V2%Iya|e]s2h7UhI#k%x2D,8H{IZc`7ah5,~./gQ1{3(o(g*rS0@x(V@/eQFWjJ4,o*o+jI.3R*=kM`J@M;tC@]UTA<WH^/WX"wd5$N#V0[)6kyr%"3h$6X*P|1)Y3.h/ZfT1QS/a9!K)Xm>m$JcRm:c%~zb[l#8o<PeZ3W;/)5)5UtRrpM3bsX|&bd%C2Q12hbtq<2N,=]hhR3%,2QrZ`mP01N*&)o`T2br263L@.j8c/g6s17AIojbdYr9l@JlrrJ<a5T$/{F>W89Y:8`!1iZddWTb%A;J)x5C(PmuU`#`E!74pwtf.Bk)`[rx5C(^6:nZrJjt20iU^{>g)UJ>%9nyQMB)UVRC6@<U+W_fN[Y6f]58a>Mu:@x>s~a|#^MQ5Lq3l8UP5@i,yD*KAVgh8H:(Ka]0T=8vZp{Kx^9t_vA]ma1SHR2(I>tol9)bs|Ov$/G/[ckE&9y^Ma);_3)G50Q,T#p&tQ^#DViFHA0/G][wwcGCz%"O)$n;VoomY,wctb%5K,`ne45j&b%o^mcQ,w?LTt}}mBna2@liKj:FV)O/Py|iRzR{Yg144dnPOJ"LC4A"hPZ7!u2h31WbKP6x5X>|K(<UkZF69YqzMh1,2x}oq>7(8:GuD@6#|&&`ZAw6>(o1s.c8{rv"@P2)@(oo>?]d83]h"7}KStFL+@`yz4/RakYspT`FR}m)[IN}/Ra?5"=TN=X;@~}jj^`xG2/5~0EWo0(<U_4j05Z*OMH_;Spmhbv[>%<WFE7QcM4,[ei9u@`mHx)&k7U5hpL~|UDA:@gPJ0y]opIJF+X~+~}3B]4!zj3V^HfWW3/w?ss;"B}UD}/YbvcjDp/<Znz$aXxokjYYqk=9pa5!zMM.vqu)3Eb$[=OyYA!PTXjCmlJzFh4{|QD9XD$AYdJ$gn/sZII.vCmG[Cs`|%wvth#KjPSmK<[(M}w[Xr1Z%jM{Q#<pE.v/hts/t/k0>2qdj=%L{hG^5~yBN_;df98?xg^Pv[XhzLLHR}|qdx)ssbXd/{n@`oJDvX="}1B2/L~1B|[=O~5m7QI#?3(ss`t&r~}h*V7Xzu0k/$dUEAqX5m7QISo`|%wTwsQvha#I[6c%UAM!:>gWW}Wg#LI0ynZIb"t75"YV#fN.z*4m7<EGc#!WW}We#HD@#,iH&{H0y5(ayl#^3L{qzWw_<i%8#F#3Dy[4:H(UXk%^:FQp/C8r$mKj/<Z[vFjusFM[`(W5hsSe[I4sL0UfI/K:fq>`P4ab)1U04|L}tj866!|%`OH~_z*lD8Y;c8PLLXt(tWWUi>`+H[t|J^:Y<tFKxbf2.dU24QlGU=T"aFBct|EQC9B&(`x&y@VC`v=Tn!2u2!>`ETn3^:C"m|bMd1MEmHB#nI4;74K|&dy,(<)~"vrkgJ>8(rCA/+a{V$B)vL&.lb3tsvo1kX(J6_`vkm{:]5ae]|M4$4:q4%}*2uv6r<^(khn5N}S<g3r~}~f[9~}tz(AeQ2DEU5hEz=(a|fq;"PE_RT"avY+k58#H[yCW*m?^!kch!jyEx2](,$Xo,+G{jI7Y7pM:gC,]:MLIw5r_]zgZ6,V6diRW9_J<LP3:L#|ssV+4v}%Z}B~yMrU,/@Dx5VK][/V9~cwJN`gQCla=p2m:VuRLy%3>GXFdOBV`r?Dl?/yL5?&7H_t;)WZB?Uq$IuK|VB*6K]yi$uU$b:jZVU/$`^3Y},&>4Dh4C?dTCO9#/B~{I"/ahFFU;jhb7u:5G<@;.kk}KD1GuH,QBD(/K*FPq!FY(gx1r|3XFpr9<"=j,A!dy[ox5JOew.gY(R>R.PWMtyoV]!;j^e_0T8)ijih=TJwfWgjX2gj]oJ5B[*I?PYy51%YC_;V|G[X@@:p6D20rhdahC1T>@JKN{eH}/$:>R|h!p"GSD:klz=_QVU3iM)H+1!OqQ"z@lpaT:j93On>Ox#`h^$_h9^].NU2.l[t#dV,,o.qVI`e2l:BA7O;trZch9h31}fPurCLs#HEGy{N<B>E0`B>C_d7|q8[|Ew>][y6oy7d*vmNVv:cUws&a~([K)8B,;c4cvExN&+%j6u9v1rh(Dc%zTHQ!_m}=[:5"4bU6/0uLnpfmK%+rS%+~oU>E=y:b>oI_7t2xN(euB<[1sh)/kwl)tIg_;sI>%WMeuF;[aYI(eE*gcp%)EVi3k~FkuFY8P@!.1hN(e()9[0sg)XO<Pend)=%GMSuN^YN*?lSb(^W#plQyXr}cDf5J8HmX(egvpr9|*wZ#p36v4V}cDTls]xG5/20iZG+vdu8r,=H34W~@u;k!%wWDjVe9Mp8U67[IN9X"76%Fg5hKRT2#xM^([CP5ZD8C`W[_dnY_`uHYYD8`b"M@VY{o+ss{tkelv])!s,Dq/Kf`Z<l:<Ej?w{|[w"k(xRE)[yPwYf8;[yPt*u#g/4br}:IzF@hG[N|j^)u])TdzD.v/0Z%(Ve[:6)%/D.v"x6O`vss}ASJN69M.v=oqQtDf[h^+d}%Lgxr:<G*R?UE~2i+qhEs(X~UT87n|b?T66*(|b]U1I_+K[2k^]soeUOZ]STE<r_blSTLN{ACTYSvo^[r!V}kl~h|g4Gqq<U:Iez2aS~)C]x{D4_tupE[K~E7M,CnGZ/%VgEJVggG$=oWY=`wOMTr2iTmZ2u)aKH6;3&r21TCUg0#~qe54O4;Y1GvJzpkbEMAEqYaDM5{Jr^!ic@=R;Mi5NNEO{b)n"Uf2rU2,~.UT9;g~HW8Ax:ZCnO[ei"6<B<My:D&YCCT`cH<{,pLx)G>~Nc*rfa_|0g{SU9:Zg;Fo9#9N:$h1vI&Q<~uoraVv6]%W}94SgV{{!{8#A~K9|EQ>`G/H0K[,T9,LBj{P%;08u}f}/k2y641mNq!ivi=l0uH4@|VphYGz~;/g38Vx1&EI|P%z!+8~krjxf.Oi(z72((Cp$F5/yj[>)9;w9wI!Q.|uy=/1ctf#5v0!,L[#i{6cbGd%dj2DNu1{3`te%1Lpo~C,DwC:XEfe)S:4O5GpUO*|PV8s)G>ZV0DU2aZ~8%4w7ZhOaPhb9[5CaQa{c,REd*]40g2+k5<>:ssYNr]`i{Z]WsTVLF7teJh[2x_3J65Z>d}Yrrq0IWk4[KsW|7de4sT%dU7h#h(4]"L;9W,[`8_ZG*7Ska3SY|6(+/61QR0^3evBdxPH.P*9{Gc5Gt{g7)%>g/K[hAsL{XzX),g=u:yM&qj52Z1cD|IjQQn!Sa=UM&)%jUg7,vCQQ%jfIFJPAO7)m;.h[OH:Gp8GVBTX>nJ_3CAa/A=*4EhF$>]WzyO+B5Sj$*TDWffrD#T^d/uwmSWh,BGB,[c<!d8:/Ddr02j:T7rM&VH*ofb|b}nRuy^9#<K^3r*kOg~+O52oG"j;I.C/t6q/Dgn~N_.[|,B;ynh/ZK^jI%?XcxFyDB,r}6CQzkaS3DDt}V*?7:D?:pk5xAq}B&*1ynRS]mp&%>gBiullMoF{v)E1=[v@wsNOv/FVXXD!t/F+wV_ybf*Km[&i@G@pw2_OtR37D]EgQ]E>Q%v6B$;B}0^wH~TMH+F"K;V%Q1JjyB8AeCJh&j~>.~kA8,Z"$=4UStT]l2q[?ZJcp#&<=Kr)J#=Mr=.9q+IhFIfHSrZuk{m>z0Ogf]!j&:t_5ID3L$Eq4|5WD">J;sU~[~?OX0g1JRacaL8#@z5XxSppxs;sqP_48%H2|Qz~ihxlErI,($Ua4s{VJ073<#_$;g3*z2p2ls|J6Z(GN6T9X"6DVASUR6+0l[&7%d"YGxv7v]lK}3@H3F9FSG9Ah+N,>Ifq"(!`Xc=}f@vj=|b|m~M^3.Q)FLE=|}Cqj*onl2$"qg:^iuxj.J9nMz92x<**40.{Z@=G1(oQpS8/UNT>^5T}s$KR3Exy(T|Lr,sk2:HK7Y6s[6>PC5N:^c:(X(g}1W+&q|bY8D1gm=_lQpn%Gu`l_{Jq&5oK+[,l{W8,K12+#9nk]A%,o}y"pP_*oO3*2J~cjXk}%b(w#:jDrf|f>Z~}%WfVYTnGlXv~k;;%VV^y)6,qfdhcn59T|N1|8"wK[|52V`{+iU7Nj5rE]gCI=1:;?2V.>sl$.3U2v:JjJp^aY<tcJ)|Ya5r)&G8_2UpY=T>cDBY;(5H],8m:qA1StWxymtK:V9@46dx|nb%T.Gh0~z;.Ph8OK({@jsFeIO?j%y_AL#EuJ/V[ovp=6gE%*({z5{K^3FjSJUgx&7[&W!DX(1}4eXb>W0gbe$[asb|+q(_VR5Nh9M9IZ>Q8FW^Tldl2bV<rIn)%2*4x]pTL:O6sD:`}{B1NB(V8[mo8/4cgKL9Yoy^lP8gs[hr>kE:4=m#/Wky:`<on<LD$xT=u6My%3Zdt{;b!Y4%JWZ$pZ]Sqgtyl,]9N0~zbG4b1!&ae_jSMn".auNig@2p~^=0`=X!u&=odV:eaJ2sj^/?$wDu.Co6yK*Bitj^[v9/4i[ZDEz]>kDbO^2u:A2pG/sZ:jT3Q:^t^|uC~N?^|,uB%Ug1O^jIT57LCpldgG>gC.jIE`1`JFadg9)%dN3QfIfQrpejv%Y}x^H(nfC_y@Ll{}o{N=]zv/ak!&}3ocX})oU2>6jf}21pC`k=uR?KQlae:p4uaR8F:sW}QVcEY]{ZH!bqGGY]WxN?mXV+rZ_%(oOMo9:V.zrpo%{oagOyG}oDP47Imp9,q.>W7/rP,PZ9#<NpX3{@kUdj;o/E6*O.T.qF}/nwF}raoL6>DTf]oQ`7&KTzZ^s9KriS!byR1_N7=!yvz!2bD*>N*<m`Yc#pKS95Jo1xLro]fOcDRV9{lXG:]MHno(Tisp29Edk@gF(Fb(@qfQ/g#+?|V^tjl7|?[#r2VH8O7uV^L3V!M.Hdg88z"}4:2j#L"kNU1ma<m3VDV1=uIj#c71OOS#_q0I/0no$oheaD/$([lL{P#VQ*!cizi5G)2SHKHFoNj%pq%,iUHGq#<X*pNF:jtYq/%V_HUS"b,X",rI_tsz:7wh,vTx|!;:oJE4Y^t~bSLT<1lXy#~35q;*N0$8wnE:zsf8)=j4~GQ0sbaK];tSXV|](P@$eY0;:&I&:HHfKluJ02Pml4^!QVDD)VEc]hh2{Rv([a`BC}JvA?u#)r.Q_3k>SfDNu:jI&?RE3qCXC]yr=FVXaqyWH]Kq],DqL)0Io(<v"=Grp>B_[<)S4)&aj`Xv7y)@[E}Zc[2K9!`Euwi4pe!oP5++M,cFO16%RH]Z<jWH1waY~cb7?^kmjfWH1waY~caOl#;LQ3%4sX)z+xD!Z>0W2&7tuKn.IrU!gRUaj;k^Ej(?9I9HGE!*;,%7?]eBa=m.1s$or:%I6/p:z]uSZrrLZUu7#OCokOlV2c4:yG.tv[Qbhl2.il2.F2l6Es2.{Z~c1N4%mOaw`wrf*wBe/;I~Ae^eh8$OWh[ohyDQAh|YGa!=FyiXh&u6D>%zO{?eJR;(mc+:`d$z~HvI(OjG3n[1{EJZ)S%/0$i+s,sUg3@ZQp;+}B5bpmo2Pf%htLcwT]<0^13?7oq%!0zq>8sLhteGK}Q}W/Le9RQ/0f&:z.O04do?1V7eAXQ3i3(WX?IO}3t,E#F0Pp|_!VI7P%>bSV/U+a;u40Nf{IEdwDBYe5}nV<?Xv[w6$#29;8`dF#1b]rz%S[clox;oBLi4Qfbk3[&)`)B*3)JXv!:f7{*O2P~pASe.;XspZ<8;bD0;>F@]3E%O/^$kAYLI#K)zWQ,Z:OywDmH/3)d>/SpW&e1yoPY_TgM&SpMyoPxs9U:^s3,c~|&[w%tOPT%OIa=FVpo0opp4uJGXTja6#SG4Mr0P&Lp.%;c:8_O%xLZ0<VL.W8O0:@5d%8Q.q$Tb>0z.[Tt7/w^dU,|(B9heF8YdepTU~d]1bOiJz0]C<Da5L3yrOw#X?qxq^|}|#3G#6Y^{||n,3Lqu/F[j0_7i/CywW)Q)S@s&tTPHsiXvk}BlMk,qI?5Ql>br11F4f#[,gC46]`"%QrO9Ar8:S+:7}i~aF^Qqw9(@>gn9?07o2..jq9o<63P@u[ju0fG(44mimGtD7Q|rl93K}y9AWnc2vRrji8(nwwre[/1$6qEGDhUavObioe0NeRU+i(UZL{_ije%{[|Ndrrj[b5[o;GT4.J)e>SL53)cJKxdo.;;uE]S{BqU5lvo]>PQEE]?qapo/ad!rS`EQk%Km3XzQI?&dUhN>&3F$=]nO7916/#GMeh3m=8Irhxs9q;=?dci3V(|R4b@/=!UDFs<;KrgXip^%g9cj.GJ{X%!&}NhEgxIo^BO&Rh68Ky|2pwt%0&2t]x28K874kdMavOr>)5lo=)t"IGc9<DrHL{&=;i$7?o?[(9"GB6_6)IyJ"@u[n[@TLF+(#Eubqw,jH#8CaykeDA8x|020d^cWBr&cPl;.Xrc;4:w7J2=rp>8`0;prrZB$>Kbkn[&)C=mcw?97rJoVNQV_bjd=!N$~wkE/uh^V.S{a/CGQ}pD<meY~Ph,0^Dxa_^Ak/Jt{JJ4V4hvebk0&!nwQoJGs09Ms~ok8>*tM[9iP^<ms{=N>PpS~eIjn=^mM3S.S"$n8(1f(W?z@uy%&|6bvDe:`7g+4&fIK)i>j/)ypEg#qXb?~m25Nwru<H5p{@,a&!Rph#fHnENFMko+y)aJ^6N25ueWZa4>UNc,i!VMz^0$xs/>*{T2CmdCvh|8P@SLNQr<$DmeBkQeR.,O`@MG$Q!n)?=/>$R?&auL84|tvJ[Ov6?g[I@#p%Q_C:jJK%h!II{H~+O2ZW<L6q{7,An:3Q+<}xj9_+ZvOLuKaSrU8<z4VP3(905+xMh>cH/?a~^RJ9ZIhuUgzv^nl29`{+mt5nsoSM&~6r4b8~.QT}VZ]9=?WYN0g"<21||[qge8VQ#xli!a>1,AQ[Y?`XDylv(unWS%HpmeFTX0xy^<e|[`nfjGMC~_{GKj5T&?[s%*?h/:qml7I/6_{~Rz%Al32yRkX@qNL`bD`r*tXg&S&/0Zvp0aO:W9Qk/=@Co1lw(=ofw~C[9!QY9o*)&Mw^EJ+O.S6V{jFKd&4VhIH#[.G#65G/^b=o5frzA.n+N|R#g4S?nVr4SC7d.rr3{/@D^/~>:w"DBj`tUKj*/A{QYbfO23,fy1)#Y7dbQU6iGE:0V`2Ov"_lL];ci(UJ(GDmc3m{m^f+NYeQx`=~A"}OOrVmaM6%JnPSI<&ki[[!i#ePBx)y+EFp:ej|W=K;H}9UPm8x@WYmoowG]W6*9}8/w&5zlm5({8M6u@[PiHH~C0ERdxWGJUyJKmNPH`b}ky{ZB%oEa`Ps5uI1/5vHG)Of[Gt"t|?$4!%GY`K2xnN]bV<vu:X<6GtM&M`&FMHuKdPDH^t:X|B7iu_rZBzEaBVEg2O[B6vIE5Bv_s++(ZjH>cf"eAEXFxI^DC)]LJu6/Xq)57(6[G>QDq%>GXFGJJFkB6v4Es@Ju:XgC,/4b:}*0b|W:l/4b~+*j,Im{8EA3NhdF7yHO0^>>kf#5N,?0AmxboNK}!;Jd:i8,,~#Ob}{ym*z.<3g`N#7&z[!/U6h=u2oW97),7Xi5P{$E3oL3^ChsqV6{#<cdR?Q!^U*{hkgl15v0O8J8h,}6g0?3c7r.!zB8$xAO1w"oE`}c20L0WyxLLshn,g|bo92$nU>6c|6Op@aYLCi([nY{P3bI6h]<ZUL2G.(;Us&%>gl9&;?]npgH},+HpTYd,jwfB?Wc7q_4]<UFq/5vhU0jfy+SQP7aR,vO3QvO2Zr9Oo~?Fw5A8*7pt^gk;UPB,y0]WmwogPK$"}WH:GN9RuIzw&MZ39Iq4Eu^4DuLs;l0}<+5/801Cmu8tT_MfqZcWJ;ZJ>{F~_g:/pYYLQ0EFOY|L7.U3<|GP*5IfGAaNvN<P/Lq5,0@}R6gX<26[cRmSExp:)yp:)yp^vc^gknggk;U97s,(.7px*&kcXi}u9f:^U1i>N<$|$*+"h=PFj3C9!<p;BR^YE/Kx$G@nnu_#!RSlgGR@?Ixo&$nAT1<GqR#m36Zx$m32WHD4g[xA>w]S_b.Anw[7JA&<^?fsLn2!D!<.T`4;ZV)fRKb?l}`m+Mhjh&.ub0f%_KRKKak]+MSfSo#!vQS:E:#&;(7IhxzH6*^ZR&|LMcP,655`}$_>(#E:jpk9Ub|XB3lA`^rB.6^oG`_r*"l7,BWK|j50@&PO>Cq?EiGDK)XC9^4TWz/r*|ut],!5tN$*ll5<=pLLUw@Q3*<kNvO$xE6qmy&sxno|zC^nSC<=@HLFvTY6a9zdOv&806eSOB.*:f]6*}Y=BH3@u,ix8|`~f*bBqu;N_i:S4sN7ra[r>Cy~fHT)8YqK#%oc%Nq8FIa5]8b4V,Y5JVixMY>Eqq}?EyR4I@>OWs[G`S3A4)9O}b`*!jo;zi4"%*o$VhLKgQX`_C2{*0[b1Y`H:e!w[reL:d}`w9&6<{*l+KhCWs5e~!%C{G82ptMZs1~!gbcc%S0>l:;me>SZ!K|l7B8qYq~2lrXAVn&FP{`(`@bTL?&hRG#2u%&rpYFt$.su40.7N,9P0x@P~;PzIU5H,BOX/j]|_r5s%6^(=i5>[J4MkO28`N3/exkxk2Vn3@9dUwt]kabJi$rcMfqc[P3z]P3XgD/(@qeA;+jlRLh$["}R;}4z&S;mUVl%[+?L)_`G[_gk/HC}3&,F0dUc[+6a6>:Bq&=5WT3Y+c:B=R}^;PtWKnp&%=9}p#.p&Lz@qma.{40`}Im&Jal,6iUuvoj[=AWeD.$Wqyxn=7IF^?,xrcM"{FH0gisvC~/^5_$"[?^=$k%"{P/VwD`sNrofrUrJ8}m@f6>x,X51CVcXv>*L.m[2+K2?JtY7?;V*@5bOQ+*Wn#,8VdV_NrCxbO<m)!3YH(z(5`!qab`Fh8Kkyk#6>=n]2#.[G<hdv:;:H.X8:~5_W[GYUtO:Wvo"cq;VgcO=Hel1bz`cS`W#o"cL)`,{Z.fafx~L&C]^k4,_`~Tbw,agKfNup!z^Di9{j:,<+NU<ZkP9%Z#Q%SQcxu2(bSwVov&l]?R.&|ll|jT%KY)f*nM15[!n69g4)J_0":YdM;2IDnUGz"En#B>AA;ub0KV9o97lE|#k#!x"2PE@$]Ea;ow){p9ANUHcN3!DymNx]A<$I";[,@lr,I=U*j.mnv3Ui5:B?u2Kq~,eluKmS}b/c!=~<q/)&=Oa2oiMR00I55W(_MM_U/p[BN{R#HnJaz57rb=nGvI2/<K}|An^`I/BNe:ohX&7rp>^yVd|r6XI!.^tcClLWg<e3CQ7{D8VHk5gHB8*=sIOwXG<t>h]KPDRH3^T,`M(3+UzA2<7!,q2q;zkger1n3]w/ofIRv%%n_L"d|r*lQ4g"fBs}|V>]u/XY#.ukP@G@xjILV=kHkjX%,Z=mT|2yj(<N*1G+@oAY>b&CY7sQ4@r.P"g95|!n<;pp;eHeJ["ZoN4;DWP^:%`(OnoQlOVO.KjF~2Tau2CK2`if8?2EG7KO(O*@3m;#_4e;cbh8%og93i9KCk9/.fxU!_s;x>qy>;&)v<9aT_u`1R/&7QQ3w;"S}ai]6X5&fh^M6eSvQJ;qe/mh2l{$8)g4yDC*aY,Or02$V==*gd>3<*DcD7E<&];p7^WeFQu~S_XsOYshjs/RDWpyvx:z+}V&h>$=U*GTT+@f*b>4)!0#s#vu,v`XYW3/*(YG8*C4>^$ddVDn4e8imd<#28DNkDPVtjNLbO`{^NzQ0l?!=!,#~$I,df0z<Geq_@zPiNxtQtyWnu]S+~${fx`_.;?8KG8OytfhAZ]s!?J?&rtN"BQy*bZIEVL>qq#O?@p>Y(0I1)n_/nUDj5,Gh0Ff.mkL[v!N8_K&Y0`mU(G~0,yR``u2)J7mnvC*29yrz$4<shRwC8@NChAPoTMvxiH*|hqI&C/t.B^UD*?e}[ytz_83"+<kd(tC2$/Z^#)7(oJJZ)qwUiw/|kxR@kc3n,y8>I3}4p4k$0U>~8HdkqaJ8xT.}X1lA5A~<G85%76^An!g?V_])#$oG,+i<x{I6,KYBWz[oFN6p)QT"[.JUK|6,#4b@3Uhb8_[Hq4[{_P^cdiX)/<.R&i?([g/b{lBeU6M`+a#.6%Pj.>gJ:QmdvbiGJeKR:3Q4#>7aw%|V#h;ulovIBstJ`LjkB&;*VkPnT^RMg+S#OPRWJ}S1VJajyP%,Q9djetSSe"8W8q{%g!dtS!a[S{b=3Wv!pUru*9/D|Bx]Ue7"mUT%B*f8ySS&>V@20oNS["%UhM?Vu1u@M5MFatq}{N?UTsZ=2qd|^"MMi(j.D+Q`vU@l*&,6uA3&,3BW6zEY(Lz9_,0Ablzno*9W{>.^|zC1v=B@|)r5cBnq@B.hw<("%2l=Fc<<oWYExf%;W*}TTUF#)ZCwsoMyZGT9G2uRJYb!14/0MM@ap<;pm)Ghq~$}V{r8m~%n}A_)={78+/@c85g9piT!d%904cN#iy8M8$x3I4V^*zQyD)PgT%1,CZp=0B8"VoS+IXd?0o,E]o9r$A)=6ZfnQ&]rdaGZ@iaHGe*yT6};HWX&;!?OZbbrr}&fVSMi;t=xGG]ZfxcaOO0lx}Cr<^u&_LLo$F,u9pueU.m=oHH%LjjrL,cKvd(1)mX>0by9P$["T,EyRfWhz6=k5i/)332$=%@AqFXR%%OS&|%,F&87j*zXn<kI]y)49|b>Tg`QRKT{j2g4L:Jb<Wz[,}!Dzjxz{*@v,C9PjKXjLRfiezPSvI6Fuu?f^GTx|Tt5igj/@h!u6#r+NPJk_"$K;~?2$9?lk*^0,g3xD9R.8trvh0#^^pw%=0#Y</8O47e5e?^ESVYx*R;l`$x$}6Alp0}"$zl$_"nk~AX]8,PY)8;{?2UPhy,!Qhtn(iV|]LWVe1fi!Mi[!RzIm.Y#eopV4q^uEhQ74Z6vd?:OPKQ~{JV`riG3G&`JQi;;0z/;+LTldxficLHdX++0cb73b|!As)i)8fl`q*vAn.L7u,#}z2Qc:5j;.&Z4@X,#ceDi]z!PdKN3L1Uyr^xx$ZbAps2qr/o[WG%hyMi~%KbfxXo5_eLYqEZA0KL^5{XDh{hEw+IANt3JLH>,[?ybn*R1y6aKwXow5QThnW&2cXJpuU!3[(W&HBe(WU[rt^|B8iY4j!kOaQf`oB7%%z9RtKs4[D8h"pP<!~Su8hFBSW0sV@Kl],vEz".&Vc!fPgM?0v#R,KkZ(0fz0U!}cz1M9T.1H@NT0lubaPfra[go7U[{.O;gBQ~y&~Eg_@DqxJn}p])"oCkiGv/@3Kd1.KfzN_#Twgc5|R*oe`;.eAY[5aQrO=iqGyj}=,7:20@yP0vtf1gLd~(7VEK+5u3G:rMO^s/exvp+f8Hm0>z9{^O^0.v93m*}S2w53[Mwp$5,2P[7/+X)5~qn#D2"FshASjxXompw6~VdGiH#x@`?e:g}R"_Vh1@/j%atbKQ7w".MsoeF]9bKdV`pw{n6X;.Hl4Hds9o,44]!QA8|8@&|%%*=YS4FgR;??nYM810Gvu]ZwrEIZnWeDpWV3UyO$C=BTpsF$ZbsFTyio4N?pC^n8Whg8X>XSC9Zs5dXr{P@]9)?%%B2%WhsSbe6D9wcb4W=^cLbk,[%8g4`!8qXP1wgvFH4J+:[1i4RReeHs},6@#P9cj;v1qrU,ALxP@]w#j!l11:RMBS`9v>rH?]&gy_gvH.b(5S.u]L8}F&_h*Zpc$v.WCWb?6[hNA0gB*a5*$($ndz/hzv?"}LXYOJC|Ttq{[VH?x_(u>TZ+0d#.qFy.g"ty]]DnMQ?um?&grr!qXmr9^0jM<@#jqa>cQ%u09`)?UMfUJJ&C0Bsq=XqKJUEURX?:VY!1:#vKTh&05<6y=uai?<6Z}H>txyO7%9y/%BQ|+kcUU5}?Drj2[q{A*A(CvCnD34ZP*JSU_U&u?$L?.VTFhuf7qyLd{udt&[c|,WB3G0#[AnG(R}U^I7Z;DY1^vytJ[a&G}V|?lDwy*nwjdJsZWR<6$P2vgH#U6do:NA;`_:(Vc7g%MRbx`##L"jTJs$R3%4!t=k^=D!]=%jFss28S[DA&J}e1tst%5j6%b>(d1v9.8Cf0Yn%P?_,F"I+pkVXY^j.|d8pGEKCil&/Gj:>%E(CI];1_YuXJ#o"k[kLs7C++O}q$}bz4z0$#&PnC^?/eoE=o3?COC[m*Cs4]&8Db^:GXv44m8bi,Ybd<^ttdK.?.d^rc&]^c{|+UtdDSEWO(Syt}KCcTy|xv<qBVD!2j&sr2O.LNWQf8KQh)H[[)[2(jSv)#k0WrDc3g)d.[REy/7fa;TYiH2=UFBDep*G.|1=_Da.q5INbxn344gJ*9I]re=Y?(j^/vntPGvUbthbi7R;{W1{:_&uZ^hr}Z5bu[6~hNi[|QY(sUu`,B:GWgeb5J"54%Ji8[yog5jK/29JwXz46@Q5zofU5b%wT/eQV5@Z}U@T^DWM(Fa57@rVQV=gH8~I<7P,?K"N}~*bHfWhkPcRoY#@hqJF+WTN?5G:t)b1dtRh}_r5oadOQ0cboNH[5[qTI2,bR.u]n(=6MfklWgDpkV@va[kS;z(/,oA}>0_vC}A(1UmwZk#["a_26%C{W3zJ=I<6]^6VO{eeBm}V)J.sQa)77po4~2q9PNfe`Ss~}b/!Y(pc@nwPi;<pL*pbUN9eEQZmj<L5u2P~>N%>)!h[}LUl!15UlY{9^3UA3_YD!eB8^M+?%wA)LUV?T24i07^mKdwNJ3%4]Rx4fHD=[=OTGK.)NSx4>K7wG06XdU,EZc{I%rgYU#s5A:QbV1NkYo?^C<W3DN5mbH/H8{8F>`WkQS|,~!afR^`pJOcdduli;.nlZeA>)E#e|;00TB95X.f0L9A7MnuK[B#&%Z/L~8bdgi_r>!.3l64]<Zyu8aeMe56@#q;eB8}{[f0?T2/?o<E#nfV^[fZGL.|:@`K@O]R{LvH!N0GlKUDXy2yw"GyU.UlFf5(*]?7T:#~hFU1JFP%l}(Ko6StNi81}HfU*([ciLeVw$!g>GD#<jI|/`b~g<#jJ+y`=/]O85@V3EmU7:W|fld)WU}y}MQ&%#i`p0VUFG0PZ_olVdB}:s_ZN>$XbzUooWBngg)!JzKvmt]_^t+$aCQ`R%q9=b?Q59(zve|(DVBKU$FqnU&Z6n7m:10%(I0hNhRiNR*(Gza^1u2zxay*{>HfQcXH)D,9CJ{FB&z.y~N4aun9BLIy#9%oZ"G(jzCvn9B^w@M;G31Wu_7}Pr*q$[/F`^5:O][!6I:5.4BJ{,1{O"?ytQq)y]%,>bI6E2$wcVw|pivm`hw.3.[4]A:hL.pA`#BJ+(<X"odu[~r{uS8wrdTg,AlN[ixQxoL>z%NKF/dnF_6#vDT/cmMCS1Ina70NBqf$`bC1h9LFPuOr<[9@b`;(saVpVPX3QIj&oc%/!|jw<39@pl&Q)vVbN~N1sa3SXHYy(w&Hk.Vca~4^V!Y2"c<(b8Bv@e_^U!!X|Q<bzWqo={o]k4BqjU&|>!?O9g*4*XbpyKl~a!$0C@dGZE~LpXb:#`3YiPl`v0fW`!V3Q2n%q:3X|aOInDSEqV&XHXN~NGmpGeNDlM+<gwpbk4By8>YfI,sd{k>2f#jS]*JfsOXBT*cV5bG:Eu2Sk%5cOejR>_(w&T}5EY~xlq9LIk?%rD1An0$w2z|"=$6CXvFm:F1qt&U8j%!h,t3X{8hOjC4ZY,!*9f3t5:8e]vNh{kwAKp9rBiWda*Sv[#;c!oVNYDccq[:**;99xR&7>US<NxLp2M[>X][c*Dlr?CIiJY$h1A:=~{m5bD`M4x4R3^bWE+K|krdx_=^*c}V0__.poN?l<m,k)LlUY#HA3`JO`r#Aed8AeB8Ae*w#ivHf<26`(<cE8z]jET8NHsrU9AeB8@7AejeWgnPPH<eA8AdJe_rulwegXc:uzV7`cy]U.FN~50cb7/z8StOI<1*"W/z]wiG*M,[iYnpQr_DUNJeah*UoPYa6@|5mdH#Pd!.yb"VGdMayF[sEsk22H1wDNLNZ73lNRXck428UI`pW,fK%sXmlBG,ZohKA2KNgyqp{t&"&",7ht(l&8nBXZhtRPs00f%P?0`wc**/3)G!wedd/X^WRYo:IB|m_o.Y(iUL}QoL!W$gE;gx`_@#t;`1to]BH:,T_]~Y/Rbt,7)4AkASSjwh:rhFrdh|Z!:>S/`gUfL/1T5Wt{O^^k{=^o@V]`/Yo**+VZ^8&q"W8[Y0B.AkYC4L8}>ib|J@B.p~Io`j>knUr)LQ<&!g.#C&>`h1ZPL."0@~i=si|(~:EL]0o,%jtVKY$+3~Dg@f7{Ta=`sJzww&4KEr*/AL$/)#I[X9/ou*Q^@b`YPwr:T+~Rn,("XftTm..y>lONvbu,s+OMwq3!g>q&FH^q?vafw8:03.".GX(P(}"Gk%~KNbZs@"4e38^:p|:4u2won`F?5JL"k8%@@0uq9wGGAolySd91lHyl&gAW9r@CDDO0j:|wE6t[E@6xl|Sl4&I<KYR$x/?g&05rnp&%>g/L,_DW._^%;iGyQM`!HUX%xvk_OM&i/"|RS!hi%&Cn]ZF3$WJQ6P/EQ>W`V3t#:t_7d`c7nP&,RBA<<bk7_15KYVwqq:{,,UG`A0;K*!L@ITpy5KYV*KYVwqmiU+*qky&[NTJ7?d/#jV^s)YDQ]pS3HI"gcTB.AkYV!/7I?q$0y&":>pbD*J"GDwkp&%jV9{Pr4BU*AM/Vcr*Q:V&`79cM4R$q0h!NXlhJ~_$!Q+z`%dfe=}!E:ahE<dj2^1bi~O5bAen[Ic}V~i66f[lCXbPy^3aA<dfe`d6#3Z?MvOS3kYI{qS!X`j|#,6JIYgVG+d!g<;q}Pp|bdi#6B>T.b9BJXuXoaV"[HN,nZy.fwlV;"DANSbI[>*(:M#SI:)LT57H1B&beji7_gL99}!uMnh>V8I!#|Qa@:tuzBC|IS3qqB_Nd4fG(?do]0"4@`n#&rx"fk;{=:LO&lv5l~$%v]WKEK6`tH:@I2N:1C.bjgA*hVHC"mu|E+MxZ^(2u%jBL@A6Cm`F,<b/B&t5D%I2X)AAAAAAAAAAAC:NE<;KrxT8UQ:A29)hi#RTp!8cnr6UcEewee@G`tC:@s?q{soN5.H#ZIecRBR!S3tyy7Tk=sDh4nS5d5dnint_$Q^%6mP=r*`".Xu.DU[:mj@5Y~B:3tnW4Dx@G2!96_5t#33lapvi+egCp=FO*:}s`U+N+Ic;g>5Y,+/QQbqQ6D?E#Ph)Hbu])BC>_;Kmecr%n|+&<SZ#M447(xe*W[[vmNJ)@9,}6!D}H.[%=#osv@nNW{LPkD7)`e2$^,+b?jA20:J>MZv+/:zYorEA%uvtt<NGG%x@tyJu;1D3#Jy&ySy`?#5#vvi1@R:?`JjeUO?TjG""^PNB,OTqYike0W;5xk:$O}v;:|R8H`?^h6GVzEoHOEyVnX%*ZE)^#aHUZMCVsN<kva&j8%&f~gkY+=PvWC7k0DftOlh]%<_Yk7bEjmD3<(XMbJ6G^T<%8BROomu61`GZ,4["iFj;)Zlz|p{a<3C9o.H2~9WL[k!jg=(P[t[]?+EjTv?g7q#FwCUMUOT8%hB}34YkNYgLRlM}Z>"^O2(IiKBIF`upz`%5{N`0NV3/G/.WiLokZt.cnM[u&Tv4B$WiS}d*Gm3U,M8&qkSeK%Baq0@+>9zt*4M{`tmU@ZU}p=7R(?g{*=+/*8bP$}^O_0Q{Xw3$(8qbvmV)IdcD|zyUW^hZg|Yq3uf7#m9%zdO29yZ!|Tbp<uet!M~&8VR.>)8"3BtCj]7DrDtxr<,paAZr5W5a~Nv:Rf|0D.k|<Jjj+u32LPQ4bEXWG1tge<>.cMo9;OFoYI0+BrV#HxyZiqU:@`rEQNm{d7FajR7%CXssfbWh{Lf55I2(+Q`]%BT1w:H6jeBi$oQYa@?;^h3HE[FOiE,9R6H:kDfYu$^m]1@<Uu),x]DfT0jt$F7WWX)LW2QPvzkRQ];X*&)]uLIpcIIWaa9^Nn)9p{"aZlsqO0u7?*kL_pS~02+DJ4;H]d)|Q2qmx5p21:HySZzs4Xa0i&((rIL5R@6[hD]U0.|6lk{%[:gsdHM+Zy`z`4@e2Zo,,O]rU8C%2>2DDilRC$X7P)RvD;gJtQ5#M0y&`xjUE*|YfL!S,|+26lJJU+.:sE@le/WL2k~JOX,mivBrEqceo.#nGK#?,H:EXlc9R)!)Wz<#44~g:>[{I4)MB<%Ke|NN_Mth?7tCwl])w5kS?a]#~M=i6!=U)|aoU!]*^E",SH"pLW_qJ>gq_q.,2G;&eUf$CGJe{o.@QyLWbQN`T1>MM&Y5C6"EeZHGBRbLe<OfUI^b`[xZtm*}!Tu)#m4p)3N<H<;C)EuM}S~s2.~^[2}M|GFTsPn/eV.QI&8Hq4Va)j,%z5M!oBXUsX`_poDK@ap=%[DgFj#_$/5{2H0nKL2eDrKP/tJtE7VoCQ6RI{"??]hSD24M&S1i`hFxrMWlEAZ%?kiqit6qD/m+k~g^ZV#wMY3#r<OT>aicCzL1C3PFem"5BU:`:DvKGRtJ{=o2K#wm+wOR`<#^nAB3dOD15LtWIo_U#?z,ElWRSv%evD{~$*%d^`VI82J{1x1B[waMIT1y%8aIiEB/OF.Xvh4d:qTD;&.?F6q[Fv,l6c<8js.MjTC2%;s~IiB[%d1(<JL]c$n;}g}5iT$GMBm1FF/j7SsyW/u9=35NXKjpG&R.jp703.rL]qCAw?TiE+TxgizXm"7r@sFol+ud?ecIJMm@9?~iS1[:zEvg.^Dw,Tn]l#765@6#UT?ZOi!0XZ~;yG.89kwxzn_u?,GMn44seMls"z=hEt_*H``0:M8t.+n5l}6pTRASk7|}c+yhf[>Oc(@$O|/b!?^@A>;4Fj{BFC&$(Oeop:u_=!W5A_[rWNK=5[0H`/JU}46>I;pU()Iv~+8YYhqrv9xdiknh)`l_7v2S_aREto)njvF}W}Ym_d#iJ!!%lDJNTW$QdzsG)h15(="a/eN1Lyu}[,O7G1w*4(WeqL!k8ai#~VbK:V`{V&HYTzPW59=vhJB3:_k!GZD{Z*CU*ie0LWaUBnI0j)WI+/DMsjFA)7z>lOv#W}IW,2nNXy68t^3U$e((9PH~D{3STEY~ccnwMiQ8Jav*qNGB,~`8;;^$_J/L`4q@k6]{Q*=vMT@+y`?)uLU9.]G6Yk%2`~JXhc)$H)60clK{Eh4_k@|MXknh}x+?48rljQe8F?v60Ur*U`lI_7RUu|36%mPR=:iHlh;D5%|Rf/{]PppR[#?mzn2r{^WyVTMcwSjb3Mx`)1V_NpClq],euKwaQ?*RH)>+zx>r5s6WEzIYuD/5[tTh>y1_5Bm9&m21k]Xp1Iyf^Dt.h#N>OKJ1C^:2SiAU4c&[C|b>JnF?l!rI&p9YZ}<FcyU5s&Qrl04M302[s(Nt%z)4M@}x]7*Vw;PvO/vJ+vREX^HHg*Wu:=*b^F4fGVmMcy6tp>ZA]x8;PD~Bn(LU.TWSC@#M5K8}.Sy:|RWBx+<xiFbnEjPV7{C|&#Duzp.4l8I$Wq#$D@3b!I18t^Z10K:[0G7PFIR_!FrWN9&jT%pmu)8{$t#/YxBL)Rw0{iJ04TvkP>k?&)L_(VhOpNu**VNO@tIT^V64!^"j)Tu,N0JfNt1A6|:a64)qU%e#btJ+w?3[9SURO;t2N7(4_`$2Qy?I$=)#t7o8:JtprH<`PLTA)i~,|Ljbfl%P!Prk]8x[(;eoNh;6P?DfYv/w&8tsea]+X0iR`m+z)q0Q9&k;2I,(|ERs:Mo6y_TqM#~q`3]9(sZ[x#}Y/F8f)R/t67ym3a(;m7SIWzxZHXf}#I:wb>t`!oS9u}6e2`82Y%C"VtU</txS#lx$i4{AF@kF(6T4Bu}"IINe?>28UT81&LF{aY=P*j$5&PyCEN5Y#ia3KYpn!U^5dL3gvzUcYx!X;05CNlX"()<SVZzYR1lAK]y+ezadW0z%ge*[Uxs238ccvBI/qVSgsRc{dvE!~D3Ltj}#4_zH^5p2OT/yD6x|;0b|OOGB+q$MQ*!F`/JT9jTwx|LT85?F%|4E71_+*b8tXm;G6HpBFb)`$8@g_1xQ=oz47$G&O56[QP`2M7%%B%[z)UC^=&_o}deD/<iB?Q#"8NDfJy%c,$3>18ZS!x?pFu7kSbO(BI9m*R]h2:E>P([GiCx%1uMF;TD|>X!<Wyd,,QQ@JOEhTpT=:V^8E+YmNp5y{EDSM+OFW*8ms{mlQ~r6zxXn/7/oo9*aE]%QI4:{w]KJz:8S)T*taK6Y0|SXb#28}#fn1N)_wZ!arqgn(a3*]X3VoveSF3KbE}4rXFVwAV,rnmy^{]UiHXLYa]>wrxUDDAF=B()?q:hG!/TWikelip~)u{c>2^JMcSq&#tMH~uKqXkz,X(e7l#+W.5HDO!"XzLa^LSRcx0?qCQP}c[B*jg?ZKx?lR//Zq}{#p!p`YKO1>I#YQoTyiqGr5f6*3rs~A)4s%P@&iR}&Axd5HcVd!/uAGrUV9f4l~))cY|JCQt.w(n@2|%bMPGf}2qCG1;UH"4(_r#j!>}Fc`qu2:xdwu7%Lp(0SlhrerXY">bAvu>I$UYML^WmNwipNKJ12/($Ct),;90)LLL=2O<WE2Z@xfmq4:9V.%tqv?YCkh#C4^~WlvwY6)"tLHW[Sb[Hg)eA+sD4uz]lC@pY2*KSVs%u@{0J2nlyYSq?A{P{/8"8h9f01wJ4Jy#r,|&02&:K#oYI4m$VDDhT,R:Y}z_cW.XC6eRR%*UR!aJ3Fi&KeicDabTHZmSlCPc1/Q098izknJUgmW$P5.%$23]p=ze<4Y%G4jIJ1b7tiN/d!l%GxZvx}f@<+*)!/daYcS;!|c(2GR92^Ip1$~u6=Ft.pdmUB]o#uMkjVuQj6UkE("LhqAeb`LIStfX!kK5OgcZD}&M+1!tg2k+_H{,ooah[DM4[vaHb)KJ!ZKWkFwY&P8FDVcTK8mD,[1F:9?3Y$E&!_,Nd.1)QnTVoNPi,884#]AQO/h)!?w,nWg@Qmn.K?nr.^$``6lOiu]{nJh8$,N+a/Q~,3=UIO"XVwy_*6pOTvHk{kAa!e#RAw0MY;1Ruk"vJ@xD";LH@Ab%w{yJSHG`g]D):^<w>@f2~5Jh8g)M&@mc[`vh+@v=%;:uj=hzu^6*g7SdDe>VW&DOM_^Xh_<Ey^2=W>nf@5QQ!qO?}iv<&)}1zn2(4]yWnR,3RgJk.r4jyPORD|:kdt:x,N,<O$X$V4*|tr&LFv?YoK9b?yq];uo`|,PQU~$VvN$%6+B&u*.o3:Ta7dddXIdXum]th^Tg}NM?+($~QXs)uj+bMN;Kgfb?^@j~t_~o5&Y1HEd*YNVN,%rd{h|84OEFY~}i"E&ge,t[KWeE5=eP2(YJ}Tt.Oah0uH.U%Ag7w}^KL`)Am*%_QzR[}u7H?b409qLiS[r7s*GpI)O$&o666A7:i1Zk^L$/q"f!16vvRoV}WJg=I)%(}8r!gFX}{Pu>,z=~62nfX)x0$osuyTbF!k4btxRbY_DI+QLGf*A|y/O(Z}q[#S_!pgI.~t%VoU$3vr`%53C6P^#fJzX*}Dm44069V@h"@*aLT7r#U2d?}|sz?9+5,WK$+/}9,EPwW(_WK!(38M=.N:1zBeS)4{,w)85oLCmG%FoZgtK|*.s#XYSX"sS)&?%(M7`j8N%Y:_E=J7@=vZIf/AH2XZb6*2Ff<O8(<$L,c!3KU&0ofB<S3UHg]w|#mm_8`d77$mGk>c|vL%8;5kd=$lCXrnl;k#jaLTjN8YXQ.p;E^&V[T1|33xT!d^x{FuBAtN3;5oqBOq%IaJh>xPiLjBq1wZTMi%bYuQz6FNKPG=4(3eTk4lIu,"llG#0YbN5o6^<!OAg5<1d0_4C}{ylOGa.*RPXER$O_1NpUQV?@tyWoPn#|uImYsT9ASWGa{Jk0m.vi!4jHz7u?dsse(:aLHPljJ(Z((7K;;T?jn|zA(3H2/SS,._Vy:pSeGSG)N*nTU+<Y#Ewa!d.x^cEWq:m{dpe@=S^Vx45d<}#OgaWjr[f$+W69i}vCtA/2%J|Tq>`#5wRp&|OhlnlOtJp;ABA^?NU].+zZ_J_/pFO@3%~N=pPGYA@UFRg~}sI#{wwk;OaZ^2g<iKKNSiF}Lw5A<0>(xmFm2!f72)w{L))u7x1jDGO*H7mYYHuI)AVh7QnPLLf/>;rj=mHA$]G_m@2|L6V#_LY}Z%4_m.CE(8B.}s=>wW4yosc@&&@ygLNJbtD.%FNIFcRV<6GH:FA"8!Z]qQDqvDN7kb4,uy8|>)$6},c*itan@Q8aq*o=Mw*S(ZZ3A464iZ;j2|wjxL?7q@pO;VB96oLAmR6o>S">jK!llVrI$pFli@`F1DoB<#_iIa2O!&I/KRt"b_?ob&HS=uhFpRxT&{eLNUpZ>~@L,^x_k`;A]KGP?Tc9/gnoc=wUpL3Qhp&7ESmn!r/?F(LJP!CfN#)fTfx)(qD1@TcGpfOFCY0nsUDZoqT4<wGcWpdy}}@7<Q7R2ok7NT_[7@uz.mSmQg;Zf#+?c[5YGXKnUMQN}"JF+cfvee1!KtQ0i_j/p[V9U|.@1~12<1by.WGY8Fa9V4@C~8Rd<x5~_Do6sb*;:3c$eb%s@+dOYj"2iQdcHlainLV.i0|nZx1:a{Q1U3OWlAJl3&W|9gEmB2yVNC]5!gfcy*Y"a.OHjZShL*H1z{DS57_FW}Yw.w{mbDv1$yn[EuKwtUlM|NYxNwHQ<!BE,y5|dn%,L?#wv%=r_aOfW9kAY&UCPB;P*;jSne*2$+LNX#|HMFS!!bO.+:VDg~_20*.<f;9_D`/5gu#4@vY8B!%wWDplpz+aj!l$Dc|[~$JvWhHZl,/vjl"is,{vxa]+S]WJbiv<h33z,etEj*{@.;LVvTk:O=xSJ&he!DZZT#e~.O!6(7!|T>CN%i8)6ktmRh``WWkST84vDs+(AQRmZ).1+SbQn,~gwpeBj)n+k%Y)D%D5.%Ib:w}N3$hM1&_DU72zWA!oS/dWr==Qv0I|W?x$Bq9ELF,t&^&uX>Z*A%2^f@Tu6`]r+r;U8"&>6883"Ap!x|cHBJ7lf)%kY?cd78gFkA>DF#v6Jw~|,~zE7!$#vMvY:!0tRea|iyRPihZR.&/!@_w=ax*C&:2/O%iFh7,ol&;|k:g4jC%{{u$H[T[:xudQdRYG"T_R5w;&Ipx2`Wkmn/[zxqff6(iQP5]0E28u0N}3b9as6<{~t4~To%(+pQ<a{wJ`Ez,<bX=LqO!$Z4yE<9`eqbLa!=X&2_,d,/!BeUR(z:z%N+1UuI2BD?RS$~_?S/e|HQ[KEA@),OR{ag*?0z=WRm}^q];c$|>G0|y~zFQ31.hqVgx]3T7DbAS|a1=;XuCK,|hmR+%a>xP+FfL>2yV8V7Tnj5@W3g>,#dOl$cF"$YFo},22A[LzP0bV#e/ZcHG+`[xLa@UWBvV90X@8SK4.vsWM%i}o+[Y9Tp$R^ukLvMl;!5iJ`KT"aD/p,W.$NLYwVFrS#:f?{/s9K0Ie[>3D]^N}:"^B.TW3C,&64a?7`L&n<`._NDy5/<D6;"w::cn1K`yC,R5GU"b`,Rx[+!pgG2y0Orp)jl=;hV>#}O1WALg$&"l|K9>QH[4WZ28&D%.gNbIaZhs@L4;N@6&}{vFfI~SYY}QHODjtG;|o@9z@She3>d$"KgWL<!>`640fZ>{R|]TKP*NWv%,%iR(.9&aJ,wYucx/0Bx[O{QF&<5xU{)1q22}=U/o>R$nT$E:@4Y&rR:!#V1dL~<]Qb{yQr|GiXY:Eldk4MI@#oT2Md1=|_X*D)@9QNrGz@RtqYR+&c$t^Zb7{v)5rH/Q=[5nd@TTzS9?=,cp9N?@TTDKzQ3,+yJ+~up|Z!qF;[J1Hb@6U@It#6<&X%_w/)lFbyd1*9N7#go7WW#3PW}/_p}kCv,I&?(sbB{ssfcFast|v}Pg^,/Hl>L"=SSJ0jvlQ|TU{Sp?s?tF2t}+"_f`t*1AAHym!I)daJs^WAeMCMnU*a"2aw_(]7|:L+s=KG2bxUjUBl0~g?3#Al]g>+4)obVoa8wJ"^@EGoY{[9%Z..MYv:pJ{2/3d]#yD8xQT{7HyvX+ZX2Dh98@0U.BS38v*|^6w#Ox&0K:hhp%i(W}M_s__?L@4GMzHU9|8>fbNMW.1IB_Vc:RqD#6$WBY:!BxDV#^;p<*h9*PL=_Whst}mVz0lZ*v#~__e,AV+y1wx6Pm?LzahfgwIm82YQY`#lU<:$:{kAB5dpLL3AE$1!I<Etqi]1rhsKqf>L$bS_Ela9p0_OVx<ffk|Zh#f/!E37.h:|=IKbIyu`OTXDOW49%>h+_LdaWvgIUJWc4mk@MtD,d8k|C)NHkdp/jSiNkw{k9<+q:3VHypEM(XfKBih$[z?zL5}c5<,4J8!lVdu*V%R=sVvSS!{$&BcC3SMB~FmWYFHZO{iwO:OuN5X18IiMQ?=qljUxT;>MeZAt3%G9.uzVFs{!WUx5~BUaVeAuKC.nv^>KxgDb&;`,*Xnz]!2u0GtyO#5x,z;|](HV6o?SdB2>rp9*"Ge9zG@dY_^Tl;7mA"]AYbB?DG>Y8IIZDf.du57bjI?1tomt6!^/k3s*cM2f1ItEm{f(5QVKN!2VX0=gwuYo?&(1Fyp1%W387lk)fzG^|Qo%9By+X;X&sVl?Jp(IQ#7H|..yF^bS=e|FA"%_i"Z5*p%_s&#ZTPSQvY@dW$>Gp(Q0rQqV|&!#G/jl5y5VJpbaSUJQneI+hCOFQFP&#RYUN<FA:KMbVlE&6IR$R$e*cVG~cc:]j;:wNiPE<ngO/4:_,@5OCMAyZS_jlKMnTdx0x$iyF+@feKaFvm}"#,fel7pm2:=&G^}%>0s`0IgRyI;]tx#o9d_ST3JkN;d?1RrAH7|JtE"To$.r)DYwaFHQsE52yQ9/93ES$j(}&UMUi$]TXszj_6KeMfTGWvyiK$f:WzQRM$tus>3XCr)bq_w#:)/P@YFD|:QoVpK0:[Sw4l815M$FzK68Lek=aFp^,sf|?5ZXXt;?hP^imxw"Iqj`#axww)A/EcPx#My[b)baaYW`|k!$S67hf4/x]^V[PaljxYam+gV"o]2FQT|zoc~@F4V>PQLxew28e##RGZ/D5ZHYE+D:{$(xzB,ceqR4KT(NcLm=h@^Er>:)3LR.Ul;OPED$s_MX/23?Vk!%Yxrl^K]kt,TaQ3toAE|kh=3wd/;%`ibmblKSzO19>4[7HEdw*%[{Xa4#fM02Zi`)u@L>WMr^&F!!j;aQh6vuh23QN2[+HL}[dq9bP8<>5}~,Du8x>v;~bnxo}jJZVv4pfBO,1R!F5/%S(c`SJX*4_M:1G#!R%+[RhgN<MJ%|{1a+tvi{$7esl$*,|+uZU{d50d%33ZzR""#^Iq*w.lM?KpICNVC.*xX7&:L!>#6%{d.3,5oJ#Ore?O^%wsl:g=ddEi|#b{#b;SI^XZiN=<SCX3zg%@90biiJf3V|Q?.w[wD+)l|x3=*5<p2t*uwpyysF"ODTpj*&(g^Yj8=p7~b@R9%(fO;_w5D|[AFikoB,qJX(ov[<:`JAyIj;D5iW1nb?GY_`w1;)`%ZJ5P<d3V.{m^|{;~^,aoz}C$iIe~B_b.;b*9;=;w>CxQt<`]j?.wb,(#*%&xlt|;X`$:d_s5b9Y`zx9CT<N6]T|fGcXzxwz6A6O0h=x|Rmnld5bwC,o<vq8Jzjq#Fzy)0zD~|^L$r)j#z1?OX5$H/&||2g1:Ne)CU)N3w}z$bkk{;St@.Lc8wRH/>|%|6.YCW~]o<r(SHl]m#o.y%pMypKbkVegy4:b@my;])gADZpig@tW96netDfr3lB=^_=p[G%W<UDfUcc*!T[974vV,cEVvwizB4_<B"%:48vA@aIk%c"nQjqr0LY*Q(~umzET1(P=;)c5["pZKo_LwQMclJNZ>gq5bct.+Xy8]{UtREF?+EYVq^UcBpzaIY}OG8Ki)rwbn(SZpj%Te4J^lH3UeH[5+0|2lR24A/#>8K~2g%{2)(`j*OC%MnP%~DL>ST=CsEX9Lpqe[g$_!/{CO:9E*as<X~C1L799okVvQh_:9WC7.6&^qH@!^.v4O1.[["u2b|c=)zGI6GJ;lwdk;Px+"eEd;NER6Hxh<3kvh]vqG{f(1h,pR+=pV2b9TAXYkWWv6>gu7%~S/9Q;=<S(i7*PH7}PLS_kw]RoJKbti`a,pXjP`>BD9!a}UEq?*(tF3?h:d?}4t$o7>0w`@TAA<7+N5;,OZ~708Brn4omRY9@e)?Rh2k.t6ova]_0d*bA5vgDz@x>7=Mv(kdEcyaii%q!!qb=#SRV<?h[]mR!GS3kC]I@9p3l[Lt"dM:uWouc0l8H2BX?:k6y[,G@,;.SbBdGfl.jZ)nD/:iZ$6u&<i6k.SqD_%eE+^%yAl_nJ32,a+cWN5qj%dEDrCdmX6o`g`|z,z>pXfH1`+Sn=~s.07t("o%[AFhL}[l,(fL5]f:&)mivL6f"aW!MYFar`L>1o,vt{/7?VS4;|VC&IQd[+F1)hm=aWCutP<4Z)1^.(U]zO@2`RY<e0L1y&ymd!(=%hsZxPxIT:C.6bqqs^TY4:#QUU)AE=,6#Cp,iV,X!]DaLT9n3Wc:;Z9757cI2qM&tSJ.l!DR:%YRw|E~M+I(H`PGU<KAr}@q8#w8Zuq~7qDvT.g/6Qnd@yJ^n?n^*r`zGFP!/^wK~_kyeyh8C7N[a9<0Z324Q^XC.+_Vpe4c<Nf_jJ/W0xcn&5w_ZNXK`KoS5u;^1[?/zOEy3W7btU7{VA,5,_G9r@k}/JAXx`_1Drm*RQuCwg3`B*.9IBdRGEX<eVA7X4Jv,COkjU($|plm%B+r*bD|,;j8EN4ZtA#Y8Y)U/!H+|BV;P^r!r9:@OF(!5]{RvyhWKCWe8w#EunqqMm`cK_:USUacMR4oziif$6;rix]UgF|yU~qWdUozlBr*(2nfS9!e94!ML[xa>rbWJ?&HCV}~#BV4g?3n|X1yej|i8N<*I/V>Bf2coW8,^C{D}>|LC82p9+jJO]Z@JtoA3~Y|M#$GJp#,3Z5L%u1+Q?D!|*c5<N{t{.?+6(%8_S6m{2lyQfMTOF($GDgL!<Za:~*OvM$!D<.}EutwYEtcvskcHs5f!l++QkSfg`p47cV9XI_P&(7Wh*9sx;6CCw;y[yWh^=xJ=5Ed/7,)Zba9p$,.Pt#*y/4GK{cTfF].2KO%b12OLU^=npVivW0G0cq4iR3&ft}_ekIvceL|V+i}Y,dH4U6tpnJxVWMrp[sK!r37xF{d{gG}uLS7eKHC9VO|J{Hn3){iryf)N3vcLb02J:<P%|Oh+3LbEpaXZ?IxRK:zMwVgWiB~XKPjK_xJabp+R29{vf`K]`sS>_PR#%Mx`+}r~yjB/_LhFbc`hEQuC}Fl3&6J6^D[X?IQrnFEwmiu_}@?e37rm9OV0xcJj#335NknjX9+o,8JG#[;Xth%Y|!./}~P&Ncial6%ehqZ[<:Ih[N(p>Y>y,i,#*zd#huAV[n*lLML/%8AaK/>La=8{`ClSLUGRPaN="`oBwTL7xLUazTq^d=&d`,cOhSx7<#2|)JLG][z8HcKo?4MBGS&;>FWo|kIV=te$B7~X#$,.y80~Pq$mW[AU##g0E2PquMlFkG2VOu]o"X"Lh"Rw5Pvw~C|_=8a(8,TP!3+qWCF3CDZ(1:pZU~Kt??k_gPpjnmf]0U^iARmpbp&*!>hD^W$iV`34oz|Bc4;(d}eZl#M]g{wSdSBy)G?p"0d$7dq4qi9t_D4X.C/<OM;kK81lv+a/~h#B_Z;EU?2KoitE+{m"Fop88)+.&^>2GLpRg_uIh%MY(4NlMDzbKFO)&>RF]LHU2";Z?74%:}B3Dy^k$(yZTFD|_vI/3mUUP{NFj1LGY@gq1VO1X1Ha3[Y")&DP!M$;e+0=*3NxkUh#{<LpQ6RSTDo$q_Ro,.n7C(2|Ht{pWcLl]@0U7^1rtRMT;`7@>n]oi.RP(PDimm:@^E?e`m&cHQZOrpR>?c&d12M^]Rg`vKHuk(~az<P(sXYr<rM(#utg4Jn1MSksuYKTz4V&d,R0%a^YA+]:]4yL}zk@FaOrr_QO:x]>kvZ7jtFUUJIUMDzA]Y0J*Rf.O@Y2@HW;{ODjUl/Vw?la+YIbDRpRMhZb@K>Qkb<Z}^,e,eWan1iA;y`+eYWw}SC#b}RlQ)JSM7(e"&&D(a"b^JMlIT9em[s]lPUp2AvPsSrYK/XN<)Hvz7UW&[7R!j75Y9_<CYt*28Rm4C9%nz$_4{ZP47wtyOcoYc{q5jIxmcKj#+$ykkE1StZcVCyl0.7Gn~ty2Zg++K:2(ZMYRsLq^52.VPzDf/I$$s0p9MHH+QH0Iq&Df5`sWH<3:w_zKi8!|]geQkrKYYy(tzWmB9([H@lfpSk#V4ar=~}FLo1z91PK28?s&)PoD~gb)9S~P^ZH82ty|:|eF3zdfy_90FqhW?.HlhR[[.uE_ZZ4;F$vmJo*XH0D"m5o]_lavc1Le^l@&3"09:{v0AKpy%Wv^8&Q+p*iS&2~l~kF4Z69T|<M)XIDw3P[D,dk^ua<d:}rTG]M+A:Ca0$BM4&OfNiL?:BP<chlZR}J^h5n3eCR:{pHPb05J09el.>+.6oa2z&F~.=.PIaU8*"+Icf$:V`iX>~Ro1#>,h3MH6w&gW@DSGp9T$Pd:vJ3%Y#HY?l^O7v7eX|R}u)}+<rs&M::$(JcE#1Fn6)c2v(QM>so8El~4%g@tuLqqs5*@<|9En[,CciR8wlzPh8c!7uEL(Ka5l|?N,#X&jMJ}@2c)v`DqnXvki<sc]0aOt})CM~"/="ymn$)3oPI^#S3?T:cnmkSeE|}d{G_==#sbJ(|{&zV.PoWoqx0fC2U5Z|D`8^>!0tRf+cQWF~Wq0C{fd!;z9r`4F)xTnfE40Zp4Ze/sX;DrQ7/v0]H(6fWY03q.%!?Fpr~5hA(0C3eI`(Qkj|;ClOfFq,@}3An<)#,D_Sj<GqV#(1RGKb.:<fY}z$n9B+7LXgKM+DbAuJ:rr)LJPvWoOeNUT`*h8DTE_U/.Xy5IF`={(J<fuS(zQx+N,p2)`$@|.#wz9afZ@KL#*mts>+p>d*qOM|m/=}RU?Rb=D*XzEz>2/brP@/ii,,1x.SN8*d:cM%ZMf^Xp@.#sjI/BM.z7Rt)N:Q0Xtof_RF1}vi.Q6=dkNY"9[k+6es/H<UyB3>~_Pr9$<;ax>2Rz,h3)3Bv8*4sVgT!zV%&e&EiHW!kM$pu)#zalHKEk$+:t/!6xQ=V6}tFj1bCh}^pU}X/u[HpPHnx_676A*@}rW)%6]:DtM0~t!890P#7fN+9d>~=hJ;kxn.4z~B7Y=J::Rw(oya;7{3Rz;IPFI4}"_!IfbujU08/@kMj{51sB2v.U3a.`hltPUP#,W~Y~t%8Mq(!m[i/bsIHj0Cz#~cE4pm81u.cy*~+b9fN{^G5w3UpTmyPws{u~2G^7Ta8V3?%KN}Zq_5y}eV`dD,v)G<&CY0GLT0&=Dpy614i&Eu)ySb/]47i&om$y:0}8Tt,r}Dvs*(MD?dsU[E"#.$a#4?Zv($V3xe/h>cF^]q/U?)4lq]ZwOxYh,+2A#SDzH*km&;={.it6z"ZNq?+t&#h4Nu88dErrdT#Sj]a"_c"Y&~p@%X:NEd&5h/PGi0cR2);[8NbnvokH=;dmD#9vdE5[#))EFQ4dB4t|WnR0YZa=[7v3XDSr$HkAMtB2%U0_o^R`QQ&?LXk,w,b7H)6iShrkUs`d[vN@hv1l20Bg.jX`g~],dp$#GQJ1ne}MLsOg#Pp3uK_w=}Us_$/*M`k3^O+@)yl=Poei718OJwRk@Rf%sUN"Zi%1>N9,:j,gEyc)8yzxu4,H@WJTMY"RmNogw})QGz)B{#$#|_eK_3h|d)<?t2m*):22dqNv(jfR&Bu|&/tWj@B9gx%qWl{<;DQI^3qwpGut>SU#*wk9qi|V}`5j{7WTLTDT(oY{f,.`z9<1>[nD#IhY0h|Eyw/s+M0C$!3%h"&nqW9a*F]E77}#Z?Vh^ezu>*OPYmd{UgJGMmH%sG=<zY{O20G&0vcmkj#Y*M<]$d.H>61Y?n{t>/d0p(1@bfnVi?p]T@sx`hc2mf^!IPF7B%_?E"7;@>wRF<6/5BE%8oP^<cDKB:Ol!W1dP:)f_c4?)@~X*2C?lRqn+vW;<{wM7sf/D2l4L>6Xkm27w1}1)m&|e,a3un&X23wy(wRHuITflm8=ub=vvWnwL.3.ExYvA26~PD0{5V7P32+`S4<U;~b[6$N7vX8P|tM41.75GQl7y3u~..7jn%@DD|"^EJm4dWENJPppUQ[l<@hK&I|bE7iJ/C}W`ltO!^Io~f,ETB50;4}m>xb3!WlIKL=WOTrAh>DP*QP;iP.m|a6@U}IZ/G~4GOJgf(u/j&aG<(e`|#t9xnP<Y++s_nd5Cb&&dJqZ7C>=&*<u;_J%2ro53<JD_1n{Ml:5@REM2f6(qfq&3,Q}o%_7}82.,.i6dTP6kvnP3q,U~%_^S_(|.3$?6LS8Uw/+~eW&dH<F$A_FVgM;zdz`(^{ir9}_wKJQ:sF]Q}gfrA[y${17?dQ9EmaIKgy~FjtYpFLH@)!bRNc`4zoc2;[0ve`4Hyze(W7%tU^%`Uu>EQ+<:D|e7H]?kGpB@dVYaE(Rz7u_#D!Es:hnf:Sq9rIW*0VnYs6>6GQm^~Vu}_#~=j:d85Ke6lZFeipxuO~i4|ex_vcPvDh7),=9rEBM8,F:d[[%>^E.?@#J4<=J1$,k#QQT!T~RPZ<!KmbHn]zoz72RV/?I63vOZi4`iLSM&k:(^6{?JICg9wWSjO@C+kf6cWhZLz^65:>#rKg:0$?Ubn$|_{65MZ?3qH+Px0UZrED9K*Im)xU{2ac=:!RCG5I(hl0jvXD3k~or]TE^kC4SQeF.)k?RSLeR0Wa45?0@p1wJra4kpMujO]%e*AZGq4!Sip0h{A{*$Cz06LbVCGG<~Y23>[MN#g<j`5Dtp`S?)*t1[WB#Z^hMoO;?ho~U@Z3qr&<F*IBcpJ(k`Feua4j_95V;lg0EBD.RLb*6:r!o4Li=K39yuA8a{Fp@/hD%P(j+$=p6/fl(Yk7"k2:)_z}XY?%oA@*9V]$5v*C0?4]!)Hr//2YRR)Te~6aWSpFSA2nfqP?Zi|iW<R+pg(RIkNYg50tH)v1S]"XgQoWM[OunkQyOK.RMe%cRP+1usb_o(~UxZf".[|r8mI:FI.Fyuc"a[FQ07KZD}(?AYasT.!,bH/8XYf^>{gqo<W`k]2"J@~9B%i:d/QwB;>e@xvt/J{@61hgLd$0uhvs2gSj!>4?g#/Cm<W#R{[F4&`1SIYnVtf(6gQ!:|~!{rd&$t+ZIoEvbv"HVjC7<M_9?qX&2dQj[T%!sL|QYrdWnBMiKG?T}+04/bFFr~[)ymMhx17j`PJu,[]d4BmT~gjvz9z2~D2/dN3Q,]k}(|fCk()K9b9)B+*acXWKV4FLv*T>+UBq/)u$xd[jKyO)YpH5deIzNh9KJ:e#G"`](jajR@$&(/dKU+k]TBg1L=ll<D:@y6w!b$[I2f2(.gWh~2XXz7sV9_Llq;9E!L._?7!,zNuI6PBYW(5~$#FxC,.b:]gspm1g&1#LpfWt~H,aI#K*cE?I?9rL([`6*9%$Qq7?lNri(<aHx<<0nB(?%1ssYJ8dfaIAXbzms1t!.gqEC[J3=JK/h8cSE~}W&Mas*9>4":"xW!N8DFWF5p]8yC8bAz5:,s/7RR{WUQzHQq.[MYfQ@:WS>~z|fsm+{%+8)E@LC8n4KjP!P;gj;CbMO0RU+W=JwWj[Tt3uq|o5>xiAm*;.a2lV7:^Hic5#9Lyww}y%,?pc;X&iI+xn(qxak}5~FaEhpL{]v:>^q6akX,bf]V;WeD>Ym{Kj/gV0|C95M_w0V:nmDhR)|`5}C)4<4lmxwKJn?cM?`!Dq|@FeQ,1=t1o"tZf^i`Hp)kwe#piW=8?zPmInZnr4W>vT+U37A"9p&cvV"t}}_g/Z=TZX!V"$?*ut1VjEii:gTzt5M%kEkc`DxN0LT2VPJ=tW:]5&,(vJJ+BILOzUe.0oz&IfNY)Txf^:QF.LEOo;z2I5aGA(4{te+h|9^UFf4RuBxp^0nS&#{@Cw2B>&+;`(PM,I56Kvi8Gc;lCC,ge_QDENz&y!%3_Xd*O{Z:8}Gob&2FZ]Jz0s0@qa)|qY0sxeKq{@9+>spHz{&Sl0;MMqbg.YXhc*?CyBJ/P1Ja]gB^{w.=gDNQbttvS30)o~`FG+P7CeF"q$kU2pLfZYF/a=pQ]NASjyBssHv#lVTB11(SO06eeo[y5_i}f%".9tx6D#!ypr7*[,1xOJ|mq{f[G,fF3ZR0PIO:~TJ(Pt1Wcx+J[,o(wBh5yT3xfBX{wn{8*o`@gep=D_sC6n~t4KAlp(d~U76YXy5wLcD;Ey+5t3lZE"@9I&+rX^y1SBITOSyN96?s}fn8/R_s:E[pK5%_0##=5q"]+J+}$/x7VvYbuoiWZ~[+I*e?q5o"=;A&dRMVrPu`<kxQI!=3?dd#(33g>hGJhNy!.2UEJ?UmW*Yjk;)]cBu]Pmh@NG^YtJA7Exrf^Wpki{Bb"W^":eE<U$g9<i|T0ZY}]Qsl]&*`~_GUpB5WtyzaI_X:KOMux;aB!!h9vW1O.Gn{+VnhBa:7b)mt;Hs9.>^YRuOm*an)D*vd9=z+w*"ML#p/1_HLw85,iMN0~H?$92e^!|u/W(SzJaV"$W~eiP>{mCz8Go6QM`r:Z|:Uk?(yLZ`uKV8l+p4U/so7#l4#&k`j$Y>OkwP5;vK?8(,Fx#Plc;6SWb!gPi!sr2;JM;Ba?YfG?Oeu[51O|6lJO0K83e2UUjiMZeu$QF5d99B9c#6K{pDM$Yd{Aqa>DH;^oyW@R8@l6:/(Fg:x_cMs6YG*>(xI~wLAP(QuYhcsE:~P)z?]lpY_EtK?wcZzY%"YT?35,&CK?zK%7Rt!4wQwB$dZ<ZV#;L2`zR@w)Gn)D1ah0X&=74aIYJKNY>ClT|EzN5Yuh;ebp%:wfxHG:?IRx1rl4XCY{d&mm`hmLP]{.=[hZ:~WR};WaD[;W+Z77Fu{O0aeR=pZq+aQWX]:6LMx,k)3IZX!h$y=0ZOOm7ouSJgT^;W83/+nMp!:|.qP%tFZ],Un)/$}o+OV2+cK3|sRdydmNmZLkkxRx>&Wt?wcQexiv^*4DVsw0<H3h[Z5y`~7lBb+DnOeQPVrP=.Mm&,:xJp;?Wn.&aAD1{T;SAQO>X37&4GQ|=4{XSXS0&/AQ5%,,5:Q:I%`]&0UsAk1y%<h_|1lpsF4qOJO.C7A"!<<&zaq1z`9iMUGhWT.6Yb2%U`7@;*xnzs:;x}*/c][6Cc/Vu~@3]+e!Jrf:uQ"U(EU!~_)s*J/$m}(xvkf&8+[%)1F</tJ^qEbPclP:ex,UC@)Y0_bd%K9+&Gtf4H_?qUbYiAm+{3bbKM$2>tHmaAi?)(`(H`$.MSi;nUDCCIdM1F@CM!5M_@#@djDHU?^?cJII]obTKYI]#7vTa5YS>Rx9*Mc"T!K8/bt!D=Kja8sM7EHTzlrLF4(|Anrk]+nS${*:xID||P4e)6C>:UVRF+N``&(B_~4/p"6)8hKp1Is8zj~Dj1Xqcdqn7xne!HxgXlGZW;&RRV6M4$MCsKNl4)m"H?]z65gb9#K1nEaJFFi8t{0_.}y#b*]J=8Y/0!Nl.z3c^X@/F96bKXkuS_fy$Vhl"!vY>YjkQek,7YbjUB=.rX~E_29x)`1ACtK+Z+9K#GE[%iog%*mRzus~/k%/mMJ|afk}|JhiNo_f6$VoWlDt}p*Ty#W3~^H/.$9M5#iQ;|(3ka(cSEG?kSKc;.5S5+Mll#%0=*U?.XV0f:|bF}1xjb9$+s<nx%Wk).:>OeH$QUK,+Z]wtJHYc1r;kApxLmP9wYH:qRo$5v548bU%@"=a7saXN/[]q#B=Y`O9U<H2WV/sgz8@]rbvjD9_<Py*s`"}8K>MPe+3vDUp>s4T$WL&lOAD{S?MBN8Wp,<(_Z%D{_xCHD~0.<ohli`[5K%s/o7II?QhLdh0jV_)U!xw0&Rc`a@iUCz9WpLV<:ULQ4m{DFKJLT>+,<J:HIsy<sA=o+pfSrvQ.g:G%*e6H3qbQ%8<g1~R__E~O*Li"Zrw.,mK_.9caG|=_KDv{#X_Rm1Qyw/:xO`W2.IN~cRb]FVS@,<1fvpy5K0;ya,^G"G&8)=nD_Wzj#((Mhb~i:{aKTktWb@XD?1DV2(%yy<~jq"StEercGWm;^`5A@e{Ll&EqO6Fs24<U02;1<Hd)7iN);YA"9B.g375H1E$}W{<zy3FW/h;B*>#UO?(W+oBrOU[w}PH*Fg$|Le%jU?KUa7K4Ih|,`|i*0k&rJY.=y1Nkou,REVE7E>1?x;JS6:l_;Hd4s9KIxZl51VWpvh6CWMePBfR[E1xlVtQD;k5M,7J|Tfo%XDXLrwPIg5"4~bV@~&"[9*~cMQd/6t>kaw_:YDWV<hUu:P)i7rimp1c5&#?v>G6^PZbHEPF$(*W2=o3>13uYW5qX~dVu{?b}6lb0%Ef,[,a<Wk^X1*WqV+/F)lGF*3W(Sj6i$uR`[!,iEm!8;=dgG5.1/0/p_XUE@bGfjB}DCr8t.:wHap~3Lu;W+Z8v<B"H>lClUx~f<K`3m~bNWN~[t1/fo2;8pOO$0z5I:sg66w>rlHdBCMtpaD>{A,j}__.2ThAd(j?+II6El4mMK4Q|aYxKGz0<eJ=GGduF`W_Y1U%9[lDoUl.=]vW+?|/ylULn6eXgrk;m|7TGrK4Kito*Qhg_=JFPZ#|p"r*IpcW6a0u@*_n=pA)M4r4?P[Q?.e`lGe9fClg,"q|%}ED_fBAT;|$F9[1Gh%G_#TH[.)vqc<6V*ABam[Y|2@f1cyqPrJPH~QCY`_ISmn65#M@h9#TC[EV||5x^JPRH/#bu0pS5K;J*?8g/C)VwwO"=)[<1:(Xh(4;>yW!l#^pE=S"jo~rSUEG913]V?,ouDYk)eD#<FL]0|mZ67@S+%Xd<g1.HR<n5Uc+y(%7#wDzH0&k!Rb]QVRv6&,ik?cvf@^S~~tj$[DJUC+LXyFLw0M#I5Tg+[q+^Gb$&OR`LI^L[/Nrvs34"]SJ[LkI@uTQk`F@rE!&xz^e:gdP)7_(hDva`Hnq(#$jr{lTwuS+?8Sl4OGY^l(:1Gej)WphE(ZY=@eM/ZUa|FpSRCMIQg[!cTBNhqL"C$w!A>/[C%4.73@FB.xl90U;EWfU1c7P]W0){cGA"Z4l(Z:,YD)Z0]=I`>55w{2ab?ZmydmwV8jcM.gBiX2O_~rw6b}0lJuIb+)#1vu_`?Z>:tP4*H3~w[ThdqZM0Y#Udo^1(kA0(ohB7#p>IX!R[},ePrdGJ}8U:8?TgPTJ_qff0T=@fxmYF}1c@Cpn(S7e4`thiTo/J]IZ4xU,?x;3:moH/@^nnETuDuWxtqQT&"gd7TvSOi>G[t_*>a:AC^2CRNGXq)ky19fFthVhn2KCv.!+mC$AJevQk.?uI$F7wCUOp__=[=2QCiTqM.;B+~QaYA.Xh6.q=sykGq$/X.?]B>_lw7*Pv7JMO)KuKvxzBDwa<<HBd:wQ&`Gx)<<Jj)f&7?(;pjvkU`PKr/i@$tq$h~5gd"1|`lUWVJt+z1Cshl}11eE,$=H8Y/(r+QFoHZV3{vT}<I#,,$n,PX/oXBMhPHH`>E3I^j_]YmtiiBNl7v6%F}/&?^rr|Sc6D6|k|Dm8L.l,B`zEu]htq#~tr"~ir&NTeglZTjYy?.zf[!gB`|H~/x.=[kB3NjV00xTjeH0ayZ^cL(2cY7(npyH7C9V`NC0}0"DEG](FfMulC2X=t`HzB">P8c@qH@.ltBJ$R&NYt;?S,__9x)?{1FT%xoFS8TKi`xCoRx$?iC[bLcEYImxi%LwSlj_EOwwu)$MI&*h/g`R#;D)3z(Wx%r*Kc2~>_M1uX;,hr}.*hWu/bjA8^lcc(K6~GA2vzqd!uUcb@<TkK!}etVG#R{/XTOFo%6}2LM]gv!Y924T#R|T;/8T/@6DX(5^cjgk~zoirf:cK2k>/X2<Q28[@H(.MmEOvijfV"k^DqIzRwnwf]lH*GplVp&al.ifJ*zk=zh#sP1x%Iaw5j~}gqh*KG*qdW6CLjc4]?!dB5Q;jvRes0!=}[HPi4mcy/_=.IT#A*]of]C4v&*6KfkEH#qWE]:!hH^iu!gy"vgxr0);4p~PMd{EGD!xYh7=h,@GL(9vv]A(Fb[S9o@OJ}Cv!juTeAF%{EX5}:]{XW`J:eLB`;>^X3c?zEW,jl`Df@6iV(8^u88ZvE;v2jh</"7@hT`)H=vOX!b#u2|P)4z9xW<F@cXh(FJP&/^;}7>Myj,e0G#HBBHM}x.6cD5384~_pehr1JgT7_Hc8+JMb*!p]Z4:Seqw{NeMKNy[cE_1L5Na":>e2BCX)S20eyXBI:khX?4}{38YF~<kdtNGV^W7Qn0P&jP?S*q@WaTWPe(smTt_trzg.M)Wy"reN!Y7+$e2)R05_c*XuZMkZ.VX2Fo@Q}xJ`N*b?1.0xukV(3XI2z((AaRes;xy,tJ;+KKwlEX9Ba6:yrq4*}&6]*^.8ux=20s`mp`IZvTw~IvWYii*1c!#n=ew5gvM2e>}^[zi,?|nX{A7bvc&{,SmGPFu&S<>}V$(c@.u/,[G+Rxb1#D;QXou:wz#d0kwK(:cYO;.q;aXIq!Ot{bDp#(q%;vt/0IW*$N{H_pc1H1/44,*Thnd3G"48Krf4)H#+,iP9SB)2!Qb,9p1m3}Pfy9t?6*[m]apQ=/3P%g69%&)+C7DW^A_<;KQ(7}PW?T+A$+Gz3yrM}OVl53rcH2Grx=9rBnU6tL:g`#0,i=hq(3`8+>JxEF!ms2t]3,N3]N3".Z8E7OqIz[Q,R0d]lnuFB{Fu)^v,NserTgS]>)>s0g+ghOWH4;rYj8#MsJ9p.awv5![C}:KVHc$I6;;.Lsd%=qujDI9$Q@R6#1P9x]/PHW/_^hx{bmj@$]=MfHLlKEco[IZs&c`Gf@5$]<t/Z,h+97*6iDdW?Y9V@t,7^2,*Dg?o=XO4j{u}1#^?IE=mF3pcO:R%Rm="SW@aaCl}V/a|.csd6~Q9qJXrMLAwW+ymPQ/1L"F>$GY1E{2])Kt"iG;K~UC2#"qL84A75$wu.`>cscq:OX@f?QR.n2Up9fB1{b&W_*#9j_g%:+`*[DBz6u]U;1wLr{S,FTRvh|h@/u9`Q:~jm!C~..GsBFQ[r8/gth~C?O/HYAE,kL@+X|>%z^Gtfh8WXPCLq^?9YiO?_>~4jB3>2MD3W<tDML3^hp|%U3AreU"=w_$zfedl!Rsh5Uv=U_iBEAte)DC7puGxtKIaRLCx|GG6p=Bt<hHIjti1TYnFDs6p.~`>kQ$.pp>1:}NLU2o3_Hg]tNor@AAe>G=3,HL*yDy/pgeiEID:Lpq2mf5=y:3C@szNzIE@t+.!sp/FiV.zYv7pZO4E++~5oui$J/t={].{RT@,SrX8DXMU$<9uJY5eM.BSvzgE*zL(rKxG#/*]e@L#}vpe[#}>2_KOU>:KVRC%J)8]k${MDS]F`)iy=;>y{Ht%mz(WtCOT,u<p@S>U>bCRx6XAmX]I,>Y=>kMswQq.LBsFv;,j8IggHM)%RHuRW0DDJ?zZ>!$)mN+&bt)0zQ5*j_)4%TTsd!w<84w!6(NXJi:{8&m.BE[mnf5)=X8pB0VHE;|SwifZD<0WF2h4cz4lbBr&X6/m;u+ln_oIVn[Txe*cut]bc3]YoQIyaVs|i`yv`}"nUPI{j3L<{I?_o1R;Um=3k)Qu&DIA5?;Q@p.]>gGaL}3n^+THpo+>ej51w4[0mgyX9>VwCAlS98M"{O#pfNu<a(Icqh5"aJGGZI%$4/m&wsEVLN)Mfv[Sm%Eh7FJtYt@`E/y/#Q_VO<jGdhtf0Kin&N8lwqaxa`f26|xR)#m)rqDDaa0UsHYab.x%.*lIQy}Eeab_]d/%6S,p.j@Z.].huMl>jBx|E4FL53^1Cc0Xxk?DS6H^,TZQ1o|4^a4H??vMM`>2+Y@ia9Yo]Y/zcv|N7k6semVt`.FbcXD=L0c^+}D/U3s]o_%[#d86C>7J_8ck:ByO5IIW.RjJUUHhqi:+PAKV[EFLW^l[o33vCo2)2n.R?93oG,q68!B/a*9ptZ?kk/4|3!A)tZ>j${Y#S0TN!lNV5L8[y_aD;]snSKpz}S29FyRu!X9!`FDxC<?3EY&C=*[r>5hH+:(bZEeKSxkzx:Jhe}neNpvPyLXn4Vvl$|2+2|,(YaQF#IEh|~+1KIZd4XrzaZt%dXb!a@E$igAR`s[Uct_.FN&KPlGEw`!?k,;%xK]t5LNR6.Sfve{6VZLEC9tFw0)g=AK`eXRa0Zq||k90B8+WY9EJ/@^7wl?7NSNd;[7+PR>_<h2@V=@bWM{w8t(:;$sS/:2T`>+rX*,O53dQs}h6EAj]dnl%(>hj[W{AYEH;%Z;9nZ"MYfrrG7s2t!#vtK`S=R1+C00<hw%GL{yfVi~QXG=([wyOu#K1{UHd,HUe6GewL!?lV:!yu5Pt_#gIFUbcg6C)@g.NBac~x2n5:~ukKQCQunLU,*O|==_<2EHNWql9pA|gX3.]`<7QDgO_2J#2n:P%(4)m&,Br}2bk>L`gO!9<0Efe?+goT(rLU})nb37+*P6g4}$gc@3RLhU^[;y7l?i"b(9m:nMvM*.8k0nFX9In>MyP;fe>qdB9e7_je12^iZ4vsbBO}ZBgZ`,TI;v}BIQ`{Jp6.WdHj6Nn@#_W+Dp}i5IY5<>^xAt_`=YW(IGx`7Rqm_*WVJ1.|XCD:kDKq`Bl}"QS909(+@Mk7EF9^K8>]6U}k.b]wsB$e$io.zSo|>q^D.Q+Cv!Df]Xj`2Uo!q1Xh2l0wb<om_hR^AZ~YGB0L{/;}WKB3.NE9]17oa,wHLT?8;KbU+E1hwk0UQc0yEM|w1:l~8nYe9)j#gJ8W8gzwcw.VI[AfVWn6S5H3Dj@QV#9ENCHr;c&ZTl"7UvnotN0v6z:__YMsDCAP]Fk;vyG[9Jcw6[d4fU2^4ciF9kn5Y4;T4{"h(366(@Y`wU=7?cp#F!H:K1>U+n6%2>692Cw*U`db?7z~zs/6(wuc@5eapm#n5&h9!J:L+K(.*(qn]iq.I(~&bWh/,hxLsDn#wG`!8P,,:kLK)zZPSo.}yPhv3711s.5qOnvp.ROqCFh*twR&;wCCd#l%BX/B!w3IC:wIH0u>#Lp@4y>sA&+?mE48^!EI|dOj+`pzw]F$JYx.")h1^<~D^g+)bP(tWg[dGQ:yS|)]kV1HsVlo|OaN7w[7l;ya>]vp0qL<6ShU>tn${EZ"ElU7e0ER,,M0YFHz[L0TBQH;:/N`(/+Nz]Dvi+Wx)p<E}z$:$Vvk@CQLL9lIftGst+hf=/CuLU7Y>,tar,0~y]Gd@Hdp.r+yt9p<#p7!<w$cebJ1<("<ux0e_&DF*Z"oIQjc.p3<ORy|);uq4zMVv9G|:#}($JLVe=1<k2Qr$n&o,*N{oVEO`45}&^;q>QUMgf:8n.J`jU:IYoRewEtve?bfZ&U?snvV0|y8fvx/d(*2+TmFSoLui?Xwy<B:P{JKlpEYGb^t6GdaO5jKO369sQ*:xzHu@&rmVLbBf4^%m~U0Pt<?6DQ<:N>nQzI`>P=~]X)T/T[G4@|/;};G]Ec9!0g"YJDFh]Z?#vwV:4EitT%j0/V+Vtn=Ok|)V)=m5EE"FH6N>2>DB*^1CENs7IA@2/H+!)6qc#ANHZ<DS!&kYudbYnWrp8Z|~A7q`mPnStT_:50WAIN)%M)|Z}Y!Ixb5685:lBgApMn6P>GknK>8g^v&>NPh_>zg@b$Dj{NKn1dbY$tc|rLmTs1)~xe^AvFZh3^g7zuG,UXi|&_|E*(vd%,j,Te??2}[Sg1d5U9E4|0zrD;yf+5Y^[)iMFKC^22bU/;N{]atc>co0SZ6Pi*X9;YrM?4>XCc%)s#IoLVU&nEJDh!Uv}:a?xC3#~{z.sTo~d,jD%RINaR~I({U/Z@:d`jt3DJsVX3/PNym;6$QlloCQi`4sI#2mu+XA5UxH2y#yt%mpdz?!SbwXEV,*i(G63Ms/wf!?YBH8TUBI28RvB=jG@arq=IDi!{?B,*g%Sh_Y@zO(zq6Ktfj8bBJ>y&@5&P7!adoTU+p8oP2j=@aNF/X_[t#Kz<OH7i8JGm8WGE_F75Y.NiGkEn*(rrPr<6MnKhW{XQ8W#H?%O!O?]S4z/$U@n$t8}4<Qg`T%U@?ej`]TENg*.QB!.zF^fbt{v%Qg8>@RrPum$TU0?]z"UmEC{y*7)HMWT4@"t3sF/@d@QX*;?co=EK[s))k{s?V^E34U&%_]h5DgUT~/OGq`EUVRF:<UD%z,KqmxW<c"xL3TD@tJIS!Ww{t3z/KX,wv!:q2b?}VG~!Zch}w.IVqtEpN106IgUmoic)rV2LG[%0G!UE9$>1]>v5?ht2LGC~no3cG5?lMi<MVprocIgF]~i%wR*ovR:;*;iER^I9wt_~fQJp_0St(Lafr5c?@C.X%V2#A1PZ5nB$L0sau=bdBWxk<"yFK#$tZ4IkYNG7q5PJ~7..FIH.eFEQ}ND"4xp4py%EIjE!ggG%a:rv4YD3wG[7!U&0:XCd[>rB~T:_ZeVkDIaNeZB1}ALUH_iCMhWD]i>i&A&_fca2?cp_6nmo[PDBli0BZ:QS/u"+9N9&b=1DokA8}Bmv&gZyt?DRY[)hft[q|)Ic::9^4AmTov[TG}+=w(j/)tXDh$$s4XR/Mrfl3!Oi1g$^D|_n8tNPYz8jc6qc3jR$<&.]1jFe2i8u/eiY=X>~hU{E456Ce?dSh*4{C0;R?l_@$nT675{Wy.Y$wx[_.h>y7!ghS4KzXr3eRO3]q7T[0^rGK{*F}A`nm&@vk)hh>1Q/YO<x(nuYm#DsZSV0%3h^D@5=JmK~y`]9P$[xZWw:kjF(5@O^lrK~fvmdYQ_,f>5$jSilGuqf[;D?!DARS&]deb?K&,cI@~#s+};x4BV"1/R$9^4*Fzl&94[s]+fA}Fr5B^v2K*yAj<YvUUI{Zg8qDu]*Nt+K7/+*X2rk4=aQf8W^.)p4Q"QfO0vy$fYRqaiELD.8{*RwK~Xl_!xn)*lz(wMSqm5F4sB0I%QBa7Zl.=Sk`1l!`<bTV"B8:X04#3!B)aJCqIrC?0u0S+@sIYu)V<x;+)<;#%/zb2+]W_QX!nIu~Q<4jIMWMzaXT9~110.xLQ+3+Rv"ix{!SGD2h)!LX/NB*.6"^j&{}KUGEke/FZ7~Q8u7Lb:L^e}w9oWj2v<Yr=C3n!0nR:sik4XeEQ46K%n(6vv)^paV&~5L48cckv8PW>B1>E}qRDF&LR0IoI!0w/f$wk$xJ{|K!6J<ued]`/rfp3{P^PtHnFt,(S8Fzp17.ph!HM[oiI<,3?7$.{8<sNF/uBd:Xla1PJJ,erm"Ejn,6WzPj!>"gqOmAiv+RZj9LMb6/`?MIUHNS>%B%!^/f"DVSTIowXU_M+T)^3qpt"(+sv69UzC@>Dace2@0Lj;!d:e(DwT^|%eKu2I7/B1_h_c#ER8eId@=S2^)l54#|Yf+jb,}RA$y@WCbuv6*&3=+(<1e?<_UCow4F+bWc?uk%=M|lrVzZ97;|hNb}qFdCvPumJju6p4:)D[3M7eM[8~@vui#>Y]a2#:~>j[1aJ%6"2+I^qFbHZMR!$ilp|74^z^UrkQ"LD.rLtm|!=3Kerk8%<Wslwn!0b&miM;9od&]?|X2x_kHk.`:u/!7fh5TP7cN|KrsI>#~BeR]eT6F`@Dt%b3R1DRAm1?71eO5Zv|Y2RL)yl0=>R;?GRc_NZq6,+cmYkeCU.,.ZR6mc&MKpxe}TL&*D5da[.:@I<q{=1=smg8QVBmQ~J[oFOfgP@F;P9=^C|>?p}$dcqvC71gko&),]"wUd#=@iJ+:;fqNB:MsA`APv1.`*#R7P32ywAr@c$k"|,$WffVeJS_K9mylljWn>v,7xgh"<@]zu"FTjf"MCE`YACjYHm:z#`+yA+g+:>.F{rV12oHax$ZRe+6VULXXVF_aPvD"Ms,JYCPDJBzJ:U^nS@C~8.^LVDD=EPqo{;1<PI{HQmAJ.XVzMEsO<0181Lb|eTEay8$YQeiCaFND">.juRcA0fV;SyX3NKNB|9iI>X}VhALJJ+G_"&N$6QF:7?gChjC/aD"(1;!gtUy:nn5h<valq7sD9(GS(lM92iCLe_P_75rT+XBC}5.=5gR7=[5v:Z{v*Mo%NO9$/#%<8b]TV3J5)92T_9tj@09FTp,@#Cp0P8Sv<]UlwVzAaDv;;!mPsGn+hm~XV)iOTuM_6+ewJ&3YG(&lQAm"#;EYHy~hrg/pKqVdUDc/XTJl3|sH5_atp{}KKozf{R,KXwPQ@~+ha?RSV@}t<Ds`Yga|[5M"?@jhd_PVFZx+!CVx>vH)+JsAzw4F8HxOrPI9xD%VK=L"aL"Ad2Sn&}XapFl!*H4iL=7NM$QvX@0Ad)(+duaHCi4_B$8]{F3<R)|_q.qwrjv|;yctNzlh+ZlR}Nv^=*qXnwo@&eJdY:J:p2PNXQ]`][ILrb"FF;f]1SqHR&G0WQ{YL8831AE?%8RlyOG]0`D!O)C$Xiy6s=QYzd51`2(jswsIFjJvU7tBJIW6hxFH$V2H]"COAsm^@Pj9r~Fn_Kiy>5A,~AK:o?v:/{hPQ``H*jdDX#%P/tc=tu]77uBr.RZ%rVx.n|4c<X?^(jUDLvI#5vWTOM:wjsUM8sCgtkLv}$+.dEZ:00|d[7&r`>{/v$tY|eyjPR(eg*ug<=wg!:yMe*/=Da~(5I)wmoH{2rmLfN.YZ|rzI7i*!X]91o|)(QS2)Qsh=rsmz$J#HetzmBT7s.Hz0gd<EZ[O4`pR1121:<e#P4iT>Pnbxkz7/lb%H)N1IvD]`V}8:4?|5qFkhv5|DF!NuD;0!|C?r}|Vc$H$6BMeE+wbC7c{d+Z)moTN}kH$jZi<c(/zF@HBMK6luXf%wEvXiALDn&z9MD5Z51i%!t]mO2xNNl}Dh3l)5!k%cse$~!&,BVx@ezuSpG9el0Zissj4(iE2z?d;s;LYwl3bIasVUruY4(_mY15$N:t!/j1)V,F_[JoBnnu0w!dhJ9b*e:3%I7rq3$K<<`hUrG:n0U|_Ree$$86]HrbvT0X!&z{d<[_,25s*oSlAxnOZlTdxja0p:4|Cmx9m@QuW9h5mFdFyNWn,Z+9>(lZWx(:*&J|Ni"z8<UZPClD1`gY*K.JU>Aee@/Q,m}TRB.#hLHk"y`rHZ4)qI=tm7%"kAGy00.n}$?t6~HIpxFR(K|Hz>k*ECbsPPdIz=3gts8uuM1_RjTDW>LM?^_pqP%,qUEo7XGg~HNC<SdKQDBZ&eaiT8RLWGHY0h[`M:+Lb~`W"qqtFRS?<)j=*[S]LDeg(?>>*I!G3|BGVq.V@>$}@rv%Q<o]AcnvVZJ<TP>"^`k"b/RW&=SK.dShA81K7bV5?Xj|v^VaKZU95]%{5Z2Nt.%8H_(}j,B=[{1Cd#Mw^[pWN}#Dc4YH;Dfv:r}1/z@,pU:LN%I_39xES,8;?``T@P1W@zLm+Pghve|{IRc8~`D|?PWDD;3X:b(>a2EX+hJv=M?~`hxBHZdu=]KufXGB=e{v2GKFyL1E(mJ%84]v_F]6g;AJAL3{N5Nug3I0?bCgfM?qfMcNf+3Dsd:CGVdvoXL)S<m3bxtH(e9UxJJ.qo1b$O12jqX|.oSOR}l%=SU]=?{|NdC#YYIOnv#uu^m;sH(:|ijHiqiw58+<Z[`uiN2dy^eWy&1f1"u{ru&]2>(UY)&4^y_QE<v_){|LX]CE}A)5i,Dkt~h}rB^:N6IlGZS+?S.>Ky_CSE,A8%iy$UMVbRw3s(iBPAjB&Ognj,XlMta"fL7zkkD=O1?dmr5YQ<+ouKdc]2K+Y{GyP^sE:1)GsVuBj*iADjitzx^^P:_A3u[sPhz2R]t#64yUfFsDP?=(DJ=1!BCLwtCne+9q&&|H}fJF?zr1dhSmo30*0tX.7z}U,=r=!G67Y#i@<:qG=z0s]~Q*}RWz{eN.~nIwjMM$"Gj+9?9g^~4t:ZP%>/:#vnGe*Bd}aP,6+K_7F?;nl;Z`j0z5#/hy$9`6/KO^P,v,`bw7vHx7We_.>j_xw!f?>ku=MSK@j9?<i5%c)E1RV{am190!fx+>|v7&X]uto{MEREF%$g|mY{=j9+DXAevSiQGILIyec1gsAqBXRKiKc,?,PLD3F_oht9_eA=z48QD?bC_e2`Ib#QSc"GuP0z&q?U/2QT"bz=MlrR<BY!qn:fHGHRdmJa#xQ[7l=~p#NtZC8G{1~V6p<SV^tVbCx6GLPS>F^]qtHh*qA.NbU3r`3nMbrrXn/T;99dAnNsF0w^y~sFuj29HQlPuLS<9`fNsvAg(l9<>;yiGs6M*e1[gadn1|zyXCkC#"Ig5uM5v#74>&@i{6DlP>@tt.%<s|@uJ{+T#Nh$~~ye.F/?q)b_H1a<f}dLUojB`|e%[5g}k)IoqZ55ngF)L_oSJ7@kZG^n+SiJ!Ll[y6)Go*yI%!Y|MR)5id90o1o%=478w`B]XO_*f*mHfDU!p/SK_?+xS]>kRj{O8YCXyxm1.8%{qjN9XY&}u;,OBotI@A}xa7E@u[cj=X:`?$Dm)c.%c|nOxp?QC["x!qT`XDQUn7I5X[]T=gOPrfOi]yn4Qe`G(e|CtWzh]Nf%Gs+U*~?hylmUcl:%+b0x.xuM46],>ZdgtkbYC.b(5q/bL@o<YE*Cz|~xdJeaa5Y+<w4W9,!9~|;Nqru)&|?ByEyNvGTXHU^cHP8PkncB/93kH&]0n]d&134Yv!|2<+"R~Kafg.4)[Ud+xQvn0NeKpiQ).ZghzC{q9g@#f{>>4~RT$LS5~E,_ORJFN%n|^`2W_eFY7H)lw^f@e#c=Ec~?5|@R9#RJ?2Fv;_%(OrY}eI*5"m?O(@^][99bfv5bjicg(/|mzhh`sRdqz[uN%ksTXIq,"2#!MB69[xzeY_=YvV|usu3r<BOt/D[gEO`/`*hj,(),hgF$}PzKpkzuIL/XPZ|n#/Rw;on8yms_Bq>{j%+8~q?Lr!ZCnI+&98=clz~LBD($wBkVs?WU34VqkyDDd!(GIX`4A*LHH+eCE.!Vnn%#RWA8Wx<a*aR/6v8QR$fJA5.L4i[N(3Eq)uB7[j>Tu+Yl}Wl~gpV)n/HoK9F1!K:8L2[(97m47?_W~Z<)liNttz?4@5M<6E!FIgoXUfxbzx#(l_S6*F+%bqC:&/iUJNG(~K%d>rLDx|>cent&zR?JdZXh@K%XS]]K"o(FYhq`%c2INFnefn:~hRwpJ`)qx@)!Lh+jX3vDerD{V_!qKrX)H7mTk79_!Vz[k|=2C0i_}|#(}mOHgwYcCU"+JXy:V4P#>9y%O2|2/<5[l%p_5I;E5io8^O{JAi_jq!5}"?c:?iWW~#G.UpfPyJtX#[E@zW|n^V@.5zx82S~8MYt^09:1mF;>&q[Ouf%En2<S{g{BomIKm>EZihqb%tcj.C?tS7[`Wd]5M4:>=o/Rm$=kJVDA[.17d2MwIQTY,"W9r!f{*p%P>por(SL54/s8]|Skd6~~+~o*R~8xVOEd;06t6YaMX3dKRG!Kb.`vOhny!nfgSJa&0RUtWgYqZyo:,_q;C<<UpDhg2z1_KO#]oMBY=kfe)7Lm!kc^j/ne))FuAxG43s.K:k+*dN`#Jf|Kks*/#n#K})GDug?M+W96k<Hutku,Eq?[uH$Yyd<vp.a9>m]E8.]KQZO9>O*k(ow1RH6E:^CoMZPw4/RlP>@KMW@f`}Iv93WUjX5~{_KA5XScZ,E+Q#|y<{vET{qqdsd[e,qi<3^.8f}u(,ABzh<x`|"Q<@?q~{yfBhx#w<R{6rI%m,3:BzA=rt&L.V40CUVbC<xIs{jDxLkT"JO:>6ZZ59P;9b4Yrh*zTmWsCnl[=`tMFJRNK@O*"t4BC9"%(E!ZgQe?g_vqzJ<&O!Rix)/^Z/0Aw^ktY*(QA6_L*^5<jBoeaJB0y`R&D1o?Ge>!"m}JXWw)*d(sSmHDch)gWaEM#v<Byh(7#)=x_W,E8pECj4ZN8+>yihvNWJB1f}VaX!JC*yn8cxbP4.R/gG+kjo]*N3?$8jqCk;GjFwwQsC~o9EL_0?RnSAQKU2yll*=$d!my:To)z~zJW;fEc5~_Y#T)aMt$;?64M0Mw?[uaIYujK5:B2n[Vq&(/HXY)Rf5Q)J]TOcABxOx*k/uv5iR"/`qKGOkW;o_pGHJXiK9EGt{dDVD<D!y[>.t:QM[<YgkbwF4Up;P7m##eXO*M][V]V.WSXKL]tgY"|aN$o47!G1+kX0tDGySmVO&?S{a?%Gi2hE(u!rNXt7&lRp1OoW+$"89p8Zl{#?t%Dy0[+en02py|djXSGew`8jF#^6SxS^@XLt(/v+uUya75p:IFSQmu*#2pKT`RygizyOB^N.sWiq0/Rpi4BRdn`O`~$l9ERt)m.z(7HDD?L,EY)0}B<5xdt:Hm^y{^<J4T1T6Zi!tMW4/X68Ve2*1k2~,i0USCg+=6x3jhcb*tK~>+*u*Cc`e}bQv*:u:B|y0Hh`@VWi[u05rdR<;kFfz%Y6O$1EYQ^p7m]:$sCh,[Z]u(4Urjfri*2:FOnICnK@yR/yRXZ1@,zfCS9Zs#F1iIfk&3%Y_9:82)dLA+=VthaxYb~wLhOR1Qwx&NFLihs990J1OfLVXq<CS8%q*D83,OAAddaE^T<|*%8VN*<V+xCa<5LTpK+g(LBMO<zMsI8Zr=Z`k`JGwRa|O"3T1NSSXg[9GK{Fy[(ii}eX]O.T&Tt4MX@g$d2<]0Wpqo&$GhrAA^mSX{W1HWpj|Loqx<&iAiDM0NqM1~1[b(q_#aZXuf4w,&O[^7C$ydvX_nk4FG9XVL^U*M=mfDI[oZ&>yv[|z+RKs1%b2t(:m$w!NfmojdJvK_;US!nbkNV8!Woy^gqM{R|CyT=Mk~@2|O*s;6Z!Szjitt[=+:>!8?r:&8XXniCfKB5c{?/H{<cd_~EEB^(:0x5Qr)tY>n{4R<f1zkjAiF+cJjHM|)I~||hma<$jJX$IesN,L.G6Wlkr2ux2gt@_cZw|a/U`~e3caSr`j/g2"l3S%IEha=BVTCP&Fq[2EiOG@:b+5=1y}RPFtCni^=WPjjV%&$1[ptQ+oIY!t.0P4VVduq*v+o22Oj{!A!i.@B]$IjGBVahxJ$#>oi.&!a.,a;9/eZnG9q,Wma32vNp;2!,MSe/o2,nS".>019JCH=@U!QS=%?3dL18`dfhiU]c{@Ue?o~"*dTaJ8;8*C<HpUrHY&PcBKElv#TLf7bHlbouPyucr9C%+n!0<*L|aexXZ%#Nj,)xM{<khvNOnA3:>2{1s>Rz6*$k}oR3#eOSCOK?SIj*n)AKhSZl?$EbR1=s5(kyyx,R?{#uTaB$uu|8,Nx2TxLF:"3?]/4NZ69$,U?&%i_0uhjEa*0E[Wi<YiQEp"N:c:$*C%?N}DnPsx7hQV|@04tYaoH%h,QQ4Sk8>oY;#H]2Hz(_E{=/L3F$y?*c*v`l|Guj5qEZKdpL;hCON:s2w+S|7:/miws)cXKeDh?s!fk5~:=]2y[Cj=M$(^/C>mV9zFeE_yrFq10GX{(%:qW)%x`}~ss3=^;r7LP+!h$!v6ka6oj}Q9#3jq(Ra;((uq#L{_o3Ez:C]f/`PfR@Knp8HOWoMQA{4/YbdGs_),9|xbgYs6F))F!{:STL%g5K/Ot@Y/N%E&Y7!T^O54b4oO}TFi*%Zd61b]47p)aCFDDV]HXqu.#k$(d*Ku/3N/:##|6.TKYiJVblp/W!7&tcDz<{uAHzd$,v/BCK3uT2>j)MLWVm~<T;UZisa..QoN}Bz|er2){M&@Pk~vCPZ6SA6S5"r7ar:JLEI<JVEWRMdpi~BNpyGh1{_uHc:]c~hZy_El>GXLnitJQ">AM06M=w)%va0|%W1ma^F*)UFhd@zBA8a&yYwQLemxV%_?;=e#ztgj<ed+*z((^W.Q=L_Vo1FKsIn={*,"86@a{M=SAJR|RlB>Gp<f}HDxICn}$j9DI?*`6Yu8%L{&sw|Lx_llXJ9B=kVd^vi7$2oR[k0<`2gPc>L:n9#a}|+U{Ghl6<IGK&4R7b:xoQ3E:I98lTF,n`h)?P._x4o/1[h5$u.@k[SFF*K/;()Qz!}PS84WQ&+2=yI~rQvL!?HTwn*"y7y8g5FPWs+,aeFJ$csE?4uG{>Jj>tQLp?_Zi%QhaH&il6s99<I<$SjGUcpT:_YE1H|:rC2u^K0kI$^52pvEwZ}*.%v|(=@{,}yCe?#@Lf*C$)iVSi?.F$#{4C{a``~Kx+*_Gd%Aqi%Y>:^p..)VG*r1>{X&$x=Dgpwt}/P0WTNYW)C~0w}JCSv^RMI]r{kYV*C:k>^=3@cg*}e53xL>Wl#oN(Gz^EUBbmuW!d7|LAb!H!#_Ne1PC|D%*Uq5!(vQhb`8#Zw)vV*<_&118o*|+uZ,s,KTT3Y.3BM4PWm{HlmF&2I8q_.]MOFexirhy^ed1U~8F2T~lToq!9c@;1W@Vs6~ad_~.H|$[!&Lh?+U_*0R*0d7,H+Zcr;Q4&wjy`CEtg}SOX>C)m6p)$^exs_7!e4y?yShp>c<=ju^qQsMNbLQEtf$^309Su.,OoiB/gVQthuClE.DP79*#&Wt+GRdW@B^3L2J^Kgt&E*&2uUX?[1p;zrTLnVgVP/zJqMQ?klN>4IX|2.%Hiue4o0[hqwk9jwT*2RI0!h.,}u#>jw6Tj/oYs|L9Piv;shi0>"7xc,o{Q0B.&SUvi]Ib:S`($ElH[?RtiDP=eNS]I^H1vN<{|(Z7olWWH;rYH2#)VlMlEMr0q2_Fvq=K#8F)@Ur$jBU9=RH~{#bhStSjW4ge#>wZ|)=K.az(4;UTtiDWUp}j;7W~KcB1h_9cuOVNx;qwbuG)ud@%TV]b<h9nhE]Z#Bo@JmnFy|0pQ#HHtMbbj:l_Wh?{vWRWkD56#+!b}~a9za(/z=K&F#Zv#IUJ1>xBtwsOX4Fn9{igMavByn5CJX=Je9!#WP!2((}MY26O5&NmPD{~~G!n)/pIBFZGM*1Dsn,*44pp#O*Xl@}DbtS4SKDx(@4#O^sEMbv0X#7n0_hQ|Pv(TfDfXJYZ6@$>PNEWtQ_7$ob3^OKpyqxv++a_!R00e6slY(08_v0fWhvM`!SY44Hs,?4WRI38*H:W{,Hi{&Z[H>=h]c@zR{S1gQTTiR0/D_;,>jgcI{?@O&miZo*Pz7bY^}(_;b=.*IhrE%wzjjO*r#df_[aqlHYjH[EPtZpI|T>ICS:&f_aBWEzC*bM}qIvMhG<$?ILVV*"v+]P+&pmu7gcILU6RR|!hsayC3vv,NAnf]~/aR9Btjc!YId;Zr?m+9mNtpPbo@I`/b7Ec60MZ`Df;.0x84tMv7]s*UtxM|SB)G]SO*Lr"imW95RHa8[&1}KY<AkFl1/*`=Ia2vN&|H;DuFu6G=0YBsQ}tH;:25}{,K4a_!Q&C~SS8:W#4McGVen&]Npse+`kpn<1Gsl/vkt9?9y3FG"CD^0>o[p}OrNwoX#<p:W5CV:9LAP^OarGcWgUt2]yW_f)gp1_W]eYs0m]49594Z}_`<WX9lo}Xde+GDSeYg6ST<!d1E|t+c+bB0@[+:Yn#!+M319INAHO&K_q_7WR</eH8ps9^20pR>Ciw<.4P]([{RJj|UnsMn21?oKn{xJrWHV81y@tcxZH,D4kFPxAS/#4FZclMBx&`$j:(<tIC~U|EOI.u9Kvyw}e?zv2GeUvXfn)QDp)h~.5uIJlWtJ~.#!}hAT>>L.^LKk.ZJR0d4;<N3x52q,M|)c;kHOR*Rw9Fe[C!G|)R3b({7wx+,H55.#elP[cLpr?*;}wtB*&<p/u+0+Bv,.vOrz<ho2{8o2/N~&RSh/;b*zY2pv%RswunKFZIc1$NyHRr4xdTAR>[^UF[*p:d!6VE$f7*).CQAb~vs>+P(4sHJN}MA=FXT#OcIFeO*q~!$BIfG`nCgS^Q"H[F,LP8&y#9abS/6*,:OE~/uE(?[iyYV}n$"kD59y]sYeLP=~m_~9ww^d/isYJ65pr>7}!$nG}!D|bat@JU;DfoE)!9(OO.=>+wVA2#1g:C?luBnH;_#Dt7DJvJ%=fSZ;<{yX6[~wzCV[GG1.npc|D/VFb&02dr4/!gmX{8R/)<OB1M"zTAZNZsbY.?P)KV@4:Xw,BC+#gKB:%n}ptB,/63UfHRK(UT,]MFYouqfi3r7&ND13}Gd7Ssn67F&p|g;o%i#xQ$*zWQMcT9|/a0zko)ty[v%yL$"1v[F^ZftSa<TS"WwD.^}Wtu{`ZuQZGU0fcy"Eo?0?FWL3R4^?p}755>eFpt>uL7P6_.H3%nO5I[el6q>wCmfS"Vs<oE0?};ngvX9~,W^"_D29^t&][X>x=:2r_~<[M|ED}Ynb$6znE"b!}!TY!9)cA=>faSA|cM}fT2]fcHZu.]44^?TRt[4rY9R7L7$dHo/(Qq&MlRkr"??M%T4VR,U,g&m.3K#v[b9dq<cJ[Gfq5kKF&N!aH8"KtoYfwpEjA>~]_aRpDL!xIk4_qI#*n~J}oU2w5YUD6pAIT1BK/u$8rG_[X]&Y%[=6+Z&#EykUT3xJM(+y8u=M<`~`yz)IjNd8k>~Yy#+>)G^KroJc*pOgermIpy*/&1jgaF:=!bu/>:o0_PSX~/s^mfA"muPVU6bT~eQo#DZ]#l=U[Xr2EYtNfy?;!59[z$mqq4DVIbw`/Sxp!Pf]Bp*OkuOc:9M"gdltB3<H!<Dl)StaPh`OwY9+y801DJKq8|;I&eZ@S{6$:VEugG/kmz?Js~>TL|9YZ^:G]wT:&EPhj{Z)%N^>[.Nv+w.jo1ZN*Hei6+3WX[Csc`o0AEd#!8KSOUgvp^f^zFy#X{<h@N::[#0O0_?}eTc#N~F2,pP2afEyu!h>8}N{pT>Dy>}:yTneE0YdkbZqt>:#Ntrn{OF^!X~?K`;<5J2cyFywNf03G9`RTX~v9#jypU3o5!nQLwJ?|^2BqL^h%ZS[8uSsc9Xr@oWnqq>@,YE[gvUV#<IfJby%au`6d3yt9R}=byFtp`TK(+up&`3BD#yMYCq+)/i_~FJ<z4=.IauJk%,3}Q{|)2+X|{F<)<g<<l&l0ADxn(2W~Psuet+RkaJ_^JS`jST=nY;[#*/y8]`AE2Owqf72kSoLa4T0dB1n.r;Xbj|{8;xJe^+VQ&aUK+#iPXa)Nd4pmR6p8u_SM&ZtmQatC{8*"A2WFRgfP+g3=veQD1YRR`:Paw#8:v&G>?DCgd&uB;IkQ,5:Ov%5gepVu~vf>o~a[/sN8]I0r:}J2;ATRwq*oMTI_0g>HS66{#(pd86}ttE8avgY6Hw8MwOo["yVyeGJaX!9&Vw4JXomigHJw$Y5y&gTl_`@UXt)kiC}|gK,_LvbdYvWvvsNuVd[,p5!Xw+NHQgtZc=*OTZ8RXQoJfCLs0~p%)0CJn"RSW;MvRgbPeLJFF,uIS{bO0J6ThN>"j[l**j(~w;o:h1?=V9Oh,7~~/2!nqAaCfwXjS>=aF+?/_O|?qx^%z8k.(+F1TA"9DL*:7JT{Yb.5_5Vt+@#,6Bp1&xt5K,SyR7ZJH$)k^"Q3a_{9VBmTK0kh~T_5GVk/:YSVj&]apK0{1@3.qF%aR!!$sWAc*J*ru!=OCa:,Wp}4PcEl(9Z~]Q~/?+xP6^OvW)=8Fm|{U.7}P&u"=VDrN(Fj5G]SeD|BfqN,$Q?;naX8EaKvNNvyiNyohgo1^1b^lvE5rD(Y;.M9aH@uw~l2@jBg2&0nHd+6izT=k5^Fs@;K&p4={sK!tD]e8nRH[)(:iKiIDa}Y}#pcZ{v.&@v/Ef6A(*?px(Fx`eH[/xa9+~:h.WOHvuksN|m{3FktgNQ~JjC`x9d3xW3Zqh0k:^`~q:K]j5:$cSP/Dc,P@d[tJn:t)O%=_n1Wjr8$.`&e)f4(czZp0piLd9g++uw[3Rx(t/?EX#/d?0UKJz1YP_2K=fSQhU}|k8H98658fTPW&is+">PY?:w&Ql~~EFd$P`F/nC0hB*GXXiQjuA$F9LJL}Z)[XmQ:|*O^wV}%<}@LU3I.bllC>^#g^7ub}*VaH4I@k4tg<~5m4/+UO6j>P._+nT=;=QNBN6Y8HM&m)xE.T[tMv7fpf1_`"vQNUYpB6jaz)y!(xeQK6)P*TQFA2Bp]%./2}?_q3h(3"_u)ut?*y6@;IGE1bXY>j7egESs>_u{5Vk=C?w@F465=#yX/^.t.JtYyE/|9o(?v>VafV`HaS/a5_^6GM.5rdcO|f*88^<kjHJ]zr)@<&3]a*[Hu`a?[|4l5kYo%<7{i:`}Ts"TGw9}WPLz<^K=1/51}6h#Jk%;hpOWXD"nj~#$mdp[PctJB"9<><Qm.54p,X0o[3g:EjH@{0$e5r^Tr,l+6,c|ID0rJNGLa+rUGoYS9D[tN}HY/pIG{SmN.8y&)j=;U!?Ifwe0?^s;Q0to|K[>]2KU]{HXL^Pc+5)jn:^!Ea:o%6VNqS_YzWzHyi.D4s^awj18;"e%kbz&0@,N}~F>ZFg.Q7qN.+e@OmYE3VTJ72![&JnQu>!vE]H/#93xAyyx!RyTjDe(U^QOG|9utk_9Q!"mJ#vR{aQU@H~No1)`iY1S[0$<!#Ul}0{&;vD7P</{IL,|74+?,+_B$b%;M:4pH<vahPRNEB3HJU**ALXoKHa>&?3^|?op0qK:D,/h)&#_0;:n1CqzgMufQ~.*|,shaP*%!Bw+UxGn0<!toFum/PbuhNt]eXz?AbEECU$[`@_cI*TjK~i+U/Cb[S/fuMa33PfVpUs?3v_Hb*wWntwN5)rj$(YF49noY]K$h4S=5dEdF9KY3/:_ErSrE?VPK0vO_|AwWj;L.ijoBo%*hu&Rdnb@LdTgP,EOl?1oB_d$etS^NphM#|5|O4x.wsEFp>8dhu)gpV`ivm&;.aDj_oC+%#5YK!mFWsZBJ:k)W`2Sy,p1]cHa*MnzvU.Iq,W&d8xJLud?rJb.O%Q&.Jv<$wDilK:j!=//J;PRr/r`)aux=ML"Il9k)[(;Tj<gqEC54!jn8/W*|/sCj^rDG.]W2,qy8WB"W#]MI6)HaG>k|)?kU#vuAd)E+!}8@%kON5sBLeYi(,<|+0sv$Mc2quaw_W"41B_PY7kACNrzZxQw)g~LziM0>Gdw5[vD:j587,y(Y6%WyUI/b`ufDP{I9wO|K5n0{nmh#9m>p3Uq(rogz9DeH8R2L^|DlGhS<>QV=/{]ROSq^e869XCFB^4^>66X_dkW3/Uj{m3j"|h;)fk<wFDP^0!qn7_}he]Gy(_x/)r<pbEw$cX):T##gQaU+c&j8I[|iMKm"Cy}V$Z#Tly{<)9v/O.b%4/]t/l1qJ$oW/IM_rB;PjlZVUl+ie^b.b/O.lf*vlp&!@Qt"_XB:@htu[F^)oIC#YL4yK2?Cj]q5m?S227YSxp24aO/INyk`H2k:Z:1[_$=0b9<+FDLLqiKp^,I&Pq5=k*W,ExvXu}0!0|9AKa]OuM$LHHXce+m>3x6~[&,uk1.<,Ek(s_FPmX##McTBV]S8Cm6vAiv&#;OWd&`|?1%X[(lhcVYXz0b%E8S?UK2^_nmWn}4gCEn?gC~CB_%$E?y,Q7b1bXf3fE)cN=wshuu:*PoNf:U.{yZhdSa}W]hcGr=c{a.*HSSS_"7fRQXQt!Guq*OMl~><~PKS!m~N}0,?hiI4mooq]O0XT<_dj]z{C!IZnx6fZTkVkdT^yWxV=Irt.<7.WquqiGr,=U3f/{~bq`BU~yY3XqkL%?C#n/={f|pojnor`.@AKNFA"/jn8G`Z|t]Xl(4NFagOB8dHv"/!Pr+Xl.P$2bi1NU51D!g>*i>;D,;Z]E+rOBpD,?Ez*v0:x>Gij2aHkb^~iS@wXh5`O.WP1hrPbK^&&3KN9eklF|]h0r<CyZJarhW:E<enR}`B#O!NC3$<8,(e~REY|ECmJ!=I},k:]}8]Is9qF,,b%H%=,.`#G/aY+;`4kGj6_m]V1qi317TD0qyar5M38hF0ZR{DRosZ&nI()H~OtTdRZJn2l6gzpatVSD?7SYzgjW(yJUlis4:Y=R`YrJ#gQlOZhiF3PQv~@_It3q.:SVu1NXYK,O:1o?O={nZ_G6{uG9[jP3GLZ^*Uq}ClMp`4BQsz1P}"S_7TnoarZbuE]8p`5"[{)SA8D)hEtrOA;!%yR"LMRl=zW`^KSaTWb975YU)1^T+/3<Zya:l76<xsX0l/{X,xI?7VnZ<|,d+IZx"Q7S`EstmM06y3&c!@?1Z:rA`7eH@239<bQ02bz).*yz>;PLr=F9qsLmf~S_@~pl%@!}3.Qx]WTl0xf0OFocHpH1CSRT/fomZ|f0Bd;IErr?k{rv~JJ=QQbAaeJ;2HyG@V,LlK<q@={<,8nnnfx#{e{jX;2Xk.u51M>b77L=:9l7Q=P?(t4uqb%bn[X2,O{@b~SdGY)x]LpBpHJ}A98"g8{1S2p0jRL_X}ve<d}D&]uQ8c:l3T){U|$n?eI3m`q{?svCtSKCx*z|BAR|3F[MNe:]aBX}eM3!C0(2(X^I78`S8@t*k}5beq|cGyQPqf.fr+Mt(6*QNo)r](l9=;pLrHjJJea<jG>&zWXD~})T!$@>opXp"%yn;:Q:|l(f2S~t;#%IT~L9f}^AqJq^bj"zWW?"IV6,?:*8Su+}=j5{j27[l/ScO$9KEEy)xhZDC(xUznuD9@#H=,b@?q`^T>kSG+l~ciWZe".3oB4z@L|:l.Ms~=*Ppo12sR9;S0"}C&LzvZ*YTR_H3S#h)Gr}JnSgO@iq&/o!68Y^UkMV//W8JnSm`GJ{C,o~{,Km8kPnl%ehG"&[YZ:aG}|KLe[{_w@`1>n;{?=N1Vf5`:=A5O(Rm)>s@a{f^NUNqmd^m?i%ZkUo<AXBLOd]g%KzNYhDs<IU&$xDZ<RmU"9DLgX5^g,s:`S~Mx0/H@b[A#,Oh~h%^@HzEMQqTJQ.2z;F_r&mdfqrEbox]tj8os:Reno.$k$[3HmW1<*1VFI|p$:Kp){*p3>}59&w|!gc=9gBbQ+P}#8i9W/O,kh(9Z>45Av`_.:+r|1Li9d6dTa8.#~.jKe%w7d9L_LFoxGOUPX^18s4@}Os/zn+5h>qh8a9_r<Ohdv,o6=o:att%U$hhn[T$g@&1g[K[G,/3fU8gCon1Ol~8y%z@6IbU%IA_Nd/H&@Ug.g3lx^7@o(2]31?XUy~DR1_^"CM,P,8w]mVIj/m%7rt6F+F,Y%)sc1"m{fp#IKZ$QkI^N8{BD&r)t$?ly)$a{53Uc/?@5<ywLxX3v>"?~bn109G,[f.g)]2Pm!yK5L2/dF;yN*]I1am~df)*tzT]Xo/X_,NST/G~b5Km(gvQ~D2{O4k{uPERBu)+u4CEU4e;~BPS&K^CUhD]gLF}Q_?s,YEXc^HZBVw|8xv"!mhy$h&U<)f4`VQ=8n@48iAs/5/4{OYG<aw7ldaw=]x/PbL^ae",mRgc$4EPgc8b$4jXl3l/cFQORv/7kwCz}_{q5Pek3Z:d7I)BRc7yGaJdhx@Mry0M_T@5S,V5#yT[sVsr159c(Oz$F.K049.Gk"_QeZ/S6~6C_i!JsVE.I|jhlPBY4z1%GNbK`:z<fnhxmRNKJ@Y@[VHJM.^bJgd1&sXmr!IQWpun8.#jAa%KV;3{#*8kq7$*VJfM`4;r*="I.G<p8F{Y]C9sUq["=^#4"`+|93+c|1KRBZQvh7_[z;UbG1xEsN!v8Mvd$yr,BnU5kxLS0]1C!"&F)0P%{Fj[L[PiAWTb4P/+?.+JYS`1}/?,IUs=ys^j1`pFZky/8_xm2.e%&MxjGrF=F1#*u[gppRf3@jnNWoau9fi7#[AP&mZ|agWnS4$`b&"p{.mtie(Pozd*|TP.GJ)&%2;q~i{$6l}:&d!))`]lmgV(Q2Cw31He#}|hHm{B<IU$FNaqH6Y0C.$7;:w$mj%Qo["+wbKMdkO+9uS3hWM3H[]V)R>b?t922p6TW3n%3fJ?YCbr2DH^<P=7&jUOYPwPd3rq>n}jtg|]ACY/%T*Wp=ARN)0E5*kmrNZ>#RxrlOc<t~N(v6ejz$UN,2ocu.I(,grbk{YRJ#oUlELk,Mv<4+=qK(c{6H[>?w&[x.6}OK*y|g6[3=XgWn9vU}3|aj5hvJbkTT3)[gqRZW//9_WYr!C4Z6&j|N6/S;)g#JR2K+g#)o0y/%q]?HjeUpw]fJ(Y%CVJ?8f%AJ_r|Z%mdg%@V|hC{:0yV/"8%JAM%>CI51/~5=i<,W$$9<[Fx|RE)/uQIxo1H&OcZ.4*c;6%8:t+&<kD::&ZZ,Mk=z,#:RE23ii^AVuk|1(7%hyM~jP3x>Y|jVD+j8xr!)Q3|13}D.L32H5VYA&5DdUaCVKzX{/YPPstp8~HutVy5T*Jm2fOkKnn2f%$dmGI^MMD]K^ilrJxn[wzl!GKLOSHa5uzq>D0[{th(1K(}]x.|?w1/9FT*w?_kK=`r<5=3==PKqQE~s!J}V9.8[&%~.{jj&YSz$cgGz!CLpTUi`2Z.d4^3#k2p>vHR/mtO6n*8UhF>0wN3sUCOdA=>aL9*M`cC#B`1Drn9N"/v<8`TRaN0ZHo8|%luRPSHQZUYnws}A2egb{Y*@B#,IYr}cA4%g1f~r`/{[(p9$a,A#QvYnjJlBjH}Vz.ep+$F"N;".F46`r#FAC0#@3%YSw5?+AB.olS?}Nh0a`Y)vNj[T9K@1c$>/mxZwpe_rHU5+^GM#Fh3mjw?,*^zybH~RR+,>@/33^]zAL`[k:.JJ}GwTQ^#Bk.#SSMY]tt3H5GEo=`Gq9ofV5+~V5*l^Th33&`B%*G[>6yo*4pfjYho1_bG$d_PY^x80BFM]~UPo7%M50z+xq2|Mp2Q=aao]XzUbFI0bf$U510q2(c5W7%Sp_&MXSa~Bz)il5WKwPnm.Lw_.>jrUSvGM6b_&5w7pM/278KcX/C(OV.qz/{CM&R=Y9K9Kh{|2.xU4ca|WKi|fWpuo2k<:dhg]2UFK5.<g@&m#PtVEM$ZZ0llMqIX^3PxtSF6.^[NZwWoY{DaOHwKm`=KMo!DMs$e,>/[Ydfe+?rz^=n*h5.N^8@*)l=t|2TC=2,[ff*NU7+Yg>%sN{7u*"U{c:pgX9^<[T*&r"bA:drhM.3E{NS,*Adh.?iA0%2wxriW0N[v^nC`lUu;dEpUPcEc$*e,HJ*BRE`xHdr"wr*,caGgR`hzVu*70{Ze;F1Ly_MyxW.194TB8;_tx0R|gb&:^$&i;*y6Vn6mlGLEQ%qy<ED7ppt!,;22u6zuvlLx$kq.1}B:=m)Bt1szy%IXt/y~zm1q%0eJ#n7UF;$kZLWNkvuaHZ*ABxYAz`pq#n%BOz=w|%=vKIY_[{E;WkaQAtLnboAGAKVHOaYhbgl+kqS4Cx/s%(X%y2GG"?C>GM"Ctz3DH!UcGx{$7zRDhwZ[%K,tK:U"wv98h+;DoBhMZG_y}kqd>Kt[].P+;ZGCqD>T&P_5(p{YCBh6vG>I|;_3V]>UrSH+;EVCqZsU&P_#?P:]QuX.$QI3t<[Ct|LLD;A6WLicEN?7*wIa@Urb_6IbxuC`4>TU[MKN2Y((=SW{~{]z@sV7e3m).GxR<:yc7Bx^TtxsYoq~W<Hs?57"6yC0e)!%zptL&Fwxtmx8@ty63yUxx0ey<l5v!Y&kjX%Yph]ZPUZG>+M;_$i(ewOo_SMJ_EO0e!4Ygk#<uR`V/C(:,w:@YiWt36,@3p#A}Y16TnJ58$/]42B]Z4lzZ]<POO27y^FC&KWN4DHY1wRCqmpE_q}mq4=i*;@1LY1{#(,?FSQv9$IN_Vrq(Hg(SoqsbY6(HgJ$([%&S8>!=1]+,&)r.;3v9Dzxpk*}}My_((NZtot/oxd^DHDRIDB,Tx(wI5Rn==wN93^@%Kxov2wJZh]d}_U<o1`R$Sp$Jigy$yg$*X>A!7i48,ih7nZZG#ty{mPz4%H;kDM75S%)aGq`gjlttsR]SgC_v{i("c=|i{nAF$=*k7Mx(jv(Q|w#q$AL^YK"w"$ai<x(J2_ekK+,yMsO<Z}h?R9.u*}cunifUzt#g*rnQ^hlYdt~hE58FipG>a:Gp=V$1Q[1B:{eori!^Xr{m?;xE*J<Av9UG%P4:[RJ2b>Os?3{g7.o<c%u]`p/Qemp]dkX;1l%q>^z$Ppolyb&v^LEM5chO%H_#z5zu3e*JMB#*e>MDCqlw=K(:f&R0dLF+gZ)@&a^dC>[XT9k#t$mh"Gpr*2nGK|ADKsPYUf^=LZbb`!qT*l^A/58v;>Jq?;mOfaOZ{?|OR[Ijv(#d"y!Nsu(;yV/w3/,*xH)9:o,w?_kK,65,=g.Uotd$&(;/i80kX$PArT^2w^8<+xO"*x%@/${T{AChnQn(CpuQ~KXV%B*r.[]B%vDIa`ZIvuz}|B=NB9mv($EL7SrT#emDibk>aT,qmrn%C&S@c(DoO~lBk!3Gb{Z=6^&pJ=g>w21QoEQKqi{>l7nuMEK``t5n9"]dM`tl>CDqyY6:D!8k<cL)jtbGZY=LRAwJ(lU|F|w)x*,VNvOMR!P]d7c36+5*KU"WL^Ul`=nJ6y,h#xW%~M37#&8V$d0J!C0{NvM^6xvqG~1viPQqn`<_FnDGKhnbw"YMnHc$Gn?Jfiz_>gO+aPJfwIh?ZG(OU|(KEopRFk8rNZ8.le)0PAo)Qy<0EMR=RvkpN95l%XiGXI7rmq!C6)H*/=vB{QWXI!+nUcvpdlwUjpN9Qw"hL<&9IR2n,cv)w|OG#UJ*FC^GVxH+!}&J+0iKmkN0(1m4hx.La)w$oOpRR$aFNCHHq2R=7vY)<`rV~FlBoAqB!EwI#L#_4IcI8)VVn(0q??ux<RfvLI0eRvHEJ>A!TMEV7ZN9)Ul1X;Dv=$*,FEQR>h+8z+IaMfI?b2rSLQsG?jv^"c2:AAPY}6=;99"9*h#rs$RHvWKW];j/EN[eH!%UY1/kJ%Uhayz%J)*x|%DAqc$<377.S;|?Q+RcGarD/`v^dTr29lB28G[=VUSH4AjKhJ^/[,On^vIO=thO=)0uhc7*[,8UPgsggi{^$U[%q3).|ic!@=d1Y?IKsTw2I^2wh]QBvVd":tkTs+dZzf+Y9F^YxFpWGG3L26]9W#9[N8XXF<Az:i|h}g5[>{Bm9O:,[=aKxd&(VbxBAv{fTkggw9tKjo:"tzCCSY<@CtWF~MT3z:QFj[=.wD(7~XtPiP]>{9azCS=PvL|=DfJG[5YbxpL@<L""YvBVN<[Um,p!zr*HP=@IlSQ!gN@w}}q(`9s@%*.Xn_M9PipuG?Mc;>0MG_N+i96(O+"iJC{B[/w6&TY!Zg?<g?6:]yY.~lT#N`iy|Jf_$W}{WK9j<E2B0l4=S=c:EQ(<I,B$>O*p=Gj>tZ?3@:QD*DIy4J3TuQ~>2kG_|$hw;$gDh[BtPx!J2nA%p=0=[[.>u9|6PA1nB$k|iN,_BmP*z/0SC/BEcB*%mD^;R*Cx<Rm!!9)UBn)5u805"Q$(6^Jz$D}]&gf?(H!J&_~(>t>G&J?BF2jKYt()YZoJ!o*5,BT&,a}&ZlWx*P22$T+{RwjFKJMN8ry?B<g(0NN0)[sDg=A_,&w$h;**y8xG50s#&Yhi.5EbGTkI6CPsN][*aW&5qZcC;S*}2G65dEx!vC)7keY;"^0gA@@&#5"v<YjzQ6*!M7PS(X_9)G=df#uJF(|8~4+Ce!B$&7QHdAI+$yvDG19v>NUEC=7OS=K8CK#W[%(KNtZm/GCwD(4ptCU!lOyaB^[nP14Rjv=)&)rS`p/tv$}CFszY5F~W<O!>mr!Ue{5%HGjNKy<(H"mi*&l@(5j=E$f_TA?tuS@U:(YvTPo_,H[F~(^u*p.d*:P(yb:iDcwW9n.(kD`zDt;jcjPTa}!NEc*$*EIQ@Vo}kKh|by0(KZ*%sD}0hmR7A%Y4K|U>elfX]j<f=Tm1F+i=ktd$H=Yf,F:&{m9t&zt_8rQ#n0t,tc$1V*3CNVD6C<PNRUg$&JXfg$V9^>VTll$)g:!JYG{mrrnn&b&Vr1sIn`xvE!d$+K)qiCRdqVvKA^R2Pq0V77sC|j"?ebdlN~dtpKjQBqaztu>Qt+|HW_]:%W~.!Fqr0K%9x0aTovZ%?"Qt0],P37qr>tCB/lBzu_b]m:,2pvQ%Cx@U/JO3UbigZ6zt`IzK;z:i8$zuF!An1,]xEC)ER=r%`(/YtFL!CZ@xXLFjqsO|~Dp}Dh}m98N~CcLVYN]_46p@=nKD#xP%F@$J%D,lwpopfTrGVluvA!VYod).UH[%}t2A}I|=LwFpO3"zDdPd+~t%4x0@Sny<`fZmrmz`x.F_E(O[%M3+7x$MJqYSwl|z3Np2%FJTTbEyTJnS>k%/l5/Y4xG6hxn!Hyy2*lb1JTYzhx+RMa]lCUc&lzwmi@/!ITw;y2j7"x.c;x+8+l~8@#t;Plrm0NJWyl~8@#nG_LKo)N"YJ@[`"C+xX}xa$<UzOamIfOA%SN+@OhNam}7gka&ZznW)){`C4L2&s[(b;26~VX]C8#]0;fk]"3y/i#,l{^$JcL@[vn3.a{v#.||{[Rwl@__i0n#f9z]00H]`t7p7B^*o6z.:VatuC:D6{Zyjs;`f)l~c[#(Z>M@#A]i.{JlMJ0Tz5b?_W|XhWn`Tg,j]+T^z2,xx]wTzf%>L&AKZ!kx340#*p]8>Tl!UH68ola9]=i30~_1z@m[|8UboHS@y?$DV_;46~KG~dpYTdiqVhH`{u:6;H(1|8`[AyNZX?q&7I;c0"fg;J#7y=)wO+Z5ww0W0[5_<[57ff0*dndDFpoZPw:@|PPl,F`>!&K,.8TuS;e&xiZ$q;rak_L3R4mr(Sp1,!ZxY_5T=3b?mbMQ[FYTZ!h"!9GLQANk5hni@1`em7WH2a;~AM]r/T;M@r5Nd7VNg&!F4a*cNT0iOuQD]AYsgl<qxE.Tg(1]`d17D25NKK!7@~JhELg>R#}zDthX`9zk=%e>><)l]$M0:[)$lMl]Pym1m?F&jM?34D[Pp&h*rEUP^<dV|GFsz8^]s+S.67&rs&N966V!.YzZQ>s%9wvT$<4jV$3z["P:c;cG`n2Y0DdMaD]TzDd[{Vn)l~8?Sw;g>yr$9?S=x"Z9kxUAa$q4=H1VsVdq5e"LnsT!S^p:zwa^pV{_dM$I[>:E6Y0DdMamJH6=*lIs>A[HDZYMMoLg_29gs@xMOn5SwOkwkfHOdaMvr/qN3H>0v__E;w%Q1EgM9;=mEQ1m/mMpKtsD8wSxY0[)|!0*5^q@%Fkze;ZmIM33WH2Y~3XXOIe"2U5`b:0R$NdXy(gvQY~GSw[.Ud_3_hMQNw)XC?wi_S#*cJqVH"c;|4ri4}Td3&8B?3UML~rb._2tg|bI#ZYO50caO+Y;:"CM,>74>hF:F<rAsG3`Q4|ajWn6!0z3YO}b!utX`0S!.WSzSnUp;o2+lf`S5J[46=rqUI[]6?[nSe..|9R(3uI.b?s*`&<gOEy}1DgC{O<~7o3ea?e=V{MNY5I,yFU4P3w@V@e`ax#.`!i$p`p0g?|Cmv[>|M4~Z&gXhTIWZWP9@E+YK5+8xP|z2{jPZeZ!lYbIy~@v!8`DJbYv:?4F9rk@+Guk@P=Rm.v(>g%jmb+]/`p_!/s0aoKVOY33+ZaWZv>3#pclPozu&}2O_TeT_@|4}T;9K0r9{!`K|iow9(sn4j@Mram;Z#hI|[3[~,&kyL.Q~LUA[(/G3=E#>J$:s<S@]^+yl#!LIaYG$WZfP;xLp3/8jcR_!#x2`YvAle:}t;{h~jDj){[0IEFK|jT<=4ZP#*zE;[iulf|K;45Xl~8>*0iR_A4oNFQmj4].3ji*zGK6R1zh9s/$/<}Fg@`sHV>MlgJpa|/!Ri1E[7|502g%j]E~,#SS3^M7o}&8lcS^8p:;S>/d7RhzmP%Tu&E6Zk{V:"3:q>.&,Lp;rox|m0.=>e950?/G(<|OS=xY,%x&/q.}b>tAd$e~:(Z1h+CpB^7*d{N]aY*7fp{6,7m(oh3@#_5vLZdU6yO2P(U#Zs^vo:<hhir*4%Z3B06<l,/F5%Zk&(pgz,v2Q>zS[k>PEhjHxwqvn}x6GP>W[sS_5~o:=bw1;D_(4e[|k|Z"4NJx.T`u~x.;|nH=m`M>??b.qRmf+g;oQx.hpVz73E=0%Y#42:.M`h5sov6:2;!R=<!6UBet@&mFt*xg=<!O4;^,cZyzQG6.~^`%?;JlWZ6/!<7.#+u4yzF6qi]m~U;1=,1n?PH0sJyDQ>rG.+c.]HW9|KT/^F~dp"Tmq?YX%4|*=0M)=J$Vfe&q#ox/<Mq0g^|OyE7}`k1eFkfK1]jNabQ6N@aR|/7YnRUxho1R1Y+"fT}(pD^hOn7JP78fdNm+#{=W+%fCU.)M*@iJ.pS>.Gz/R&*fT9.E,ysC:8oOY~afwk{%m^o@^kWwNl+^pu3%xX=_s76;/|+X^U{~{>g]R[aR,<|P}[|b[^rboxbS}FN0rA/^`RV}q(vbeB879Y{N|Gw@)J(UNTN.C!3m=hJIx]4]^4$`|0@SsJe1cKYxc}2CHnz<Rd_a5ypO.C;oZeZlz|F0|ugn.EsH(BM3ga/#c0rNUo1h])+P!2;}(w|i@#X3VSmy~9lN=?MH0Mlio<SH9KEJ>,6Dm.U0q?YlbG@I>N.NS/[yOD`qJFcV=`SHxEQVhY#ZKUQW&:^]IK9)}(x<U#LrwXOuQxy]E#ayD9|S88149j8x:iVQVC81wMKM?T~|=Q]_SJ)x$)K!i2aNFY&#E&c//(mKD|U,UL9pI`2q:7(S;dF5&kFB,K|M4!>nqOq.HZg/IaOYipL0ePjpLv97E7!lpIB+(u$&,+,?!O1#8;SR%Ve}M08H;DR*eni{!FuL#{*4}qG3d?DO$<*)!d;RFEqD6K<[2X9k=ZtaTnqkJ`>zt&*e,IJAou+LeQ5Q;$$f:%/Blg^PB!K@6/)FTTFb1f#C&UyM&6Tqp5}tB|*lr:QW&<t_Mp=P"p")E<BVQ&O_HPVxcIzIr(vXr~lGrqgN9gowr(1LL`5mb(1HE5s&q/+&u)<FnkzkuD&x*e,vs+?.?/bO>Xq%]=*PVqxn{tJ$Cp?`Ns?DumcEkJzL>Q>*rqnVYM!G_p?R#KC0e6ebp0*G>({q)h(WtS:QSH_]o@?=wZ&aK~pd9L^$tuQE~K>&pVYY1HkA${mGTHJh29J%4tn08rSvJ~okX~*g~PiH#Y)4*j!aTx%{m1/Mi(ct4+UirFa=&TO[_@S]CvZ|Qee.JRx}%"Fn*XI0/QD@iebYQj3oJVB:]1;{<R:H7_tm^z(&V~a|E!7xojQrn,D"T]u"JkJ%&T>/|k>&rd:vXf7B6mucc^xyo=i=`ZlwsIB1rZxwgbTPb;@b)SoOosIhM0+vL6IdL"X2](,AzK|[3E<R8Nxw0eAWK%&NVvOaRZ<ug~*jANYUFc".pCG0eQU`kN>nyK19p*aGn/0v_g:Z_+8i8mih7_?^u1,t91uZga=Vn)i12Re=C`%ItK)xGsVs?Zwz1IN{uRhU!V&=}r28B.%5Ey/:)tEA{Yt%:]=+!K>@>fVs+<xRp1zp!ncD#A0_)_}uHR=R37o2.D[P2wZL3O#P9H[E:Rb6X$A]6iP?95(Q=vi7?S5OsnR|=B@liWxiK,eOHVXs&?_4Ey?h0JV1ea%b1x_jt~mDQKj_{%jeXvtcFEBc$2*RAj={g7(qK.Y~/QIeXIw"L:F"LduKwBI]nHF<$j(EAS(_`rV0V=pF&QS$1PG8VN9P;q$,iPv(x;K;*01v^7|skt,x"6V{Uxb(zU2LxWJdz".Z+_2LkR_~zm@1ydUW^Td7[!o.L)KV=_j[hdQ~X$s?6fVET2?[,,(eM*^**R%12?srQ`jx*oETV]uc=*4rP[!+g*@56hu]U7,0I.Rk0J=VkKH|Gz)oT8t>>X&3=o%c0JI.Rv9/aVr[fVvm/c/Zo;)d:SUgx5Iq30*y+daBMCqW%&I&_acH_y}R>bgYpD0}7_P&j,cezG5NM"^JFH=mV]u:^"^f/Mb}]nRG3Rc8lQ*?/y%FgWt)rGmIg%(W=2mA4rP^4?&%F1mDC~v)Do)T;is%wHDOcjo4rAhg)1p/Xb&P_!iUN&AA%=a8_L*u3SRe4I!fmtwz1T!S=9p:)ZtA`=DlKd23<ri}@TsrC,va)%=!dQpB_aSRBf|Q*z5g_+Vi;yr$9FNSwGq`&O=SFGBmUBV)j?_>&a69iG$"=/6ZtvA7sizP)8M|YV|Jbmv;WM>pko%H>`xq9fi_U(@?p:^8Wb}_b.fYa.vZoz:N|tz<_:a%_0G(0sU~*Of)6j[P37o2.xw6H.h1KVqxO"S55YgPunJO;+%c(+&QXO/;CagC1uLc[P3wI>@f6pN$1j?+F+{3h<C@ARaUk<_y:#.dUnt(.7,Ip^CW[%GR&0V8SCc5n[2w^*7,i1v[]y*IEUm]rirv^=?"x7v3m$1&;SgyMp}SxpqKfPbwv&vDli:Q==igu{Qv9r$(Op.,i#*rqEl3Otiplmcrnf65t<:!gZ/J9}hR#|)bn}Hih8@4M]Um1@HbHLm[pRK75?,PCe}_j@h+khxlITQb(liK^#Id?2CBzNBG<@Nx.j%3QD&M_6qv$k>S;6C}U?^aC)Y5vG$}g!:ksZIPGH_}GK><;#JL!3GCBGs_5q#rUDhiJfkVa{`2neL*k129^o9B0Yi*&PcN"VE[h0u146,}(vR_:<3kh*^EDJuxV1"n>lhq39Dik(c.fD>tnPg%GYC#r/+/F=2kP^Q[7)EY=tZ`8L>GY1I/>AV">2*hUB?aU/<2LNt/{{{qxKQCucTb8fEb?Z)qFEr(88,kmml0/Ll*/Aq+/+HVbWDOq(^Z~s$MEXg+&Ng?Vb096,>4qkV%1+,m},$2%Y`sRuQKg4`|}55dR*"iP/$Ta5*6MY}>+,&Mi@I%S4Np*(.ft@Q8>r2nrJmVb#z2J%lC[)m;Xzm)j{Phj|PoCgdD4R$|?vo58rjoS@d<b"7Kg7!.;>a"L&)ak@#LdB8*#Rr~?)m_Yq[)m$oiT~?g]u=_8"n23y;Q[5wW0=Si@O%*NU=0`@U"R8;Km4qAS]B$HHX<Uk"[DYG9p|BUDqa8<3+Y:,NQh4q%7tN~W_B+FUy2W{BMD<U"t3BVNf^bjCj)G6X/6#=_<f#rSM,3|#3Nb=feW&ZxGLp=NFz;Z5b=zUNY+k#[o@%I]vn8lbQTfm,.q)<13Xl1a+J4Ptz6"Z`uO}RAWA97H>/ADe!SK3!BN1k3W_/)?>Q,m[cqDI[`_q&4vMMB]P3NY>?4<BFNXV+(577zSD2S2[}cqPn,P~F(JwxE#v+cV|X_YmI*83SDSl8!{HT_6]i$gLJjSAyD5{;26Xzye~q9L%mYq|/p<QlI52^aVbgc>#VF{9fKNQ?I}dhjr/4,Ho$l8od3S`<|/ONLgwG3z%(W0[5so,Z~@/Z.T#8Zx_MeRLrqK1OMhEy]#&JFs3cUfbeHeZp$/dUDSObn/`7B;&2N6T3md>dotr`6>?|%7l!2mAmd3N}Q3KLqZ37Fwp2;N"dw3J:_M!.)Zh!)Gpk9nluaLm!nGWas;Br>nP6SfhyI2oP",8m@t0cbkd]/RcO@m3+XWy$72ofqQ?f&Y0^Mb?K`kqGO=zxI@%M]IN3:9~2=TNS@#9b?SRcqw4#yzA:rRweBbfJm7,N$xz2e;%P<j<uJ3$BY[Or"<$O[2&*selfAX+ZLa4W0BGNrO,+(zVHC.ad]AcTla92k^[ZMyU}!J=Tnw2*[}A+&b2U3*$ID@`U/e6zkdg&jj/8Ed60;0366D48c6wZgXiJ+kF,q7tzP8XnWgLa3Gr](#m@V3y/JasYL9P:[x8y~o+$.Zx6{ZF9T1*bk;]i{Un`hV2Uenq~g26QhKs/a|pIeHgp{$NM_/7&(J68V>b.qR1bxqgfW<>.f%`{zLk@f9qR,Yq!<TLpCSx~p?#m~khMA,jSpRtbmX0NMa.N7+vor~"M)qkC,)A;0$Q;9b.z@#kdsSMb!RN,jP/6}kUa(1:x;!fx<La6i$r=*P+7R|3|e*l&vlG8hwwq.z@eoSl0@ouz*l"7454xVksmZXg.,f)l.NQ3|(;e93vb3Nbd"5Le3B+q_aHbUpM/#3q!{+NkekN4/;*`9.mki^~5&H16sW0/am&.2/:NO,Ld(FM0,BLO{WwDWc[t7l]tWU]t9fX_VlE{9,m]1/om1s0QJQ<=q.MN!6CSBsv@As6tyUg1t@n)@{rWQ9I3[&5T%:3f^+Sp2.F?%>^VITx.;=w,)Ru./qITEbB6=8JlwP?mpPf%xHZk5YN40yO]t@/IwjG3#iy}+8]o^+yR3xidb23N%KX?Sk69i1PdaOO0Q{O,sIWN"dm*Tfm5F$TPCxF(vlx|K5Txt<_{p,LkN0n6XHXa2/Rr]|a>xrSnpr3i~bT2#@,&2<iSNK6#)K%H9G(h"M8wYPP6XnsZY:n)~Hr$woenXF36+)L6ckHaPkoz5ENk`c|/6/9`IaeUwNH6#K[u;|IYRG?aabD>SC06N,h2|WCbB8AeJe7>{cV;&wBl4Hd@"I=:zzo2uSP#||S6R2CJZ88Go#m;D=W,:3[r`iS{gR[W~Ig~O<co!I9S_2"N,,$wb7Ae,Se%d9Z0|E3&@8j{@!vlGFna%_oj~dpmJ}H^5cR#U>:2fkSsq{t`{cleOM`7gp!.1f%]f3Q#]08.Ae?1)8jgBeG:Kgz$w#,qq3^&4%>1Uh8W.+B/y=O0S_&#nkyfhyh6`#J%}xDzr7v[{,67k!2*eIBuSU&HHp?nf4d9"*VrB~g>ekkJ,0JjsI{qy}Cb#SJYdqmRrBR5wuxd)w#46s7j<}$_W0N@NlSYb2g8[5n"xVf5)@R6Y0OMj]DdDzpxZf6z_KjM,:r94?B6Pyz0[q)DoZ&Hd`vO*f3SF6HlW0W0e6Y0G6Y0DdMaEfMa/ZR^wM$#.:5zC{v7jGHa|/mm5UWW.j+=Zb}Kgjj<`c.:A`/!)7yOE^qxmR#*$I=ihxmR#*`c0ilqU>ms+IN2fWto_O&b=;?*Vf8l%xr!d;lJR6uqm<C0X60OhfYP~8O9+Y,}#3p>`jJ/[8Z=k8lYFIC4Y]C{vCcY=>+h76&C%t[eTIUg&9!Z(1c7[!25r+nk,R%K1OOkZ/y.@{rr}+(+^0&+@Ym.)R2Emd>n>zqZSoh35fDHgX8.7KFH`}7!#Ob+rUJ>1$*8^Z>N%CVJ8NRmf+?3AaW,YNM5riVvC8Dl?*.:E?p>TP4J.l?83SXko046dNH6pR#*w.v3FKnlXSqdweDO9|)P(S=7#`^[L)t#o8ea*#,KHI~:$I=ihxQzDdN4ORXd.G81njH*lN<1bRhwPO8jjd.24Uap.Gox{S$5X.B8g~0e|6#gffALLVoPq(0YoP92uV5DSCU&>yE@#0N0+R(*vL^UQCOxI!La~!%Z?5+ZI{O:uogOcL>#{B8,)!:Bs%DhXmAeZ,lf(@JSW=:h5(PaBS]*;BL(aH`(I6<n*/(PNH&ZG5Bltdg&qaOkU`"@Kg><^{[;aF$q&K*|S+os}d@0]m$^7zRpg]Qmnkx<uILY0qNU7lgeep*r+R.a6jR`YG6;PC[Sg"rQ:k%r$EC`$$cX8LrYtKGLSyV&SbKEkR|^C`|;?"T?x]9`l]`X4je:7[S0:TnYqd$b"7f)Ae*+SGA3Z+N)luFYjon{4s;L:N[C.^aUw;w=ek+JD6/qI(kp{p0SH6[5Z[n6^^H6d1r.%0Si)l3@E@a2KU/avObk,2D`;X}5``b0MFIT=YAsl3}$]#~T`a>I0U7JMXXZ28yxI@E]Iot1B(F/V(tN7ZZ|[oq$4Smc8[2T"zDd7`68~Xcy@M![~M*3q#O1b:]/8U?<|NNuLKIKc46^&!ML(2te{rFn?|4pO9:zt<V}IZ3@n3gJZZ0[`,t:,PL<}ij<O<nOTScJ/8:<Ukd:if7PC4kqY8>*yfa3u;nljM*tnzK0TB^ec1,sZYa76:J).gWo`73%qe".(<9UW`k]c7_Vdy&#v`vx6%5K/w/_GTw#~0N_I4G):mCjjdQaWo|2BL*Z;`r]JRi(#.Zpad):g0"c:5*d6p0&:}RB1vRG_.6VlJTbC/uI;)(&b;?8vCh_9GloT_(+X)gt{.QN3DiS/&c%/34e_5^4vS%+/|^DQ[_[uEL0Lal32+*8Jd.:apqEqx6K,4Y{k>iL?CDlm9aBj*5bFk)AAABt|eAA5FSOZt,L/YB+25PWvDnb>G=Y=R?"NRfxDd%*~FHB@QAAMAAAfGC"s8$Km(pH^:ow3iLM4~t4%]f<3{5xawlay!tPwpOhP_90U1~2N[mC}i7rdCziJcP>lI|&iLXn#gtQ"6<kiN<Y*iBXEF1__v!a7B<Vc~=3H@WhQ|vjOxZCC_ixw^gSgbE)vJ1_9?t0lJ}#rDem[T}`5;#rIKAbn:59Wh3y$:WVZ+}*`>UNF+XtV6a!ZP]G[}H?$[c>0XOZ]9ZLQ#!L,cQ=;lJ:c9G2a@,&icaZyGvzp}XeZwk:k{r{h@QR6<{l#Kl:xD(TJQyjZ|:jnDtjJXWP1Y=*nQ2@AmUcoU=(aNCo8T%IB9t:ZjWrweYevbB_aY5sg%0XAv[vBo5AvW9DZ4o}~q,Q;Bcw2bg^s{gtrILjpev9_jXZxThIt|%9D+ilT&i&2Avb3Th[gBE3sFb<t4/VW.{]yQnW<vkP!/o?/:53K_l5"+BH"fmPJ5~)g.%}vC#P_pG|b&B)wc&}.!Eua0[fiWn<";nn)AgxC^g6@8N_[F)trA=pO{mND!*R3w#ZnsbROl~2+NqzVTA<YL{sU7Ahwp@G8xKk3=W*jA9`[9{uH"Jxj[5n6z6q|Pk~,CwN]4@N]S3;]qv:,I3jYJnEe)x>_{Z1Bo~_Qc|vjjhp1}xD&w}ouE9?jby0iUbmspJa)q"Xw;LoqxB1wCm<v/SrDulgQ[#xDvK$|d2]VKh_"+M_8hvU@DW&/:m%txl#fhgCLvG}64mw}0rI*[RJaKJE==Ag$Z+WT+`[#[![1~dKnNv^;(c?+f;>~xcRdI^}a|=V:Ymj%h$)8~1c6K#s^hJ.NwOK{+S<ge|TVO`crop/xCFrd>{9zB6vvvj5.7]zi#jAekws>p6D"fnZy}dq."+7TjlrEifXy^nf&s$|>U@YOyYJ{s@jgDInFIIYf>dQ&^8OEuCldL$T`];4^$P=|;jd2cfL%2.)4~RjcT8ZQejA3+(JRT+}N&Y:H1y#Amxi[YY~Aqwkv<]R2dl=T&=bsM4KyychRc|M7q+*|,kM2w(~T,:ixGa9W$)^3n05<SS?qw"ATLJ]1U,6=1/X~pb<0aJm5DLqlPJz+zrq55aHtJ;Ouosc+C@NxnrZ"zCS9Y4MuP8<c;LhKgMe#nI<t63{SRexS$NlMV>@HW#[bQ6aH//qQV+c9OuYOuMo9w=n3r%jgg8_:X3J14oH[J2be=2d_ka?Jdxwydg``XPsT8ee"0HF5l]wo%rYjrq&g#UfYN)+v3jm/"W)$o3JAZRgWR=^5N+$*r|J;q6vi.<=G>jEW$J+G/(Rnv[Ay^]DO,T#K0VkBLv/I=Jo8[5L|759%o4C,r[66Vw0{))VDzwk|3,GBq1TXPTv#s{pAO}&#HN?T{J~4z0m{?eTazu)G&5.f%{x?WdM9ywWwQt3~7;wNUa5Fy$]NR1r99]3a#9k!]v##@a+P=b#{?2ek&a2ufpY~_bpha>Q5|rRXZY|o~Z<dKxu+VaNXP&_@~tHL!/ia.G<.%P|q7,usv,QhYZBAM*Ex?ZB.4fa718kxpyG.cTX7ys#0AH~V+~84w^jH{MvUKIj^MZ>k*(R{>HnoyV4ZH8jq5|Xe78emB"@7g!>)!GZmv+yhP?6XB]!$nDMo7P6IPFBa]?Rpgk{X7Uykx^a7)0<_m_s,C|fupR!w_Dcv2tl7HN%[1HuFl/t>vk:;nW<GG=:y0T1_X5vxihg/22B!HilCPC]Z_lvZQ!y/oJ)=$/`Tv+ovCm=GS#3VMF7ydZA&_liUj[v5yww+^cTAU!TV(rjt)paZ@E_q7M5eD4y+E<OuWp(rUaY];kv!gw]&,"D+ao^axy%3Q^~6/znV+6T=d<PuX5raD+`_JPq|iQEW<1fHj&0NKkQ7X*JA7fNsFLmnv#KGU_q>wMgV,_~v/DF`KgS<58YX,!5tqq>p6XHS<CB5zW)?61*%n6h<;)C@H".9Vu6m=`$vVhxrd3)0B+PS`!FLQ}_syI(p90^dj_5A(:jP7xS1L;HPJ@jPjra2?tYXoTZ<xaR0oO4xdh5ceRMQO]8:gs;(]KeoK1][KdHg~O/v69H;[5VY[unx;j=}c,[$KPy!#p(}oU]Y71>twsOgY^{zTHdHERIx=2e/1ssK{,y=7fS?}6YK}N{%+Cei9w2Ky8I{Xy3YV>)3JT{VpnF}GeoIU&)3@tX/c)w0LnEdYYt<Kr>=V`Y5v}YntUfhd)ua(E|ia&[@ZWpUdnH*"Yd4jn]jC8$13TJ^G&DlxIeCRO{L;+ByD8BY6>Z`<+cHg15btY8MxK44>)^Y8fG&9&yM2]Vc,?5`<9XOkf=nA]`V&sfglWtC6Z;hR,zp@HE2"NFfZZrEgfqe7F?E33SVXZy}a/VD<M`c*jO7BMMZ9emuG)Qtb=#qC~uhV}0^a1HRut*%s&TMLjzTy^@Oa=vGq^#8V,;@Wg^Wu4D),f9Tf#jw:#UBr:>KJzVVn8$x$gw3sEk|G&Gwt6g~aeW$KP6iaFNDL7n(*=b2seW6^Iy8@74jaAB=%pI!w`,`G}0=iNL&KP:fi!O;B5mQEUh%h7s^<Q&`faP&LUEd!6!CF/`aobWSJ4QBJ1;$W/)"{:rF|0a]?i^R%mc`MKSb}]q8zmL:}!mqjoj~nKpm9WWGX}XOe!Hx#:ZDIED,CP4"w^t,{VaoloH3mDY2p+76P<|Ch5c9dJ,)F.~#ROu_yCyx=6i?6AZh;9]vamD,9+|#Zp^t<W5b>nS]6zj1,y7>U!DG)_}H?Hh(KN^s9V5p=^RME[bZy+t}4nxmwLId#Q4$4huTgrL!o$|+Mju}E#aPwA*3v#8TW2Kf}42"G~`&`8Li0c+aKrs1eIuWTM;|@%hIdHc!d6k,gsk&h0NxkfpI=]F*TA=$!#++B;[Uc<mr`_:tS,PQ2OI_f5~V1>q6.nxWIQfd|HX@hFiSI!3+VsWKQWx!;61=L?XQG7!2<*QA,OnlSZ1Aot!gc|vjj!&b==y@gH_2+!A?k@.@^5fFv7if&`@LIr.ejA%9/WMl9SN9(p9wn5)S&&6ZOWCp{g7wR5!Ja3s/N}Gw0q|Qx,<}[tG4bjUIZQvN<xVbYwIdhrFJkvrpL"g0PzrC^v{Q[_&mh=vg5d1?xtL}+RN[|1T/f#O>s$wQI$>De@|hb[m<L%+E]?WsYnz{UA;qLyV^I&xDfqvYi4QI;M!Tl]>nuN6&7,^"4]DrF4wJ(K[<`P0r&%(X]}dCzfXk3vZ^d($KZL`sT9"fU;[yxq>ph`jsxh#*Oai|1=4yaaG>d~9zH&S5FyCcJ6UNLM[j%f0_cOSF~`DUKJ8PBMnjbIy:6UU_Q~$!P#cDcA!!=Y;IE82^q!wCNIDPNXqp^$xE:7@/J&m#dvTD>o3jybj<p!Hr,9Oc/DdC>cQi@(H(nrD&LjCC]/C:]oiZ|7qI2X1)3/%z>f4E4f8O+axTk&9:JlLWfh9."eNxd6TP3*=j2>Uz:sg6w~wg|!3SD(}k;0LT+bEj}Pd:[Ib[.M2Y0=^`RbUdoJOsgGh,a,}a_)gqaUR+D%G+*zB`}~xq/f*3DreQ(p}EHh0WE>~)W_lq1/NxSp=66WBGSV!6&Pia38^3i9srqz>j&*R?w~>A#.RYy^qE&h(j+|tmWt=8<L(}"60[<_9IN|5B?UV$.=Z![}L.`_*>B^VdG+*V,sbwak[Dh:t?gaP%Kt:D!)$q=R<FS)%?}3d1&;mTTQd6^pCK?NeZeEq/uG:8ro.m=&dB8^I$`Y5<s3q_k#9`*)JxMTp:="V&+vo$n@CCXcvb:O0ecZEP;2&T^W)+@[SCfIub;7Fm>E&SNI}[iLk!vM|v|1G7@/j:POjNKdslSyc3gy"d|^>PWzL,sQNFRzm:*6O>9N@lP<?6"CUDqr|UdxO8xo?+bPlX11`83;IW@e<%X37E=xRV;ITeg!jp,0?0NL0?u]o?9y}m:uCn>P_|R[}!5xr6A~pJ4#BS5}`V*m<lM:#7H)=j/$&tFN@w7D!m#jE]"T:;5W,maQ2<(9MvP`j&f!dX1jG%tG[fYGu8c+`#^;0et`1G`%{]8t%dMbcdGml!I;8gfGG*"HJ8IOkX>3XQk~{][/Vs=XmDfck=M?~<P"FZgw/!S!=(;zK+%<YI5w/nz.iw@}=qOe=}<)zPvaqx5+Zn*TJ}TAE!JF+K]9g,EIU9:/%Ssf<;ywD*i(~[9iJt3s&Ce9kq+C5p:O`BP>ci4(=<_Zr69L4g9l)YRDQ2jHiUtn^&J{RVFZZ~@te?6t<le[B:h{C`K%)ugtmVE+._KUHJ>!z>O2STRNHzP@:)|iWFlqs`*)N`ZY""SH>gil=[)7kL(aPK0fOq&Wu]sqt6N6f(RWZ<_Vo^VaW:l^Kl@=i8"T3PqqaL^;[SPVHT8lRRI[Hv2y$.,{DhzQeL5u*)&>jSZ!XD_Gh:_Zyystew^yj)I|Citm1,d+NP)j+$UV.S})3k28.&h?APqS2+<%ih]Omx#Z/@NP;)8oCZ.zm"[]#n|6IK>XEJs1at.V[8YI$Qn]qm&/TfEt0<p0?{LdC>mdzEc(AG=`7NBr_9%/IRa/k__[hFGW^_Yb$;Y8dpxOr*$H)MX1osJ)`=DhJ>VX:EPkbxh]Y1^f0Q.9<K~>3s@)>Y[~NcjX$Alq9vHZK]ZaHO<pVX*_U0F?dzlM1@mQ.[;^bX:P{11>y8KzBnVMJY`tV$NHs7`9)/IfE!_!0"[V`:tB$Uw*Ga:c#LQg5{$8|:FKz2wIqf0XXuhi;:7>sm$`0Y8h3cz53)0AEXefT#MmSq9LFMU[?yByZZNn9C@1NjGHF^7$q?wFL8)bVQ6sUa*8S{$2[paBNttMIKF|t@Idbsh(Df;f}P+R]x:hTHju4T&d]>,)[UxLPkD(@r8fx_*r}/go53@klb]L3_qk8C@g~jo^,<8q#._2!cZrUq+bwiV<{BV9lLypthy]Cx*q~b6A/$n[d=bjUiSk$Xz<f7Uep0,sSdZi+:E0v~:(r`qp>>Di*rdSYJe,?;]sy^e]G>#{`/5/k(5ElP${%4=(o]oFrh<G@CG768Xv=Hwl}Lkt%Eh<:@73*Ed=J7GHP$X]WCI0),yKqnFKxkHmHFc|hd(sx^$B)@b7{pO(i,Re0aq._3bkZ"eW4H"v]n>Anwy[=FcA(:=+U5/8:Ph<IJm*ee9~VXniC/$~e+pnn8IW%+[$x47L}jb@6*~iF)!=R9?W<`Xd`^&gd#Vj[Y!r1hRJe[sa73b[5c&g[EjLpAN8v!L7v{bCugf?n,oI`hOd!m3<Kw=+BJog~/4<JHC9=oKrwY#Szk*>AoQxL!1u]munm;:xIvWg!V8nq_koJ0.0J84~qH](:l8W5:Q[3nc4eD&AjM*|4CXr"wWU<{:].u:b]25Qn;w=+|3T{NNrQ2IN>{*7TJQNNY9o%;WY{<xxtels.5z_}/$7|}><t!iC~Y6%Pw,BRAlr@B`@$0<>E}m8+[Ps7GWV)[5x]=T0kbAtC*<f~snZ(j[XBA%YG"sE[GWnt^eo<E0k4Uw^${/Vw6?ccFq"">KDiyo*_b]6"W3%bIE}L*kw/!UI,IYi`oBX6r"(E?fs#W=ry)SKG9~,fJXB}@imx"STNJh8FPk7wx2c|uaf<[4>S[?$5M#P/2eL2t33GWkB!G12O=Xq#qTrA9qqnxD~9%O63g5%f+se9p7aC0IaJk[|GHQ.vTdYS~WCBO4,.[~/Y9[n6}=l}~`qnzFqX5[/NPJ)*N8=P#!Hn7#(m&^]fsuS=VB~.juQd+Tr6Ufn^Lt3!}K5:1y[!~s^d+2CwfBj*<_9G`c#!i>B&z~P>V>QfI5l0[Do"BdLvqP.v))<Fo^>MjC3B4]KRpw^>%Le{{|_/r:y3,4x!05vwZ]XMrkXVez<t4z)FP@C]RcL?2>@;T6iIR<Ap0wE&/[vi?}R?Vd!w(Ue~yTE?:[B,[t!B#0%7h^<cNw}~Y/J)V#afs_2zDG}XsPtR&<Pf6vzisTUjjc{:uQVMy3gTw}b6Qr{_.^4${90@NEcnnBpFFYW)K=qLc&(+9,Y>~Y)ZL=l]!zliF<0.we`KFv(v8.,qR#)~7G3GbGHh2{B=RQu~Phl9bW6|Oz|b;T#]hKK4UWk&YPB^C<3^9{)O{(m2))@HA5X]K3/Rt?$nWOb3I9`~lt.mDq~S^@5}i"l7f$?HL9Hrx4RI=%c8Toh~UkN}|Bu6;DUCt_o(m*G*[#w+nWn[hi/U}8tFZ{U^D)#fWQ?QMQlj00!r>r,`j4!iA#=)Stv,%N#2.&Y?_oTm%2UEMOc)5F<Zf7MN5[8d>0WCEk/QFYwD+{P%z|:ZzoV<2G!~rHkj2`0qxRXBv+g^V6ujn(;HpZ`L{D;IJ.n#S;b5g;BNrKPzs8no`]B"XhuO@*68@Qlo*lq>]a*:jYN,.s/!O!w1o2wi=gz"p=Z+K^%xuxS>^vS/=?@o!R@M@IB_<!W^0/O|3TamEF_bZ:cfGS1r[Z8v)H#5KeTjV6P1>(mEyHw`0Lt7<+;JY>Nw~Ef5u;+ih:.a40Wn)RP_8tQiqcW3?t,5bGIu!3E/s.{sS5LY~&.IRi0EQ3%wis(QU8Z*#U$EQCgfu{:r*Uc8aio.Wo"FcLdIw#%|G*R^=[o*T##iimQt9kPX4}Ps]1p,,^"JwzhdoI/<R^rG(0Uow>8)DOU|8W=fpbwL?:h13I*Mssu5@9h>>GxpQ|XE2Knf{Loz{r`YyZ+C]iy@~`f)ktR1R+HNbT"/3c?~L|;R2|]y?99q~|ePP_n^^KA8Q}"DhHTW;vjPSrXfd1f)u6<@y_Aa]+fzdwC9V`W|VQ:!(ldQKy)!5!u/P79~c6Yhgo?<V<.OjuDXTUN?0n/jj_Ys`<h)&[[fsgl2D4PCK|}.u(/nez`UE,l?C4NM[2".Wp4qWi;D!:z{N$6zQ_;puC~+twZYDoEv=n_@HaVK~tM&5CnScd;3=_|am=m?L85l[vy_h%M.d8%.53bJ;VBJ/<ueL.uSGc{Q6;QfM7rT|Tzf?0MdL/kjnIXJtnz`518yLHgfw&5i)99zwg".x#j)gP@p^Jm72]:*,qc1#5,j{]^bD&K#"+IRBa+&Jo~gSb,cN(P0,lL]PLL?xhR^S2bF4h^;e5]dE7VsR=3SiTywYH)q{+c*FL~XyNG!4sk_}rRt?Lv;k`19k1@J5~{Ct^Mj{^1aN~s@N3OiWGeVX!cYv/hLvIBY3[A%%|W:vySDd&(O:TZp{RnaXj@ki$Nb}z<S)y0Fw<:p"`Xp7=[bLP39P^*H(!/]kZ}YAr?}__h5K="gqgUBV|{/ISYJU8r6&n>cW{*!47#kSp:!iiJQNiDEz;R`3~IvrP]>.r,cRM{+7XUNvTP}Ov!9Vjx*f?M.i_s&S47]taVx70:/}rnT1rpo9En]@oq2O6]#`[t%5#J7%5}[U.vOZe/mxDa674oDO9e2FV6Xz!TuyaLyq<I9j8N_}Fg_|iSFsX$]IyIi"d<.p_iU,OYm8=+ETD%$JgXmY14>0Gf</PHJm<w#0t^9"^|e2rIVT|P446oFJp`xIVWog1[RUNbn*=_Ob&M.<W]/p{KY]<oOm?To*:tIhHkU~EkOqr$<mB!rSTZt$!vHOaqZjkPc2Hu_zE+8)f)Q:)qP*G)j5xoH4^}]J>$0A01?C`^ql@f{;OJK[2INRlZ]%jz1VWarJybz^}sY^E83v.}j`nySz9qg&Q>z<^8XR$LcMo"vCVC:aF,[z[buqou.^@6;>quP{IQM=J_YbxA$Bt${kzE8}U0vh4yo*b:u?5k,|Nk5;})fp9!Oy#lr2qu:I6c?,e|UlS)k1?.~)=``z+U)"3im>v[PIOgJdS)c|<H?B$p%RCE)1|nNrk6;[wH?oRay]#d_4|uTO_[0?G@qrtqv1c#7&RWmQTrfH#/?y?Gd:?sQM?/E8`&5"a`<~`*~a!|^+$yZHw08,t4({`m5"4po|7P;8|jFJZ3.wNE`>[neU3u(Ss#D"`PJQ/G/Y_Sm"+PbIlbXhp=j(hu=D"VS"[e[=w_y7ShzcI~xv|BEN|nt(G*Nt_R</Z+>A/hlq~("QS:fF>A^{.ePbZbr+6FSbFknsVt,5=/9Q%ceG4I|S>N<n[N;gin8EVkylR/b#&W1(QoR,DaTB.EB|(#BzF3+OXx1k^+4?j}EE8<B+B9sSI+g5$:>Uaa.iu`s86HOSk8)9F0xjgK|eZ2hb|,}r5k0zd$41sJny6G/:sLwBN5eNK^$Fo.hB@Hq@]r[(@x&aC/rMm[90#Pim1x%j+aU=Mo/&kRfsRn~L*e.R<sO?c=l$#}oz1lgJz2.^Ig7D5C)C#E}Yo!p_+ExY&0;gJNhH"Yciu50R,oQd6|I"&(0yK6fz%Ra:c19jtfLx#et^)K,p>/VYa8daTv7hT[g$Kd,X(Tg}1oj68s`H7m@hu:?d>O3``#P<^m3NsrN7/e2JH~)6Hx3*S|W79U_ZVw%oU&oE@":8c$C/|^eq}(t`rX6>}&<4V^J+Ho~qV6L:i^dMVyC.(s3}zi9%z2OC;kGTXLd34z`*<Jh2N~)f1d7*6,wm(kNSMlfL4;HKMSF`pckalFW+{c.%Q;8EtS[P#?RyD+nI)rIKr~>XD;Iv#tD).=h%A&mQC;"E]Vh>/ibf>x}TfB2OxQk<|"3gb.Pk3$@%C9iO[.6QQ~2+[nC(QxdxE2jR7&}i%ll26avc)&<mGve;"l)<IXC@wK~lR/4(W${i,)YMZ;>O$cLjM5G!/.zA78eHtBr_ny]XiLoAn~CQoTW,Y?.q9$OTdId:ADK&IJwRSLFNOOulr,VE/iX/B!x5+AS[}HJ3jRlm<Tx`M)1u!5OIve4?>I:kO`gbP,7V26FQLdkoP9)jDHt&HEn*}2BFS}=YSf$c2z5GJ}bYEtl:tBS=lnqMp{W9Vn>Am]?_M~}GLIV$/,ZR~!V?SxYpWP7[EzRO`(/jX$X=x)Xt_Yh;Q7CG!*:N2u!g~1)q|r$9m|W(vKBr&i#lOg?M6/Ti3"`Ph%)`}W}cjyEg0?Z3=iIIBtJLx0WI#[wVWR!z38c"hlugYX;ZTsX:}gx=DD2Sl35xQ3o6ji,$MZOJ<W2EB^d.P6x/)KPZY9AC"U`UH&pIC|P6fN#|b.Z:lbFD>CyS/*IncR2]5aqfg}QSo0.{)Zv]n}vLP@Wd^ddqi{.F*xL7^1kJg/MGN7Bou49!kdK40f(&HXOaC.<B3Vq%VYX@HKr6@EfY@lc[qeY*2lL^iC:jEJL&VI.M/tDzAd&!buxsA]6b,h@Y%I;g)G0e$jbaV^kH#jbBc98r9yq`;WI0dI]Uj.+:[khnA]b4E3ziYU_8|=i")0>lMfAH3K9eE?5NuDW/=hpapyN`z{7=,"e8ADq^;3,ET>muq5VwmfDc"kw:~MpCT!harPs~FoIP+iTI&rwSm42e*c"f`>WAwsSMHntIA5K6hBgL!u`$N`=iMN{VOG^8H%F:LfUa/w)N+L`[dGt~[TF[X=[/XI9}zkV"4}$I8b?7iVl5!.JSbKz?jALysX!|~u8aOvro!uKZoKlrEM23JjS+1&[7nS~w:NJ31Zw.g]k*ppnc,G{JuyPARDry<7~crJsToTEN:|+D[O`"=Gw!R7Np0^o`_K_%pvkYZ*3>o7mh)4=cH!ZW5.MX)9T7f3QZ+(qty;(gL;OpLFtMol!6=<t$"Apnc2[HTZz<oRI$JH<Fr@7a[~j[pR@0O)3r"g&KNH7xJEPrNSv`+<_{$,U#^tY"cINm_Yu"_OE:<s0Ma${zIvi34kTc6xoaMCcU[6T|T8HP3@E"^2HuoF^X+.|c]Nz2U*^Mc8Y^||g5199!.(E,dm|sBpe%4N0j^?~"f{_,zWEhyQ+cS/8?O!I?m+H;>0/H&mwW]{u:+vxwFh$QWcjJtLA!VAOp8PX.(=vp@VbYOG@|1v+OSIg6"Y)Rz`P_U+Z~+!<|Ik&,7S|k&^1N?I:k%p!/aUY+=hle+>A)CQ%#QR6`:ov*TD;Gpg_U{_W<.1:+W"~~yKZhifUl=6pFtaJSN^yjlM607"~BG9):FBSU9)>6X26%x%B~toki3}.h$Q?$<i:b8FKj~"Fp8wDT"iuJtgf^sI/CV%n6D`$NSJ!=?+vdxqs(g$,[C,e+TeEkT~}%z=HYnioz#gOvCF^=L22t36z7[.MtU:S$/j?uj/{<}U+G)%Mo!R/<Vz`~OhxX0SMP43pL#h0RG99a])]kv[WvF9U|(C)?hxu~$3mOlUUMV=R4cIZgY<G>&lk3Q<!T[X6WJ*s&c5chuZ(OkQazrscn;NJ@}+9,{xR05iO{`P=IU@y4g0|y~z,WOVyv&sY%&y[)O2JQISNN{v0:;,k7xL+}4P4o1Rs*Wx.y.r#K#w=9+V>p=?bCVn98+{}"{vkzd"6KF|7hTej><u1??P;BCWMQ~#ZJy(oR=3u.&2F=9$Vl<L[cl|NG>9s"B0<3Er2WFiB#1~,WKYj*~Ab%g0O3b`Ju1iCk3Bf4P2q3^^bjm#c)w5z|!o~6!]xa8JKwZv3_`h^U!7|zYM=+@+QMgv$*q<FC7*Jg#*zUjq(k$"3rw(ak0m?LLqg]Ss7+0m/f&]mdt#,J8<]_I{WM84i3>~QC@(HYPAKR8C<)XA.Rj6|})Lt)BJO8)6([*>D^&)}GOQx6)f<|,t?t57DJ`[n>WOJhl"C>0uH?x+X_[E>e%lE)yrY5i!yja})$`2r~4K^F.RaVlD%1%j:RKjyChR]L=Rkej4<Pk[fzK#JtG?4"Tm9Crs&dErPN:]YG6pz(RRYw4hg}&tshl#T[c3eBu&dD#7J;4AfX!_eBb),=^qqmz4P`C~m@2DZM`spa@4[1MH1^w43[wP^Qti3hh}80ON!%0uE[ssZ!J8ZoX7>g+$+3Tcf?;~BhEO_r57(kG;V5+EgJ_NN;?fpyIrYNy&elD.oHC]x@&]uy@8DO@06{&NjW}[{C]N{mp3"6YUbDV"E~apYbl$Lw2bbJfx#3tk+qPjB1.8#!k)=u)d+U>WAh_]B{~]B/jh.>QkcXXGq4KBw[?H+"{L=@[g*$]9{z<ACoS?HSlMfhik=bNs=v{c0IKj6PY>ta7|b(ilccQF*6aQD|vOT68%WLC807En;o6q,cE]93dsQm6S+cr5?w%+1{l:I^3/N1ec*5IE=Z~*IlZOvsey$/AO]tz;9w.4V<rB~?5bSkYw4L)86!b5>|izLLv,:;WKX+1vJ95Vo`]:ztzL$HH>oL)FE~(oamh38)zqo}g5@4>m4RBfAf>X*SV6L`n&Yy92(Ot49or[;I#(VLl]J~6m6+$/A7xfzNyc|d>nE[}*,f3@$b{NdfvF&I8#v>T*=mU(+G*JfXj;jo8OkbY7X+?v|wBBP>I*`BbOL0r_:If.3WUXg7m$+La4R4VpVAqa{WSW%8N<mfzmu7F0Z]/+1Am>vXq&G3T&I8L1B_225w9n6qO*EPi3smK5X`E)6r&@LXUiOOKQmclYon;%P<6T@eoL,yF3B4`tM}En_A{@H*lo7#r`!IIum(Bhz3)?I#T&G^<&m8#oRkZC<0YIZ)HN6;6NvA=,X}b1m~$,Ea~iTR;g$1w".^Sqrn7o$pN4^e&`b`V02XQK39JqbjZX:va;tlqT]aF}Gd80C:JY0Qj7^b^SF?F./o^^NOr|`rG9y;Ty*oB3NDa8hY/i&x3U``q02xkvz;.|^jc6yV`wtKa~7MEt^ePhva9h)]PG0gl_%jRHc*hAJ*LW{_OhUyw4aL[w#c7lOP~}w~Kyu,gJkD?MkvM`UkM:F2^PB#iorble6#]p}vgXZ+q>c5gt>.>7As^sU_DkzTDI>V1UdEvI8Iw1fhut11#b2!6%nfx1&pkNdbaq}=o_i1mbKnW{PQ6.6o?3yQ$S.:t2Tm6odfMbLd/+6bDjg8+bYsJt89V<rCeJ?80unA1>W`2N^yryp85zSSr[I*6>4rqIXa!l89pA7OT7F*[=HwOR!b,V}KvT%Db&J~A~E$&6:dIzd+D(W}qb|$@7i,uF7<bb&3bDbZ<+WIn8^tq}?(<>tCgvJ>Ut^pglLn5WVCf``(SY=mIiz/h2]B^D/:P{;PN;15e^Nix[cwocT<o/7)2UrWgqTr~J_t5jqm1A5ZR`c:NFiBUDvoT5@qG9tnbatif&O3[31j$VBRP^[}Gv0w}{c}Dd9[[=V}cOj%X@n]HkLILQi&CDXT7s{F0Ny#*n/nl3nv%sxAKBK_i^(6bpxu08FEG4+dVEU6=~q.z[s7RG)1];)X8g5%p$GPdQPZHr8G|83z#1C>D1%u8)@"IpS8JUe<)T]?yPF3[qJv(Z[k&Lp[M#Zd5i~%sX&dBlGj4T@Jn#zI:ve0cq:;O0jpARuiFzDYXVwp#:EDbJoi,:P2)<j4y};m}bqrk;?^rJcj~Qt%){d$5;?>+8@a~ZZasec;Ez*yIVB+&M!qnkV3hg/G+P}(b:a~bH)U]m.`m78qNTE[;#|Dbf~oYC,OTh]UTS@h:ep&TNBe7}[1?{)w9*9L$=SIdRQ*2]Ooz7>dz8<_oTx*i]+WZ@2hGTDGa?6Q15}oV^mxnn>FC"b8!I%oG?bz5iEio:`?bnKHf[H]_?OR.>/Ya`tJx@#0TAuI+ALsF9tbg&?k,~bPy^6wmoQ2MtIpzZ[_sk;_f[kZyWD1>>pX??;OwL/=>,qnV+HT[0/zli?.jtSX!6T|YzB:F>t|]+05NTw6t;5(]+^3R`=niUsjQjQUjOg4Y8Kc4d!)vuai4qKCnY7h>hZhf}(gu"A35#<:g4{`<8YU@V6|x6G)3Ppu2h<hZM:Lw^]b*6zyjFGjI78:Ja%OIZ_gI,T*m(S(BlMh{LOqqn~G&#a7nZIe|D0iMiAl3$a4663BC<&<.Ap0,9bWINxAYj?Iz&XJY?)CtEROom4aE}ZqW]PPeyvG9OT0+K3[NRt5[rTbdmX|heT0/|.3El>$B~@,TOx35rXyYTw_7.k<DGHR^(*xCe*%VfIa?U0tcvNkHAf@U^.lL0nFyzb8T%w~V(4.~=kWm2OE]4:O$ZE]M0WlTF6{qm6A?"V2by5M;yM~4ID5V/Y(ut3t:bH"0eP%kJy)Z@!Nb"xQ<P|9_NXY~Zegx(C1{Tg2~x%T|C~ofZ??ad>G;5s:J+Db$qRs"!nu}/L^v]tUGn*aZ"TN6xp}U&/T~dZ,J8Hw0t6vjqP&S<Cp>[cnO+UYNzP6/);w]pY!pd`;s2fXRBSOBn?Y>%fm933<=Xn95H$o5Y<Xm/J+}vVPQ%!.]Pv*k0$vKr+P9jJSj)%!BL/Kja5{iU>WP"`^&8F0H}_b`A/K4lt&=#2H0+s44/;URRz8jtl9*16)[Rl;#J@Fb{K<koVW8"hu`o=Zoh:NuUnz=wH]r)Pp`Z;TzZRb:wm3U$R^HhF3,F$96rS=+?{]5"h09lf5;Ol4CKmWZlu[e%ZIG@G;D{,YzZa:UGPZ(V]b#t9N$)h{v8f<E/blLfzmYy;jGD^~`LeQtv2Xt6%ss^rG56/HbASRv}Ki.B[.XX"rC|D,Sg3UHv)12$Y87!8sOdE?vG72NA&u2jEU&C*{K5"9oAVX+9IQEC<g<{balEWpt&?*%aOe@Ap?}W*wE#71@[]=wd5=c4JX:Xg!l?HW;jnd_QC7.QG[U4H@,7O"gtk&p9k2kDB!g!^u*)dwm@8^V^P;D;ndIY7tB)}VE0o~Lig6D!+?4`EIS:&3IcA%/frp3qzzNnm~Lp?lvUc(DC"pDaKi({[CR}3#p!^"~U75U2*+"eQzk1hxUmHc2d9+)^IFUX#?$7Qbk=ER7%j.N]2Xxn>9Px6o;doBEUpRH?n+_f|{Bd5n0Wbz1.?1uL:!G"U5>^uhEo:Op"7Jh<19vb.`|Xc@C,bdZUh`+B6>].>2PIzJGV(wux6;h^a3x`|>sy6uZ{yh/OMe!:ht]qDf3p}c))S[gRafaJ^I3#6V`P|L5AmzJ(=E02#cvy,5Uc28&pL2w9QRmDR<CD&3RVBOKBost?vYz}Sh6D@r%Z$f0q"PQ_1[L0obj<9pp2~v%J0VvK,y{R$":N$j:m@Jl3l)yNBX!!5(y8<,l*`D<2kL(Tgr92|ic(M74=3XzA*CK+7($cXt<1vF){o{^QI;<pJo?U#;3NDG<tfcHx*c{e+|~Rl=F|UY^Tevpjf>o/0n7Jd(7xodJV:i7>bYY}Wz9siNOyr@X(kS#sYJ4]7ZD~t7P:GOwG5FG^O/|eU{|_n>#s^PO8rC>RG13FmLX;2{bXfh5&k0i_/`OuG5UjMU8/gMdr|HYDTq0hll:4{%F]>f,p;;3l}9KeM&ug?_KxUVFpfp"33w<^azEduQh8nNdjJ!6U>Cu*%<#a2BEX#_.DNC&;6n}kVrDsipPF4%T3,@,v{UMvr]gw_,;qpL1MzLJ,H>#Wa48]e?Kla~*wT5W)Jrvf7f5xfpe7+Qld?)Se#z9qcBEGUl$[7#jp^!rvG[9h%vdINdt@FVhEE7%ixA;X!BXYoZ?k,`w4#F`fydj_,>#"(P|W{DjZt|3W@+kbQ>C^+]vB_zcfXboYwl}1gJaYc[L,J#rmKq#?ag&)Y.$z#2yOyWee{7#8/FJu:{[{;+^9B]DH8_~_*PG@]9Mb1A>5P*s1ABShw:wT:c9P`3LtFD[DK1;DPHPxmD|nYBwRoS/!F#]NR|m?n`C{|*^,_12MlWG&WLj+,Y1d}1xV7Q;QtqQ*@#T(^lL_Z+(]6z8CJe}oL]db^(p=R<n:>lkgAB<0#^"jiORn*kCKB<gIh28x%g5B)a>B&^t>6NfjbCi4<MKNO8796qs^xK<{*F2_dHS;{Cmq2Aw?03Rt[2i=0JG;N{{|VkZdWf+7`a%)>Bj1fw,~cQ0=|/M/s?nb5C}WUuUwu+sWePS(xm6gC?k2EmlF.#8*VnF{=}OrNqZm}@Ft)/;>k2s)o*`Rn0^gsp.VFj._B0meGSQx/I_(W&^DDN_vnQwe:A|Aa2nr(8Xs.T)N@y]c>EjW0:=|cbv~6xp4.f4Y+i+/70Z|YT$L}`$JFb4NExp6h!GZXn/a(WKD;#d&vMK$=9rvpAnafHNT3[D,JayOnC;hEq`R`)a>9iyxjjdeTvK4Q:lO8A<?j~,s`;S?(??Zv1:N~1c!+|iC`Xd5l8FCrYuC?[QI~~^fK0my]"[SSvaBeY.S.#V}<?j,R,v<ZKTe$bADBgP]0G`a4N2u(A#=DezkL78@c.UtZKE_17xS2.,0FzBf#dn$a}"nM,108b7OKV{,_Q.iGBC;kHS~aPs]CyL=HNDR$nPU2mn?EaoYPx>4t~W+av&,)~$r}>{Nqi]28&oE/~YGT}G>rc>Clq$f}LfY"nb7EKiW78j,w7>_=b,!qG"Iloi++N5lNfST[<D[]uFI.nr+5GCuE%wlB4bFmmR=[!DdN@]1pRG;41o*Vw4*.Xz<^6hZy`4LS|8wqnS#zxRMX#>&PDO#72YvYLG0BB(i6aEH3!Jzh_`sA)/l]?/$<xoO%a1ws`M?Hlt8?bt.}Dc>+l=BT`h;svJLy>CzvPm=/:(Y}qbxXK,rji3LXe@O:t@54,0?en$Napo!B6@EGp7VM<wP%C#&NWD)LrX=mE8+2!>52q4vd=FZ}N+,{VcA`ux5t^:"y=V%G>oZX/WR*d1rB0jXroD!My7[ykeTVw{QKeT;LzgHAo?*DF>3NPmrTx)D.GL4&:uF2xIjmJ[0z/<`V|ELfkmh)e#~dY0uX_;nNG7sjB%GoQtwMzoTOCyDU+~P9B=~Xffd~"iP<ND/J_&$8T~_SWd%3Fz**A?@5wbEJVtygh~YAc@}I$h6ON?Wn;;V0].}_%!8zK~p!UUx#0Euc<M|Fthl<LMn7TY4VOH&xs)Dnv&%I5`{zUGX}Ht=$_JZ7]Vs`s.qAh@|b_RXa0Sx%^H><|iF~643G91EVa|{.Xd4cqZ2tzB%Q!<H?V4*}V4ide)U<em2U"Z]f(=1z6l?4%4zd4T:n~h7K0NBwB$2DwWaNaE2k?)Iu$"CzAT|NCw%hhlb;kq^$T8j]EPWmAdkAbf8scJoyKEF55kez(&QM&e:PmKB:="*Lv0;V|a(eLml9}Fb{huFG*n|5DZ[N}Wq_s,JM@rIxitUGq9~dU1MdF9ktKttT{eQ%jROX:{q:F<7pU1q?%"tK"v3eYWUl?Ef{c|a:v)[TQj^g,ZM|IS_2i?v$)~N.{sTIMz1Y?5lGX!JQvCA*tNf?K$E$B>s>9zKPM`#O_(v+!y5m)AL`xXzgmryXU/r1IZoIFvMvFU~RFx9*^+"I;]BtFln}Zf[eL?WMsFhD{Gx*KB3!.lsC$%$Yt/:i&cUEdLWlm7uaK6nxo=|G|i16YMH&8T~lR}noZLCH<4syXvKG{a2`/AzJf#qx8z6>rfwLz*4uXJ+5dr$imc/M"(qH6UYw3>k^|LaUT3n4#mi$%YlUJFTyXn(!@{$%@N>Qn"Wu3RGC1,bb:>!m|RX5k^~vNO6>0E3"P^BT5<4!<)OgFzB<Fy[V#.>47q47)yZ;H[e>ma%2&UkM+_3w_uMuM5C#PS/N2+_o/..B&50q)suze9>SMY5c?;EbX?d)D~Fd4i9]4d)IJ/br4ClDX<B&"q)w>WSx@G.qA[wGc}9]mLQhHUa#=_4O!ap(I;@&i@HqPH(,s5l!3z~tn>AkK#?9Z}bD.jV<&IsE683S_ca#pf;lvkU,HCo4?qP^$L[~;#*,Z%vxm9@I8Q<XR+b1?^&/ix6%NayK?9"n"=J~n`iL*Dk1|9hZk!SOs=@d"49gFloF:[?Sq~#_]v/a(.X}?{zE3)iJ}?{tMUB!&dwq^/JNvII(n3_kYS<H"aRJ#?KLykjT>kSf02wc/Zr$5Mq~OQhq{H59Alov_lvj|FN|*49i2.G@;;cjx8[%gtZmD}CKgheMs(uXp>9Q[pw=eKMNs}9C)$B4eaVSuw]e8TE>EGvqD:zFb2o,.x`{g<!P#d*<p67y`%]wRMTN:t_$y+mdX}XnJnhmm(KDLP|z<=,31*r&k6x1.%p%GQjJwwffI50^B=(#>K[D^mY]vwQCt~ewTB<55EXn+skg}`[Ebxp2ih"}npIhb<O?wj^Ydam9am(a)Om]cdl9uv%Z:<q<j18U<pZ]=if|"Jh/|_%JK4B1[y&~Fp|k"S}!+I#XbtI:88R"zMT`xT(eNYH>6kpl|7Z:X]Q$?[xeM8Z1oVYV>urN|.4sLDYl0|}6)}"}Q&}4~9Yqv29CpVpMS=6Hxz63$M``>=ErTeMu}m.xcxX=2|GrZ9s(;9*`jb2UHg_cv{[L~r_AUYY`VK|Jq.~gbnuqQfdB/H6kI0}P"|l<`}nSFa0>u9M}lE=pmMHCO@@Q>9,[+b)dR]"%NhP^K{j<jIp6=7IJ2WKRX]MUX6q?R@7xINxV_z$Tc@_;fr/KlJXZXKWnd3=VyqNT;/O`Ic2Hq%U|M?7z]BkGR[idLDT@SB5MwmePc+<<C#e!{.aJX9lL^ER|GpMYM:*5vy)rHe=GUL"%P^1/%5m|/fmCJ5`U_OTVf":*@dEJZ5_]`p6]8/tv{3.7a=/XDP79_svh.0kx$}MN(Pu2pRb|Roo*$a6ysA~9E"k%g~$vCYStR|S2I1]0idMz|WcyX6.`^<Mepn]}i*RZ[MLw7!4p)HR47BEtZn2{}9N7<[4ha#Aem5eMkfX,6SZe#(J]Yr")0%m)!WyE;BF.6LFyCutnYLiH%2cSY,IB>z]wLt{Pj=(cdH,v11PJ@.(YTDJriq9nUeno#["LU7MjyemXk:#1V0zq<Jbbi#S?]GOvbne`}UD!VT4_48*pZ#/uh%b*l;?!P`trF0Mw([MYF"T0uVuQx=|:jYq$d.S!vlmcwJs(%6S7v(tc9sk3Q"1%)]?EK8viJs7;Eg}BLArzm,f7D_6SXg0{%k83)l![u!]xBx]NU_*J{,*i6PFS.44`k_Y!]+kGFfIBBWbn:J{vO/d#Z*sfp,vqBQ/C*08.~qWmnNa@`$(}@fd=zUR3Kq;eDIA$DI{BHfJBC"<X4pw~gt{D=<k/EuWl!@".UC.XRl7uaAR3[7k.t%}Z;,ALUf!tMDiV`j`7G>XDpB2Vh[lvC(Wf`sC?(k<y_Fk%lFFLc_4f:6Pk*I2swc)HGNtxBuAarq77.Q1Ds%>71F0~a^zf)V,7QsR3Gy]B;hTX4A7@YPr^c|3a7+XM6yLONG|o,aWokW9#&/BFW|ChuC]~AoC_`P^x@tKgm?mRiw6|`PV|NuP$(]t*P:J[;)TIz+Hf!WzZ?Jp.vtnW!h7,us$%Nd"0;DAMfD%,Xap>!6*6CfFCG{[7rHS6#^$O#C?MRQ:!OHR<D!@yR|1(o2:qQ8QLGbvd)6a^m3UQ!dxw~8pNcE4QrYhNaynFR:^RA@sI&F9xkFR<"{Sz%(r9dB8GeZ>&>CRC4fzQI}+KFB%p7V>s16.+]hvRnr65m=tX)B?u(&8c|o+vQ{7e|6L%<K}y2^)hR*`r_Ww[;HE{pC9s`Ik<wX_D@}z=20pqr9V&)LS%j2?H:@:o+z/vc1nuhDj&&N=nQ1&p1I(Xcp?r3NR_6GE.B1];#lXs(K)|Mkf^QHS!O2X/M[:[d!X&&`DtJ7|3U4QZW_HUWjQ@{U`Ixw$P|9q<gwSt},Ty|93cgw}3nPe<U)=wRU^+K_{X%i|Q#.lG|3J6Z>XuIAcjYl50)ItZZ=._zzkSiIM1VJlzg1_YGz#P?yQ`pY5#u9JWjt{@I:uv3H^B6WQ0K_$n<k`o.QYPD*T8.KOIK5%z.hCEbyIT]`CpF5a!=|V;V<MPMO~sf.F.]B`Sg0q^t"mB$#12azrooX[J{L[Li$b5[Hv?F?k3/2^neT@Z_gxe9Ckq=*t8Rw]T,DRn%zl|&sBLyxs)crUyP>[vKd8MT{nG%[0EFaMho,4B`BD$d|vcFmK@I:)I2lip/f6mE{Ql0Lp0gfi+X+vV@_<d7nxr"KyJo)~q!yK?:GAg2Y&GWJ~_nf{OTSLj>8Tye;J!a>Rx4Y7>wsd%*6(%plCbv$`>.35&[2xR#jlbLMf{AF&z"hllM=?7.pnN^kQpyJ]0!8@>FIYc$86NP3o2Qqu(v`:oR=Xd))?xozfodJ??H3U$9ldrup,N_V1)SBh&&QoE`(>?HJY2X7k*Lk@dL6&zHVv:Whv<l]^5/Rh=njEiWCY3gaLkPr[M7.tL"+p5h.O^Gq4EfH;7kSR<0mZx.7Fs+W2vL]01A8~FP@h@alO1hg`+EEvjz"56mCO$AF~@(Sx$6ujUg_&n;GlNHQa/7rw:/h_6K6O{mD7xV1d9E)7mX]Ijo`Ze7dnXEWLG#?mt:bc<?:^2pU?.urz;CZ@t:XgW.JJ77|&T/l3:Mdo=v3_vovTM>=xOToQq)V.&2SJ;n%Ozlr69`r|oP_H`sK?dmCh58g5>fTQEEs,7t$;JF;NrT4{b4KA`UL)Og~c5PhSTLGnr8AsQ4PM+8^ThrH?8I)56=3Ty5)p>OW^]7?}oGMp>&nn4MK*6Wu;xd&6Vlq!:@=%l&jty=I0bF=yw[6+OiBmNv?COrN?Sx$3H/]PoKKfdIXO$Mw"?RCgQU6ej[,R$R+kR$2(quROYAz0.m>Np*6M|/%mx7`:E>ttP!.$&0_cm_a/IdW:wo7QdaaSEq@g|pHrufy,O:gvl|>u4PGM@GA>kN5/1s(RbY_.=TXgYavKkh(L>uEv1fnkNC"{5J?V"GDVmy{9h{;FpHnblRq209F4CV3g8~}Zze+3m[:]VB6m|4?&uI;.ac]dSH>^6qXh#:v0_A2EXU6XG2L9c59L*(83X2!VM<TCsd5yUnenIA;d,J]TO"E"#")MFvB:*H6E)d,@%{%8+)m5Fh!Q@;&%fKnC}KAyab@0Si"zsy2(BM(,dr/IIhpxYu%2e:#bA9w[sE`8*~>e`B,PdiligNIkc8fq*Ku`[$1)xMq;hAl.iZbm{E#oe?{%&C;|x:(Jk=j.?Kif@X!*@#bW)Dt+@E?aqfK8[CJQY$8jjJMHqdy2fG:FRsRkmr=.0b)_Dudj5.w:Fd)JQ.bO8v.z%{q!#?xKauPJXn,y5=bP#jQT6W/g=$;f&(ZM=iI{262L.TT*Bnq?_>;t}]hE{.jQN1Bytt_>=C(r>O:o(,/awfTnQdD5}V@{I6y8)B,Znx8i$|bs*z{{t8X8H[NV^1fDx*{}lZW3t)m2bGHm?lEbPueI}m$P^>bNIgx$j%|XwV.D|OKi$i@br$741KglV/l9+1m/VGCw,zxEf]x8u8SV)UIGe@DqwFRhMbEZGYDb;Ne|erH%j!EWy0`ey/)X|$qm2~a_0y}Mt$W{P]4i{}(k;&U"Q=e*$A$0~96fI9<=U8ukiM=]u)q4$!Svxqls]({gKZ_8I5m23F3):U"&OpB=3q67FiD(XL7.$qVMa+FKj@aB9y4BO+ea*D<A=T:FyEZ[Cnoxga_c]k`*`yFtG6<9F1V.;qbdRuI?gT*pW);}.2dSMvw5R!uc%{av(x3AAhn00"5F05Q!b.Ri:OG[h=d@XqUb3Ca=ks8n>8qRPaY>>iz,HqivXc!xX0&:C^f&2:36Dlk!I!g38>+~3^0p+CrC,}~bkiI5zI*ZyN3dzTgDA?(Anu*=K1!V/7:6F9FBV"l6{m{v]UeIyyb5F`n"M0rPKS%i(/LTyLi~M,;sDkaa8B,WWT|N`d88W[6tf%Im!y4X:8e2I5tcO`VV,S()y"06<5smXR?uk&,?OOO)h^X|(#JHc,P50]H2x4]<x1!o6Q4QHr=#)ZM0UTSEj]*"<$LIzzoA2O;],Bwa:|g{oB(2XYSD9vBvSta8kpEMhGj_fC%mBHDJ+qwHcH9K0oXMrZl~s"kS/^bL1?rh5E[xDIlIz$cXf}t^Ws3L5uwwY>e"Y4A4pVtA%260Lh/gL0`SYg9*$C/*%1)+C6|:B}/n{6{5+W9l^<p,63`N0{ctDo}uz6EZC$,|W`*lsz["ZQt_EOsYaVYv?E$tC`tx`=15Z0.58)vTv&FvgGU_M$p5yfOM<h%Ii}iwr(MooUk1i>+5ou.>nb}MBO6ft<.LoY{Btb$1LjXi@:/PW=%Cj1VP:J,IK8{;.F&A2pnsrL?Li!*,?:#dhg*a,boKvl|p`:^V)?F3|OF"sVg?01[!iV,S/d`>skQ]C=Gz^97x"#*GMl%cFuODYy!z0CaN+*>{97Xk+{psf~tb,4ktpF)X7Oy+0c[J:ji8<~Rm3`_kWMQeI1oYbQPfo8e3i+EyM$1}4~;H(UKNIda]=VidQ+bl%iJUE}%/^r7,~G*f,Z%~JV_tFj]xR5fyTFdr+Mi[lk/J~a!}Z&fycSM>DirkfIR/X/`}qq^6dHos[T>v&!9On%aTT_gsLF7,lxrZEo7m[+/fa[u!>C&&udqmQ#):LugYQ4xKQjEoEIhS050?=i}*_;,4yh}G$rznGU{R%3E#po~ac=A#=W1N*PfVGGi}}CsH?7kn,fHM@A)`bZ.kqx=EHP8}nSz}+_q5~kh3yl^|b6>M^_u!Lt@c7P`.|mTH#GZQ]b:tU;Tn|@y#IeQ,w_v5N1I|?y|Qc2ylkD#ie}?vnd?k*lg`:trBFf2f?)?(RCN{MBH[O2$~azt5|R{f!hi/$N$o9|Imph3XeGW5@Y4vE?l}m7:V~u"b`2#4@+pckkG^OI%C}o$("iuB]@{+J2V*hiizXo0tdMr5C#R%&Sky~:bo{JfMU2tXXVrfDX4>&nf}a<#k#<`{|Ofw.jUG%VOgoapKbQC!kgnZ85=nadMJ5RXQt{b!0}.oo7xJDHPo],65fKDbVO,,uv.Jz6U&VBEr1kuey_=]RJMHE)R:H+DcMEccDRUx{mX;P|PY=<H0SjM@~:N.r[Xz1gXPoyG)|8)N~}D}mK+SMJMXG=8kVxLcvx~<8/ulHtI=x1FT(01dWIZ)s&?K{m$Sp;Px{[DnYlp=~$~8:EnAk#=h@8];.bLxRCHR(hM!:?Bw{K}6*aFJ5AG=vZo:0r;L?Z]F1LK~GffdTH)YIK=CBbNQlnw>QaB/9hbvA1o*L?J*:[@>Tnvu@aE;x%i<@$CV%yqBJ0&!t%.xT](y1ee.z)$%!i4yDOAU5&6B//850q#!0Zx>"ZQLdv60&bSQe<{X)9dNrKuBQkw_9#$!/BIMjYd9CzkH!2.%MP?a;VrKi[}=k<y:LOhn2/6@Duxh^Q/}e7mWK*^e6lX7wkh]Qrg1r;nG}u@1BK|am^`+xe:aG2eE8.XC3h&G`&,/uTn,R@$@*CGFNK@_`_G<n;{u|$O)%gOQNp$gRbG(.#v6.^T5(I=x^U6ir*@A5QfFDEIn2U[Q/+#D8aQ*Li;S{~l.cm*^;BPQZRx!2C!!_m897n{~7rHvo*ji!Ss>1ibC877,DD=W@Guu#7gJ]$[=A[RVh}$k92c@6MdH1_`D].8,Zm~S.w65N@ia1(^HLl:[>C>zI4C?~DdG`LXo^|yBKk{]9[*Pktnsk/LD.HTtiL"+!my^_C<RfuG=o+fW)`aLlwo"bW`vHRpa)k<dbsOlSN=QGMxEN3)@!DRm#[+Ny+qqQ?iSKY@w!7F&YoTva~.5lnz/kTIYn^C^fIn!_XbpfEtzw,$aSP&n3IJ1M^e]U"]._Kj.uR,}Th>M4:Ry&)?Znum"=D{f/DEYt#^ToCoiW^u:e8Beovt#pS.whRhZIk?2)s^^_Ja@*Zi7s/n/g$bUH}Jo<|TKe:GF:s^q,+%,hqecsVQnyw}Xt!0,lH3Bem6cIJ_FU5[p9_Qxg/Q0Znl#1>1.F%GQef5JxQ0&~wVWbX)Q|q<(s,*r,8+7yG^=1]%3IITg?nx?aYN`Uq|BX}P$1V^r;R6>3Fux.ZBl5@!x:O>4`JycVoHhpP/S[:2"cxaL0Iux~Rf#D?S9f0ir2hf;X?pibGz5O;nvFhVU)L#hwt.(*90Wjn587WaZ3rR<Dg(G9IQc"i1I4mpSxuD/GB2iREDUAQ3albpvILk1Jf"*I"=?sV#d<<a"|1Q6QdZ@~/HIsYMJS7HJdCpok`=bXm)yc&Ic)OYG1Dim{ex!Up<:)`ZsWsahGYz,oljCxiCO5Xa<^6kXIeJLHavP]1_,qGaJk?_?CrrZgWyWyVJ/.@cY~f2sakr6$fIJz7*c/5c[ti@sZ_lL3_WrkdrAvBcNRZy?,/zAm/K%WjC[/T*}4?A]8fKY"o]VI*N#|p*QgZgVTYEM6o5QvrExHvL"ugt.%6[ke=s0+ipG(t2m|%|hC;[hGr%5cuj=HC`Kpgt|Dw1:ExPx1TvuK#8D>"xr])KVp_;qP,!ocjb4Waa61Zi|.DW<kv_X_b^Z%0K<>{Ed$iMa3*Wuk2|D+Q"K1[$~2C9rx&VyukF1(&.NCoCw?w!w2hw+:X(9kQS/WV+{kN&y[T7(Eqmzw02<eCz:~?]Sv"f);^CRip[}Q}lQ|u<Dra:GMx85a}+.v2!mqO/|T/(p7)w?aNQKoy@rG=/@)C.r_la?7%5#*4qPyecV?zEx%F=+7orXf?*C@`&E}|I]Jv(b=oPE6/Bb_LdiI|;j?GL>ee:&R:c?mN!5*rmRnEPE>;a%;9Ju@[v74z.cDD=Egw~(2pm[:X`Dl5IRd#`(mGwoY3{r8.fx~lI"!0[SZrH^xKbqiU~$kzT*5wL*LM!Oewgq:E5E}i>dr:O^bbByH%&_rSjzHhtW_Zc/6!F@G8I>Q#M#OIRu}Vx04E)hOZ2(2ME1|.PE&@Pm;0:{}_Rk{rQ;{Exic_~{o%Ou9|5qR`M8(7MU*_Zu&p7qME^m0HKQLE_xkw1+=7kO|5xe0Cf$@eBIiAW:mqug_R70sz!L!%VRkl?,U"(m/0<:wM1"(7F_:pE{"%l0q=6TmMK?C)_R|}wF3>bIiM+*z[~UZ?>H{;](IRRRS~`MO;+AMLCFlm]$={OZ6j^*}~%<LO{1^z0!Xj,Krp2=9*0Av@eA<%`b5<P6iUzAl%zB/!h)9JcF1Uh_],#f9Cs//BVtGZefk6Bnk9P,>Ss$5t[B[Vn_O!#F<{I6uPR:=qFUgOay(WZeKBx!iP[9qvb(|k+c(U8kS0Mw#ZEp`pr^D7~^)Rkba+d1x::;YEIC;cp&{pIockbg:iGNS3_`oZG.Y$F6C/W~ri)|^PRdQkM~;|fn<y#SnF]h7D[8;Dv3z)><KlKJ*H+QMf?`vFFG]Az4XTsh1u5bap&bNWLU|>v9"2.Ie5*ks0%xK}?,Z`FViqjm=l605K#J,r+bMDu9ZOI;pH368Yx#s5yU]Ii`lFf{i@"5WDw<H`)lCvX<1VoIO^.XinW*==35#`Y|]3JpD>UCow!VIh$AV&R5zImCm`h{>.I!(F69k%XxvA1f?66MpoW71DXiN~>fL$%z6z/!ZrHRi5}.q{j?!"Dko*Tf%`DZ}o0Nc66+cJ9oEEe[}q(>hR6k4P^8GnlOp}1N!gN,F#ML"*&;Fzsy=ND)7@ver%NgZa^1@<+5<XN+[UcI~5]q7||[i4citM;F?8,7jA*LQCkg|7n(gh6B|`Do*}&Sg_UZ2=K:S9BT3B+,URu6~6IM/defP@QLeEe(eok5_KqLkReJJqFAa:rrx~i#fSn]{<^|3:Cy&Ee8QqQJs;e)zOVO40kDR9K>xclNR}=h<A,S&lEQtk9vh2!j8,ZWu]?PLn,&m9gi?4mPP{S`Bl7iHtG"7zWV=Cf(r!KW8bx2T1GKeWYasq._F1(tQb#@Xj$&`^pSgJ<fP+R@cHS8}]1X0j+lw4.9Q<:F4+p4x../k}~>s*DI{^}Ydy6n.k%Oz)xmDTu&6tIkGyzo/!$jv5;S%|Gh[T?MAW{hT#=!6.a{37>)6y,SB)T>a9^g>;K$;o0T%Z3b"k[x;AA|apD;B,Kowz<6KH1Oe>Q@t]^kwHdMW(UIa{SX?b~0ua6GcfX]`O:Ksu?Y1jL*c]=4KL*Sijxb:UxR:P%Ot#/H~U9Km)P$tma(!S6}Cckj"(B+!}b./;n31ypqq"Xa/BzY4QH(B,fX9o~cKS,^^AK@iBC6~V.vQc(A/V:srO+}G7#2eYF?hX|e1t.MLnm%}]@eR+wirfp;n+SJtW!/Hl}6?MRX+ZL|([]M@#Ry$[bvOTU!z~Qnv=)I3*B*AR@DQQj>go8[b1apt,R1o#]iL/EKvV41E57~W]K5DRk17ZG5uo+b|$=v$]97x.]QzJ%CTqYv[[k+tsrCI/2|$=O!L_M@|r)VnLA%8Kd)(RP|QC@5%e0|}/H|DghK@Q6}WZ3,w5(.EjqmbJ$<M}g5=]N^CS)<u{/U^t*)zR$G7xaI/$L1mMmzZ3a5o8,aLZAVH2Lndspb&Fa5g=E!dVYi$bA?3L<&%hE`hqHPtz5zFv84"^J9+[Q.*q@go6L~b!6&+vp>5PE>Ali>8GKqqFpr<{x6Tr_7affBC[K)MK`(#[~]Be!e%{@9B60uQY3*wZa?b.j#k@cx|.@$K4VQqOM3K+/!kX%@>038rmlw<Au1B(Pa>uqhfKWWS$a#Lb%"ndJbRR:.5uCb|PN,&=Vx]#ioT`YWO%PAEFdV@q&UMPQ^b<uVJdcg9=c$J]n].};!wU4ks(i:[b5A@R+jqYE/t6h{3lbI+EUKR:Y|U&hM6K!H6|;%8LZ:t4f=CwFQJX.[DcHAD;q+~XD:9`xt3g0wAzCwP,U?S#V:d|o~K)MQ7?HI;)F&K"P{I?CP7@?gEJ>RM(7,e71i&98qzyLY(OfcOb5/n?p%?ji[BtCmpwi$uO=[Udi5s>7<>rKSqdRc4&6PjLPy9b|G(`v6n2hz>r>A&6^szOMUXUc~"4$YW^[#Zy,<]aJpv0y=O38Z0T0_DOjUL7us,WuX)_gsv*">OS(^cX2#)]f%m%E@%t%`ghTV_R%D~_+DgyR.K@x.1W+d?b,cnsxvDMG&_szv9ZMq,)^>)_Ze_Bh(YE}|aR[mc:cIQ<`@^8$PV`ge&W(p%eDHjO?S#,?4X]R$,*@|+h$I0U%I:5soe*!Xjwgo%0K|o&rpSzp.rdEX~PR@Ls+!*2>^(0C2;^%..~@7nZ3_9?^G(JH;Vxv0_VU,rd:d5vMTx:2jg[/]&C`~[W,J/Q}&e#)cnpY;uP]Q*)7NU^:5P^0?.O5!~&jP48;d)!v5h@{.5g%qK9a[,R<]VBW>ZM5Ap|ZHc*<>zM8R]<IfMW(Bc1]6>&zt%zT%Q0nn@|+:5h%<Ey<4PU9tu8#2;0>=)}fAK`Sk:jkaa8q"3"_eiE;wVQ9bM*.=zzYuR(Lb`!24$/P@1zzN^+6Y(]zL,=&>&F;Lg}#d&d;1C{5sVBHC<;;p./#?`_]V[}+dy(*GrY!Cs^()p|KlS:0|o~Ksn:3zeY|>)XgF,`EYN<}>)$`!q$I$6F_hiK]o?I8/K13d:k[_;/O!;5hh6,.A9i5[^m!(9+%moH0!rNCD8+}|[|V/;=OY(>ts}f9Z{w!tlwY5r*IX`%_89uqt{nf_`:_Lm+ade|[QC+n.$Wgvs.NW(Ejc_^;`=HuWb;0o=Wbavs=g?8_pP9Nl7$8|q0~ag;0d@*fChHrN!!Q/=On7^3qse0ry~A1l(,dohw%]N,<*!hJ*!%J{;*3FlT_"$=sb]Wr[aoO?$@9&CK;AT@xuJZMF_BmrxRxz;!cNUI&u,E|%{!q{}UOxqo_M8LYE>#*1h>p8jnRMQd>z0&mz4YVsKd(oN4;=Oy=5><+1SPq&cR3F1H_PY1+YfQ&19}O?A;(>J>>?h2gu3$NG=R1&8Zt2z^g&6l}8VYCPt7<dSJVZCOt7</O!_l_K23A`>TS6o%fA:H2{In_JJtAa#ub6WGt?.cEQ4N<@L{U1(x(e^.Lz3ZtM"R]^Wm%:p@xO9o$Z<oXwD?xAYn%G1k"yU"m#<%@POY=7WeGZb2Ws?Uyq3]Y$x/KdHBC$Mo0w,50e4$P=:gYSG)jN@R$({qad{;UDWsm6Ng/:870#6E#:*`ve.>YFyna_g$xzP/#9nP;QupIgkpTh>+]7xwSEb3]$/jr=%ypI2[U&J7G<Yym&(DW`T}m}=~%:pk9czgL$X7^8OSLSr@[,F1#Y9wqOXOX"T!+jpymbt_<"i%)<#3e.%>g,)7ehm=wOPMIa]MDpqLQM@_yPg1!=Y$%4C>=N9nw*ETG!p/WLQYo>#V.>l]omldyxf0SMb@3{dy*a8NgEW{<a<|f?l{#[UCbUp8px5VKMT./FkrU+c1f35F6rUEa.%&k=SX8"dOFDeB8sT#0[fol7Jcr4&Pr$xI,xj,!*lpm&;eV+Bh$!kkZ(#14@#<:[rdaW=0cYUVf@d/kBO6iJG=3TO7d=w$%W$m9nTYJxUsYB`Nj(.NkOn0V;IKZphI!Go%@vxXaP8<Wf^<G%7QBWoKBs@UC~*?*E=Sb!9&M/B2*KmFkBxiSfcsm,p~3neVg_7z*|o6T[:}mO=OkM;{iTMQDmZSu2urL7LQD)#_yJ*qY>cmlmlrmn]6UIx~mz!1mncc7/]_+dIGgA=!4*wRP[r2c0^YowoG,*kVK"wJDbx$:7JvCI%_L0x#lY=/pfh~P1f0Sj>n+C]m.uO17Ad%e#n;|>)AD22Ss1y^%dm2$dmw"IqF&0LVr8<K(s^N;_[bB!EfI_pw4pcwBO=gS"7d3SZVa89,gY5w;Rk}p%/Zdm9v<j#8`pkCbd;d;H=GSQkhrr{s:<;k9ch4V#&?d#&cmEl(<S.~m&;i^*4Go[g56W6`4l{}"nd&.dIPndd8Of0Q,1j/!l<SmSIpT_7K$o,CQQGO^5PnMBnN>26dk778q,|yu1;$%uk=`VWHos#6/p#}UbTw>Hd]:ZMf&rqq2y*mYX~v;#cfEV.N$lTw/L=O.p;h>_KbWe,.vGmGL?;lynn/YvEj#;kvuAxA6f#]^P{>My%>%}&HUVnElBXOX/7][wcT!n<U^3p:%]gq9&e9Fs4Gii^%f6gN^eQGTWT;00zp#/w22Fwj#>kCa16W6<nUlHJ8W&/]iY=^bd76P3pq;o%,Z7m16?uIL>kibG>K@gm8^mg>$OkM;1,z6yz@m$O+ZINrO+ZX=]%I6e=NgoTrO#ehmWbvp.=>nJ9vinwtrV]P$Jmn/]krT4&}U/K82QnjpO3oj=!n<U^3p:%]gq9TuL*^*,*+@{E]flYM;R=U)!*1;{&2g0^OS&1jenEE%JBm}.Mm=iE0xH=@n0l?$OkAa?6Y+%MW$z;.#PKs4JXtUZb=%q%UF^&sYV]cMN%Hp7O#eyz+Y87J{LNb!w!~|CaR%y]`?j{d.1$$/#{.ru!nfYm^n>k"cok^`?`G$G$|N9(a9Ntzgb"zgatZOO0Y,*#BI"l^Y|qNsQwBv0mvi`)^*P[Wn(<>mo<WfbmkU`<(z{=|n"Ig;y;ynkr7z1ksN&b16Z6b:W$Nl0Sb2Nb?<*jnfam,8{V{r*7AeB8*#w,uk.%r55<F=Z60mUv^*YCi{QSq%&gi9!efP9H=wmYU5>#.E8vMFMh@xM=ome=3%>gc#h>:!p<UmL$G=wmZ$Mg1^qlA|2Vsr^J$XB)k9ET"PR=n?`%6J{D^*d$e!utn;82[0:^CSOk6767Nnb.#l929E]YMj*{:o)gvg#/1,i[Eu`.gYuX1!b+NLwxH=V=bm7<fO}=J|+h3T,Ej#b2?m7$sre9Yd;5j#{^p7CeEWL~x*1u|X?f$[H2aYO50caOP0I,xj,!jf#P=H,"Le3Ndp<BkY[%"(|RP0cu/>;,ow]Wm42Ka?dPrcC*P,fODQpzuc/t71k9t/=IAC+Z,(4:xw|304U`<IERxT*(b4A8zXX,Gw2esKiX:B@@dk=NSh_ZK4JU?W$E<yQAxv(xp#/t:ibPUoJxAm<uyB=@x8?g4vnltB)BwTt`h8q/I7c#4F#`@/dZ8<*CB`/I0kVbL@s3:bN3r_l_jrVyFZj_s&S|rWv~B]>j~~)}8x#$>~B`jUA"_~E}xK*>S(w~d+/C`snO?~P`;c5y%~T{fA~~x~t]N2}s;}G;IV`sn_/C}s<}b0M/|~8|a?CHu(`~S}Q9tW"s~~m~|}N{qP*>.~v{ODr(x(?~j`#gt(o~&,lu{~(|/CsW6})B)he~Buu(9~C[M/~~Z|pSj_e~punI!~d)=2=~T?W;~~]}{Dj_(~x)^)`s8__Rr(k_,oW4r~qvd+!~k[[q`~&_=W}sj|{Lt($}dG@9)~s[=2_s;_bs"s&}6HtWv`fnD~(!n.l(a=4`W("=gdX(W5%6(}drmbB~1j7T_?nwS(#>3ojsBW<2I`eH4>LzTkwsEdn.G~?17TZ{1SP(fOn.J~<un.!sTgn.n(<|!7fnB^!7csOf<2l`^}4>11TkX|je2>GCn.+|K5cnou$Nc|K52>q2%6^}R?7T5)3oqsyT7Tk[z<fsGX7TE*gdrsab7Tw[Ql]/zk}~J/wd*~RILcB~AlqW3}H}_so+ZS,~$7zky~#cW4f~n$W4@~}hLc#|rs`s,t0[Y|M5`s4u0[]}S?qWc[[q)~wLW4(`e^%{~aX(pZ>jc~hD/Q=:qf<}wmm1A^W^nspQ.QSD>j5`4pW(Dr75`|u~75L}?maZ?@JaesGq2}[mJc:tKQx#V<#iT19?%vZ,Xd!?E8?4z<,lHg+3q!Td(cyld:m71ciW(s5?><Y8b+]<WJQx(S^0!1lfV7ZPplA;#PfjU]3X|Ut]u]s]3X#~/UmxHFyZAYtWen}]Lf/k_0%5Rn~}/ye0v4Xf&Wot}Uw~D|/p{;ct)>tl}~3~4[8ER~*U!mO~Gz*>u(*:/vjZa`3~4INZ)zmVb2O.~<{(6FU^}sDQIWJEf(/@.!I[8,S0`j*ZwiqO+ZcXgG<yFB9rs{b=<OTFt%zE_v5K_%:p9"95]^VW/@`%vetawxA,sWVPbQJK&@1,SfT%&m/@<]1,0jbQxS3g%|O1R>>0ns<0o~/09K,@3h3g_!O1c%l`no#>>0:v#|4*gWx,~]h(v,U[?~?}aPtW%~:?Hou(t(/~YvS6Z6sS^8+a0f%zX}H,nPA!{l^$)K!pA*T|F4OTl(WBqnVl3}h}[&)B$[>YhEru,}.ygnG%O~_L%>iGS(l[`3M{Q|JN+R7`PEM|6cMm7rs}*I[3NI!H=&Mf+}S%T[28qeChH$J;A?|mWTM#N6[gy.t%3>7nP6>qrs`at3}#|oL0Z&~4Nqt;rkU#}MVn@|[_`}gnQ!w]+;J]]wEq"p3})Vo>b,@{i9g{<$j}/8(zUZL^5|HqA1N<$navY>E)0zm*9I:8}|r{_a~jF|a:6vo%x!^^X_tDVsPr${fMVjnvsgVj(;_=1#${6XDSsuw#MJ6v=z5h*=+2HdkGi!Y<H:]?15o!AWLoP6N6v:`xwV3SU@6kfvu=cE}*UBqn}Y+Re@K:{5,U>)qn6C+}#ND~{o3u!r$r81SEZ|bR^eSvXE)O4{)B$[J,`)cB{x=C/F^KO>~^>Zq>)CXh8i.Yu=BFPD5L.D}OVGyW|Xdx%@zQ<oJ<n&}?3RS;mcx1x5iEQ%sVI+00biLu_73)bihA.;;$"(wV@XVj0p@l0jE;6&Pl~^*)"p(Ia;Q!"U[xa]<f2_J}c|^P25q@aXs7]7,TL|$4u|_z<Nj0&7Asj*&D;68y<6"Q!O@w:+>yWqS.j(Qc*G:Qp`qjX2[Z`t]tp7lf|Oge?feMpXL9]uUggf_4sIBR;X~}[18;=&~<[&FucVM!0ONMxcq{M>hoApSf5a=F|{@IN!jsk/ZQb;"XjZfPswOoD^{$VeKD`t+!tHH3gIoT68pxm|p7A<or1rZRi8A?2?01Tf%n$[46$r/M,V?1^;WfUfF^(pOpo>>)l{I5^7m|9bOU^0o=f?;gW~h5(7UZ&=AO]E6rIEiv3)k(l,gwqy^%+.tTk7CD:^qwu5a@9*N,%^y@}f7qevF2V*Hp1~:w6q`pm|53%8,.)`^4KY%oq}SRq8o0F{;/WVQ9t{FL<p+VoCivsyO`b_,?sJ0;0$mRa2HVdVM%J+{#ib/JYq&8@f{pA1S(#*j[Q|$4Z2HVwZ~%]54W_9,GO(fsvKXl;sxY}]aR!}0a)e;TD?[K2drNi_0nA|N%?UY{{?bMOdkbu8Goh1n(uyDxfg.VfNd(y.]~aExHmR,?a(TJ90="$>E)5hb;^oB{cy/#.if|I,Y)@OXE|*NRa`$Qor2g>KawbTRvn{g6,)$Iz/GVN+:#|#$r?.DFL0^M)5FjDngESvZM,.~/(K*Oqp.80g&Jm,9&~B&51ns$ZHPtgv1u?UCFPR>sA3?K9)6v=z$?*P`]qy`2h%Zpo>b,Z<5s@%5>/9*)m1@Igba;J;8H!bB^<w,:RzW3a+|ieqVbSv98$dKQfN4+3g$sd=HqYWeseV)&+c?F"9GsxYtTpG|Hr(xslV`~m_~uc#K$q|QNW;`Zc#o4ZDZ|W75S0|ANx:/>~j.(bj[~R+N2=r%o3#Y;iZ#ua;z##Ir4.|vi8<o29zFtf3o2Eu1(ZaG#E*Sq/RvS;RG9ll&R;:qj=n57$7DE*QJro7P}m7lm;mr6]O^4<:5d4UX,9X(O^Qi2i%OGp]r8@9"})357&j2%Ya}|:7QU,3;4BbrlN|"Y@cmL]~85)s36GwB.Tdi#39dF1hSUDpX(/@BjZw%,2g5P6/sp/@JdA~IQJKCr)@K:rjlaDSAtloyOVh3Pd.ZH"~cf5Pa/=2FyC~9Ux#<^}sF1la)Jo!0$/4MgLb;0#[>jFy|:"~!J+f;A>]r<u(goyO~i<nlaero4RbyT@?f^~uc"O(L=b>xH%S^sT_/lw~yrqj:#U;YTp4MayJ6."0y%?m@#N6IPh!>]@dOd^`&7aWBrRXR.Y1[r17,2[;*3E{V6t23l355QD}*>3.+qZOy#6H.(`vzS&XsdlEK&u[BprLEbT/vd}wy+/>Sh7h&!XYc}+j,oP~7j;c2~/!%6/~(@:vD59SJB}q8/6YiGr9mlo,D+Vj/@dhR%)Ix,D+mQJKRm/@A.O1b}1,]=>0b}7P1{SfN^IQ1{4,[g+@{mSU]sv!1e0{t+1~#I1yX<spb({in.6Vc#_sp2fr#L2($/8S(5q<445)Ya:U.Z`~/|to|~N~c:5xw>1M5y2y7tAt5>$c<O*>esbI,B_sL~&#2SpD?.@9@~@(>"d+@~((SGR_4k@Qkr{(1(1S&3q!HNfr#tHbpF(XJ(3WhN&Cpd@|^kTObCpGxWq:&#1cz3]"YG7S!67[3L5,DQ+UNJIQ7Kma739B]kqCPDJAOIXXPj8PNG:C(KkYmcX22KAwats3_nqlvUvDSX4Q$A_}vDJ*t+])0J)wm8TRTfa/%QFMZIFtb]R:eC^T%vKRsu%(9P3?dr")oLyX7Fvb&$CKaoENztu86yFPWRvvzW/CF3XDJ<1tD!s1U{6*GOqGZVXDl5bYhj3Ix1ynFUO)%W6V`uc]OYak.)ovbRfmP[DS$PGCxBc)oO2+)Eo:*KP*xu?!18nDhL0DkD<FAYjrG@hEeeU/Bz6Bn:sB3,XbBjhmJicD>CxdKyl7vWfNSBPh4bO/sH|/]2llY@*EY}o8r_)Uh4M>vbU7~rE{13<BF<:_WVlU*zW)OC=hTrW=`C^F"G}dlBdt2:eyxLvaH!UXxD9M/c?2ek&!eC>BiCSdIUrDsjWJ+ZEKuGwVLt~ZdSFAb?HY95d<_U<Ac4Ky/B[uI7j+rOhi_&X7^q.4R0_LVopFfAv3$AJj:h=MJ?IhHi~Qn;ZL0HxW4O;+HGgiLHV{#i$:_H]9+ENb8MQYTH!JBtrXuAR7V0A)XE)uq4QQTP#JvpKh@L)BtvDvVDzdh#IG{>7LE6o0t6gt.0)w37FE)R|R@"A:xtcUT@1:6F>f06$/4YX;df]Rku>F950EMCXj^K=5@?},+auu)EA3kuiIvVpHgf9taEOMJtnL5@W+L!|LN*rP@A|FnN|D,$3R/ZT/^PzM3c1Qc?P7H5+hpFm3R=P5b}n7kQ`+DFu|kK_WTm0vm/wT)`|B>K8cMtAJtfS6tUTwRxw(Sc/(ahUUt1Hr&"U!^y;F+TuMeq)LQc++I79(m9fDw!A#=n<d_Up*"7ci%NwE|Q.bXDOUYD^FZx6"5FIofzdtcIWcVWdtS!t?bbUtOM+163:C~ziGodAE6o7!G]5[RgQ_eq$iwSa?on8H7iGy)S)F0<q`Mf/VNUFRMGjn>xU"mUowcVtxQc]@xZDw[TjY%6ayk7E9z4rD$CdRa0W/CQ$LgGJ=lGm+{FeG[Xfc5D(G?VQw"QN,k_HB3KjK_hP&%NO/sUpuyC3()<jjQQUISCFt.LR)/H,XD<OF"T}I:<<PfBE3jvt`2OwPJw>Y}4bX=B<t^CNJkw)n<4hbU)_WzB~9Nq>uj#ZGh#^Z|#{=GY~wdc"IuJ3eW"q#/I%OnU|>;z0+l0`k517C}f;taRwPi)]S30%1qLCo>I[:EH{>YLU@8ylLr=3,|W~#2w5nc4wY<zecB7dx?T1?%#|PW2Am)"GrHP:T(3w/A$DQ]Ae#>gl5I>^+xD5BF?gZB18|vG,qwrGg6)hXZ??oZ8UGk4=Rdd^W["NCBN}!a+DDtA{C=w~rOG,i&Id]e|fJJH[J+Gm4|LK]ifnLW/FE}tG54@3(7C.",6q7)Yo=AQO1Q"MvuLhQdBETS+{Q)+},9_JH)HGiBR3,{C_Cf`tCww8nkg6(J7lR,ix(Nj$3_cd7$ERD0IYqyPN)hj_QmRUu,nC"qN]koO|*(<6aU!#T@W`I//dH?/pFUBKOVN?MYT)XfHa]/V,t1[_K"Wv"bUWH=B<7u+5u:1o4{KptkXh`x{zHgxvt~F8E5W0Cc4>hjdKB7vvS$;PK`RG4XDQMrg"1hw~Y<6OoCC/>1p^v&L#f~F%w~A?MQbpuMH/WfLbCY]LBWjbK7cDa%:H;bTYiNLt[_/SR4d#4&TMDDDM3JXm5}VcE$vtU)ae6m]Dtqnq1dREaJN5<TfG!JF<L1V4w;1}I{E|L`B=(7eDtCJ]uiLjn.^$f*tEofZQl}RtM7!awqL2)XeDH:d$Q"4jKRR?ECRhQ^!5L6qbeFB2XqbKC0|Ka>Z2a,Tc0,ksbp|][:n!MjSSy1.2!hPYOSA(TPJ.IRtcH3GX1hZDR5;ObRNp=`5b+YOvj{YYv[F]>:E>)9FXEQ5*!(dp12G#|C9xLKb8/VDo+C6qL<0Io2H~I3nFhDPpB:1#PfCPVgb?6Vcc7E)<,d*}kCZJJu?#xWR,,T]1k}@Lt/.GAT+6K2:;OPigSgzlqkK?`zB)4~RCB:n])o9Rj9LQYaUV`ohRX"RA%UM*3oAktvndt[_t.vm3NAr)GVKc&A5tMj4},NC]qZE55qC9ZPOFHcYPTNdQE|>{pS6/7h5mZb?V2v*wh@tkeJIV1!5TdEb[}ASq.u#`XbLow|J]A%#dR@c8eFIDZqC!cxT64vV5c;heYPf3LYLJB9BmRWhNt*E%*(fqLjvKA)q^CDCH]Qj(OA=t8Z<4IYo8Kl/DmgLMf!n9Yz4Ty[ChV7A#4J,!+=?}q!6.T1x4nYN(Mzag7AAXt#?=xge)(LVBBG]3U~@u)6gGOiwaFu?f#3+FX!g&xfZ0B.:~1w/SD&@km"i<>[4LVii<7CCb/XzPG!H%P7FJ/+kob@w"eDNmu,}2:QA^R"l|7YR*LYcjHR6GA.BYgN&"A48@Ayx4IcYo|0E*X]U!@#}#X&_eG*W`xeGeXuaiikZ(n9VttrBytWo5M9f~F.(sEuW2K`9,JhV4wUOqCpDXtMxIlbpKO|D0Lss&F}hVNg5Bg5X4uwAz.U$!fY?2JgH94/H_tdIjo3K+olN7H@Wr6_XLa",MHrE;C.j)x5bMR|eU@ZG,(k+$.hSo,0nhDqt<Ohd}o]2_bd?aL/{=1RAF7,{=1yA/Cr#g#|N=kl_)i#VB)g"H}IA_6RqbFw|D+*};Ee*fzkP`.?+/>r^uRXBsw:]OW>$"#3_WT"lOoIxWw#FN[E:2xl#eu!YU*[UN1%sVSg=&=Nv/GqKr89`:#O8r^qqie?j>LIg{SY@.iSJg0kI=|/64k7k#weBz3/|m^msMKv^r(YCHijQn.p_r@CQ/&yup&Oansuf<2goU(@FOx>zB8*.}uoy7iTd4=N<h:v%bv)%8w]Qk*+"EhNN~G`.r_Bt/f=pw{X:"j"H0ER:P/H~}5XA#)=e[&Fu#ujs`t4{%h%z3zmbn{]$3vMI^~p@x1F[!>7;vLq,]/]=vey!/UDnCdu#Ky~,o>$Ng(k?"P4og8u"#hf2(GS(g`<P6?t,k@j`tN8!Q?,[.Q;acnv1zWwke_|c<2=Rc*I06fjx0:71&@=>:|As9r#8lHvs`>*fICSf:!*#SORigz;}]8#jiy`:S(.Z0Nn.,hiwaN@9I.):7vqylsHaw1Q66dmbK%vJUx&wU:pS&+(IMB<Xddv(gd0i@cjs&d<+_CbnRDa/!Ect0Z.d1i1HeKcnJ,I0KRfmwEW:mrc@yf2q}]/9<a8sLY<2hGT(gLhL[4&OtOx=vs6bM"I]hSF}F}iy)|b&Cug*5BSujs|UwMA^ptgvJ+Irl6U[E[E:~~R%UGD~5jOU<2)c}X;J3)9*Fxj|kew]oNnn|@*}kmgAU7QB`o]B`CO:~C=*>z`jgAz~hambJwJ4h1"K^7%84;"uge#OFl/voPY(*MIRvp//hccG|2NvN|a^6=d5LVBHbImb<[".A29Bz5p|#KsPyf&E*QqR{`+P<C;_lg7rg8sAw|RECYn.:1`|c:%q"0I3[NX(7K`}fw57.)+fJ`YeI3Y+Ic;FlfXKsprad(pgG(CS>lHgT<Y*[Sm1^VFXc(veS>^(O66Gc(H2vZF@1+?1;}NH,}Ukj2L$$GcR2NQ{F2c>>~]6!)T6njp6UohxcTaFrd~/O}^4g%<0}]&jCw5)Dj`+nY:lR1y1/dgf~~3z2K|Kj&+HAt)TA.OwacP2}W?i%dAy0yY2h*Lc,O"__Pm1WK=_;cTDL_NN$|kMzixw=1/lR1lsHx{G4McFt+)i#~9u48=R&pJlIF=~GM2b/Jwp!;Dj[Y`5Z!1z_sCG9]AFyXkb*,YWzR#~DY@T[^V1Uv:]]fEjGe#Csl/>vw<c.ZrfoDmLG[kH*eCpdxj|2L:@Fo>v@p~xHL)>Wj=~oNV0kyE%$ung=LbQzN]LQ@*`{?#U.:MmQ,h|IV[!eEMLixT:sy8*D:3>^[=~@L(k?Y#BAx<(nozu=>bm(,0!oME`QJHJD@i9rS}Dhl`~+/4G}0Z#zAW4k+.;[OUR(luIT6cY(LfYcGlf`Q$`[h4%Pv:v]dc:A2]e.c_}`2qoFu&rBSX27_vQHb3h|OU6khF~<TZ=[~g+Qu.~p%UkQnV44Q`f=[XYh:zloWCXs3O]YlB34v@s"<&b(`+L9/KM)~/gam`2.`X*S#z`Uhv_>d*|Ry2{Oa9|&`Uv>YzUnWaK2S`a3F42lc(zluBXi[?+p&{_Q3T`glR5O#TL1.sbi`V>g|NT/}ENN/Zh=s54/`#&W>r|hyF^}&>~dmMb{*lu.@kwN`bcn/$K/}T@[<xIR4wFFV=uJ/oBx3lXz[zC*.Y+p&/>`zH`>b`^zrJ/01jkPyAttp4{Y|U/Fp$l#si0`p}Sz[[$}ZJ_X4[I$Oc~kPo>aN<~SKm>q9.b>S=sF[oY,G*>T5kyh~Da<`fwx:DUUF%}85s7T1Q4XQx3TM(hBuK$%!^+9sRZ%qmW%F`[Mo9ht%=]*)*O4.:)9sMi=8.,V4`,y`q}CDElap4.|^+L|WM5$h%*W3?=p&5|keW~<X;&)dQ6"6ZU1Kk_qlNPWkch(@f<54B%0fu2)h,OkI,x9PDOA0wdhN?Cr0t1ah)g)S~.mZPM@K=owh[04Jzy.^0~r"YDoyB"RAyQ+R&pOaBwPx2ay5T4]CuW;Hj|2j7rJF5tZ|zEE)*OX}8$V5qY8uXW%V2}j+LLY,lx0(Y2[IyD_@gNPLKGyn/61_D<&f:x3><1q8uHhB#W<tX)J,k~<2>s5(1F4kA?^}RQ$7F;IV=~#G[/pChNw1DRZNI6R4%8;ypETNrha#bNBe+@dfAuzkN8W4mN"tq}T8kfVzo3{=w96f.sTiw5#UTx2aNFmiFh*(1OwMN`6R[1ziLCQ*qOh22;bi|+GuR,4hEyQ:_u.^nW:hWE)CP*Njl.*Op`5yyggE]vw8pUCi,}}]"QvL]}""nW:h:MWc]cyW%SWZz_RFHidn|Wv<RX:zErk_2Rp2dd2(C|uT09^+ak4}Ck:z/Mk__=o2stK"7c~oi.Z5a%`Xk_I2V.4n1(`{`{m/d+.;6g)N3rCkzoixk_S~d.[le9.D:&B#a%CMT|4~~mQ~fnrwAYEgbgA9sH%B[NAG=<Q92<|4R#^}Y2EYAM3x_GWNv/>33(46o+v(PQo2qtQt3zAf>:Bbri3rR56:Jz3(9("&&CWJ[,AgFu{50GDO"HD%DS+:e(vt1)*RuW7Xcv2E>Vn`aI^v7dfvaoA!7d%wmcZ(FuS5mc<a0RtIOyQexGy5rQYf0y,~t4%Nd&~z8|5un>_i`;&;>S+tf"bE@1&!aED$@2%RnWhe)fQ,&Np{T8_2]2N}[bEO;}.#)~M*2pa#%vlst"zHp|>#)~+}BP)aE}x0gzd)qNp{(zI4(;ije_70z~Y}q68fqL0E|b@S#Aa/8E}9,E8Y8fnkaCpd:f&j06**Sa0`=v6Fw;<IPG&z,=wi~N`aj#RPNJ?D%l]Ae"|/dH<V>.Jt"E+aSA<pk{cg%l3tMAd,u+EW=~{>(UFF*c~s=}gp#u<(EkvS>U%13{!~v@{^pBuq2d(Nxa6lHNVXWCGAZAC"2Bp~,h[t#ZnB]t8cQM_1EHp180N{Pvt1uN.MnG6Y7i0c&y}L_cT"j"aA*aM*TAJj5$F]/Z5<>xjn9?4+/#<|G2sFpofd?=#l/^f/0bj+|yh.JI=yNKVng.SF5m6cI}3.xm1nj@~vC.Yd4k+2p&CgY|[P(C6uRC|LH+1GSn>ER@1whG3]"#i"z`OC|#9n;`HR)ysoND_zer`h~#JqCio/Bw{a<|F;QgdsuLfb[6qfPoN.4Dk+%;Uk2+ZcY!!v=:3ahyhzb{x.L%KUT~PB`<aI)mO2)i;P3So(XUpgiqXJlVF6gi#ok%4MA%Mq^V3@<iOp1(2/toJ&??%8:&jaqr*adLbI^>=IVq{v:y(qB8%jvk4RmD::beL(q7}a}.yzaP8Z$_gau8||69=^je3@hW<M]68Z*o=]z%0inhX*.PY+H5.R/xY~:WkSzz#Mmp[hz2?@5?7]sj*:cdG}.3twy99mk&%Lohc^It!FG$AVHe;U)$or}a/WCSO*NYgeR[b~jM[0fSixb=Ij6P{B<Qtt+#.!mm4%./*i,9G9qsWtY&[|I/2Fo.DEHKLK9a|gD8J,MwC+a,8rVk~x5s.R7RzAv}%pU&p[~Wi}&y_G8D1l*NgU~*+IPQx*5_,>HJ.A$&6Li{dL55vxXycMW6Aq)U+QdolupiZq_e!ty_uhys@Zv{Yc_v_P(1aXyd1SO.4iCu6C/tjD$q]_:G^4:_l_nqrpK)S[yUl(L|>~:I<5#m;iz?b3)dg0>:4RPT.5q2QtqXAB/6^.A|k<b%3<^wXvt7;`QUmYxo&;C04:gY8/$UOTB?1nZF**7c@;7y,8efOK$N%be[Np?PiMzi~%l2VGq}[12!([>Z,}J)KJl~M[ZC?ah^jsn{yHAVLl6`3<RLfAF_oSN8Z5Z=A*}{SZ"+"2.Vh+*J<h%:<j+*|S+$D;sry4F??,gXo7>{erDFO*DH`k_Zd[l8MiP=*3|p*Bwv@=ru@L}f/Ij&C_8kq}$U?$V6i{AvQz>.ntCU@}1Wgnww^chcGpRSC!BlB1rFv`W~&i~zadvD,@?[m_gS%7(lL>vlTr"SyClK+%>~A#)3NQ1Rw:0Rn}Xi+>9D},?3It[H[_u^|HZUC"PLJ#Tnu+F|;8,o/%0Jt((2R64;K(F@cZI^63D9gmx0C.}cR8(DFh:/Zjk[(YZk1ASBkU){>|2v:9p>f_9CDYiQoyc#6^1g$yvfC^:h>1s.6|2!b|Yaj<IJB,hkFO%1Ox)NOu@4K$+PNaI6(m(*m8yT9,I:u}!.E7`ib4sda2i~I{[p;%[!5GYJ>O&o:?_$t(P8{lIQ6I]nI7^aB2q)L(7lsya7$mU}P(*J617XQYU]X*@E83?q7o,;EXMkfaX/t;`{W@x9NiBrMN*/uq4(![3zJ4dL9M6oNQSr2/C/{<D_:<uTYGG$6ul!2_4%|rBF[%ci(v*N2r/|H+L~>qUc4w!1<Q+YbP$1!>YC.1n8m}nw>AC#4q=j,v^4BJTmo{wLz&*<_KExDl|d1`O&DU~F}{2AIF##;0AT4qv]0xRj!czneO>>a5znxUpY=8Nh32.%,E%t=0eN^hDzRfbZ"q&8uK3t~TsY:w{3eZ<j6~1^N%1a(5t!v;2Uz<gz1+fnQicowGw]m;,@SQFY3P,s)=tkj.3Eg3IB/dxE,T+].3Ebo?>x%&R:f&G71XjpsA!MNI$~!ilq<d,j+^Jb)n3Ix@{^yzE!]7X(PVusiz(U{PgpzE+cl!+R"GepTzH3XwJc|pGaN?~70o~?>k[#${c|0:Ch,Ef=r/bnp]"4&V$|k#a$r)?HuioC"w(yOo_7tJtX}Qt?5cL}/H/rFpRTn~.0xt}eO,agGN/HcGoxHV_xr5ic7dCPSO!<^8_^y5Pv6_XYE_jVBVFo1*9=87ddnut9bq2)DRa0.kbjpRXp(?_:@GjeFiGh^@UEv57lKly@;S01;k?H<<!ie@k@9[36CDR]naAXvkJ5#&KC_&xVfsi@WuN{p`7(#~oD4#ujElS{c2DOug.;BmvRlO)E(x/uj0QmcsI&[x,fURrycxMS&lM([*BS,P|0@_D8_1N9i?Oi/FDy,KK^2?94%$xLa=XY"R:9)$UQ_cH_/eU~zOGChzP:4]XE0pBkjyy42TO83gS`jm/Y6MzwmO6^^y&yCD*:NCi#Rv_Sh!vb_w0~af+I}WBV~EO>a_YDVG3)vn.Q>t,sWBI%!$.?ipPY(==2h5S~8Mdg`YVSfIdG+~l/Kg+WmZn~,B_a"HS%o2lma3KYIuhw*y.ikrd|zS^v[ryD{^3ir,/RoRinVD/nYV[aHi$Dz/_g#4TsZC3Y0MYkR8IElLa5U]~e`??5Gxbry~cfD,IbA_KNh*~B)WewtrwJ/gS{^hpbu.!#P6X5kf7vv@l);h8CvI3GX5LuTZmKIRNP7=K$gibWV9XKEFk]g+mYj;?7@m*zpHZ+ie?>%;}//)%%}ZgF<BJD&Q@E"NH<3*zv|aLHYTbyu>cC<XQ_#}%ZQ}<J]rM+lOMiny0fFmMrC~7J*;#$QV)`6Uo*Y3=^2DMHP1VX*|}.csM8f)~q&47V%I8xjE#$P{q$G/_!I%$#7T[N,7zswSO#Qr>Jb0Gulo/K$$XPx?o#b{3S<D&=x+&p/}Fn(E|<}#p,QqgXyUHa(aX;,}ZETLqe^&@=Wu6.G60qJ$5iIRIc;_C8Q6Bg|J?t3H#b_aau![$0h"Nri_n5w$MLi5GOxDM2"=Dn$SPro?aC8c&m2xkVOg~Moe0EzdE1sy&LqVAlPMc{x))8b%z=bNxEn2u;djC"j";NZ4&G9t*KRJ_m!ZGNDM+Tom1HZ^A*&]fU=2YXZ:B8Lo#^t&@@=_^#Ecg_jwEU(#&yf})la@NC6*.U[QEO>>psr8v,;qZ`*.&p${;dL;*[#v/B&Lbvf3ng]}F;lc_9dX!bs!@xeY$el`,v_I0z^A|Q6uO5"IT%AX8[)7|mcu6wKfjR<XGtaJct8F.W(1Y(0AiU`OiiC4?T&2DB[19T|D9X+T<a]TMA]]<cgI2Vq<?[sZ}#4F$@Z}5IbPzXIP.2c,l7WOm7nr4$=Pxf<Xuk98?nC7yrWuQHO+n%udALu>4AW"*0K{SHk1L/54v~MDX_&4%f,I^Po]DQ/>it6C=SB"{3WZl&J/663@G/mIQK#sO^S%q`Ss0[fQb!JC=$5iSEy^3&Sl/CM$1eUp`s8s"r8TTca]ly=EEWX@K8sx:SHcLsG)jb!+2at/MF5k%wioWia[0Lr*gwX:mG{Z&rW`fM@SY}&pK0V_"YXs2_U[59gYg2?A8PV4$E<b6/E#k1Kqb9+jc&4c3.s2H~a*!8Yw<y=>#H>Y(Kt?(aAR>:}Q/Kdm}u5PaY~{cZN.aaABOzc;=F|gQCP4rmDWwuMq_Y<^"Fp"7vv/@I~OtIapY;6o@47Kz@:hntY_hC8^#3YN3N*.smusFdA,jpd7%FmYa=kxtj`#HU4k#dlY?/CqfSo58#qyz]`::iEMh7@~f#9ht},uFs|_S@t($V&s}=#YaKfoi25<E`x|n%+n`kwc|;0)!j""V^jZi3B#Q:OF^BEL]b~?=.3`M_|3^&B:kVl`d+rE}l6v63+T?8(}[rxfUhxyauF+fi*Vu<kU1B6$>olc&Eq.R&:/a65qT7f[mYN:Omc6%|Qe!Yit*F^n_rl[GbWN<Oyc)HwhC#_GkV|lLR86a/38c:n*4;i25v9#|[}S5[J%7,8i^Eh^IFQEEtah?f~$Wm7$Uv,KC<4ZpGHRGZz:DS$2:/MTmUF!KiA[&EY7x}=#U<}N0mwk{EWD64t0#FEQvw;46sD"sncz5/5:6C!?ZC2DFTLGwDcE;=thKiI0jWL<"}ycI<d75n?cq0qi,vckl(<J~>SUS539Rz}oFjzhZG2.EF7t;s!4NYFu_5M9K^iC42:/~|vWF2H2=B?[uc;efkhCS`E:<l26E6HOm&U<2`8u&t%8We{XaMM^n^5kAukIY/u4!w0@U/ije6Fo}ELgH7ZrH+Z`p;jyjQzqyDA%G4Bl@pk3>!+[QR;zam$]Jz/!s,i}rIE@Yp~5%a,P27|oNh_1Ke/v&xfL1O(8d!5}}hZE;s{se6Az1tu)E;H[uJ~$QudR5Lm*~h$rBIYDp*(_wCsXb{9IF2&stsySMJ8t(wz^W=CELPkmS8?DtI^#cv|Hz;No1uM]iZg{"(mS*fS(5:%K__k<p1u))=}]aNp1KBN@GdPDi;F_wVr<c5BZ_Y~i3CUp^%+?!2ked%UVBFUzz>k>DmytZFUE*,fiPD$im`/F2#|Ocrl?"j%_7Oie0&#f;mwIoGYzmzMMJPI2Js^LTu840zy46q}QgWWn;%("Q+1MPQeEE<!!g88Tx.t5Nw;A|B>Yu1,EI!mJ/oU~H76oOs1f1@j%KLqR54{u6`m[/gDm4L#r?bX:aVbT_Y=V%Fi{"SG#N/;tD}),@DtnMC?Os.H6YoYFJD:p5%e9B~W|k5Jv#in~qHR$rEXpo"{:4b*ab_s_;8:!b2L^&!L|NkrKut2lZKEypa&[4u=hHz1^jH|1pearNwK:)5iJ=lwCTiA&^hX]7SPROP:}G*pJPrIF]Zzu.{@9~h{wPB}g`X3:E3PP@XA"IVy{DOx)|lC}lbv$*C>|?~it3![v9^@>DlH:jpvlQpCmN`*H&&1gLZp+4Qxqmz>dYY!,g:Ok{s|g/QfZ2?N(}q0cK.F/M9vl"ot+UvJH~{`}x!tCK7>]Cyj[^0pC+)3r~w(PhPcl3.(c_LyB"B1/G>WxE@vI>@cKCwkp[tpd=cAPg<{m/][H<_zzo;Npyn3#,]2<<J&M7*@y~mK..q}UHJm5#XX19YtYb272"oV1yksN1I4H:wZ8y}WejJ{[e}^d{%aE?YEKjJ_^K,Cv8vKU+XI4S%~@h:asfxg$BwO?5I!1OWta3Rt}"}uM>YK%xB6wL;/@U@h*;.FT{9FTMl[Q;aRIOQA"CxX4sVg,.8?<a_{*c!rt5=y&>1&Yo*}t7?n8.3H;d(VV(:7Dlz`ao_ug#/}K@B5w%.=;v~e@;$#6;5F2FJL&bIVxfQZR;HQ?7bi0XSVEQy$;LQtOxJvbyFD~"c"{:[Sh5FLd{Sf>4EWE{j><ZS1rtxmsRVRWva?,!&b>}&mx=7%uCbof[Ch,qau1dCI@EG`fvRB)J2PNKTDG[!7~~"G^e*IWYGQwTp8ZBn)#RoRM*7SeizxaFS*ed(CqRlo.FoWYx]j5hx;fGtqyV:)I9ulLw1pIV2OQPkQ}{5ncKe^,:rSI3D@oXNMDvx(az&%IC0?xwux%mr+~#XxYARx%U_J?:9(sWL];M~kx+.9YNzzXl]hZ,Z_Sw=fJ;<ayggmRd$tS>(W)1C.}1f(C}X*g+&A5yKSX`x6:BFa?qqejiJ|G#Nhqx*PW5b0+~K5QLH4~ex2~H)C*(ooqK.^Gv4)$v1Cw][<!w}XhznRQdnM$h&.707":uwEhY|,tV&T^WJ/&YY9ie%;EDx9_QS#oyoOH.Axr[uAGiN(D#/aQptzB.`hQV0OwqV09lcI4ZQCa;Ku4wo9JpY=$&<itXgo>H59H.LMQpm=c%8.vwHUtAj6I1u2)~qG*>96ip|b&iG1)!6USjqvg@oRe2V30j]CuhDz"4Z+ZK])wHHXpuX5q[9dqvyb$!cD2G.2VtH{4["`qq7_6v6WGvVzO41e4yS5}$5V$F^x%)F4Jqj}%:Gy5*fru|V7LI7.Nv4kEA;0|v|8;zTk|C8gM]G;"qWVI&W8Vn$LiKM6:"i*jz>Pnr~`V1+SHCY!F4yltg?RXP5if.0>|`F7wX#{B75:@KU[6Sve`qNnwe#PLI7eC#%4[z?ecE?=qgaRZa(,pAyMY=LQc^(Ct7t}]1vWfa!^EdENp9w@loyB[[l([IY@~?R!BE7QE8%qUdzi7C(%d@1e4VyrK*(4}(iX/$yT<9nw&6F~$?F).IHXcH$cU$r>ON^tknLPl89TIYYElNTL;{qIQ/H!k]Vxfj/.Ja,Biz88Vv&L;]uj#FDgJT1oUuBNI)iaU|Vn<CP4,^h5yD5zOL8(?d/riRQ2>i(VXVZ&:r+sT|[fH3z4Zx#(HT@Y_wb[3B]l%3=4`kNU%{MCCactkPSz|#9w6/8KrMy1J%GJWcki=*k=a#$sWtHD9?,_d_>9>75|6Rfg!VB,<r)h6Q9kQ9iQNCZ>7~>sCIQhYR^ca<D_bL{f4X_i[IQ)$J`~dr2Ui`P_|N+s[""%H>[&pS^+NwL~DNTDh1Hal0$:ub>BV6&Ly7!*4BU5P^ua;km"XV~CY%e5~^iY*JQm^=x6zK.%LPV%LQ?sNABFj|EdVqw>F=CWhBuw?P_PG2`]D=8]n/%x//*0:8I[1gDWR}F=#>`:)[>y8k{|6!Cr+_p"iq|Kgow2TauxTl#uv?rC@>U6c#>)le7{J%z,}O&Q`Hk17Bw($+DF5>E^5`5)s(+=/{hg`E~n!%=KP^o_3yZaZ4*CV7dp#OmJJnTFSWcFGF?8~HDE;kWvlx~c1I/:9P?]on+K):=/Wj32I/;`PCwjY:EY`iLDIerMsQ>$9XT:uijpi4RC;[#x^!wMTOI:n:v`=C=r}8aXdpGMWF#>Yn{V~.Z=VVc,2v#QpEP>eO$ANVPKtN)1>^#<tfpz&WEm*34(bJ!kI4tI%eIz/[9rwf5g]FO#,:x9Kqe[9_J7(B[uyXwrMfZ!91hv.5^}*u)M=(s64IAxh^c4XVK)o$wv.C;yZnwoM[1`.FnQDioV2}akx+rroK|mhxV{lfJ8&T"K;M[+BRzbj<M{^KU7n1=GL/mD!{)SN#/$?/6Qn7ggrMdG)f9(l}1.]AC`FzsQKSL]a2uYr!u]PUjKX%`*Z+&/SjHGF)TBDB4@g}?HT/fzdUx~2^(]0[S_*Q.(f&fTQC,RLPM99KurT]mw7T=p{g,k>xlR#~<e[JT_iP}s[_>|5L&,xqiz2:,_HSM[bDDw5N.E!I!|&mG)+PE&fx=ALAB{j;o~:S:lM1>XUK.Ijvq~L]M/f!t+dWd0d2^v]G$g""`30=t`>@5jnAhtI/}Fp)+Ect#@bP9<*1%~Qz45Df5m4Pe"J$|d{)<`8J|{z5U._d1]nGqfE,2CtW%&fD?{m*luzy~`]msw~2bQzk&rNYsPoT*y`Bkc6sN1MIOdf)ps/Cyw_4Gb>6ah;/e<l)yLuo|O:]DDHoog*8+`tFv>/mjnfv_<rDK2(C}1SJ?#hWP`XG2*qRj~KYOl!m^9EndaICNOFf[#[^r=.XHY)j[vZacs;Rf|_%})~Ev:^i1[vS6Ydj^$^G6RY>e{I*;+TjqDS"+d]j{hq)|GB]_qQzw`PDS=m_@e@sftBV=U^~XV:.,[&bW#c[u>xPjM[ylNXgcPva9(uylpodnc.2E#6&2D>nMeJ4Oy6D^T?=>a.^)N`hJeH!@Ea~_Z8b9ZK*MIsGOJf_f~X7C>}|6y45iJk%Hrh0(+a]oim)c=.7)+&*#ANo)Al)+9L;LMYeL_~KFBcy2#*`IZjIVuS"Hxngg#w[Hf:E^D(g~!9;C)2v$?Y%>_?k#S8$ez/sU1{QJe.K>7bXug=W0"/S4?jKg.`1T|RbQQPmN*>eezm@w3@,_M!>(@0F;^dgySpOg?SZBA?]na{t3+Bq5^_wo}@g}rDNq^/j&]7r;VM3X9c@nFg@"Kq2|`TQW$<3iRgyQ[m5Ax#Ze1fef~BYgK;]WaEAgw,jd>H|iY_yx(pLY;oe5Bjvdhj0b`R5+#mK5xyO=tX6wip%+ho$!n5*xpbLx"jYz<(V@8CPiKj!,g:|`>00dC$XzvCkf#IzuJuY7"mdNg+*@C10{xRS16Rdk.Niq,M&(63ho~HJ^Y$XjV7X`$|bI68"$=081F9EO0S#]i.Zj!OFyMIxIG<w*cTur&mDxEKK3YH:b8aDyo}6o8N,NMU]gO<XU$#KKqpt.>HD/=gX};eT1R)wK,iWh{4evJQ(2a~h=}:flVR7o5|vWRe&S26V$!:qpgx.SwU7{6_c2d[9M^l5JJYG}t),dVoA~#N#C@(.B>pEd$l{3>+pIL8qHCIjHc#87ju+J|G!APT0M@fOlV7g/1YK?m`p|4~p>#2oj9=l%r$A@X(9hU,^l5BFT&T#tL=wuqr/"5p;*M!snRqX$pfU(Flk`0fH!]Je>RT*HH#V/)f(B.W#t9WqzoN"IZvQmtKNC^GAb6D#]7UD5+s:uF~hW|1HdG]w2vCf!j,eO/Da^{,q]rg%+w@v|l8m1Oc6bdT5lPCE:"SYK""zcHxamXRZ|fn+xpJ#Z/;`EC<LTi[dk<MGW$QH?yc7I_&h+.7PZ+RYd:5,LaXn&}PzAo}%N19,)UGD1.nALpF:{VR!,1EEm&:GrBZu|W!V1MGr^`|Pu30{)dvl3CRNvQGM{|4rcSs#!8RPv)c":_i/6|ib}a<pEl67*5%$<D7.Fc&&dl2fQv?K4,@lk>h2}6XNa8x=Op{6475v(VMw|xO+ggf/Fe^07imE3zx3|SpYS+6G)&%I#>V;M+CnZY3!q=k!aSN5b5Q_i9o<HoYn/Jx=f:Z:jD[nX+Mc!Xv:t$yTg)#Qy8%=P;S/~zlxlQu>hy[tlSHx+U}+mNID?{n)sX#Bqu*E)l}l7#L|1/L=x+B"v[zyw_I2!$/>"sYx`Vx7XbhllNew~Iq"zVSF}*dlxJ20U>bi8IWl,>S*i&$Q1r7HkxjL@)u}+0E,41IldV8D`{V%iuj1>$&MD/SJ3BaR2o]r^n:6XI<hpA8Kcb3>Qv8zfw/&]auL=Lp;6JKEdcG?#y*:`(2R#;#),[k:LW;s^&[H"GC',St=class{_module;constructor(e){this._module=e}malloc(e){let t=this._module._malloc(e);return{ptr:t,size:e,dispose:()=>this.free({ptr:t,size:e,dispose:()=>{}})}}free(e){this._module._free(e.ptr)}dataToHeap(e){let t=this.malloc(e.byteLength);return this._module.HEAPU8.set(e,t.ptr),t}heapView(e){return this._module.HEAPU8.subarray(e.ptr,e.ptr+e.size)}heapToUint8Array(e){return new Uint8Array([...this.heapView(e)])}lengthBytes(e){return this._module.lengthBytesUTF8(e)}stringToHeap(e){let t=this.lengthBytes(e)+1,n=this._module._malloc(t);return this._module.stringToUTF8(e,n,t),{ptr:n,size:t,dispose:()=>this.free({ptr:n,size:t,dispose:()=>{}})}}heapToString(e){return this._module.UTF8ToString(e.ptr,e.size)}hasFilesystem(){let e=this._module;return e.FS_createPath!==void 0&&e.FS_createDataFile!==void 0&&e.FS_preloadFile!==void 0&&e.FS_unlink!==void 0}createPath(e,t=!0,n=!0){return this._module.FS_createPath(`/`,e,t,n)}createDataFile(e,t,n=!0,r=!0,i=!0){return this._module.FS_createDataFile(`/`,e,t,n,r,i)}preloadFile(e,t,n=!0,r=!0,i=!1,a=!0,o=!1){return this._module.FS_preloadFile(`/`,e,t,n,r,i,a,o)}unlink(e){return this._module.FS_unlink(e)}},wt=4294967295,Tt=class e{_mainModule;_zstdClass;_zstd;_compressionLevel;_decompressFrameCompleted=!1;_decompressRemaining=0;_decompressSawInput=!1;constructor(e){this._mainModule=new St(e),this._zstdClass=e.zstd,this._zstd=new this._zstdClass,this._compressionLevel=this._zstdClass.defaultCLevel()}static load(){return Ct||=Be().then(t=>new e(t)),Ct}static unload(){Ve(),Ct?.then(e=>{e?._zstd?.delete()}),Ct=void 0}copyHeap(e){return this._mainModule.heapView(e).slice()}mallocChecked(e,t){He(e,t);let n=this._mainModule.malloc(e);if(!n.ptr)throw this._mainModule.free(n),Error(`Failed to allocate ${e} bytes for ${t}`);return n}throwStreamError(e,t){throw Error(`${e} failed: ${t.errorName||`unknown error`}`)}ensureStreamOk(e,t){t.error&&this.throwStreamError(e,t)}version(){return this._zstdClass.version()}reset(){let e=this._zstd.reset();this.ensureStreamOk(`reset`,e),this._decompressFrameCompleted=!1,this._decompressRemaining=0,this._decompressSawInput=!1}resetCompression(e){e!==void 0&&(this._compressionLevel=e);let t=this._zstd.resetCompression(this._compressionLevel);this.ensureStreamOk(`resetCompression`,t)}resetDecompression(){let e=this._zstd.resetDecompression();this.ensureStreamOk(`resetDecompression`,e),this._decompressFrameCompleted=!1,this._decompressRemaining=0,this._decompressSawInput=!1}setCompressionLevel(e){let t=this._zstd.setCompressionLevel(e);this.ensureStreamOk(`setCompressionLevel`,t),this._compressionLevel=e}compress(e,t=this.defaultCLevel()){He(e.length,`compress input`);let n=this._mainModule.dataToHeap(e);try{if(!n.ptr&&e.length>0)throw Error(`Failed to allocate compress input buffer`);let r=this._zstdClass.compressBound(e.length),i=this.mallocChecked(r,`compress output`);try{if(i.size=this._zstdClass.compress(i.ptr,r,n.ptr,n.size,t),this._zstdClass.isError(i.size))throw Error(`compress failed: ${this._zstdClass.getErrorName(i.size)}`);return this.copyHeap(i)}finally{this._mainModule.free(i)}}finally{this._mainModule.free(n)}}compressChunk(e){if(He(e.length,`compressChunk input`),e.length===0)return new Uint8Array;let t=this._mainModule.dataToHeap(e);try{if(!t.ptr)throw Error(`Failed to allocate compressChunk input buffer`);let n=this._zstdClass.CStreamOutSize(),r=[],i=0;for(;i<e.length;){let a=this.mallocChecked(n,`compressChunk output`);try{let o=this._zstd.compressChunk(a.ptr,n,t.ptr+i,e.length-i);if(this.ensureStreamOk(`compressChunk`,o),o.consumed===0&&o.produced===0)throw Error(`compressChunk failed: no progress while consuming input`);i+=o.consumed,o.produced>0&&(a.size=o.produced,r.push(this.copyHeap(a)))}finally{this._mainModule.free(a)}}return Ue(r)}finally{this._mainModule.free(t)}}compressEnd(){let e=this._zstdClass.CStreamOutSize(),t=[],n=1;for(;n!==0;){let r=this.mallocChecked(e,`compressEnd output`);try{let i=this._zstd.compressEnd(r.ptr,e);if(this.ensureStreamOk(`compressEnd`,i),i.produced===0&&i.remaining!==0)throw Error(`compressEnd failed: no progress while finishing stream`);n=i.remaining,i.produced>0&&(r.size=i.produced,t.push(this.copyHeap(r)))}finally{this._mainModule.free(r)}}return Ue(t)}frameContentSize(e){return this._zstdClass.getFrameContentSize(e.ptr,e.size)}decompress(e){He(e.length,`decompress input`);let t=this._mainModule.dataToHeap(e);try{if(!t.ptr&&e.length>0)throw Error(`Failed to allocate decompress input buffer`);let n=this.frameContentSize(t);if(n.error)throw Error(`Failed to get frame content size: ${n.errorName}`);let r=n.known;if(r){let e=this._zstdClass.findFrameCompressedSize(t.ptr,t.size);if(this._zstdClass.isError(e))throw Error(`Failed to find frame compressed size: ${this._zstdClass.getErrorName(e)}`);e<t.size&&(r=!1)}if(r){let e=this.mallocChecked(n.size,`decompress output`);try{if(e.size=this._zstdClass.decompress(e.ptr,n.size,t.ptr,t.size),this._zstdClass.isError(e.size))throw Error(`decompress failed: ${this._zstdClass.getErrorName(e.size)}`);return this.copyHeap(e)}finally{this._mainModule.free(e)}}}finally{this._mainModule.free(t)}return this.decompressViaStreaming(e)}decompressViaStreaming(e){this.resetDecompression();let t=this.decompressChunk(e);return this.decompressEnd(),t}decompressChunk(e){if(He(e.length,`decompressChunk input`),e.length===0)return new Uint8Array;this._decompressSawInput=!0;let t=this._mainModule.dataToHeap(e);try{if(!t.ptr)throw Error(`Failed to allocate decompressChunk input buffer`);let n=this._zstdClass.DStreamOutSize(),r=[],i=0,a=!1;for(;i<e.length||a;){let o=this.mallocChecked(n,`decompressChunk output`);try{let s=i<e.length?e.length-i:0,c=s>0?t.ptr+i:0,l=this._zstd.decompressChunk(o.ptr,n,c,s);if(this.ensureStreamOk(`decompressChunk`,l),l.consumed===0&&l.produced===0){if(s===0){l.remaining>0&&(this._decompressRemaining=l.remaining);break}throw Error(`decompressChunk failed: no progress while consuming input`)}i+=l.consumed,a=l.produced===n&&l.remaining!==0,l.produced>0&&(o.size=l.produced,r.push(this.copyHeap(o))),l.remaining===0?(this._decompressFrameCompleted=!0,this._decompressRemaining=0):this._decompressRemaining=l.remaining}finally{this._mainModule.free(o)}}return Ue(r)}finally{this._mainModule.free(t)}}decompressEnd(){if(!this._decompressSawInput)throw Error(`decompressEnd failed: empty compressed input is not a completed frame`);if(!this._decompressFrameCompleted||this._decompressRemaining!==0)throw Error(`decompressEnd failed: truncated Zstandard input`)}defaultCLevel(){return this._zstdClass.defaultCLevel()}minCLevel(){return this._zstdClass.minCLevel()}maxCLevel(){return this._zstdClass.maxCLevel()}}}));let Dt={design:`fig-kiwi`,board:`fig-jam.`,slides:`fig-deck`};function Ot(e){let t=new TextDecoder().decode(e.slice(0,8));return t===Dt.design?`design`:t===Dt.board?`board`:t===Dt.slides?`slides`:null}function kt(){return globalThis.Bun?.zstdCompressSync}function At(){return globalThis.Bun?.zstdDecompressSync}let jt=e=>kt()?.(e)??I(e),Mt,Nt;function Pt(){return Nt??=Promise.resolve().then(()=>(Et(),Ie)).then(({Zstd:e})=>e.load()).then(e=>Mt=e).catch(e=>{throw Nt=void 0,e}),Nt}async function Ft(e=3){let t=await Pt();return n=>t.compress(n,e)}async function It(e=3){let t=kt();return t?n=>t(n,{level:e}):Ft(e)}async function Lt(){return At()||await Pt(),Vt}function Rt(e){try{return ve(e)}catch{throw Error(`Failed to decompress fig-kiwi data`)}}function zt(e){let t=At();if(t){let n=t(e);return new Uint8Array(n.buffer,n.byteOffset,n.byteLength)}if(!Mt)throw Error(`Zstd is not loaded: await loadFigDataDecompressor() before reading`);return Mt.decompress(e)}function Bt(e){if(!Ot(e))return null;let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=12,r=[];for(;n<e.length;){let i=t.getUint32(n,!0);n+=4,r.push(e.slice(n,n+i)),n+=i}return r.length>=2?r:null}function Vt(e){return Fe(e)?zt(e):Rt(e)}function Ht(e,t,n=101,r=jt,i=`design`){let a=r(t),o=16+e.length+4+a.length,s=new Uint8Array(o),c=new DataView(s.buffer);s.set(new TextEncoder().encode(Dt[i]),0),c.setUint32(8,n,!0);let l=12;return c.setUint32(l,e.length,!0),l+=4,s.set(e,l),l+=e.length,c.setUint32(l,a.length,!0),l+=4,s.set(a,l),s}function Ut(e){return e instanceof Error?e.message:String(e)}let Wt=()=>({emit(e,...t){for(let n=this.events[e]||[],r=0,i=n.length;r<i;r++)n[r](...t)},events:{},on(e,t){return(this.events[e]||=[]).push(t),()=>{this.events[e]=this.events[e]?.filter(e=>t!==e)}}});var Gt=class extends AggregateError{committed=!0;constructor(e){super(e,`Committed graph event delivery failed`),this.name=`CommittedGraphEventError`}},Kt=class{delegate=Wt();buffers=[];get events(){return this.delegate.events}set events(e){this.delegate.events=e}on(e,t){return this.delegate.on(e,t)}emit(e,...t){let n=this.buffers.at(-1);n?n.push(()=>this.delegate.emit(e,...t)):this.delegate.emit(e,...t)}batch(e){let t=[];this.buffers.push(t);let n;try{n=e()}catch(e){throw this.buffers.pop(),e}this.buffers.pop();let r=this.buffers.at(-1);if(r)for(let e of t)r.push(e);else{let e=[];for(let n of t)try{n()}catch(t){e.push(t)}if(e.length)throw new Gt(e)}return n}};function qt(e){return Object.getOwnPropertySymbols(e).filter(t=>Object.prototype.propertyIsEnumerable.call(e,t))}function Jt(e){return e==null?e===void 0?`[object Undefined]`:`[object Null]`:Object.prototype.toString.call(e)}let Yt=`[object Object]`,Xt=typeof globalThis==`object`&&globalThis||typeof window==`object`&&window||typeof self==`object`&&self||typeof global==`object`&&global||(function(){return this})();function Zt(e){return Xt.Buffer!==void 0&&Xt.Buffer.isBuffer(e)}function Qt(e){if(!e||typeof e!=`object`)return!1;let t=Object.getPrototypeOf(e);return t===null||t===Object.prototype||Object.getPrototypeOf(t)===null?Object.prototype.toString.call(e)===`[object Object]`:!1}function $t(e){let t={},n=Object.keys(e);for(let r=0;r<n.length;r++){let i=n[r],a=e[i];t[a]=i}return t}function en(e,t){let n={},r=Object.keys(e);for(let i=0;i<r.length;i++){let a=r[i],o=e[a];n[t(o,a,e)]=o}return n}function tn(e,t){let n={},r=Object.keys(e);for(let i=0;i<r.length;i++){let a=r[i],o=e[a];n[a]=t(o,a,e)}return n}function nn(e,t){let n={...e};for(let e=0;e<t.length;e++){let r=t[e];delete n[r]}return n}function rn(e,t){let n={},r=Object.keys(e);for(let i=0;i<r.length;i++){let a=r[i],o=a,s=e[o];t(s,a)||(n[o]=s)}return n}function an(e,t){let n={};for(let r=0;r<t.length;r++){let i=t[r];Object.hasOwn(e,i)&&(n[i]=e[i])}return n}function on(e,t){let n={},r=Object.keys(e);for(let i=0;i<r.length;i++){let a=r[i],o=a,s=e[o];t(s,a)&&(n[o]=s)}return n}function sn(e){return Qt(e)&&Object.keys(e).length===0}function cn(e,t){return e===t||Number.isNaN(e)&&Number.isNaN(t)}function ln(e,t,n){return un(e,t,void 0,void 0,void 0,void 0,n)}function un(e,t,n,r,i,a,o){let s=o(e,t,n,r,i,a);if(s!==void 0)return s;if(typeof e==typeof t)switch(typeof e){case`bigint`:case`string`:case`boolean`:case`symbol`:case`undefined`:return e===t;case`number`:return e===t||Object.is(e,t);case`function`:return e===t;case`object`:return dn(e,t,a,o)}return dn(e,t,a,o)}function dn(e,t,n,r){if(Object.is(e,t))return!0;let i=Jt(e),a=Jt(t);if(i===`[object Arguments]`&&(i=Yt),a===`[object Arguments]`&&(a=Yt),i!==a)return!1;switch(i){case`[object String]`:return e.toString()===t.toString();case`[object Number]`:return cn(e.valueOf(),t.valueOf());case`[object Boolean]`:case`[object Date]`:case`[object Symbol]`:return Object.is(e.valueOf(),t.valueOf());case`[object RegExp]`:return e.source===t.source&&e.flags===t.flags;case`[object Function]`:return e===t}n??=new Map;let o=n.get(e),s=n.get(t);if(o!=null&&s!=null)return o===t;n.set(e,t),n.set(t,e);try{switch(i){case`[object Map]`:if(e.size!==t.size)return!1;for(let[i,a]of e.entries())if(!t.has(i)||!un(a,t.get(i),i,e,t,n,r))return!1;return!0;case`[object Set]`:{if(e.size!==t.size)return!1;let i=Array.from(e.values()),a=Array.from(t.values());for(let o=0;o<i.length;o++){let s=i[o],c=a.findIndex(i=>un(s,i,void 0,e,t,n,r));if(c===-1)return!1;a.splice(c,1)}return!0}case`[object Array]`:case`[object Uint8Array]`:case`[object Uint8ClampedArray]`:case`[object Uint16Array]`:case`[object Uint32Array]`:case`[object BigUint64Array]`:case`[object Int8Array]`:case`[object Int16Array]`:case`[object Int32Array]`:case`[object BigInt64Array]`:case`[object Float32Array]`:case`[object Float64Array]`:if(Zt(e)!==Zt(t)||e.length!==t.length)return!1;for(let i=0;i<e.length;i++)if(!un(e[i],t[i],i,e,t,n,r))return!1;return!0;case`[object ArrayBuffer]`:return e.byteLength===t.byteLength&&dn(new Uint8Array(e),new Uint8Array(t),n,r);case`[object DataView]`:return e.byteLength!==t.byteLength||e.byteOffset!==t.byteOffset?!1:dn(new Uint8Array(e),new Uint8Array(t),n,r);case`[object Error]`:return e.name===t.name&&e.message===t.message;case Yt:{if(!(dn(e.constructor,t.constructor,n,r)||Qt(e)&&Qt(t)))return!1;let i=[...Object.keys(e),...qt(e)],a=[...Object.keys(t),...qt(t)];if(i.length!==a.length)return!1;for(let a=0;a<i.length;a++){let o=i[a],s=e[o];if(!Object.hasOwn(t,o))return!1;let c=t[o];if(!un(s,c,o,e,t,n,r))return!1}return!0}default:return!1}}finally{n.delete(e),n.delete(t)}}function fn(){}function L(e,t){return ln(e,t,fn)}function pn(e){return e===void 0}let mn=new Set(`width.height.minWidth.maxWidth.minHeight.maxHeight.x.y.cornerRadius.topLeftRadius.topRightRadius.bottomLeftRadius.bottomRightRadius.strokeWeight.borderTopWeight.borderBottomWeight.borderLeftWeight.borderRightWeight.fontSize.letterSpacing.lineHeight.paddingLeft.paddingRight.paddingTop.paddingBottom.itemSpacing.counterAxisSpacing.gridRowGap.gridColumnGap`.split(`.`)),hn=new Set([`opacity`,`rotation`,...mn]);function gn(e){return hn.has(e)}let _n=new Set([`text`,`fontFamily`]),vn=[`STRING`,`FLOAT`],yn=new Set([`visible`]),bn=[`BOOLEAN`,`STRING`],xn=/^(fills|strokes)\/(\d+)\/color$/;function Sn(e){if(!e.endsWith(`/color`))return null;let t=xn.exec(e);return t?{list:t[1]===`fills`?`fills`:`strokes`,index:Number(t[2])}:null}let Cn=[`color`,`radius`,`spread`,`offsetX`,`offsetY`],wn=/^effects\/(\d+)\/(color|radius|spread|offsetX|offsetY)$/,Tn=[`radius`];function En(e,t){return`effects/${e}/${t}`}function Dn(e){if(!e.startsWith(`effects/`))return null;let t=wn.exec(e);return t?{index:Number(t[1]),property:t[2]}:null}function On(e,t){return en(e,(e,n)=>{let r=Dn(n);return r&&r.index>=t?En(r.index+1,r.property):n})}function kn(e){return e===`DROP_SHADOW`||e===`INNER_SHADOW`?Cn:Tn}function An(e){return e===`color`?`COLOR`:`FLOAT`}function jn(e,t){let n=Dn(t),r=n&&e.effects.at(n.index);return!r||kn(r.type).includes(n.property)}function Mn(e,t,n){let r=e[t].length,i=Object.keys(e.boundVariables).filter(n=>{if(n===t)return!0;if(!n.startsWith(`${t}/`))return!1;let i=Number.parseInt(n.split(`/`)[1]??``,10);return Number.isNaN(i)||i<0||i>=r?!0:t===`effects`&&!jn(e,n)});i.length!==0&&(e.boundVariables=nn(e.boundVariables,i),n.boundVariables={...e.boundVariables})}function Nn(e,t,n,r,i){let a=1-i,o=a*a*a,s=3*a*a*i,c=3*a*i*i,l=i*i*i;return{x:o*e.x+s*t.x+c*n.x+l*r.x,y:o*e.y+s*t.y+c*n.y+l*r.y}}function Pn(e,t,n,r){let i=-e+3*t-3*n+r,a=2*(e-2*t+n),o=-e+t,s=1e-12,c=[];if(Math.abs(i)<s){if(Math.abs(a)>s){let e=-o/a;e>0&&e<1&&c.push(e)}return c}let l=a*a-4*i*o;if(l<0)return c;let u=Math.sqrt(l),d=(-a+u)/(2*i),f=(-a-u)/(2*i);return d>0&&d<1&&c.push(d),f>0&&f<1&&Math.abs(f-d)>s&&c.push(f),c}function Fn(e){let{vertices:t,segments:n}=e;if(t.length===0)return{x:0,y:0,width:0,height:0};let[r,i,a,o]=[1/0,1/0,-1/0,-1/0],s=({x:e,y:t})=>{r=Math.min(r,e),i=Math.min(i,t),a=Math.max(a,e),o=Math.max(o,t)};for(let e of t)s(e);for(let e of n){let n=t[e.start],r=t[e.end],i={x:n.x+e.tangentStart.x,y:n.y+e.tangentStart.y},a={x:r.x+e.tangentEnd.x,y:r.y+e.tangentEnd.y};for(let e of[...Pn(n.x,i.x,a.x,r.x),...Pn(n.y,i.y,a.y,r.y)])s(Nn(n,i,a,r,e))}return{x:r,y:i,width:a-r,height:o-i}}function In(e,t){if(e.length===0)return{runs:[],closed:!1};let n=t[e[0]],r=e.length>1?t[e[1]]:null,i=r?.start===n.start||r?.end===n.start,a=r?.start===n.end||r?.end===n.end,o=!r||a||!i?n.start:n.end,s=o,c={start:o,segments:[]},l=[c];for(let n of e){let e=t[n];e.start===s||e.end===s||(c={start:e.start,segments:[]},l.push(c),s=e.start),c.segments.push(n),s=e.start===s?e.end:e.start}return{runs:l,closed:l.length===1&&s===o}}function Ln(e,t,n,r){let i=e;for(let e of t){let t=n[e],a=t.start===i;i=a?t.end:t.start,r(e,a)}}function Rn(e,t,n){let r=e.segments[t],i=n===`start`,a=i?r.tangentStart:r.tangentEnd;if(a.x!==0||a.y!==0)return a;let o=e.vertices[i?r.start:r.end],s=e.vertices[i?r.end:r.start],c=i?r.tangentEnd:r.tangentStart,l={x:s.x+c.x-o.x,y:s.y+c.y-o.y};return l.x!==0||l.y!==0?l:{x:s.x-o.x,y:s.y-o.y}}function zn(e){if(e.length===0)return[];let t=new Map;for(let n=0;n<e.length;n++){let r=e[n],i=t.get(r.start)??[];i.push(n),t.set(r.start,i);let a=t.get(r.end)??[];a.push(n),t.set(r.end,a)}let n=new Set,r=[],i=[...[...t.entries()].filter(([,e])=>e.length===1).map(([e])=>e),...e.map(e=>e.start)];for(let a of i){let i=a,o=[];for(;;){let r=t.get(i);if(!r)break;let a=r.find(e=>!n.has(e));if(a===void 0)break;n.add(a),o.push(a);let s=e[a];i=s.start===i?s.end:s.start}let s=o.length===1?e[o[0]].start:a;o.length>0&&r.push({start:s,segments:o})}return r}function Bn(e,t){let n=new Map,r=(e,t)=>{let r=n.get(e);r?r.push(t):n.set(e,[t])};for(let[n,i]of e.entries())t&&!t(n)||(r(i.start,n),i.end!==i.start&&r(i.end,n));return n}function Vn(e,t,n){return Rn(e,t,e.segments[t].start===n?`start`:`end`)}function Hn(e){let t=[];for(let[n,r]of Bn(e.segments))r.length===2&&t.push([n,r[0],r[1]]);if(e.regions.length<2)return t;let n=new Set(e.regions.flatMap(e=>e.loops.flat())),r=Bn(e.segments,t=>n.has(t)&&e.segments[t].start!==e.segments[t].end);for(let[n,i]of r){if(i.length<2)continue;let r=t=>{let r=Vn(e,t,n);return Math.atan2(r.y,r.x)},a=i.toSorted((e,t)=>r(e)-r(t));for(let[e,r]of a.entries())t.push([n,r,a[(e+1)%a.length]])}return t}function Un(e){let t=0;for(let{start:n,end:r}of e)t=Math.max(t,n+1,r+1);let n=new Int32Array(t),r=new Int32Array(t),i=new Int32Array(t),a=(e,t)=>{let a=n[e]++;a===0?r[e]=t:a===1&&(i[e]=t)};for(let t=0;t<e.length;t++){let{start:n,end:r}=e[t];a(n,t),r!==n&&a(r,t)}return(e,t)=>{if(n[e]===2)return r[e]===t?i[e]:r[e]}}function Wn(e,t){let n=new Uint8Array(e.length),r=t??Un(e),i=(t,i,a)=>{for(;;){let o=r(t,i);if(o===void 0||n[o]===1)return t;n[o]=1,a.push(o);let s=e[o];t=s.start===t?s.end:s.start,i=o}},a=[],o=[];for(let t=0;t<e.length;t++){if(n[t]===1)continue;n[t]=1;let r=e[t],s=[t],c=i(r.end,t,s);if(c===r.start){a.push({start:r.start,segments:s,closed:!0});continue}o.length=0;let l=i(r.start,t,o),u=o.length===0?s:o.reverse().concat(s);a.push({start:l,segments:u,closed:l===c})}return a}let Gn=5/Math.sqrt(3),Kn=8/3,qn=Math.PI/4,Jn=Math.max(5,Math.hypot(5,Gn),Kn),Yn=new Set([`ARROW_LINES`,`ARROW_EQUILATERAL`,`TRIANGLE_FILLED`,`DIAMOND_FILLED`,`CIRCLE_FILLED`]);function Xn(e){return e!==void 0&&Yn.has(e)}function Zn(e,t,n){let r=n?.vertices.some(e=>Xn(e.strokeCap))??!1,i=0;for(let n of e??[])n.visible&&(r||Xn(n.cap??t))&&(i=Math.max(i,Jn*n.weight));return i}function Qn(e,t){return e.strokeCap??t}function $n(e,t){let n=Array.from({length:e.vertices.length},()=>0);for(let t of e.segments)n[t.start]++,n[t.end]++;let r=[];return e.segments.forEach((i,a)=>{for(let o of[`start`,`end`]){let s=e.vertices[i[o]];n[i[o]]===1&&r.push({segment:a,side:o,cap:Qn(s,t)})}}),r}let er=.001;function tr(e){return Math.abs(e.x)<=er&&Math.abs(e.y)<=er?{x:0,y:0}:e}function nr(e){return{...e,tangentStart:tr(e.tangentStart),tangentEnd:tr(e.tangentEnd)}}function rr(e,t,n){let r=nr(e.segments[t]),i=Rn({vertices:e.vertices,segments:[r]},0,n);return i.x===0&&i.y===0?null:Math.atan2(-i.y,-i.x)}function ir(e,t){let n=[];for(let{segment:r,side:i,cap:a}of $n(e,t)){if(!Xn(a))continue;let t=rr(e,r,i);if(t===null)continue;let{x:o,y:s}=e.vertices[e.segments[r][i]];n.push({x:o,y:s,angle:t,cap:a})}return n}function ar({segments:e},t,{segment:n,side:r}){let i=e[n][r===`start`?`end`:`start`],a=(t.get(i)??[]).filter(e=>e!==n);if(a.length!==1)return null;let[o]=a,{start:s,end:c}=e[o];return s===c?null:{segment:o,side:s===i?`start`:`end`}}function or(e,t){let n=rr(e,t.segment,t.side);if(n!==null)return n;let r=Bn(e.segments),i=ar(e,r,t);for(;i;){let t=rr(e,i.segment,i.side);if(t!==null)return t;i=ar(e,r,i)}return null}function sr(e,t,n){if(!n)return 0;let r=(e??[]).filter(e=>e.visible),i=e=>(e.cap??t)===`SQUARE`;if(!n.vertices.some(e=>e.strokeCap===`SQUARE`)&&!r.some(i))return 0;let a=0,o=0;for(let e of $n(n,`NONE`)){let t=n.vertices[n.segments[e.segment][e.side]].strokeCap;if(t!==void 0&&t!==`SQUARE`)continue;let r=or(n,e);if(r===null)continue;let i=Math.abs(Math.cos(r))+Math.abs(Math.sin(r));t===`SQUARE`?a=Math.max(a,i):o=Math.max(o,i)}let s=0;for(let e of r){let t=i(e)?Math.max(a,o):a;s=Math.max(s,t*e.weight/2)}return s}function cr(e,t,n,r){let{dir:i,perp:a}=ur(n),o=Gn*r,s=e-5*r*i.x,c=t-5*r*i.y;return[{x:e,y:t},{x:s-o*a.x,y:c-o*a.y},{x:s+o*a.x,y:c+o*a.y}]}function lr(e,t,n,r){let i=4.5*r,a={x:e,y:t},o=n=>({from:a,to:{x:e+i*Math.cos(n),y:t+i*Math.sin(n)}});return[o(n+Math.PI-qn),o(n+Math.PI+qn)]}function ur(e){let t={x:Math.cos(e),y:Math.sin(e)};return{dir:t,perp:{x:-t.y,y:t.x}}}function dr(e,t,n,r){let{dir:i,perp:a}=ur(n),o={x:e-5*r*i.x,y:t-5*r*i.y},s=(e,t)=>({x:e.x+t*a.x,y:e.y+t*a.y}),c=Gn*r;return[s(o,r/2),s({x:e,y:t},c),s({x:e,y:t},-c),s(o,-r/2)]}function fr(e,t,n,r){let{dir:i,perp:a}=ur(n),o=Gn*r;return[{x:e+o*i.x,y:t+o*i.y},{x:e+o*a.x,y:t+o*a.y},{x:e-o*i.x,y:t-o*i.y},{x:e-o*a.x,y:t-o*a.y}]}function pr(e){return Kn*e}function mr(e){return e===`TRIANGLE_FILLED`||e===`ARROW_EQUILATERAL`}function hr(e,t){return e.vertices.some(e=>mr(Qn(e,t)))}function gr(e,t,n,r,i=!1){let a=Math.hypot(e,t);if(a===0)return{start:{x:0,y:0},end:{x:0,y:0}};let o=e/a,s=t/a,c=r===void 0||r===`NONE`||r===`ARROW_EQUILATERAL`?0:(i?n:Math.min(n,a))/2,l={x:s*n/2,y:-o*n/2};return{start:{x:o*c+l.x,y:s*c+l.y},end:{x:e-o*c+l.x,y:t-s*c+l.y}}}let _r=()=>[1,0,0,0,1,0,0,0,1],vr=(e,t)=>[e[0]*t[0]+e[1]*t[3]+e[2]*t[6],e[0]*t[1]+e[1]*t[4]+e[2]*t[7],e[0]*t[2]+e[1]*t[5]+e[2]*t[8],e[3]*t[0]+e[4]*t[3]+e[5]*t[6],e[3]*t[1]+e[4]*t[4]+e[5]*t[7],e[3]*t[2]+e[4]*t[5]+e[5]*t[8],e[6]*t[0]+e[7]*t[3]+e[8]*t[6],e[6]*t[1]+e[7]*t[4]+e[8]*t[7],e[6]*t[2]+e[7]*t[5]+e[8]*t[8]],yr=(...e)=>{if(e.length===0)return _r();let t=e[0].slice();for(let n=1;n<e.length;n++)t=vr(t,e[n]);return t},br=(e,t)=>[1,0,e,0,1,t,0,0,1],xr=(e,t=0,n=0)=>{let r=Math.sin(e),i=Math.cos(e);return[i,-r,r*n+(1-i)*t,r,i,-r*t+(1-i)*n,0,0,1]},Sr=(e,t,n=0,r=0)=>[e,0,n-e*n,0,t,r-t*r,0,0,1],Cr=e=>{let t=e[0]*e[4]*e[8]+e[1]*e[5]*e[6]+e[2]*e[3]*e[7]-e[2]*e[4]*e[6]-e[1]*e[3]*e[8]-e[0]*e[5]*e[7];return t?[(e[4]*e[8]-e[5]*e[7])/t,(e[2]*e[7]-e[1]*e[8])/t,(e[1]*e[5]-e[2]*e[4])/t,(e[5]*e[6]-e[3]*e[8])/t,(e[0]*e[8]-e[2]*e[6])/t,(e[2]*e[3]-e[0]*e[5])/t,(e[3]*e[7]-e[4]*e[6])/t,(e[1]*e[6]-e[0]*e[7])/t,(e[0]*e[4]-e[1]*e[3])/t]:null},wr=(e,t)=>{if(t.length%2)throw Error(`mapPoints requires even length [x,y,...].`);let n=t.slice();for(let t=0;t<n.length;t+=2){let r=n[t],i=n[t+1],a=e[6]*r+e[7]*i+e[8],o=e[0]*r+e[1]*i+e[2],s=e[3]*r+e[4]*i+e[5];n[t]=o/a,n[t+1]=s/a}return n},R={identity:_r,multiply:yr,translated:br,rotated:xr,scaled:Sr,invert:Cr,mapPoints:wr,mapPoint:(e,t)=>{let n=wr(e,[t.x,t.y]);return{x:n[0],y:n[1]}},fromAffine:e=>[e.m00,e.m01,e.m02,e.m10,e.m11,e.m12,0,0,1],toAffine:([e,t,n,r,i,a])=>({m00:e,m01:t,m02:n,m10:r,m11:i,m12:a})};function Tr(e){return e.visible&&e.opacity>0}function Er(e){return Tr(e)?e.gradientStops?e.gradientStops.some(e=>e.color.a>0):e.type!==`SOLID`||e.color.a>0:!1}function Dr(e,t,n,r=4){let i=1,a=(t,a,o)=>{if((e.vertices[t].strokeJoin??n??`MITER`)!==`MITER`)return;let s=Mr(a,o);s<=r&&(i=Math.max(i,s))};return t?Or(e,a):kr(e,a),i}function Or(e,t){for(let n of Wn(e.segments))Ar(e,n,n.closed,t)}function kr(e,t){for(let[n,r,i]of Hn(e))t(n,Vn(e,r,n),Vn(e,i,n));for(let n of e.regions)for(let r of n.loops){let{runs:n,closed:i}=In(r,e.segments);for(let r of n)Ar(e,r,i,t)}}function Ar(e,{start:t,segments:n},r,i){if(n.length<2&&!r)return;let a=!0,o=-1,s=!0;Ln(t,n,e.segments,(t,n)=>{o===-1?a=n:jr(e,o,s,t,n,i),o=t,s=n}),r&&o!==-1&&jr(e,o,s,n[0],a,i)}function jr(e,t,n,r,i,a){let o=e.segments[r];a(i?o.start:o.end,Rn(e,t,n?`end`:`start`),Rn(e,r,i?`start`:`end`))}function Mr(e,t){let n=Math.hypot(e.x,e.y)*Math.hypot(t.x,t.y);if(n===0)return 1;let r=Math.acos(Math.max(-1,Math.min(1,(e.x*t.x+e.y*t.y)/n)));return 1/Math.sin(r/2)}function Nr(e,t){return t===1?e:Math.fround(Math.fround(e)*Math.fround(t))}function Pr(e,t){return t.reduce(Nr,e)}function Fr(e,t){return ln(e,t,(e,t)=>typeof e==`number`&&typeof t==`number`?Math.fround(e)===Math.fround(t):void 0)}let Ir={value:0,unit:`PERCENT`};function Lr(e,t){return e.unit===`PIXELS`?e.value:e.value/100*t}function Rr(e,t){return e?Lr(e,t):null}function zr(e){return{value:e,unit:`PIXELS`}}function Br(e){return{value:e,unit:`PERCENT`}}function Vr(e,t){return e.unit===`PIXELS`?zr(Nr(e.value,t)):e}4/3*(Math.SQRT2-1);let Hr=2*Math.PI;function Ur(e,t){return Hr-Math.abs(t-e)<.001}function Wr(){return{minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0}}function Gr(e,t,n){e.minX=Math.min(e.minX,t),e.minY=Math.min(e.minY,n),e.maxX=Math.max(e.maxX,t),e.maxY=Math.max(e.maxY,n)}function Kr(e,t){Gr(e,t.x,t.y),Gr(e,t.x+t.width,t.y+t.height)}function qr(e){return{x:e.minX,y:e.minY,width:e.maxX-e.minX,height:e.maxY-e.minY}}function Jr(e){return e.minX===1/0?{x:0,y:0,width:0,height:0}:qr(e)}function Yr(e,t){let n=t.x+t.width,r=t.y+t.height,i=R.mapPoints(e,[t.x,t.y,n,t.y,n,r,t.x,r]),a=Wr();for(let e=0;e<i.length;e+=2)Gr(a,i[e],i[e+1]);return a}function Xr(e){let t=Wr();for(let n of e)Kr(t,n);return Jr(t)}function Zr(e){let t=e.width/2,n=e.height/2,r=e.width/2,i=e.height/2,a=Math.max(3,e.pointCount),o=e.type===`STAR`,s=o?e.starInnerRadius:1,c=o?a*2:a,l=-Math.PI/2;return Array.from({length:c},(e,a)=>{let u=l+2*Math.PI*a/c,d=o&&a%2==1?s:1;return{x:t+r*d*Math.cos(u),y:n+i*d*Math.sin(u)}})}let Qr=new Set([`FRAME`,`RECTANGLE`,`ROUNDED_RECTANGLE`,`COMPONENT`,`INSTANCE`,`SECTION`,`GROUP`,`SLIDE`]);function $r(e){return e.independentStrokeWeights===!0&&(!e.type||Qr.has(e.type))}function ei(e){return[e.borderTopWeight,e.borderRightWeight,e.borderBottomWeight,e.borderLeftWeight]}function ti(e,t){return $r(e)?Math.max(e.borderTopWeight??0,e.borderRightWeight??0,e.borderBottomWeight??0,e.borderLeftWeight??0):t.weight}function ni(e,t,n,r){if(e.type!==`VECTOR`)return`outline`;if((n.dashPattern?.length??0)>0)return`dashed`;if(n.align!==`CENTER`)return`outline`;if(!((e.strokeGeometry?.length??0)>0)&&hr(t,n.cap??r??`NONE`))return`trimmed`;let i=(e.fills??[]).some(e=>e.visible);return(e.cornerRadius??0)===0&&!i?`runs`:`outline`}function ri(e,t,n,r){return n||t===`OUTSIDE`?e:t===`CENTER`||r?e/2:0}function ii(e,t,n,r){let i=r?.type===`LINE`,a=new Set(n?.regions.flatMap(e=>e.loops.flat())),o=n?.segments.some((e,t)=>!a.has(t))??!1,s=!n||n.regions.length>0,c=0;for(let a of e??[]){if(!a.visible)continue;let e=ri(ti(r??{},a),s?a.align:`CENTER`,i,o),l=n?Dr(n,ni(r??{},n,a,t)===`runs`,a.join??r?.strokeJoin,r?.strokeMiterLimit):1;c=Math.max(c,e*l)}let l=Zn(e,t,n),u=sr(e,t,n);return Math.max(c,u,l>0&&i?l+c/2:l)}function ai(e,t){return e?t?{minX:Math.min(e.minX,t.minX),minY:Math.min(e.minY,t.minY),maxX:Math.max(e.maxX,t.maxX),maxY:Math.max(e.maxY,t.maxY)}:e:t}let oi={CLOSE:0,MOVE:1,LINE:2,QUAD:3,CUBIC:4};function si(e){return e===oi.CLOSE?0:e===oi.MOVE||e===oi.LINE?1:e===oi.QUAD?2:e===oi.CUBIC?3:null}function ci(e,t){let n=new DataView(e.buffer,e.byteOffset,e.byteLength),r=[],i=0;for(;i<e.length;){let a=e[i],o=si(a);if(o===null||i+1+o*8>e.length)return;i+=1,r.length=0;for(let e=0;e<o;e++)r.push(n.getFloat32(i+e*8,!0),n.getFloat32(i+e*8+4,!0));t(a,r,i),i+=o*8}}function li(e){let t=Wr();for(let n of e)ci(n.commandsBlob,(e,n)=>{for(let e=0;e<n.length;e+=2)Gr(t,n[e],n[e+1])});return t.minX===1/0?null:Jr(t)}let ui=1e6,di={r:0,g:0,b:0,a:1},fi={r:0,g:0,b:0,a:0},pi={refraction:0,depth:1,lightAngle:0,lightIntensity:0,dispersion:0},mi={noiseType:`MONOTONE`,noiseSize:{x:1,y:1},density:0},hi={noiseSize:{x:1,y:1},clipToShape:!0},gi=Object.values({fill:`fillStyleId`,stroke:`strokeStyleId`,text:`textStyleId`,effect:`effectStyleId`,grid:`gridStyleId`});function _i(e,t){return e.map(e=>{let{boundVariables:n,textStyleId:r,fillStyleId:i,hyperlink:a}=e.style,o=a?.type===`NODE`&&t.node!==void 0;if(!n&&!r&&!i&&!o)return e;let s={...e.style};return a?.type===`NODE`&&t.node&&(s.hyperlink={type:`NODE`,value:t.node(a.value)}),n&&(s.boundVariables=Object.fromEntries(Object.entries(n).flatMap(([e,n])=>{let r=t.variable(n);return r===void 0?[]:[[e,r]]}))),r&&(s.textStyleId=t.style(r)),i&&(s.fillStyleId=t.style(i)),{...e,style:s}})}function vi(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function yi(e,t){if(t.length===0)throw Error(`An instance layer path needs at least one layer`);return`I${e};${t.join(`;`)}`}function bi(e){if(!e.startsWith(`I`))return null;let[t,...n]=e.slice(1).split(`;`);return!t||n.length===0||n.some(e=>!e)?null:{owner:t,path:n}}function xi(e){return bi(e)!==null}function Si(e){return e.join(`;`)}function Ci(e){return e.split(`;`)}function wi(e,t){return e.length>=t.length&&t.every((t,n)=>e[n]===t)}function Ti(e,t){let n=bi(t.id);if(n){let t=e.getNode(n.owner);return[...t?Ti(e,t):[n.owner],...n.path]}let r=e.getNode(t.id)?.parentId,i=r?e.closest(r,e=>e.type===`INSTANCE`||e.type===`COMPONENT`):void 0;return i?.type===`INSTANCE`?[...Ti(e,i),t.id]:[t.id]}function Ei(e){let t=bi(e.id);return t?{owner:t.owner,prefix:t.path}:{owner:e.id,prefix:[]}}function Di(e,t,n){return yi(t.owner,[...t.prefix,...Ti(e,n)])}function Oi(e){return vi(e)&&typeof e.sessionID==`number`&&typeof e.localID==`number`}function ki(e){return{missingComponent:e}}function Ai(e){return vi(e)&&Oi(e.missingComponent)?e.missingComponent:void 0}let ji=`boundVariables/`;function Mi(e){return`${ji}${e}`}function Ni(e){return e.startsWith(ji)?e.slice(15):null}function Pi(e){let t=!1;for(let n of e)if(n===`boundVariables`)t=!0;else if(Ni(n)!==null)return!1;return t}function Fi(){return{self:new Map,layers:new Map}}function Ii(e){let t=e=>new Map([...e].map(([e,t])=>[e,structuredClone(t)]));return{self:t(e.self),layers:new Map([...e.layers].map(([e,n])=>[e,t(n)]))}}function Li(e){return vi(e)&&Object.values(e).every(e=>typeof e==`string`)}function Ri(e,t,n){let{style:r,mode:i}=n;if(e===`componentId`)return n.node(t);let a=Gi(e);return a===void 0?Ni(e)===null?Ji(e)!==void 0&&i?i(t):r&&gi.includes(e)?r(t):t:n.variable(t)??null:t&&n.swapProperty?.(a)?(n.swapValue??n.node)(t):t}function zi(e,t,n){let{style:r,mode:i,collection:a,link:o}=n;if(typeof t==`string`)return Ri(e,t,n);if(e===`boundVariables`&&Li(t))return rn(tn(t,e=>n.variable(e)),e=>e===void 0);if(e===`variableModes`&&Li(t)){let e=i?tn(t,e=>i(e)):{...t};return a?en(e,(e,t)=>a(t)??t):e}return e===`styleRuns`&&Array.isArray(t)?_i(t,{variable:n.variable,style:r??(e=>e),node:o}):structuredClone(t)}function Bi(e){return e.filter(e=>e.type===`INSTANCE_SWAP`).map(e=>e.id)}function Vi(e){return new Set([...e].flatMap(e=>Bi(e.componentPropertyDefinitions)))}function Hi(e){let t;return n=>(t??=Vi(e()),t.has(n))}let Ui=`componentPropertyAssignments/`;function Wi(e){return`${Ui}${e}`}function Gi(e){return e.startsWith(Ui)?e.slice(29):void 0}let Ki=`variableModes/`;function qi(e){return`${Ki}${e}`}function Ji(e){return e.startsWith(Ki)?e.slice(14):void 0}function Yi(e,t){let n=e=>{let n=Gi(e);if(n!==void 0&&t.property){let e=t.property(n);return e===void 0?void 0:Wi(e)}let r=Ji(e);if(r===void 0||!t.collection)return e;let i=t.collection(r);return i===void 0?void 0:qi(i)},r=e=>new Map([...e].flatMap(([e,r])=>{let i=n(e);return i===void 0?[]:[[i,zi(e,r,t)]]})),i=new Map;for(let[n,a]of e.layers){let e=Si(Ci(n).map(t.node));if(i.has(e))throw Error(`Duplicate remapped override path ${e}`);i.set(e,r(a))}return{self:r(e.self),layers:i}}function Xi(e,t){return t.length===0?e.self:e.layers.get(Si(t))}function Zi(e,t){return Xi(e,t)??new Map}function Qi(e,t,n){return Xi(e,t)?.get(n)}function $i(e,t,n){return Xi(e,t)?.has(n)??!1}function ea(e,t,n,r){if(t.length===0){e.self.set(n,r);return}let i=Si(t),a=e.layers.get(i)??new Map;a.set(n,r),e.layers.set(i,a)}function ta(e,t,n){let r=Xi(e,t);return r?.delete(n)?(t.length>0&&r.size===0&&e.layers.delete(Si(t)),!0):!1}function na(e,t){for(let[n,r]of e.self)t([],n,r);for(let[n,r]of e.layers){let e=Ci(n);for(let[n,i]of r)t(e,n,i)}}let ra=[],ia={};Object.freeze(ra),Object.freeze(ia);function aa(e){return e&&e.length>0?e:ra}function oa(e){return e&&Object.keys(e).length>0?e:ia}function sa(e){return e===ra||e===ia}function ca(e){let{fig:t}=e,n={rawNodeFields:oa(t.rawNodeFields),symbolOverrides:aa(t.symbolOverrides),componentPropAssignments:aa(t.componentPropAssignments),hiddenSlotAssignments:aa(t.hiddenSlotAssignments),derivedSymbolData:aa(t.derivedSymbolData)},r=aa(e.editedFields),i=Object.keys(n).some(e=>n[e]!==t[e]);return!i&&r===e.editedFields?e:{...e,editedFields:r,fig:i?{...t,...n}:t}}function la(e){let t=e.toLowerCase().replaceAll(`_`,` `);return t.charAt(0).toUpperCase()+t.slice(1)}function ua(){return{format:null,id:null,orderKey:null,editedFields:aa(void 0),fig:{rawSize:null,rawTransform:null,rawNodeFields:oa(void 0),layout:null,symbolOverrides:aa(void 0),componentPropAssignments:aa(void 0),hiddenSlotAssignments:aa(void 0),derivedSymbolData:aa(void 0),derivedSymbolDataLayoutVersion:null,uniformScaleFactor:null}}}function da(e){return e===`LINE`||e===`VECTOR`?`CENTER`:e===`TEXT`?`OUTSIDE`:`INSIDE`}function fa(e){return e===`TEXT`?[{type:`SOLID`,color:di,opacity:1,visible:!0}]:aa(void 0)}let pa=[`childIds`,`strokes`,`effects`,`layoutGrids`,`guides`,`fillGeometry`,`strokeGeometry`,`textDecorationFills`,`textParagraphs`,`styleRuns`,`fontVariations`,`fontFeatures`,`dashPattern`,`connectorControlPoints`,`gridTemplateColumns`,`gridTemplateRows`,`componentPropertyDefinitions`,`componentPropertyReferences`,`symbolLinks`,`variantPropSpecs`,`exportSettings`,`pluginData`,`pluginRelaunchData`,`deletedFrom`],ma=[`componentPropertyAssignments`,`componentPropertyValues`,`boundVariables`,`variableBindingScales`,`variableAssignmentScales`,`variableModes`];function ha(e){return{id:``,type:e,name:la(e),parentId:null,childIds:ra,x:0,y:0,width:100,height:100,rotation:0,skew:0,source:ua(),derivedLayout:null,fills:fa(e),strokes:ra,effects:ra,layoutGrids:ra,guides:ra,fillStyleId:null,strokeStyleId:null,textStyleId:null,effectStyleId:null,gridStyleId:null,sharedStyleType:null,opacity:1,cornerRadius:0,topLeftRadius:0,topRightRadius:0,bottomRightRadius:0,bottomLeftRadius:0,independentCorners:!1,cornerSmoothing:0,visible:!0,locked:!1,clipsContent:!1,text:``,fontSize:14,fontFamily:`Inter`,fontWeight:400,italic:!1,fontStyle:null,textAlignHorizontal:`LEFT`,textDirection:`AUTO`,textLanguage:null,leadingTrim:`NONE`,lineHeight:null,letterSpacing:Ir,layoutMode:`NONE`,layoutDirection:`AUTO`,layoutWrap:`NO_WRAP`,primaryAxisAlign:`MIN`,counterAxisAlign:`MIN`,primaryAxisSizing:`FIXED`,counterAxisSizing:`FIXED`,itemSpacing:0,counterAxisSpacing:0,paddingTop:0,paddingRight:0,paddingBottom:0,paddingLeft:0,blendMode:`PASS_THROUGH`,layoutPositioning:`AUTO`,layoutGrow:0,layoutAlignSelf:`AUTO`,vectorNetwork:null,handleMirroring:`NONE`,fillGeometry:ra,strokeGeometry:ra,arcData:null,textAlignVertical:`TOP`,textAutoResize:`NONE`,textCase:`ORIGINAL`,textDecoration:`NONE`,textDecorationStyle:`SOLID`,textDecorationThickness:null,textDecorationFills:ra,textDecorationSkipInk:!0,textUnderlineOffset:null,maxLines:null,textParagraphs:ra,listSpacing:0,paragraphSpacing:0,paragraphIndent:0,hangingList:!1,styleRuns:ra,fontVariations:ra,opticalSizeFromFontSize:!0,fontFeatures:ra,horizontalConstraint:`MIN`,verticalConstraint:`MIN`,strokeCap:`NONE`,strokeJoin:`MITER`,dashPattern:ra,borderTopWeight:0,borderRightWeight:0,borderBottomWeight:0,borderLeftWeight:0,independentStrokeWeights:!1,strokeWeight:1,strokeAlign:da(e),strokeMiterLimit:4,minWidth:null,maxWidth:null,minHeight:null,maxHeight:null,targetAspectRatio:null,relativeWidth:null,relativeHeight:null,connectorStart:null,connectorEnd:null,connectorLineType:`ELBOWED`,connectorStartCap:`ROUND`,connectorEndCap:`ARROW_LINES`,connectorControlPoints:ra,connectorCurveHandles:null,connectorLabelPosition:null,isMask:!1,maskType:`ALPHA`,maskIsOutline:!1,gridTemplateColumns:ra,gridTemplateRows:ra,gridColumnGap:0,gridRowGap:0,gridPosition:null,counterAxisAlignContent:`AUTO`,itemReverseZIndex:!1,strokesIncludedInLayout:!1,shrinksPastPadding:!1,expanded:!0,textTruncation:`DISABLED`,autoRename:!0,pointCount:5,starInnerRadius:(3-Math.sqrt(5))/2,shapeWithTextType:`SQUARE`,slide:null,animation:null,keyframeTracks:{},timeline:null,motionPresets:[],shapeUserHeight:0,shapeTruncates:!1,componentId:null,instanceOverrides:Fi(),componentPropertyDefinitions:ra,componentPropertyReferences:ra,componentPropertyAssignments:ia,componentPropertyValues:ia,componentKey:null,sourceLibraryKey:null,publishId:null,overrideKey:null,sharedSymbolVersion:null,publishedVersion:null,librarySource:null,libraryLayerId:null,isPublishable:!1,isSymbolPublishable:!1,isExposedInstance:!1,symbolDescription:``,symbolLinks:ra,variantPropSpecs:ra,boundVariables:ia,variableBindingScales:ia,variableAssignmentScales:ia,componentScale:1,variableModes:ia,exportSettings:ra,status:null,pluginData:ra,pluginRelaunchData:ra,internalOnly:!1,deletedFrom:ra,flipX:!1,flipY:!1,textPicture:null,derivedTextGlyphs:null,derivedTextHeight:null,textPathData:null,textPathBox:null,booleanOperation:void 0}}let ga=new Map;function _a(e){let t=ga.get(e);return t||(t={...ha(e)},ga.set(e,t)),t}function va(e,t,n={}){let r=_a(t),i={...r,id:e(),...n};for(let e of pa)Reflect.set(i,e,aa(n[e]));for(let e of ma)Reflect.set(i,e,oa(n[e]));return i.fills=n.fills?aa(n.fills):fa(t),i.source=n.source?ca(n.source):ua(),i.instanceOverrides===r.instanceOverrides&&(i.instanceOverrides=Fi()),i.keyframeTracks===r.keyframeTracks&&(i.keyframeTracks={}),i.motionPresets===r.motionPresets&&(i.motionPresets=[]),i}let ya=new Set([`GROUP`,`BOOLEAN_OPERATION`]),ba=new Set([`FRAME`,`COMPONENT`,`COMPONENT_SET`,`INSTANCE`,`SLIDE`]);function xa(e){return e.clipsContent&&ba.has(e.type)}let Sa=new Set([`CANVAS`,`FRAME`,`GROUP`,`BOOLEAN_OPERATION`,`SECTION`,`COMPONENT`,`COMPONENT_SET`,`INSTANCE`,`SLIDE`,`SLIDE_ROW`,`SLIDE_GRID`]);function Ca(e,t){let n=[],r=e;for(;r&&(n.unshift(r),r.parentId);)r=t.getNode(r.parentId);let i=R.identity();for(let e of n){let t=ja(e);i=R.multiply(i,t)}return i}function wa(e){return{x:0,y:0,width:e.width,height:e.height}}function Ta(e,t){return!e||e.id===t.rootId?R.identity():Ca(e,t)}function Ea(e,t,n){let r=R.invert(Ta(n.getNode(t),n))??R.identity(),i=null;for(let t of e){let e=R.multiply(r,Ca(t,n));i=ai(i,Yr(e,wa(t)))}return i?qr(i):{x:0,y:0,width:0,height:0}}function Da(e,t){let n=Ca(e,t),r=R.mapPoints(n,[0,0]);return{x:r[0],y:r[1]}}function Oa(e){return e.type===`LINE`?{x:0,y:0}:{x:e.width/2,y:e.height/2}}function ka(e){return e.rotation!==0||e.skew!==0||e.flipX||e.flipY}function Aa(e,t){let n=e*Math.PI/180,[r,i]=[Math.sin(n),Math.cos(n)];return[1,r,-r*t.y,0,i,(1-i)*t.y,0,0,1]}function ja(e,t=e){let n=R.translated(t.x,t.y);if((e.flipX||e.flipY)&&(n=R.multiply(n,R.scaled(e.flipX?-1:1,e.flipY?-1:1,e.width/2,e.height/2))),e.rotation){let t=Oa(e);n=R.multiply(n,R.rotated(e.rotation*Math.PI/180,t.x,t.y))}return e.skew&&(n=R.multiply(n,Aa(e.skew,Oa(e)))),n}function Ma(e,t){let[n,r]=[Math.sin(t),Math.cos(t)],i=Math.atan2(r*e.x+n*e.y,r*e.y-n*e.x)*180/Math.PI;return Math.abs(i)<.001?0:Math.max(-89,Math.min(89,i))}function Na(e,t){let n=R.invert(t);if(!n)return null;let[r,i,,a,o]=R.multiply(n,e),s=(e,t)=>{let n=Math.hypot(e,t);return Math.abs(n-1)<1e-6?1:n};return{x:s(r,a),y:s(i,o)}}function Pa(e,t,n){let r=R.invert(n);if(!r)return null;let i=R.multiply(r,t),[a,o,,s,c]=i,l=e.flipX?-1:1,u=a*c-o*s<0?-l:l,d=Math.atan2(u*s,l*a),f=Ma({x:l*o,y:u*c},d),p=d*180/Math.PI;Math.abs(p)<1e-9&&(p=0);let m={rotation:p,skew:f,flipX:l<0,flipY:u<0},h=ja({...e,...m,x:0,y:0});return{...m,x:i[2]-h[2],y:i[5]-h[5]}}function Fa(e){return e[0]===1&&e[1]===0&&e[3]===0&&e[4]===1}function Ia(e){let t={...e,color:{...e.color}};return e.gradientStops&&(t.gradientStops=e.gradientStops.map(to)),e.gradientTransform&&(t.gradientTransform={...e.gradientTransform}),e.imageTransform&&(t.imageTransform={...e.imageTransform}),e.filters&&(t.filters={...e.filters}),e.patternSpacing&&(t.patternSpacing={...e.patternSpacing}),e.noiseSize&&(t.noiseSize={...e.noiseSize}),La(e,t),t}function La(e,t){e.customEffectAssetRef&&(t.customEffectAssetRef={...e.customEffectAssetRef}),e.componentPropAssignments&&(t.componentPropAssignments=structuredClone(e.componentPropAssignments))}function Ra(e){let t=Ia(e);return e.dashPattern&&(t.dashPattern=[...e.dashPattern]),t}function za(e){let t={...e,color:{...e.color},offset:{...e.offset}};return e.glass&&(t.glass={...e.glass}),e.noise&&(t.noise=structuredClone(e.noise)),e.texture&&(t.texture=structuredClone(e.texture)),e.shader&&(t.shader={...e.shader}),La(e,t),e.progressive&&(t.progressive={startRadius:e.progressive.startRadius,startOffset:{...e.progressive.startOffset},endOffset:{...e.progressive.endOffset}}),t}function Ba(e){let t={...e,style:{...e.style,fills:e.style.fills?e.style.fills.map(Ia):void 0,textDecorationFills:e.style.textDecorationFills?e.style.textDecorationFills.map(Ia):void 0,fontVariations:e.style.fontVariations?e.style.fontVariations.map(e=>({...e})):void 0,fontFeatures:e.style.fontFeatures?e.style.fontFeatures.map(e=>({...e})):void 0}};return e.style.hyperlink&&(t.style.hyperlink={...e.style.hyperlink}),e.style.lineHeight&&(t.style.lineHeight={...e.style.lineHeight}),e.style.letterSpacing&&(t.style.letterSpacing={...e.style.letterSpacing}),e.style.textDecorationThickness&&(t.style.textDecorationThickness={...e.style.textDecorationThickness}),e.style.textUnderlineOffset&&(t.style.textUnderlineOffset={...e.style.textUnderlineOffset}),e.style.boundVariables&&(t.style.boundVariables={...e.style.boundVariables}),t}let Va=new WeakMap;function Ha(e,t){return Va.set(t,Va.get(e)??e),t}function Ua(e){return e.map(Ia)}function Wa(e){return e.map(Ra)}function Ga(e){return e.map(za)}function Ka(e){return e.map(e=>({...e,color:e.color?{...e.color}:void 0}))}function qa(e){return e.map(Ba)}function Ja(e,t=e.loops.map(e=>[...e])){let n={windingRule:e.windingRule,loops:t};return e.fills&&(n.fills=Ua(e.fills)),e.fillStyleId&&(n.fillStyleId=e.fillStyleId),n}function Ya(e){return{vertices:e.vertices.map(e=>({...e})),segments:e.segments.map(e=>({...e,tangentStart:{...e.tangentStart},tangentEnd:{...e.tangentEnd}})),regions:e.regions.map(e=>Ja(e))}}function Xa(e){return e.map(e=>({windingRule:e.windingRule,commandsBlob:e.commandsBlob.slice()}))}function Za(e,t,n,r,i,a=0,o=0){let s=e.slice(),c=new DataView(s.buffer,s.byteOffset,s.byteLength);return ci(s,(e,s,l)=>{for(let e=0;e<s.length;e+=2){let u=s[e],d=s[e+1];c.setFloat32(l+e*4,t*u+n*d+a,!0),c.setFloat32(l+e*4+4,r*u+i*d+o,!0)}}),s}function Qa(e,t,n,r,i,a=0,o=0){return e.map(e=>({windingRule:e.windingRule,commandsBlob:Za(e.commandsBlob,t,n,r,i,a,o)}))}function $a(e,t,n){return t===1&&n===1?Xa(e):Qa(e,t,0,0,n)}function eo(e,t){if(e!==void 0)return e.length>0?t(e):[]}function to(e){return{color:{...e.color},position:e.position}}function no(e){return e?.map(e=>({...e}))??[]}function ro(e){return e?.map(e=>({...e,variantOptions:e.variantOptions?[...e.variantOptions]:void 0,preferredValues:e.preferredValues?[...e.preferredValues]:void 0,slotSettings:e.slotSettings?{...e.slotSettings}:void 0}))??[]}function io(e){return e?e.map(e=>({...e,commandsBlob:new Uint8Array(e.commandsBlob),...e.emojiCodePoints?{emojiCodePoints:[...e.emojiCodePoints]}:{}})):null}function ao(e){return{...e,position:{...e.position}}}function oo(e){return{startingAngle:e.startingAngle,endingAngle:e.endingAngle,innerRadius:e.innerRadius}}function so(e){return{lineHeight:e.lineHeight&&{...e.lineHeight},letterSpacing:{...e.letterSpacing},textDecorationThickness:e.textDecorationThickness&&{...e.textDecorationThickness},textUnderlineOffset:e.textUnderlineOffset&&{...e.textUnderlineOffset}}}function co(e){return e&&{...e}}function lo(e,t,n=`deep`){let{id:r,parentId:i,childIds:a,...o}=e;return n===`fig-import`?{...o,...t===null?{}:{componentId:t},source:ua(),boundVariables:{...e.boundVariables},variableBindingScales:{...e.variableBindingScales},variableAssignmentScales:{...e.variableAssignmentScales},variableModes:{...e.variableModes},instanceOverrides:Ii(e.instanceOverrides),componentPropertyAssignments:{...e.componentPropertyAssignments},componentPropertyValues:{...e.componentPropertyValues}}:{...o,...t===null?{}:{componentId:t},boundVariables:{...e.boundVariables},variableBindingScales:{...e.variableBindingScales},variableAssignmentScales:{...e.variableAssignmentScales},variableModes:{...e.variableModes},instanceOverrides:Ii(e.instanceOverrides),fills:eo(e.fills,e=>Ha(e,Ua(e))),strokes:eo(e.strokes,e=>Ha(e,Wa(e))),effects:eo(e.effects,e=>Ha(e,Ga(e))),layoutGrids:eo(e.layoutGrids,Ka),guides:eo(e.guides,e=>e.map(e=>({...e}))),styleRuns:eo(e.styleRuns,e=>Ha(e,qa(e))),source:t===null?structuredClone(e.source):ua(),dashPattern:eo(e.dashPattern,e=>[...e]),fontVariations:eo(e.fontVariations,e=>e.map(e=>({...e}))),...so(e),fontFeatures:eo(e.fontFeatures,e=>e.map(e=>({...e}))),textParagraphs:eo(e.textParagraphs,e=>e.map(e=>({...e}))),textDecorationFills:eo(e.textDecorationFills,Ua),fillGeometry:eo(e.fillGeometry,Xa),strokeGeometry:eo(e.strokeGeometry,Xa),gridTemplateColumns:no(e.gridTemplateColumns),gridTemplateRows:no(e.gridTemplateRows),componentPropertyDefinitions:ro(e.componentPropertyDefinitions),componentPropertyReferences:no(e.componentPropertyReferences),componentPropertyAssignments:{...e.componentPropertyAssignments},symbolLinks:no(e.symbolLinks),variantPropSpecs:no(e.variantPropSpecs),pluginData:no(e.pluginData),pluginRelaunchData:no(e.pluginRelaunchData),exportSettings:no(e.exportSettings),deletedFrom:[],status:t===null?e.status:null,componentPropertyValues:{...e.componentPropertyValues},derivedLayout:e.derivedLayout?{...e.derivedLayout}:null,arcData:e.arcData?oo(e.arcData):null,vectorNetwork:e.vectorNetwork?Ya(e.vectorNetwork):null,textPicture:e.textPicture?new Uint8Array(e.textPicture):null,derivedTextGlyphs:e.derivedTextGlyphs?Ha(e.derivedTextGlyphs,io(e.derivedTextGlyphs)??[]):null,textPathData:e.textPathData?structuredClone(e.textPathData):null,textPathBox:e.textPathBox?{...e.textPathBox}:null,gridPosition:e.gridPosition?{...e.gridPosition}:null,targetAspectRatio:e.targetAspectRatio?{...e.targetAspectRatio}:null,relativeWidth:co(e.relativeWidth),relativeHeight:co(e.relativeHeight),slide:structuredClone(e.slide),animation:structuredClone(e.animation),keyframeTracks:structuredClone(e.keyframeTracks),timeline:structuredClone(e.timeline),motionPresets:structuredClone(e.motionPresets),connectorStart:e.connectorStart?ao(e.connectorStart):null,connectorEnd:e.connectorEnd?ao(e.connectorEnd):null,connectorControlPoints:structuredClone(e.connectorControlPoints),connectorCurveHandles:structuredClone(e.connectorCurveHandles),connectorLabelPosition:e.connectorLabelPosition?{...e.connectorLabelPosition}:null}}function uo(e,t){let n=[t.created?e.on(`node:created`,t.created):null,t.updated?e.on(`node:updated`,t.updated):null,t.previewUpdated?e.on(`node:previewUpdated`,t.previewUpdated):null,t.deleted?e.on(`node:deleted`,t.deleted):null,t.reparented?e.on(`node:reparented`,t.reparented):null,t.reordered?e.on(`node:reordered`,t.reordered):null].filter(e=>!!e);return()=>{for(let e of n)e()}}let fo=[`x`,`y`,`rotation`,`skew`,`flipX`,`flipY`],po=[`width`,`height`];[...po];let mo=[`layoutMode`,`layoutDirection`,`layoutWrap`,`primaryAxisAlign`,`counterAxisAlign`,`counterAxisAlignContent`,`primaryAxisSizing`,`counterAxisSizing`,`itemSpacing`,`counterAxisSpacing`,`paddingTop`,`paddingRight`,`paddingBottom`,`paddingLeft`,`strokesIncludedInLayout`,`gridTemplateColumns`,`gridTemplateRows`,`gridColumnGap`,`gridRowGap`],ho=[`minWidth`,`maxWidth`,`minHeight`,`maxHeight`,`targetAspectRatio`,`relativeWidth`,`relativeHeight`],go=new Set([...fo,...po,...mo,`shrinksPastPadding`,`layoutPositioning`,`layoutGrow`,`layoutAlignSelf`,`horizontalConstraint`,`verticalConstraint`,`gridPosition`,...ho]),_o={r:117/255,g:117/255,b:117/255,a:1},vo={family:`Inter`,weight:500};function yo(e=_o){return{type:`SOLID`,color:{...e},opacity:1,visible:!0,weight:4,align:`CENTER`,cap:`ROUND`,join:`ROUND`}}function bo(e,t){let n=e.getChildren(t.id);if(n.length!==3)return null;let[r,i,a]=n;return r.type!==`VECTOR`||a.type!==`TEXT`?null:{line:r,labelBackground:i,label:a}}let xo={complete:(e,t)=>bo(e,t)!==null,text:(e,t)=>bo(e,t)?.label,rotates:!1,resizes:!1,namedByText:!1,textSelection:`all`};function So(e,t=1){return{type:`SOLID`,color:{...e},opacity:t,visible:!0}}function Co(e,t,n={}){return{line:e.createNode(`VECTOR`,t.id,{name:`Line`,vectorNetwork:{vertices:[],segments:[],regions:[]},fills:[],strokes:[yo()],strokeWeight:4,cornerRadius:24,...n.line}),labelBackground:e.createNode(`RECTANGLE`,t.id,{name:`Label background`,fills:[So({r:1,g:1,b:1,a:1})],cornerRadius:3,visible:!1,...n.labelBackground}),label:e.createNode(`TEXT`,t.id,{name:`Label`,text:``,fontFamily:vo.family,fontWeight:vo.weight,fontSize:16,lineHeight:zr(24),textAlignHorizontal:`CENTER`,textAutoResize:`WIDTH_AND_HEIGHT`,fills:[So(di)],visible:!1,...n.label})}}function wo(e,t){let n=To(e,t);if(!n)return null;let r=e=>({x:t.x+n.line.x+e.x,y:t.y+n.line.y+e.y});return{start:r(n.start),end:r(n.end)}}function To(e,t){let n=bo(e,t)?.line,r=n?.vectorNetwork?.vertices??[],i=r.at(0),a=r.at(-1);return n&&i&&a?{line:n,start:i,end:a}:null}let Eo={small:{fontSize:16,tracking:-1.1},medium:{fontSize:24,tracking:-1.9},large:{fontSize:40,tracking:-2.2},extraLarge:{fontSize:64,tracking:-2.2},huge:{fontSize:96,tracking:-2.3}},Do={simple:{fontFamily:`Inter`,fontWeight:500,tracked:!0},bookish:{fontFamily:`Merriweather`,fontWeight:400,tracked:!0},technical:{fontFamily:`Roboto Mono`,fontWeight:500,tracked:!0},scribbled:{fontFamily:`Figma Hand`,fontWeight:400,tracked:!1}};function Oo(e,t=`simple`){let{fontSize:n,tracking:r}=Eo[e],i=Do[t].tracked;return{fontSize:n,lineHeight:Br(150),letterSpacing:Br(i?r:0)}}function ko(e,t){return Math.min(24,t*.25,e*.25)}function Ao(e,t){return Math.min(e,t)<100?8:16}function jo(e){return e>=300}function Mo(e,t){let n=4*t/e;return[t/2+n,8+n]}let No=(e,t)=>{let n=Math.round(e/Math.SQRT2),r=(e-n)/2,i=(t-t*Math.sqrt(1-(n/e)**2))/2;return[r,i,r,i]},Po={SQUARE:(e,t,n)=>[n,n,n,n],ROUNDED_RECTANGLE:(e,t,n)=>{let r=jo(e)?n*2:n;return[r,r,r,r]},ELLIPSE:No,SUMMING_JUNCTION:No,OR:No,DIAMOND:(e,t)=>[e/4+4,t/4+4,e/4+4,t/4+4],TRIANGLE_UP:(e,t)=>{let[n,r]=Mo(e,t);return[e/4,n,e/4,r]},TRIANGLE_DOWN:(e,t)=>{let[n,r]=Mo(e,t);return[e/4,r,e/4,n]},PARALLELOGRAM_RIGHT:(e,t,n)=>[13*e/62+6,n,13*e/62+6,n],PARALLELOGRAM_LEFT:(e,t,n)=>[13*e/62+6,n,13*e/62+6,n],ENG_DATABASE:(e,t,n)=>[n,ko(e,t)*2+n,n,ko(e,t)],ENG_QUEUE:(e,t,n)=>[24,n,64,n],ENG_FILE:(e,t,n)=>[n,64,n,64],ENG_FOLDER:(e,t,n)=>[n,60,n,n],TRAPEZOID:(e,t,n)=>[16*e/121,n,16*e/121,n],HEXAGON:(e,t,n)=>[8*e/121,n,8*e/121,n],PREDEFINED_PROCESS:e=>jo(e)?[48,24,48,24]:[32,16,32,16],INTERNAL_STORAGE:e=>jo(e)?[40,40,24,24]:[24,24,16,16],SHIELD:(e,t,n)=>[n,t*.075,n,t*.1977],DOCUMENT_SINGLE:(e,t,n)=>[n,n,n,28],DOCUMENT_MULTIPLE:(e,t,n)=>[32,n,n,28],MANUAL_INPUT:(e,t,n)=>[n,24,n,n],CHEVRON:(e,t,n)=>[43,n,43,n],PENTAGON:(e,t)=>[e*.115,t*.27403,e*.115,t*.08454],OCTAGON:(e,t)=>[e*.11466,t*.1193,e*.11466,t*.1193],STAR:(e,t)=>[e*.19531,t*.3028,e*.19531,t*.109],PLUS:(e,t,n)=>[n,t*5/18,n,t*5/18],ARROW_LEFT:(e,t,n)=>[54,t*.25465,n,t*.25465],ARROW_RIGHT:(e,t,n)=>[n,t*.25465,54,t*.25465],SPEECH_BUBBLE:(e,t,n)=>[n,n,n,n+Math.min(32,Math.min(e,t)/8)]};function Fo(e,t,n){let[r,i,a,o]=Po[e](t,n,Ao(t,n)),s=Io(r,a,t),c=Io(i,o,n);return{x:s,y:c,width:Math.max(0,t-s-a),height:Math.max(0,n-c-o)}}function Io(e,t,n){return e+t<=n?e:n*e/(e+t)}let Lo={type:`SOLID`,color:{...di},opacity:.8,visible:!0},Ro={textAutoResize:`HEIGHT`,layoutAlignSelf:`STRETCH`};function zo(e,t,n){let r=Fo(e,t,n);return{layoutMode:`VERTICAL`,primaryAxisAlign:`CENTER`,counterAxisAlign:`CENTER`,primaryAxisSizing:`FIXED`,counterAxisSizing:`FIXED`,itemSpacing:0,paddingTop:r.y,paddingRight:Math.max(0,t-r.x-r.width),paddingBottom:Math.max(0,n-r.y-r.height),paddingLeft:r.x,clipsContent:!1,...e===`ROUNDED_RECTANGLE`?{cornerRadius:.4*Math.min(t,n)}:{}}}function Bo(){return{name:`Text`,fontFamily:Do.simple.fontFamily,fontWeight:Do.simple.fontWeight,...Oo(`small`),textAlignHorizontal:`CENTER`,textAlignVertical:`TOP`,fills:[{...Lo,color:{...Lo.color}}],...Ro}}function Vo(e,t){if(t.type!==`SHAPE_WITH_TEXT`)return null;let n=e.getChildren(t.id);if(n.length!==1)return null;let[r]=n;return r.type===`TEXT`?r:null}let Ho={complete:(e,t)=>Vo(e,t)!==null,text:(e,t)=>Vo(e,t)??void 0,rotates:!0,resizes:!0,namedByText:!0,textSelection:`all`,sized:({height:e},t)=>e===void 0||e===t.height?{}:{shapeUserHeight:e,shapeTruncates:!0}};function Uo(e,t,n={}){let r=Fo(t.shapeWithTextType,t.width,t.height),i=Bo();return e.createNode(`TEXT`,t.id,{...i,x:r.x,y:r.y,width:r.width,height:Rr(i.lineHeight??null,i.fontSize??0)??void 0,text:``,...n})}let Wo={lang:void 0,message:void 0,abortEarly:void 0,abortPipeEarly:void 0};function Go(e){return e?{lang:e?.lang??void 0,message:e?.message,abortEarly:e?.abortEarly??void 0,abortPipeEarly:e?.abortPipeEarly??void 0}:Wo}function Ko(e){let t=typeof e;return t===`string`?`"${e}"`:t===`number`||t===`bigint`||t===`boolean`?`${e}`:t===`object`||t===`function`?(e&&Object.getPrototypeOf(e)?.constructor?.name)??`null`:t}function qo(e,t,n,r,i){let a=i&&`input`in i?i.input:n.value,o=i?.expected??e.expects??null,s=i?.received??Ko(a),c={kind:e.kind,type:e.type,input:a,expected:o,received:s,message:`Invalid ${t}: ${o?`Expected ${o} but r`:`R`}eceived ${s}`,requirement:e.requirement,path:i?.path,issues:i?.issues,lang:r.lang,abortEarly:r.abortEarly,abortPipeEarly:r.abortPipeEarly},l=e.kind===`schema`,u=i?.message??e.message??(e.reference,c.lang,void 0)??(l?(c.lang,void 0):null)??r.message??(c.lang,void 0);u!==void 0&&(c.message=typeof u==`function`?u(c):u),l&&(n.typed=!1),n.issues?n.issues.push(c):n.issues=[c]}function Jo(e,t){return e===t||Number.isNaN(e)&&Number.isNaN(t)}function Yo(e,t){return Object.prototype.hasOwnProperty.call(e,t)&&t!==`__proto__`&&t!==`prototype`&&t!==`constructor`}function Xo(e,t){let n=[...new Set(e)];return n.length>1?`(${n.join(` ${t} `)})`:n[0]??`never`}function Zo(e){return e[`~standard`]={version:1,vendor:`valibot`,validate:t=>e[`~run`]({value:t},Go())},e}var Qo=class extends Error{constructor(e){super(e[0].message),this.name=`ValiError`,this.issues=e}};function $o(e,t){return{kind:`validation`,type:`check`,reference:$o,async:!1,expects:null,requirement:e,message:t,"~run"(e,t){return e.typed&&!this.requirement(e.value)&&qo(this,`input`,e,t),e}}}function es(e){return{kind:`validation`,type:`finite`,reference:es,async:!1,expects:null,requirement:Number.isFinite,message:e,"~run"(e,t){return e.typed&&!this.requirement(e.value)&&qo(this,`finite`,e,t),e}}}function ts(e,t){return{kind:`validation`,type:`gt_value`,reference:ts,async:!1,expects:`>${e instanceof Date?e.toJSON():Ko(e)}`,requirement:e,message:t,"~run"(e,t){return e.typed&&!(e.value>this.requirement)&&qo(this,`value`,e,t,{received:e.value instanceof Date?e.value.toJSON():Ko(e.value)}),e}}}function ns(e){return{kind:`validation`,type:`integer`,reference:ns,async:!1,expects:null,requirement:Number.isInteger,message:e,"~run"(e,t){return e.typed&&!this.requirement(e.value)&&qo(this,`integer`,e,t),e}}}function rs(e,t){return{kind:`validation`,type:`length`,reference:rs,async:!1,expects:`${e}`,requirement:e,message:t,"~run"(e,t){return e.typed&&e.value.length!==this.requirement&&qo(this,`length`,e,t,{received:`${e.value.length}`}),e}}}function is(e,t){return{kind:`validation`,type:`max_length`,reference:is,async:!1,expects:`<=${e}`,requirement:e,message:t,"~run"(e,t){return e.typed&&e.value.length>this.requirement&&qo(this,`length`,e,t,{received:`${e.value.length}`}),e}}}function as(e,t){return{kind:`validation`,type:`max_value`,reference:as,async:!1,expects:`<=${e instanceof Date?e.toJSON():Ko(e)}`,requirement:e,message:t,"~run"(e,t){return e.typed&&!(e.value<=this.requirement)&&qo(this,`value`,e,t,{received:e.value instanceof Date?e.value.toJSON():Ko(e.value)}),e}}}function os(e,t){return{kind:`validation`,type:`min_length`,reference:os,async:!1,expects:`>=${e}`,requirement:e,message:t,"~run"(e,t){return e.typed&&e.value.length<this.requirement&&qo(this,`length`,e,t,{received:`${e.value.length}`}),e}}}function ss(e,t){return{kind:`validation`,type:`min_value`,reference:ss,async:!1,expects:`>=${e instanceof Date?e.toJSON():Ko(e)}`,requirement:e,message:t,"~run"(e,t){return e.typed&&!(e.value>=this.requirement)&&qo(this,`value`,e,t,{received:e.value instanceof Date?e.value.toJSON():Ko(e.value)}),e}}}function cs(e){return{kind:`validation`,type:`non_empty`,reference:cs,async:!1,expects:`!0`,message:e,"~run"(e,t){return e.typed&&e.value.length===0&&qo(this,`length`,e,t,{received:`0`}),e}}}function ls(e,t){return{kind:`transformation`,type:`parse_json`,reference:ls,config:e,message:t,async:!1,"~run"(e,t){try{e.value=JSON.parse(e.value,this.config?.reviver)}catch(n){if(n instanceof Error)qo(this,`JSON`,e,t,{received:`"${n.message}"`}),e.typed=!1;else throw n}return e}}}function us(e,t){return{kind:`validation`,type:`regex`,reference:us,async:!1,expects:`${e}`,requirement:e,message:t,"~run"(e,t){return e.typed&&!this.requirement.test(e.value)&&qo(this,`format`,e,t),e}}}function ds(e){return{kind:`transformation`,type:`transform`,reference:ds,async:!1,operation:e,"~run"(e){return e.value=this.operation(e.value),e}}}function fs(){return{kind:`transformation`,type:`trim`,reference:fs,async:!1,"~run"(e){return e.value=e.value.trim(),e}}}let ps={abortEarly:!0};function ms(e,t,n){return typeof e.fallback==`function`?e.fallback(t,n):e.fallback}function hs(e,t){return Zo({...e,fallback:t,"~run"(t,n){let r=e[`~run`](t,n);return r.issues?{typed:!0,value:ms(this,r,n)}:r}})}function gs(e,t,n){return typeof e.default==`function`?e.default(t,n):e.default}function z(e,t){return Zo({kind:`schema`,type:`array`,reference:z,expects:`Array`,async:!1,item:e,message:t,"~run"(e,t){let n=e.value;if(Array.isArray(n)){e.typed=!0,e.value=[];for(let r=0;r<n.length;r++){let i=n[r],a=this.item[`~run`]({value:i},t);if(a.issues){let o={type:`array`,origin:`value`,input:n,key:r,value:i};for(let t of a.issues)t.path?t.path.unshift(o):t.path=[o],e.issues?.push(t);if(e.issues||=a.issues,t.abortEarly){e.typed=!1;break}}a.typed||(e.typed=!1),e.value.push(a.value)}}else qo(this,`type`,e,t);return e}})}function _s(e){return Zo({kind:`schema`,type:`bigint`,reference:_s,expects:`bigint`,async:!1,message:e,"~run"(e,t){return typeof e.value==`bigint`?e.typed=!0:qo(this,`type`,e,t),e}})}function vs(e){return Zo({kind:`schema`,type:`boolean`,reference:vs,expects:`boolean`,async:!1,message:e,"~run"(e,t){return typeof e.value==`boolean`?e.typed=!0:qo(this,`type`,e,t),e}})}function ys(e,t){return Zo({kind:`schema`,type:`custom`,reference:ys,expects:`unknown`,async:!1,check:e,message:t,"~run"(e,t){return this.check(e.value)?e.typed=!0:qo(this,`type`,e,t),e}})}function bs(e){return Zo({kind:`schema`,type:`lazy`,reference:bs,expects:`unknown`,async:!1,getter:e,"~run"(e,t){return this.getter(e.value)[`~run`](e,t)}})}function xs(e,t){return Zo({kind:`schema`,type:`literal`,reference:xs,expects:Ko(e),async:!1,literal:e,message:t,"~run"(e,t){return Jo(e.value,this.literal)?e.typed=!0:qo(this,`type`,e,t),e}})}function B(e,t){return Zo({kind:`schema`,type:`loose_object`,reference:B,expects:`Object`,async:!1,entries:e,message:t,"~run"(e,t){let n=e.value;if(n&&typeof n==`object`){e.typed=!0,e.value={};for(let r in this.entries){let i=this.entries[r];if(r in n||(i.type===`exact_optional`||i.type===`optional`||i.type===`nullish`)&&i.default!==void 0){let a=r in n?n[r]:gs(i),o=i[`~run`]({value:a},t);if(o.issues){let i={type:`object`,origin:`value`,input:n,key:r,value:a};for(let t of o.issues)t.path?t.path.unshift(i):t.path=[i],e.issues?.push(t);if(e.issues||=o.issues,t.abortEarly){e.typed=!1;break}}o.typed||(e.typed=!1),e.value[r]=o.value}else if(i.fallback!==void 0)e.value[r]=ms(i);else if(i.type!==`exact_optional`&&i.type!==`optional`&&i.type!==`nullish`&&(qo(this,`key`,e,t,{input:void 0,expected:`"${r}"`,path:[{type:`object`,origin:`key`,input:n,key:r,value:n[r]}]}),t.abortEarly))break}if(!e.issues||!t.abortEarly)for(let t in n)Yo(n,t)&&!Object.prototype.hasOwnProperty.call(this.entries,t)&&(e.value[t]=n[t])}else qo(this,`type`,e,t);return e}})}function Ss(e,t){return Zo({kind:`schema`,type:`nullable`,reference:Ss,expects:`(${e.expects} | null)`,async:!1,wrapped:e,default:t,"~run"(e,t){return e.value===null&&(this.default!==void 0&&(e.value=gs(this,e,t)),e.value===null)?(e.typed=!0,e):this.wrapped[`~run`](e,t)}})}function V(e){return Zo({kind:`schema`,type:`number`,reference:V,expects:`number`,async:!1,message:e,"~run"(e,t){return typeof e.value==`number`&&!isNaN(e.value)?e.typed=!0:qo(this,`type`,e,t),e}})}function H(e,t){return Zo({kind:`schema`,type:`object`,reference:H,expects:`Object`,async:!1,entries:e,message:t,"~run"(e,t){let n=e.value;if(n&&typeof n==`object`){e.typed=!0,e.value={};for(let r in this.entries){let i=this.entries[r];if(r in n||(i.type===`exact_optional`||i.type===`optional`||i.type===`nullish`)&&i.default!==void 0){let a=r in n?n[r]:gs(i),o=i[`~run`]({value:a},t);if(o.issues){let i={type:`object`,origin:`value`,input:n,key:r,value:a};for(let t of o.issues)t.path?t.path.unshift(i):t.path=[i],e.issues?.push(t);if(e.issues||=o.issues,t.abortEarly){e.typed=!1;break}}o.typed||(e.typed=!1),e.value[r]=o.value}else if(i.fallback!==void 0)e.value[r]=ms(i);else if(i.type!==`exact_optional`&&i.type!==`optional`&&i.type!==`nullish`&&(qo(this,`key`,e,t,{input:void 0,expected:`"${r}"`,path:[{type:`object`,origin:`key`,input:n,key:r,value:n[r]}]}),t.abortEarly))break}}else qo(this,`type`,e,t);return e}})}function U(e,t){return Zo({kind:`schema`,type:`optional`,reference:U,expects:`(${e.expects} | undefined)`,async:!1,wrapped:e,default:t,"~run"(e,t){return e.value===void 0&&(this.default!==void 0&&(e.value=gs(this,e,t)),e.value===void 0)?(e.typed=!0,e):this.wrapped[`~run`](e,t)}})}function Cs(e,t){return Zo({kind:`schema`,type:`picklist`,reference:Cs,expects:Xo(e.map(Ko),`|`),async:!1,options:e,message:t,"~run"(e,t){return this.options.includes(e.value)?e.typed=!0:qo(this,`type`,e,t),e}})}function ws(e,t,n){return Zo({kind:`schema`,type:`record`,reference:ws,expects:`Object`,async:!1,key:e,value:t,message:n,"~run"(e,t){let n=e.value;if(n&&typeof n==`object`){e.typed=!0,e.value={};for(let r in n)if(Yo(n,r)){let i=n[r],a=this.key[`~run`]({value:r},t);if(a.issues){let o={type:`object`,origin:`key`,input:n,key:r,value:i};for(let t of a.issues)t.path=[o],e.issues?.push(t);if(e.issues||=a.issues,t.abortEarly){e.typed=!1;break}}let o=this.value[`~run`]({value:i},t);if(o.issues){let a={type:`object`,origin:`value`,input:n,key:r,value:i};for(let t of o.issues)t.path?t.path.unshift(a):t.path=[a],e.issues?.push(t);if(e.issues||=o.issues,t.abortEarly){e.typed=!1;break}}(!a.typed||!o.typed)&&(e.typed=!1),a.typed&&(e.value[a.value]=o.value)}}else qo(this,`type`,e,t);return e}})}function W(e){return Zo({kind:`schema`,type:`string`,reference:W,expects:`string`,async:!1,message:e,"~run"(e,t){return typeof e.value==`string`?e.typed=!0:qo(this,`type`,e,t),e}})}function Ts(e,t){return Zo({kind:`schema`,type:`tuple`,reference:Ts,expects:`Array`,async:!1,items:e,message:t,"~run"(e,t){let n=e.value;if(Array.isArray(n)){e.typed=!0,e.value=[];for(let r=0;r<this.items.length;r++){let i=n[r],a=this.items[r][`~run`]({value:i},t);if(a.issues){let o={type:`array`,origin:`value`,input:n,key:r,value:i};for(let t of a.issues)t.path?t.path.unshift(o):t.path=[o],e.issues?.push(t);if(e.issues||=a.issues,t.abortEarly){e.typed=!1;break}}a.typed||(e.typed=!1),e.value.push(a.value)}}else qo(this,`type`,e,t);return e}})}function Es(e){let t;if(e)for(let n of e)if(t)for(let e of n.issues)t.push(e);else t=n.issues;return t}function Ds(e,t){return Zo({kind:`schema`,type:`union`,reference:Ds,expects:Xo(e.map(e=>e.expects),`|`),async:!1,options:e,message:t,"~run"(e,t){let n,r,i;for(let a of this.options){let o=a[`~run`]({value:e.value},t);if(o.typed)if(o.issues)r?r.push(o):r=[o];else{n=o;break}else i?i.push(o):i=[o]}if(n)return n;if(r){if(r.length===1)return r[0];qo(this,`type`,e,t,{issues:Es(r)}),e.typed=!0}else if(i?.length===1)return i[0];else qo(this,`type`,e,t,{issues:Es(i)});return e}})}function Os(){return Zo({kind:`schema`,type:`unknown`,reference:Os,expects:`unknown`,async:!1,"~run"(e){return e.typed=!0,e}})}function ks(e,t,n){return Zo({kind:`schema`,type:`variant`,reference:ks,expects:`Object`,async:!1,key:e,options:t,message:n,"~run"(e,t){let n=e.value;if(n&&typeof n==`object`){let r,i=0,a=this.key,o=[],s=(e,c)=>{for(let l of e.options){if(l.type===`variant`)s(l,new Set(c).add(l.key));else{let e=!0,s=0;for(let t of c){let r=l.entries[t];if(t in n?r[`~run`]({typed:!1,value:n[t]},ps).issues:r.type!==`exact_optional`&&r.type!==`optional`&&r.type!==`nullish`){e=!1,a!==t&&(i<s||i===s&&t in n&&!(a in n))&&(i=s,a=t,o=[]),a===t&&o.push(l.entries[t].expects);break}s++}if(e){let e=l[`~run`]({value:n},t);(!r||!r.typed&&e.typed)&&(r=e)}}if(r&&!r.issues)break}};if(s(this,new Set([this.key])),r)return r;qo(this,`type`,e,t,{input:n[a],expected:Xo(o,`|`),path:[{type:`object`,origin:`value`,input:n,key:a,value:n[a]}]})}else qo(this,`type`,e,t);return e}})}function As(e,t,n){let r=e[`~run`]({value:t},Go(n));if(r.issues)throw new Qo(r.issues);return r.value}function G(...e){return Zo({...e[0],pipe:e,"~run"(t,n){for(let r of e)if(r.kind!==`metadata`){if(t.issues&&(r.kind===`schema`||r.kind===`transformation`)){t.typed=!1;break}(!t.issues||!n.abortEarly&&!n.abortPipeEarly)&&(t=r[`~run`](t,n))}return t}})}function js(e,t,n){let r=e[`~run`]({value:t},Go(n));return{typed:r.typed,success:!r.issues,output:r.value,issues:r.issues}}function K(e,t,n){let r=G(W(),ls(),n);return{key:e,role:t,decode(e){if(e==null)return;let t=js(r,e);return t.success?t.output:void 0},encode:e=>JSON.stringify(e)}}function Ms(e,t,n){let r=Cs(n);return{key:e,role:t,decode(e){if(e==null)return;let t=js(r,e);return t.success?t.output:void 0},encode:e=>e}}function Ns(e,t){return e.pluginId===`open-pencil`&&e.key===t.key}function Ps(e,t){return t.decode(e?.find(e=>Ns(e,t))?.value)}function Fs(e,t){return(e??[]).flatMap(e=>{if(!Ns(e,t))return[];let n=t.decode(e.value);return n===void 0?[]:[n]})}function Is(e,t){return{pluginId:`open-pencil`,key:e.key,value:e.encode(t)}}function Ls(e,t){return e.filter(e=>!t.some(t=>Ns(e,t)))}function Rs(e,t,n){return zs(e,t,n===void 0?[]:[n])}function zs(e,t,n){return[...Ls(e,[t]),...n.map(e=>Is(t,e))]}function Bs(e){let t=[];for(let n=0;n<e.length;n++){let r=e[n];r&&t.push(r)}return t}function Vs(e,t){let n={};for(let r=0;r<e.length;r++){let i=e[r],a=t(i,r,e);Object.hasOwn(n,a)||(n[a]=[]),n[a].push(i)}return n}function Hs(e){return Number.isNaN(e)?1:e===null?2:e===void 0?3:0}function Us(e,t){let n=Hs(e),r=Hs(t);return n<r?-1:n>r?1:n===0?e<t?-1:+(e>t):0}function Ws(e,t,n){return n===`asc`?Us(e,t):Us(t,e)}function Gs(e,t,n){return e.slice().sort((e,r)=>{let i=n.length;for(let a=0;a<t.length;a++){let o=i>a?n[a]:n[i-1],s=t[a],c=typeof s==`function`,l=Ws(c?s(e):e[s],c?s(r):r[s],o);if(l!==0)return l}return 0})}function Ks(e,t){let n=[],r=[];for(let i=0;i<e.length;i++){let a=e[i];t(a,i,e)?n.push(a):r.push(a)}return[n,r]}function qs(e,t){return Gs(e,t,[`asc`])}function Js(e){return[...new Set(e)]}function Ys(e,t,n){return n==null?Math.min(e,t):Math.min(Math.max(e,t),n)}let Xs=[`button`,`textField`,`textarea`,`numberField`,`toggle`,`switch`,`checkbox`,`radio`,`radioGroup`,`toggleGroup`,`slider`,`progress`,`tabs`,`tab`,`collapsible`,`accordion`,`popover`,`tooltip`,`hoverCard`,`dropdownMenu`,`select`,`dialog`],Zs={id:`disabled`,type:`boolean`,required:!1},Qs={id:`invalid`,type:`boolean`,required:!1},$s={values:[{id:`value`,type:`text`,required:!0},{id:`filled`,type:`boolean`,required:!1},Zs,Qs],parts:[]},ec={id:`open`,type:`boolean`,required:!1},tc={values:[ec,Zs],parts:[{id:`trigger`,required:!0},{id:`content`,required:!0}]},nc={button:{values:[Zs],parts:[]},textField:$s,textarea:$s,numberField:{values:[{id:`value`,type:`number`,required:!1},{id:`text`,type:`text`,required:!0},Zs,Qs],parts:[{id:`increment`,required:!1},{id:`decrement`,required:!1}]},toggle:{values:[{id:`value`,type:`boolean`,required:!0},Zs],parts:[]},switch:{values:[{id:`value`,type:`boolean`,required:!0},Zs,Qs],parts:[{id:`thumb`,required:!1}]},checkbox:{values:[{id:`value`,type:`boolean`,required:!0},Zs,Qs],parts:[{id:`indicator`,required:!1}]},radio:{values:[{id:`value`,type:`boolean`,required:!0},Zs,Qs],parts:[{id:`indicator`,required:!1}]},radioGroup:{values:[Zs,Qs],parts:[{id:`items`,required:!0,items:!0,children:`item`}]},toggleGroup:{values:[Zs],parts:[{id:`items`,required:!0,items:!0,children:`item`}]},slider:{values:[{id:`value`,type:`number`,required:!1},Zs],parts:[{id:`track`,required:!0},{id:`range`,required:!1},{id:`thumb`,required:!0}]},tabs:{values:[{id:`value`,type:`choice`,required:!1}],parts:[{id:`list`,required:!0,items:!0,children:`trigger`},{id:`panels`,required:!1,children:`content`}]},tab:{values:[{id:`value`,type:`boolean`,required:!0},{id:`disabled`,type:`boolean`,required:!1}],parts:[]},progress:{values:[{id:`value`,type:`number`,required:!1}],parts:[{id:`track`,required:!1},{id:`indicator`,required:!0}]},collapsible:{values:[{id:`open`,type:`boolean`,required:!1},Zs],parts:[{id:`header`,required:!1},{id:`trigger`,required:!0},{id:`content`,required:!0}]},accordion:{values:[Zs],parts:[{id:`items`,required:!0,items:!0,children:`item`}]},popover:tc,tooltip:tc,hoverCard:tc,dropdownMenu:{values:tc.values,parts:[{id:`trigger`,required:!0},{id:`content`,required:!0,children:`item`}]},select:{values:[ec,{id:`value`,type:`text`,required:!1},Zs],parts:[{id:`trigger`,required:!0},{id:`content`,required:!0,children:`item`},{id:`viewport`,required:!1,children:`item`}]},dialog:{values:tc.values,parts:[...tc.parts,{id:`title`,required:!1,recommended:!0},{id:`description`,required:!1}]}},rc=[`group`,`label`,`separator`];function ic(e){return nc[e].values.some(e=>e.id===`invalid`)}let ac=G(V(),es()),oc=H({x:ac,y:ac}),sc=H({r:ac,g:ac,b:ac,a:ac}),cc=[`DOCUMENT`,`SRGB`,`DISPLAY_P3_V4`],lc=Cs(cc),uc=[`fontFamily`,`fontSize`,`fontStyle`,`fontWeight`,`letterSpacing`,`lineHeight`,`paragraphSpacing`,`paragraphIndent`],dc=[`PARENT`,`VIEWPORT`],fc=[`IN_CUBIC`,`OUT_CUBIC`,`INOUT_CUBIC`,`LINEAR`,`IN_BACK_CUBIC`,`OUT_BACK_CUBIC`,`INOUT_BACK_CUBIC`,`CUSTOM_CUBIC`,`SPRING`,`GENTLE_SPRING`,`CUSTOM_SPRING`,`SPRING_PRESET_ONE`,`SPRING_PRESET_TWO`,`SPRING_PRESET_THREE`,`HOLD`,`EASE_IN`],pc=[`add`,`subtract`,`multiply`,`divide`,`negate`,`equal`,`notEqual`,`less`,`lessOrEqual`,`greater`,`greaterOrEqual`,`and`,`or`,`not`,`text`,`truthy`,`if`],mc=[`ALL_SCOPES`,`TEXT_CONTENT`,`CORNER_RADIUS`,`WIDTH_HEIGHT`,`GAP`,`ALL_FILLS`,`FRAME_FILL`,`SHAPE_FILL`,`TEXT_FILL`,`STROKE`,`STROKE_FLOAT`,`EFFECT_FLOAT`,`EFFECT_COLOR`,`OPACITY`,`FONT_STYLE`,`FONT_FAMILY`,`FONT_SIZE`,`LINE_HEIGHT`,`LETTER_SPACING`,`PARAGRAPH_SPACING`,`PARAGRAPH_INDENT`,`FONT_VARIATIONS`,`TRANSFORM`],hc=[`WEB`,`ANDROID`,`iOS`],gc=[`none`,`px`,`rem`,`%`,`ms`,`s`,`deg`],_c=/^[A-Za-z_][\w-]*$/,vc=H({aliasId:W()}),yc=H({expression:xs(`COMPOSE_COLOR`),color:Ds([vc,sc]),opacity:Ds([vc,ac])}),bc=H({x1:ac,y1:ac,x2:ac,y2:ac}),xc=G(ac,ss(0)),Sc=H({easing:Cs(fc),bezier:U(bc),spring:U(H({stiffness:xc,damping:xc,mass:G(ac,ts(0)),type:U(Cs([`NORMALIZED`,`PHYSICAL`])),platform:U(Cs([`IOS_WEB`,`ANDROID`]))}))}),Cc=H({variable:W()}),wc=H({duration:U(Ds([G(V(),es(),ss(0)),Cc])),easing:U(Ds([W(),Cc,Sc]))}),Tc=H({propertyId:W(),on:U(W()),off:U(W())});function Ec(e){return e.max>e.min&&e.step>0}let Dc=G(H({min:G(V(),es()),max:G(V(),es()),step:G(V(),es()),default:G(V(),es())}),$o(e=>Ec(e),`A number value needs max above min and a positive step`)),Oc={rest:U(W()),hover:U(W()),pressed:U(W()),focus:U(W()),disabled:U(W()),invalid:U(W())},kc=H({propertyId:W(),...Oc}),Ac=H({kind:Cs(Xs),booleans:ws(W(),Tc),texts:U(ws(W(),H({propertyId:W()})),{}),numbers:ws(W(),Dc),parts:ws(W(),W()),states:U(kc),transition:U(H({duration:G(V(),es(),ss(0)),easing:Sc,durationVariableId:U(W()),easingVariableId:U(W())}))});function jc(e){if(e.states?.invalid===void 0||ic(e.kind))return e;let{invalid:t,...n}=e.states;return{...e,states:n}}let Mc=G(Ac,ds(jc));({...Oc});let Nc={author:hs(W(),``),authorColor:hs(U(H({r:V(),g:V(),b:V(),a:V()})),void 0),agent:hs(U(W()),void 0),text:hs(W(),``),createdAt:hs(W(),``),deleted:U(vs())},Pc=H({id:W(),...Nc}),Fc=H({id:W(),pageId:W(),pageName:U(W()),nodeId:U(Ss(W())),nodeName:U(Ss(W())),offsetX:U(V()),offsetY:U(V()),x:hs(V(),0),y:hs(V(),0),...Nc,updatedAt:hs(W(),``),resolved:hs(vs(),!1),resolvedAt:U(Ss(W())),replies:hs(z(Pc),[])}),Ic=G(z(Os()),ds(e=>e.flatMap(e=>{let t=js(Fc,e);if(!t.success)return[];let n=t.output;return[{...n,updatedAt:n.updatedAt||n.createdAt}]}))),Lc=[`png`,`jpg`,`webp`,`svg`,`pdf`,`lottie`,`dotlottie`,`pptx`,`drawio`,`md`,`design-md`,`spec`];function Rc(e){return Lc.some(t=>t===e)}let zc={suffix:``,contentsOnly:!0,useAbsoluteBounds:!1,colorProfile:`DOCUMENT`,svgOutlineText:!0,svgIdAttribute:!1,svgSimplifyStroke:!0};function Bc({scale:e,format:t,size:n,...r}){let i=rn(r,(e,t)=>e===void 0||e===zc[t]);return n?{scale:e,format:t,size:n,...i}:{scale:e,format:t,...i}}function Vc(e){return Math.min(1024,Math.max(.01,e))}let Hc=[`fast`,`smaller`,`smallest`],Uc=H({name:G(W(),us(/^[a-z0-9]+(?:-[a-z0-9]+)*:[a-z0-9]+(?:[-_.][a-z0-9]+)*$/)),glyph:U(W()),options:U(ws(W(),Ds([V(),W()])))}),Wc=[`fill`,`stroke`],Gc=G(z(Ds([Cs(Wc),H({paint:Cs(Wc),opacities:z(G(V(),ss(0),as(1)))})])),os(1)),Kc=H({percent:G(V(),es(),ss(0),as(1e4)),basis:Cs(dc),size:G(V(),es(),ss(0),as(ui))}),qc=H({width:U(Kc),height:U(Kc)}),Jc=G(W(),cs(),is(2048)),Yc=ks(`kind`,[H({kind:xs(`file`),path:Jc}),H({kind:xs(`bucket`),endpoint:Jc,bucket:Jc,documentId:Jc}),H({kind:xs(`cloud`),origin:Jc,workspaceId:Jc}),H({kind:xs(`community`)})]),Xc=H({key:W(),type:Cs([`COMPONENT`,`COMPONENT_SET`,`STYLE`,`VARIABLE_COLLECTION`]),name:W(),description:U(W(),``),contentHash:W()}),Zc=G(H({libraryId:W(),revisionId:W(),enabled:U(Os()),name:U(Os()),location:U(Os()),assets:U(Os())}),ds(({libraryId:e,revisionId:t,enabled:n,name:r,location:i,assets:a})=>{let o={libraryId:e,revisionId:t,enabled:n===!0};typeof r==`string`&&r&&(o.name=r);let s=js(Yc,i);s.success&&(o.location=s.output);let c=js(z(Xc),a);return c.success&&(o.assets=c.output),o})),Qc=H({source:W(),format:Cs([`json`,`lottie`]),frameRate:G(V(),es(),ts(0)),fingerprint:W(),leftOut:U(z(Cs([`mask`,`matte`,`effect`,`text`,`missing-image`,`layer-kind`,`time-remap`,`shape-morph`,`skew`,`trim`,`trim-offset`,`gradient`,`repeater`,`merged-path`,`rounded-corners`,`offset-path`,`zig-zag`,`twist`,`pucker-bloat`]))),detached:U(xs(!0))}),$c=H({position:oc,left:U(oc),right:U(oc),top:U(oc),bottom:U(oc)}),el=G(ac,ns(),ss(2),as(32)),tl=H({image:G(W(),cs()),mesh:G(H({columns:el,rows:el,points:z($c),colors:z(sc)}),$o(e=>e.points.length===e.columns*e.rows&&e.colors.length===e.columns*e.rows,`A mesh has one point and one colour for each of its columns × rows`)),frame:U(H({width:G(ac,ss(0)),height:G(ac,ss(0)),key:G(W(),cs())}))}),nl={x1:.42,y1:0,x2:.58,y2:1},rl={IN_CUBIC:{x1:.42,y1:0,x2:1,y2:1},EASE_IN:{x1:.42,y1:0,x2:1,y2:1},OUT_CUBIC:{x1:0,y1:0,x2:.58,y2:1},INOUT_CUBIC:nl,LINEAR:{x1:0,y1:0,x2:1,y2:1},IN_BACK_CUBIC:{x1:.3,y1:-.05,x2:.7,y2:-.5},OUT_BACK_CUBIC:{x1:.45,y1:1.45,x2:.8,y2:1},INOUT_BACK_CUBIC:{x1:.7,y1:-.4,x2:.4,y2:1.4}},il={GENTLE_SPRING:{stiffness:100,damping:15,mass:1},SPRING_PRESET_ONE:{stiffness:300,damping:20,mass:1},SPRING_PRESET_TWO:{stiffness:600,damping:15,mass:1},SPRING_PRESET_THREE:{stiffness:80,damping:20,mass:1}};function al(e){return typeof e==`object`&&`easing`in e}function ol(e){if(e===`HOLD`)return{easing:e};if(e===`CUSTOM_CUBIC`)return{easing:e,bezier:{...nl}};if(e===`CUSTOM_SPRING`||e===`SPRING`)return{easing:e,spring:sl(0)};let t=il[e];if(t)return{easing:e,spring:{...t}};let n=rl[e];return n?{easing:e,bezier:{...n}}:{easing:e}}function sl(e){return{stiffness:100,damping:20*(1-Math.min(1,Math.max(0,e))),mass:1}}let cl=[`position`,`scale`,`rotation`,`size`,`opacity`,`path`,`text_stagger`],q=(e,t)=>({type:`number`,default:e,...t&&{unit:t}}),ll={delay:q(0,`s`),duration:q(.5,`s`),easing:{type:`easing`,default:ol(`OUT_CUBIC`)}};q(200),q(200),q(200),q(0),q(0),{...ll},q(120,`%`),q(120,`%`),q(100,`%`),q(120,`%`),q(100,`%`),q(120,`%`),q(100,`%`),{...ll},q(180,`°`),q(180,`°`),q(0,`°`),{...ll},q(50),q(50),q(50),q(100),q(100),{...ll},q(0,`%`),q(0,`%`),q(100,`%`),{...ll},q(10,`%`),q(100,`%`),q(0,`%`),q(20,`%`),q(80,`%`),q(0,`%`),q(100,`%`),{...ll},q(40,`px`),q(180,`°`),q(120,`%`),q(0,`%`),q(20,`px`),q(50,`%`),q(50,`%`),q(50,`%`),{...ll};let ul=G(V(),es());wc.entries.easing;let dl=H({operation:Cs([`SET`,`OFFSET`,`SCALE`]),keyframes:z(H({time:ul,easing:Sc,easingVariableId:U(W()),points:z(ul),segments:z(ul)}))}),fl=H({type:G(W(),cs(),is(100)),id:U(W()),props:U(ws(W(),Os())),children:U(z(bs(()=>fl)))}),pl=H({image:G(W(),cs()),preset:H({components:G(z(fl),os(1)),structureVersion:U(V())}),frame:U(H({width:G(V(),es(),ss(0)),height:G(V(),es(),ss(0)),preset:G(W(),cs())})),baked:U(H({index:G(V(),ns(),ss(0)),visible:vs(),opacity:G(V(),es(),ss(0),as(1))}))}),ml=H({kind:Cs([`heading`,`paragraph`,`list`,`quote`,`code`,`rule`,`instance`,`tokens`,`raw`]),source:G(W(),is(1e6))}),hl=G(H({preset:U(W()),states:G(z(H({id:G(W(),cs()),name:G(W(),fs(),cs(),is(100)),color:H({r:G(V(),ss(0),as(1)),g:G(V(),ss(0),as(1)),b:G(V(),ss(0),as(1)),a:G(V(),ss(0),as(1))})})),os(1))}),$o(({states:e})=>new Set(e.map(e=>e.id)).size===e.length,`Status ids must be unique`)),gl=G(W(),cs()),_l=G(V(),ns(),ss(1),as(1e5)),vl=H({url:G(W(),$o(e=>URL.canParse(e)&&/^https?:$/.test(new URL(e).protocol))),viewport:H({width:_l,height:_l})}),yl=[`AUTO`,`LTR`,`RTL`],bl=G(H({x:V(),y:V(),width:V(),height:V()}),$o(({x:e,y:t,width:n,height:r})=>Number.isFinite(e+t+n+r)&&n>0&&r>0)),xl=G(ys(e=>typeof e==`object`&&!!e&&!Array.isArray(e)),ds(e=>Object.fromEntries(Object.entries(e).filter(e=>typeof e[1]==`string`)))),Sl=G(ws(W(),Os()),ds(e=>Object.fromEntries(Object.entries(e).flatMap(([e,t])=>{let n=js(xl,t);return/^\d+$/.test(e)&&n.success?[[e,n.output]]:[]})))),Cl=z(G(H({scale:G(V(),es()),format:ys(Rc),suffix:U(W()),size:U(H({type:Cs([`WIDTH`,`HEIGHT`]),value:G(V(),es())})),contentsOnly:U(vs()),useAbsoluteBounds:U(vs()),colorProfile:U(lc),svgOutlineText:U(vs()),svgIdAttribute:U(vs()),svgSimplifyStroke:U(vs())}),ds(e=>({...e,scale:Vc(e.scale)})))),wl=G(H({identity:H({libraryId:W(),assetKey:W(),revisionId:W()}),sourceNodeId:U(Os()),readOnly:U(Os()),contentHash:U(Os())}),ds(({identity:e,sourceNodeId:t,readOnly:n,contentHash:r})=>({identity:e,sourceNodeId:typeof t==`string`?t:null,readOnly:n===!0,...typeof r==`string`?{contentHash:r}:{}}))),Tl=G(z(Os()),ds(e=>e.flatMap(e=>{let t=js(Zc,e);return t.success?[t.output]:[]}))),El=G(z(Os()),ds(e=>Js(e.filter(e=>typeof e==`string`&&e.length>0&&e.length<=128)))),Dl=G(W(),fs(),cs(),is(1e3)),Ol=H({unit:U(Cs(gc)),expressions:U(ws(W(),H({css:Dl,resolved:U(G(V(),es()))})))}),kl=H({version:xs(1),kind:Cs([`fill`,`stroke`]),index:V(),color:H({h:V(),c:V(),l:V(),a:hs(U(V()),void 0)})}),Al=H({libraryId:W(),revisionId:W(),name:W(),catalogSource:U(W())}),J={textDirection:Ms(`textDirection`,`format`,yl),layoutDirection:Ms(`layoutDirection`,`format`,yl),relativeSize:K(`relativeSize`,`format`,qc),nodeType:Ms(`nodeType`,`format`,[`COMPONENT_SET`,`SPEC`]),boundVariables:K(`boundVariables`,`format`,xl),textRunBindings:K(`textRunBindings`,`format`,Sl),exportSettings:K(`exportSettings`,`format`,Cl),textPathBox:K(`textPathBox`,`format`,bl),librarySource:K(`librarySource`,`bookkeeping`,wl),libraryLayer:K(`libraryLayer`,`bookkeeping`,G(W(),cs(),is(1024))),documentId:K(`documentId`,`bookkeeping`,G(W(),cs(),is(64))),enabledLibraries:K(`enabledLibraries`,`bookkeeping`,Tl),publishedLibraryRevision:K(`publishedLibraryRevision`,`bookkeeping`,H({revision:Os(),images:z(Ts([W(),W()]))})),sourceLibraryPublication:K(`sourceLibraryPublication`,`bookkeeping`,Al),thumbnail:K(`thumbnail`,`bookkeeping`,G(W(),cs(),is(64))),comments:K(`comments`,`bookkeeping`,Ic),statuses:K(`statuses`,`bookkeeping`,hl),figCompression:Ms(`figCompression`,`bookkeeping`,Hc),lintIgnores:K(`lintIgnores`,`bookkeeping`,El),status:K(`status`,`format`,gl),token:K(`token`,`format`,Ol),modeConditions:K(`modeConditions`,`format`,ws(W(),Dl)),modeAttribute:K(`modeAttribute`,`format`,G(W(),fs(),is(100),us(_c))),libraryModes:K(`libraryModes`,`format`,ws(W(),W())),okhcl:K(`okhcl`,`content`,kl),behaviour:K(`behaviour`,`content`,Mc),listingPart:Ms(`listingPart`,`content`,rc),icon:K(`icon`,`content`,Uc),iconTint:K(`iconTint`,`content`,Gc),lottie:K(`lottie`,`content`,Qc),shapeTrack:K(`shapeTrack`,`format`,dl),webPage:K(`webPage`,`content`,vl),shader:K(`shader`,`content`,pl),mesh:K(`mesh`,`content`,tl),specBlock:K(`specBlock`,`content`,ml),designSystem:K(`designSystem`,`content`,xs(!0)),shaderFrame:K(`shaderFrame`,`format`,xs(!0))},jl=Object.values(J).filter(e=>e.role===`content`);Object.values(J).filter(e=>e.role!==`content`);function Ml(e){return Ps(e.pluginData,J.specBlock)??null}function Nl(e,t){return t.type===`TEXT`?t:e.getChildren(t.id).find(e=>e.type===`TEXT`)}let Pl=new Set([`heading`,`paragraph`,`list`,`quote`,`code`]);function Fl(e,t,n){return e.closest(n.id,e=>e.parentId===t.id)}function Il(e,t){let n=Ml(t);return n&&Pl.has(n.kind)?Nl(e,t):void 0}let Ll={complete:()=>!0,text:(e,t,n)=>{if(n){let r=Fl(e,t,n);return r?Il(e,r):void 0}for(let n of e.getChildren(t.id)){let t=Il(e,n);if(t)return t}},embeds:e=>Ml(e)?.kind===`instance`,rotates:!0,resizes:!0,namedByText:!1,textSelection:`caret`};({white:{r:1,g:1,b:1,a:1},gray:{r:230/255,g:230/255,b:230/255,a:1},red:{r:1,g:175/255,b:163/255,a:1},orange:{r:1,g:211/255,b:168/255,a:1},yellow:{r:1,g:226/255,b:153/255,a:1},green:{r:179/255,g:239/255,b:189/255,a:1},teal:{r:179/255,g:244/255,b:239/255,a:1},blue:{r:168/255,g:218/255,b:1,a:1},violet:{r:211/255,g:189/255,b:1,a:1},pink:{r:1,g:168/255,b:219/255,a:1}}).blue;function Rl(e,t=1){return{type:`SOLID`,color:{...e},opacity:t,visible:!0}}function zl(e=1){let t=20*e;return{layoutMode:`VERTICAL`,primaryAxisAlign:`SPACE_BETWEEN`,counterAxisAlign:`MIN`,primaryAxisSizing:`HUG`,counterAxisSizing:`FIXED`,itemSpacing:16*e,paddingTop:t,paddingRight:t,paddingBottom:t,paddingLeft:t,minHeight:240*e,cornerRadius:0,clipsContent:!1}}let Bl={textAutoResize:`HEIGHT`,layoutAlignSelf:`STRETCH`};function Vl(e,t=1,n=e===`body`?16*t:12*t){return{name:e===`body`?`Text`:`Author`,fontFamily:`Inter`,fontWeight:500,fontSize:n,lineHeight:e===`body`?Br(150):zr(16*t),letterSpacing:Br(-1.1),textAlignHorizontal:`LEFT`,textAlignVertical:`TOP`,...Bl,fills:[Rl(di,e===`body`?.8:128/255)]}}function Hl(e){return e?e.fontSize/12:1}function Ul(e,t){let n=e.getChildren(t.id);if(n.length!==2)return null;let[r,i]=n;return r.type!==`TEXT`||i.type!==`TEXT`?null:{body:r,author:i}}let Wl={complete:(e,t)=>Ul(e,t)!==null,text:(e,t)=>Ul(e,t)?.body,rotates:!1,resizes:!1,namedByText:!0,textSelection:`all`};function Gl(e,t,n={},r={}){let i=n.scale??1,a=t.width-40*i,o=Vl(`body`,i),s=Vl(`author`,i);return{body:e.createNode(`TEXT`,t.id,{...o,width:a,height:Rr(o.lineHeight??null,o.fontSize??0)??void 0,text:n.text??``,...r.body}),author:e.createNode(`TEXT`,t.id,{...s,width:a,height:Rr(s.lineHeight??null,s.fontSize??0)??void 0,text:n.author??``,visible:n.authorVisible??!0,...r.author})}}let Kl={SHAPE_WITH_TEXT:Ho,STICKY:Wl,CONNECTOR:xo,SPEC:Ll},ql=new Set(Object.keys(Kl));function Jl(e){return Yl(e)?Kl[e.type]:void 0}function Yl(e){return ql.has(e.type)}function Xl(e,t){let n=Jl(e);return!n?.sized||t.width===void 0&&t.height===void 0?t:{...n.sized(t,e),...t}}function Zl(e,t){let n=0;for(let r of e)for(let e=0;e<r.length;e++){let i=r[e],a=r[(e+1)%r.length],o=(a.x-i.x)*(t.y-i.y)-(t.x-i.x)*(a.y-i.y);i.y<=t.y?a.y>t.y&&o>0&&n++:a.y<=t.y&&o<0&&n--}return n}function Ql(e,t,n){let r=Zl(e,n);return t===`EVENODD`?r%2!=0:r!==0}function $l(e,t,n){let r=n.x-t.x,i=n.y-t.y,a=r*r+i*i,o=a===0?0:Math.max(0,Math.min(1,((e.x-t.x)*r+(e.y-t.y)*i)/a));return Math.hypot(e.x-(t.x+o*r),e.y-(t.y+o*i))}function eu(e,t){let n=1/0;for(let r of e){r.length===1&&(n=Math.min(n,Math.hypot(t.x-r[0].x,t.y-r[0].y)));for(let e=0;e+1<r.length;e++)n=Math.min(n,$l(t,r[e],r[e+1]))}return n}function tu(e){let{handleFrom:t,handleTo:n}=e;return t.x===0&&t.y===0&&n.x===0&&n.y===0}function nu(e){let{from:t,to:n}=e;return[{x:t.x+e.handleFrom.x,y:t.y+e.handleFrom.y},{x:n.x+e.handleTo.x,y:n.y+e.handleTo.y}]}function ru(e,t){let{from:n,to:r}=e;if(tu(e))return{x:n.x+(r.x-n.x)*t,y:n.y+(r.y-n.y)*t};let[i,a]=nu(e);return Nn(n,i,a,r,t)}function iu(e,t,n,r,i=0){let a=bo(e,t)?.line,o=a?.vectorNetwork;if(!a||!o)return!1;let s=R.invert(Ca(a,e));if(!s)return!1;let[c,l]=R.mapPoints(s,[n,r]),u={x:c,y:l},d=(a.strokes[0]?.weight??a.strokeWeight)/2+4+i;return o.segments.some(e=>{let t={from:o.vertices[e.start],to:o.vertices[e.end],handleFrom:e.tangentStart,handleTo:e.tangentEnd};if(tu(t))return $l(u,t.from,t.to)<=d;let n=t.from;for(let e=1;e<=24;e++){let r=ru(t,e/24);if($l(u,n,r)<=d)return!0;n=r}return!1})}function au(e){return e.itemReverseZIndex&&e.layoutMode!==`NONE`?e.childIds.toReversed():e.childIds}function ou(e){return e.maskType===`VECTOR`?{...e,fills:e.fills.map(e=>({...e,opacity:1,color:{...e.color,a:1}}))}:e}function su(e){return e.visible&&e.isMask}function cu(e,t){let n=[],r=0;for(;r<e.length;){if(!t(e[r])){r++;continue}let i=r;for(;r<e.length&&t(e[r]);)r++;let a=r;for(;r<e.length&&!t(e[r]);)r++;n.push({start:i,maskedStart:a,end:r})}return n}let lu={ARROW_EQUILATERAL:cr,TRIANGLE_FILLED:dr,DIAMOND_FILLED:fr};function uu(e,t,n,r,i){for(let{x:a,y:o,angle:s,cap:c}of ir(e,t)){if(c===`CIRCLE_FILLED`){if(Math.hypot(r.x-a,r.y-o)<=pr(n)+i)return!0;continue}if(c===`ARROW_LINES`){if(lr(a,o,s,n).some(e=>$l(r,e.from,e.to)<=n/2+i))return!0;continue}let e=lu[c](a,o,s,n);if(Ql([e],`NONZERO`,r)||eu([[...e,e[0]]],r)<=i)return!0}return!1}function du(e){return(e.independentCorners?[e.topLeftRadius,e.topRightRadius,e.bottomRightRadius,e.bottomLeftRadius]:[e.cornerRadius,e.cornerRadius,e.cornerRadius,e.cornerRadius]).map(e=>Math.max(0,e))}function fu(e,t,n){let[r,i,a,o]=n,s=(e,t,n)=>t+n>e?Math.max(0,e)/(t+n):1,c=s(e,r,i),l=s(t,i,a),u=s(e,a,o),d=s(t,o,r);return[r*Math.min(c,d),i*Math.min(c,l),a*Math.min(l,u),o*Math.min(u,d)]}function pu(e){return fu(e.width,e.height,du(e))}let mu=Math.PI*2,hu={startingAngle:0,endingAngle:mu,innerRadius:0};function gu(e){let{startingAngle:t,endingAngle:n,innerRadius:r}=e.arcData??hu,i=e.width/2,a=e.height/2,o=Ur(t,n),s=o?mu:n-t,c={type:`arc`,rx:i,ry:a,start:t,sweep:s};if(r>0){let e={type:`arc`,rx:i*r,ry:a*r,start:t+s,sweep:-s};return{cx:i,cy:a,contours:o?[[c],[e]]:[[c,e]]}}return{cx:i,cy:a,contours:[o?[c]:[c,{type:`centre`}]]}}let _u={min:3,max:60},vu=(e,t)=>({x:e.x-t.x,y:e.y-t.y}),yu=(e,t,n)=>({x:e.x+t.x*n,y:e.y+t.y*n});function bu(e){let t=Math.hypot(e.x,e.y);return t>0?{x:e.x/t,y:e.y/t}:{x:0,y:0}}function xu(e,t){let n={x:-e.y,y:e.x};return n.x*t.x+n.y*t.y<0?{x:e.y,y:-e.x}:n}function Su(e){let t=Zr(e),n=t.length,r=e=>t[(e+n)%n],i=t.map((e,t)=>{let n=bu(vu(e,r(t-1))),i=bu(vu(r(t+1),e)),a=Math.min(1,Math.max(-1,n.x*i.x+n.y*i.y)),o=Math.acos(a);return{vertex:e,incoming:n,outgoing:i,turn:o,factor:Math.tan(o/2)}}),a=e=>{let t=i[(e+n)%n],r=i[(e+1+n)%n],a=Math.hypot(r.vertex.x-t.vertex.x,r.vertex.y-t.vertex.y),o=t.factor+r.factor;return o>0?a/o:1/0},o=Math.max(0,e.cornerRadius);return i.map(({factor:e,...t},n)=>{let r=Math.min(o,a(n-1),a(n));return{...t,radius:r,extent:r*e}})}function Cu(e,t){let{radius:n,extent:r}=e,i=(1+t)*r,a=e.turn*t/2,o=n*Math.tan(a/2),s=o*Math.cos(a),c=o*Math.sin(a),l=(i-(r-n*Math.sin(a)-c)-s-c)/3;return{p:i,a:2*l,b:l,c:s,d:c,ease:a}}function wu(e,t,n){let r=xu(e,t);return{x:e.x*Math.cos(n)+r.x*Math.sin(n),y:e.y*Math.cos(n)+r.y*Math.sin(n)}}function Tu(e,t,n){return{type:`C`,x1:e.x,y1:e.y,x2:t.x,y2:t.y,x:n.x,y:n.y}}function Eu(e,t){let{vertex:n,incoming:r,outgoing:i,radius:a,turn:o}=e,{p:s,a:c,b:l,c:u,d,ease:f}=t,p={x:-r.x,y:-r.y},m=yu(n,p,s),h=yu(n,i,s),g=xu(r,i),_=xu(i,p),v=yu(yu(m,r,c+l+u),g,d),y=yu(yu(h,i,-(c+l+u)),_,d),b=[];f>0&&b.push(Tu(yu(m,r,c),yu(m,r,c+l),v));let x=o-2*f;if(x>0){let e=4/3*Math.tan(x/4)*a,t=wu(r,i,f),n=wu(i,r,f);b.push(Tu(yu(v,t,e),yu(y,n,-e),y))}return f>0&&b.push(Tu(yu(h,i,-(c+l)),yu(h,i,-c),h)),b}function Du(e,t){let n=e.length,r=(e,t)=>Math.hypot(t.vertex.x-e.vertex.x,t.vertex.y-e.vertex.y)*e.extent/(e.extent+t.extent);return e.reduce((t,i,a)=>{if(!(i.extent>0))return t;let o=Math.min(r(i,e[(a-1+n)%n]),r(i,e[(a+1)%n]));return Math.min(t,o/i.extent-1)},Math.min(Math.max(t,0),1))}function Ou(e){let t=Su(e),n=Math.max(0,Du(t,e.cornerSmoothing)),r=[],i=null,a=({x:e,y:t})=>{i&&Math.hypot(e-i.x,t-i.y)<1e-6||(r.push({type:i?`L`:`M`,x:e,y:t}),i={x:e,y:t})};for(let e of t){if(!(e.radius>0)||!(e.turn>0)){a(e.vertex);continue}let t=Cu(e,n);a(yu(e.vertex,{x:-e.incoming.x,y:-e.incoming.y},t.p));for(let n of Eu(e,t))r.push(n),n.type===`C`&&(i={x:n.x,y:n.y})}return r.push({type:`Z`}),r}function ku(e,t){for(let n of t)e.push(n)}function Au(e){let t=-1/0;for(let n of e){if(Number.isNaN(n))return NaN;n>t&&(t=n)}return t}function ju(e){let t=1/0;for(let n of e){if(Number.isNaN(n))return NaN;n<t&&(t=n)}return t}let Mu=65536;function Nu(e,t,n,r,i){let a=Math.max(Math.hypot(e.x-2*t.x+n.x,e.y-2*t.y+n.y),Math.hypot(t.x-2*n.x+r.x,t.y-2*n.y+r.y)),o=Math.ceil(Math.sqrt(6*a/(8*i)));return Math.min(Mu,Math.max(1,o))}function Pu(e,t,n,r,i){let a=Nu(e,t,n,r,i),o=[];for(let i=1;i<=a;i++)o.push(Nn(e,t,n,r,i/a));return o}function Fu(e,t,n){if(!Number.isInteger(t)||t<0)return null;let r=e.segments.at(t);if(!r||r.start<0||r.end<0)return null;let i=e.vertices.at(r.start),a=e.vertices.at(r.end);if(!i||!a)return null;let{tangentStart:o,tangentEnd:s}=r;return o.x===0&&o.y===0&&s.x===0&&s.y===0?[i,a]:[i,...Pu(i,{x:i.x+o.x,y:i.y+o.y},{x:a.x+s.x,y:a.y+s.y},a,n)]}function Iu(e,t,n){let{segments:r}=e,i=r.at(t[0]??-1),a=r.at(t[1]??-1);if(!i)return[];let o=!a||i.end===a.start||i.end===a.end?i.start:i.end,s=[];for(let i of t){let t=r.at(i),a=Fu(e,i,n);if(!t||!a)continue;let c=t.start===o;ku(s,c?a:a.toReversed()),o=c?t.end:t.start}return s}function Lu(e,t){let n=[];for(let r of zn(e.segments)){let i=r.start,a=[];for(let o of r.segments){let r=e.segments[o],s=r.start===i;i=s?r.end:r.start;let c=Fu(e,o,t);if(!c){a.length>1&&n.push(a),a=[];continue}let l=s?c:c.toReversed();ku(a,a.length>0?l.slice(1):l)}a.length>1&&n.push(a)}return n}function Ru(e,t){let n=[],r=[],i=()=>{r.length>1&&n.push(r),r=[]};return ci(e,(e,n)=>{if(e===oi.CLOSE)return i();if(e===oi.MOVE){i(),r.push({x:n[0],y:n[1]});return}let a={x:n[n.length-2],y:n[n.length-1]},o=r.at(-1);if(!o||e===oi.LINE)r.push(a);else if(e===oi.QUAD){let e={x:n[0],y:n[1]},i={x:o.x+2/3*(e.x-o.x),y:o.y+2/3*(e.y-o.y)},s={x:a.x+2/3*(e.x-a.x),y:a.y+2/3*(e.y-a.y)};ku(r,Pu(o,i,s,a,t))}else ku(r,Pu(o,{x:n[0],y:n[1]},{x:n[2],y:n[3]},a,t))}),i(),n}function zu(e,t){let n=[],r=[];for(let i of e){if(i.type===`Z`||i.type===`M`){r.length>1&&n.push(r),r=i.type===`M`?[{x:i.x,y:i.y}]:[];continue}let e=r.at(-1)??{x:0,y:0};i.type===`C`?ku(r,Pu(e,{x:i.x1,y:i.y1},{x:i.x2,y:i.y2},{x:i.x,y:i.y},t)):r.push({x:i.x,y:i.y})}return r.length>1&&n.push(r),n}function Bu(e,t,n,r,i,a,o){let s=Math.max(n,r),c=s>o?2*Math.acos(Math.max(-1,1-o/s)):Math.PI/2,l=Math.min(Mu,Math.max(1,Math.ceil(Math.abs(a-i)/Math.max(c,.001)))),u=[];for(let o=0;o<=l;o++){let s=i+(a-i)*o/l;u.push({x:e+n*Math.cos(s),y:t+r*Math.sin(s)})}return u}function Vu(e){let t=e.at(0),n=e.at(-1);return!t||!n||t.x===n.x&&t.y===n.y?e:[...e,t]}function Hu(e,t=`NONZERO`){return{areas:[{windingRule:t,contours:e}],lines:e.map(Vu)}}function Uu(e,t){let{width:n,height:r}=e,[i,a,o,s]=pu(e),c=(e,n,r,i)=>r>0?Bu(e,n,r,r,i,i+Math.PI/2,t):[{x:e,y:n}];return[...c(n-a,a,a,-Math.PI/2),...c(n-o,r-o,o,0),...c(s,r-s,s,Math.PI/2),...c(i,i,i,Math.PI)]}function Wu(e,t){let{width:n,height:r}=e,[i,a,o,s]=pu(e),c=Math.PI/4,l=(e,n,r,i)=>r>0?Bu(e,n,r,r,i,i+c,t):[{x:e,y:n}];return{lines:[[...l(i,i,i,5*c),...l(n-a,a,a,-2*c)],[...l(n-a,a,a,-c),...l(n-o,r-o,o,0)],[...l(n-o,r-o,o,c),...l(s,r-s,s,2*c)],[...l(s,r-s,s,3*c),...l(i,i,i,4*c)]],lineWeights:[...ei(e)]}}function Gu(e,t){let{cx:n,cy:r,contours:i}=gu(e);return i.map(e=>e.flatMap(e=>e.type===`centre`?[{x:n,y:r}]:Bu(n,r,e.rx,e.ry,e.start,e.start+e.sweep,t)))}function Ku(e,t){let n=e.vectorNetwork,r=e.fillGeometry.map(e=>({windingRule:e.windingRule,contours:e.commandsBlob.length>0?Ru(e.commandsBlob,t):[]}));if(!n)return r.length===0&&e.strokeGeometry.length===0?null:{areas:r,lines:[],strokeAreas:e.strokeGeometry.map(e=>({windingRule:e.windingRule,contours:e.commandsBlob.length>0?Ru(e.commandsBlob,t):[]}))};let i=new Map;for(let e of n.segments)i.set(e.start,(i.get(e.start)??0)+1),i.set(e.end,(i.get(e.end)??0)+1);let a=[],o=[];for(let[e,r]of n.segments.entries()){let s=Fu(n,e,t);s&&(a.push(s),o.push([i.get(r.start)===1,i.get(r.end)===1]))}let s=o.some(([e,t])=>e||t),c=n.regions.length===0&&(s||e.strokeGeometry.length===0);return r.length>0?{areas:r,lines:a,lineEnds:o,strokeCentered:c}:{areas:n.regions.length>0?n.regions.map(e=>({windingRule:e.windingRule,contours:e.loops.map(e=>Iu(n,e,t))})):[{windingRule:`NONZERO`,contours:Lu(n,t)}],lines:a,lineEnds:o,strokeCentered:c}}function qu(e,t){switch(e.type){case`RECTANGLE`:case`ROUNDED_RECTANGLE`:{let n=Hu([Uu(e,t)]);return e.independentStrokeWeights?{...n,...Wu(e,t)}:n}case`ELLIPSE`:return e.fillGeometry.length>0?Ku(e,t):Hu(Gu(e,t));case`POLYGON`:case`STAR`:return Hu(zu(Ou(e),t));case`LINE`:return{areas:[],lines:[[{x:0,y:0},{x:e.width,y:e.height}]],lineEnds:[[!0,!0]]};case`VECTOR`:return Ku(e,t);default:return null}}let Ju=.25;function Yu(e,t){return Ql(e.contours,e.windingRule,t)}function Xu(e,t){let n=ti(e,t);return Number.isFinite(n)?n:e.strokeWeight}function Zu(e){let t=0;for(let n of e.strokes){if(!Er(n))continue;let r=Xu(e,n),i=e.type===`LINE`||n.align===`OUTSIDE`;t=Math.max(t,i?r:r/2)}let n=e.strokes.filter(Er);return Math.max(t,Zn(n,e.strokeCap,e.vectorNetwork))}function Qu(e,t,n,r){let i=R.invert(Ca(t,e));if(!i)return null;let[a,o]=R.mapPoints(i,[n,r]);return{x:a,y:o}}function $u(e,t,n,r,i){let a=Math.max(1e-6,Math.min(i,r/4)/4);for(let i of e)for(let e=0;e+1<i.length;e++){let o=i[e],s=i[e+1];if(o.x===s.x&&o.y===s.y||$l(n,o,s)>r)continue;let c=s.x-o.x,l=s.y-o.y,u=Math.hypot(c,l),d=-l/u,f=c/u,p=((n.x-o.x)*c+(n.y-o.y)*l)/(u*u),m=Math.abs((n.x-o.x)*d+(n.y-o.y)*f),h=Math.sqrt(Math.max(0,r*r-m*m))/u,g=Math.max(0,p-h),_=Math.min(1,p+h);for(let e=0;e<=8;e++){let n=g+(_-g)*e/8,r=o.x+c*n,i=o.y+l*n,s=t(r+d*a,i+f*a),u=t(r-d*a,i-f*a);if(s!==null&&u!==null&&s!==u)return!0}}return!1}function ed(e,t,n){let r={distance:eu([e],n),beyond:0,across:0};if(!t||e.length<2)return r;let i=[[t[0],e[0],e[1]],[t[1],e[e.length-1],e[e.length-2]]];for(let[e,t,a]of i){if(!e)continue;let i=t.x-a.x,o=t.y-a.y,s=Math.hypot(i,o);if(s===0)continue;let c=((n.x-t.x)*i+(n.y-t.y)*o)/s;c<=0||Math.hypot(n.x-t.x,n.y-t.y)>r.distance+1e-9||(r.beyond=c,r.across=Math.abs((n.x-t.x)*o-(n.y-t.y)*i)/s)}return r}function td(e,t,n){let r=(t,n)=>e.areas.some(e=>Yu(e,{x:t,y:n})),i=e.areas.flatMap(e=>e.contours.map(nd)),{strokeAreas:a}=e;return{inside:r(t.x,t.y),local:t,edgeWithin:e=>$u(i,r,t,e,n),lines:e.lines.map((n,r)=>ed(n,e.lineEnds?.[r],t)),lineWeights:e.lineWeights,closed:e.areas.some(e=>e.contours.length>0),centered:e.strokeCentered,strokeAreaWithin:a?e=>a.some(e=>Yu(e,t))||$u(a.flatMap(e=>e.contours.map(nd)),(e,t)=>a.some(n=>Yu(n,{x:e,y:t})),t,e,n):void 0}}function nd(e){let t=e.at(0);return t?[...e,t]:e}let rd={UNION:e=>e.some(Boolean),INTERSECT:e=>e.length>0&&e.every(Boolean),SUBTRACT:([e=!1,...t])=>e&&!t.some(Boolean),EXCLUDE:e=>Bs(e).length%2==1};function id(e,t,n){if(t.type===`BOOLEAN_OPERATION`&&t.fillGeometry.length===0)return e.getChildren(t.id).filter(e=>e.visible).flatMap(t=>id(e,t,n));let r=t.type===`BOOLEAN_OPERATION`?qu({...t,type:`VECTOR`,vectorNetwork:null},n):qu(t,n);if(!r)return[];let i=Ca(t,e);return[...r.lines,...r.areas.flatMap(e=>e.contours.map(nd))].map(e=>e.map(e=>{let[t,n]=R.mapPoints(i,[e.x,e.y]);return{x:t,y:n}}))}function ad(e,t,n,r,i){let a=e.getChildren(t.id).filter(e=>e.visible);if(a.length===0)return null;let o=rd[t.booleanOperation??`UNION`],s=(t,n)=>{let r=[];for(let o of a){let a=od(e,o,t,n,i);if(!a)return null;r.push(a.inside)}return o(r)},c=s(n,r);if(c===null)return null;let l={x:n,y:r},u=a.flatMap(t=>id(e,t,i));return{inside:c,edgeWithin:e=>$u(u,s,l,e,i),lines:[],closed:!0,strokeOnEdge:!0}}function od(e,t,n,r,i){if(t.type===`BOOLEAN_OPERATION`&&t.fillGeometry.length===0)return ad(e,t,n,r,i);let a=t.type===`BOOLEAN_OPERATION`?qu({...t,type:`VECTOR`,vectorNetwork:null},i):qu(t,i);if(!a)return null;let o=Qu(e,t,n,r);return o?td(a,o,i):null}function sd(e,t,n){return e===`INSIDE`?n?t:0:e===`OUTSIDE`?n?0:t:t/2}function cd(e,t,n,r){if(n.strokeAreaWithin)return n.strokeAreaWithin(r);let i=n.closed&&!n.centered?t.align:`CENTER`;if(n.strokeOnEdge){let a=Xu(e,t);return n.edgeWithin(sd(i,a,n.inside)+r)}let a=t.cap??e.strokeCap,o=a===`NONE`,s=(e,t)=>o&&e.beyond>0?Math.hypot(e.beyond,Math.max(0,e.across-t))<=r:e.distance<=t+r;if(e.type===`LINE`&&n.local){let i=Xu(e,t);if(!(i>0))return!1;let{start:o,end:c}=gr(e.width,e.height,i,a);if(s(ed([o,c],[!0,!0],n.local),i/2))return!0;if(!Xn(a))return!1;let l={x:0,y:0};return uu({vertices:[o,c],segments:[{start:0,end:1,tangentStart:l,tangentEnd:l}],regions:[]},a,i,n.local,r)}let c=e.type===`VECTOR`?e.vectorNetwork:null;if(c&&n.local){let i=Xu(e,t);if(i>0&&uu(c,a,i,n.local,r))return!0}return n.lines.some((r,a)=>{let o=n.lineWeights?.[a]??Xu(e,t);return o>0&&s(r,sd(i,o,n.inside))})}function ld(e,t,n,r,i=0){let a=od(e,t,n,r,i>0?Math.min(Ju,i/4):Ju);return a?t.fills.filter(Er).length>0&&a.closed&&(a.inside||a.edgeWithin(i))?!0:t.strokes.some(e=>Er(e)&&cd(t,e,a,i)):null}let ud=new Set([`CANVAS`,`FRAME`,`GROUP`,`SECTION`,`COMPONENT`,`COMPONENT_SET`,`INSTANCE`,`SLIDE`,`SLIDE_ROW`,`SLIDE_GRID`,`SPEC`]),dd=new Set([`SLIDE_ROW`,`SLIDE_GRID`]),fd=new Set([`COMPONENT`,`INSTANCE`]);function pd(e){return e.fills.some(Er)||e.strokes.some(Er)}function md(e,t){let n=t.parentId?e.nodes.get(t.parentId):void 0;return n?.type===`CANVAS`||n?.type===`SECTION`}function hd(e,t){return t.type===`FRAME`&&t.layoutMode!==`NONE`&&md(e,t)}function gd(e,t,n){let r=n.get(e.id);if(r!==void 0)return r;let i=e.parentId?t.getNode(e.parentId):void 0,a=ka(e)||(i?gd(i,t,n):!1);return n.set(e.id,a),a}function _d(e,t,n,r,i,a=0){if(!gd(n,r,i)){let i=r.getAbsolutePosition(n.id);return e>=i.x-a&&e<=i.x+n.width+a&&t>=i.y-a&&t<=i.y+n.height+a}let o=Ca(n,r),s=R.invert(o);if(!s)return!1;let[c,l]=R.mapPoints(s,[e,t]);return c>=-a&&c<=n.width+a&&l>=-a&&l<=n.height+a}function vd(e,t=0,n=!1,r=!1,i){return{deep:e,pad:t,instanceBodies:n,locked:r,transformCache:new Map,drawn:i}}function yd(e,t,n,r){return e.drawn?e.drawn(t,{x:n,y:r}):{x:n,y:r}}function bd(e,t,n){return t.type===`COMPONENT`||pd(t)||hd(e,t)?!0:n.instanceBodies&&t.type===`INSTANCE`}function xd(e,t,n){return e.locked||!n?e:t}function Sd(e,t,n,r,i){if(r.type===`GROUP`){let a=yd(i,r,t,n);if(!i.drawn&&!_d(a.x,a.y,r,e,i.transformCache,i.pad))return null;let o=Td(e,t,n,r.id,i);return o?xd(r,o,i.deep):null}let a=Td(e,t,n,r.id,i);if(a)return xd(r,a,!0);let o=yd(i,r,t,n);return _d(o.x,o.y,r,e,i.transformCache)&&bd(e,r,i)?r:null}function Cd(e,t){let n=cu(t,t=>{let n=e.nodes.get(t);return n!==void 0&&su(n)}),r=n.length-1;return e=>{for(;r>=0&&n[r].start>e;)r--;let t=n.at(r);return t&&r>=0&&e>=t.maskedStart?t:void 0}}function wd(e,t,n,r,i,a){return!i||r.slice(i.start,i.maskedStart).some(r=>{let i=e.nodes.get(r);if(!i)return!1;let o=yd(a,i,t,n);if(!ud.has(i.type))return Ed(e,o.x,o.y,ou(i),a.transformCache,0);if(pd(i)&&_d(o.x,o.y,i,e,a.transformCache))return!0;let s={...a,deep:!0,pad:0,locked:!0};return Td(e,t,n,i.id,s)!==null})}function Td(e,t,n,r,i){let a=e.nodes.get(r);if(!a)return null;let{transformCache:o,pad:s}=i;if(xa(a)){let r=yd(i,a,t,n);if(!_d(r.x,r.y,a,e,o))return null}let c=au(a),l=Cd(e,c),u=new Map,d=r=>{if(!r)return!0;let a=u.get(r);return a===void 0&&(a=wd(e,t,n,c,r,i),u.set(r,a)),a};for(let r=c.length-1;r>=0;r--){let a=l(r),u=e.nodes.get(c[r]);if(!u||u.internalOnly||!u.visible||u.locked&&!i.locked||!d(a))continue;let f=yd(i,u,t,n);if(ud.has(u.type)){if(fd.has(u.type)&&!i.deep){if(_d(f.x,f.y,u,e,o))return u;continue}let r=Sd(e,t,n,u,i);if(r)return r;continue}if(u.type===`CONNECTOR`){if(iu(e,u,f.x,f.y,s))return u;continue}if(Ed(e,f.x,f.y,u,o,s))return u}return null}function Ed(e,t,n,r,i,a){return _d(t,n,r,e,i,a+Zu(r))?ld(e,r,t,n,a)??_d(t,n,r,e,i,a):!1}function Dd(e,t,n,r){return Td(e,t,n,r??e.rootId,vd(!1))}function Od(e,t,n,r,i=0,a){return Td(e,t,n,r??e.rootId,vd(!0,i,!1,!1,a))}function kd(e,t,n=!0){return t.type===`COMPONENT_SET`||dd.has(t.type)?!0:t.childIds.length===0?!1:t.type===`SECTION`||t.type===`SLIDE`||n&&t.type===`FRAME`&&md(e,t)}function Ad(e,t,n,r,i=!0,a=!1,o){let s=new Map;for(let c=t.childIds.length-1;c>=0;c--){let l=e.nodes.get(t.childIds[c]);if(!l||l.internalOnly||!l.visible||l.type!==`FRAME`||l.locked&&!a||kd(e,l,i)&&!hd(e,l))continue;let u=yd({drawn:o},l,n,r);if(_d(u.x,u.y,l,e,s))return l}return null}function jd(e,t,n,r,i){let a=new Set;for(let t=i;t&&t!==n&&!a.has(t);)a.add(t),t=e.nodes.get(t)?.parentId??null;for(let i of t){let t=e.nodes.get(i);t&&t.childIds.length>0&&t.type!==`GROUP`&&t.type!==`BOOLEAN_OPERATION`&&(r||t.type!==`FRAME`||!md(e,t))&&a.add(i);let o=t?.parentId;for(;o&&o!==n&&!a.has(o);)a.add(o),o=e.nodes.get(o)?.parentId}return a}function Md(e,t,n,r,i,a={}){let{pad:o=0,framesOpen:s=!0,enteredId:c=null,locked:l=!1,drawn:u}=a,d=Td(e,t,n,r,vd(!0,o,!0,l,u));if(!d){let i=e.nodes.get(r);return i?Ad(e,i,t,n,s,l,u):null}let f=[];for(let t=d;t&&t.id!==r;)f.unshift(t),t=t.parentId?e.nodes.get(t.parentId):void 0;let p=jd(e,i,r,s,c);for(let t of f)if(t.locked||!p.has(t.id)&&!kd(e,t,s))return t;let m=f.at(-1);return m?Ad(e,m,t,n,s,l,u)||(hd(e,m)||p.has(m.id)&&!kd(e,m,s)?m:null):null}function Nd(e,t,n=!0){let r=e.nodes.get(t);return r!==void 0&&kd(e,r,n)}function Pd(e,t,n,r){let i=Td(e,t,n,r,vd(!0));for(let t=i??void 0;t&&t.id!==r;){if(!kd(e,t)||hd(e,t))return null;t=t.parentId?e.nodes.get(t.parentId):void 0}return i}function Fd(e,t,n,r){let i=e.nodes.get(t);return i!==void 0&&_d(n,r,i,e,new Map)}let Id=new Set([`FRAME`,`SECTION`,`COMPONENT`,`INSTANCE`,`SLIDE`]),Ld=new Set([`FRAME`,`SECTION`,`INSTANCE`,`SLIDE`]);function Rd(e){let{componentSetIds:t}=e;return t?{takes:e=>Ld.has(e.type)||e.type===`COMPONENT_SET`&&t.has(e.id),passThrough:new Set([...dd,`GROUP`])}:{takes:e=>Id.has(e.type),passThrough:new Set([...dd,`GROUP`,`COMPONENT_SET`])}}function zd(e,t,n,r,i,a,o){if(xa(r)&&!_d(t,n,r,e,o))return null;let s=au(r);for(let r=s.length-1;r>=0;r--){let c=s[r];if(i.has(c))continue;let l=e.nodes.get(c);if(!l||l.internalOnly||!l.visible||l.locked)continue;let u=a.takes(l);if(!u&&!a.passThrough.has(l.type))continue;let d=zd(e,t,n,l,i,a,o);if(d)return d;if(u&&_d(t,n,l,e,o))return l}return null}function Bd(e,t,n,r,i,a={}){let o=e.nodes.get(i??e.rootId);return o?zd(e,t,n,o,r,Rd(a),new Map):null}function Vd(e){if(!Number.isInteger(e)||e<=0)throw RangeError(`length must be a positive integer`);let t=4294967296,n=t-t%e,r=new Uint32Array(1);do crypto.getRandomValues(r);while(r[0]>=n);return r[0]%e}function Hd(){return 2+Vd(2147483646)}let Ud=Hd(),Wd=1;function Gd(){return`${Ud}:${Wd++}`}function Kd(e){let t=li(e.fillGeometry);return t!==null&&[t.x,t.y,t.width,t.height].every(Number.isFinite)}function qd(e){return e.type===`BOOLEAN_OPERATION`&&e.childIds.length===0&&!((e.width>0||e.height>0)&&Kd(e))}function Jd(e){return e===`VERTICAL`?`VERTICAL`:`HORIZONTAL`}function Yd(e,t){if(!(!e||e.layoutMode===`NONE`||t.layoutPositioning===`ABSOLUTE`))return e}function Xd(e,t){return t.parentId?e.getNode(t.parentId):void 0}function Zd(e,t,n){return e.layoutMode===`NONE`?!1:n===Jd(e.layoutMode)?t.layoutGrow>0:t.layoutAlignSelf===`STRETCH`||t.layoutAlignSelf===`AUTO`&&e.layoutMode!==`GRID`&&e.counterAxisAlign===`STRETCH`}function Qd(e,t){if(e.layoutMode!==`NONE`)return rf(e.layoutMode,t)}function $d(e,t){return e===`WIDTH_AND_HEIGHT`||t===`VERTICAL`&&e===`HEIGHT`}function ef(e,t){if(e.type===`TEXT`)return $d(e.textAutoResize,t);let n=Qd(e,t);return n!==void 0&&e[n]===`HUG`}function tf(e,t,n){return nf(Xd(e,t),t,n)}function nf(e,t,n){let r=Yd(e,t);return r&&Zd(r,t,n)?`FILL`:ef(t,n)&&(r||t.layoutMode!==`NONE`)?`HUG`:`FIXED`}function rf(e,t){return t===Jd(e)?`primaryAxisSizing`:`counterAxisSizing`}let af=[];function of(e,t={}){let n=af.at(-1);return t.booleanBounds||!n?t:{...t,booleanBounds:t=>n(e,t)}}function sf(e){let t={x:e.x,y:e.y,width:e.width,height:e.height};return e.type===`BOOLEAN_OPERATION`?{...t,fillGeometry:Xa(e.fillGeometry),strokeGeometry:Xa(e.strokeGeometry)}:e.type===`CONNECTOR`?{...t,connectorStart:structuredClone(e.connectorStart),connectorEnd:structuredClone(e.connectorEnd)}:t}function cf(e,t,n){return e?.nodeId===null?{...e,position:{x:e.position.x-t,y:e.position.y-n}}:e}function lf(e,t){let n=[],r=!0;return e.closest(t,t=>(ya.has(t.type)?!r&&t.type===`BOOLEAN_OPERATION`&&(r=!Ff(e,t)):r=!1,r&&n.push(t),!1)),n}function uf(e,t){let n=[];return t.parentId&&e.closest(t.parentId,e=>(e.type===`BOOLEAN_OPERATION`&&n.push(e.id),!1)),n}function df(e,t){let n=new Map;for(let r of t){let t=lf(e,r);for(let[e,r]of t.entries())n.set(r.id,{node:r,depth:Math.max(n.get(r.id)?.depth??0,t.length-e)})}return[...n.values()].sort((e,t)=>t.depth-e.depth).map(({node:e})=>e)}function ff(e){let t=e.filter(e=>e.visible),n=cu(t,su);return(n.length===0?t:[...t.slice(0,n[0].start),...n.flatMap(e=>t.slice(e.start,e.maskedStart))]).filter(e=>!qd(e))}function pf(e,t,n,r){let i=ff(t);return i.length>0?Ea(i,n,e):{x:r.x,y:r.y,width:0,height:0}}function mf(e,t,n){let r={x:e.x-t,y:e.y-n};return e.type===`CONNECTOR`?{...r,connectorStart:cf(e.connectorStart,t,n),connectorEnd:cf(e.connectorEnd,t,n)}:r}function hf(e,t,n,r,i){if(!ka(t)){let a=(t.type===`BOOLEAN_OPERATION`?i.booleanBounds?.(t):null)??pf(e,r,n,t);return{box:a,shift:{x:a.x-t.x,y:a.y-t.y}}}if(t.type===`BOOLEAN_OPERATION`)return null;let a=pf(e,r,t.id,{x:0,y:0}),[o,s]=R.mapPoints(ja(t),[a.x,a.y]),c={...t,width:a.width,height:a.height},[l,u]=R.mapPoints(ja(c,{x:0,y:0}),[0,0]);return{box:{x:o-l,y:s-u,width:a.width,height:a.height},shift:{x:a.x,y:a.y}}}function gf(e,t){return Math.abs(e-t)<=1e-9*Math.max(1,Math.abs(t))}function _f(e,t,n,r={}){if(!t.parentId)return null;let i=hf(e,t,t.parentId,n,r);if(!i)return null;let{box:a,shift:o}=i;if(gf(o.x,0)&&gf(o.y,0)&&gf(a.width,t.width)&&gf(a.height,t.height))return null;let s=new Map([[t.id,a]]);for(let e of n)s.set(e.id,mf(e,o.x,o.y));return s}function vf(e,t,n,r,i){let a=_f(e,t,n,i);if(a){for(let e of[t,...n])r.before.has(e.id)||r.before.set(e.id,sf(e));for(let[t,n]of a)e.updateNode(t,n);for(let i of[t,...n]){let t=e.getNode(i.id);t&&r.after.set(i.id,sf(t))}}}function yf(e,t,n){if(t.type===`BOOLEAN_OPERATION`){bf(e,t,n);return}if(t.type!==`GROUP`||!t.parentId)return;let r=e.getNode(t.parentId)?.childIds.indexOf(t.id)??-1;n.removed.push({node:structuredClone(t),index:r}),e.deleteNode(t.id)}function bf(e,t,n){let r=sf(t),i={x:0,y:0,width:0,height:0,fillGeometry:[],strokeGeometry:[]};L(r,i)||(n.before.has(t.id)||n.before.set(t.id,r),e.updateNode(t.id,i),n.after.set(t.id,i))}function xf(e,t,n={}){let r={before:new Map,after:new Map,removed:[]},i=of(e,n);for(let n of df(e,t)){let t=e.getChildren(n.id);t.length===0?yf(e,n,r):vf(e,n,t,r,i)}return r.before.size===0&&r.removed.length===0?null:r}function Sf({start:e,placed:t}){return gf(t.width,e.width)&&gf(t.height,e.height)&&t.flipX===e.flipX&&t.flipY===e.flipY}function Cf(e){let{start:t,placed:n}=e;return gf(n.x,t.x)&&gf(n.y,t.y)&&Sf(e)}function wf(e,t,n){return e.childIds.every(e=>{let r=t(e),i=n(e);return!r?.visible||!i||Cf({start:r,placed:i})&&wf(r,t,n)})}let Tf=.01;function Ef(e){return ii(e.strokes,e.strokeCap,e.vectorNetwork,e)}function Df(e){return Math.max(Ef(e),Ef({...e,independentStrokeWeights:!1}))}function Of(e,t,n){let r=R.multiply(t,ja(e)),i=e.childIds.flatMap(e=>n(e)??[]).filter(e=>e.visible);if(i.length>0)return i.flatMap(e=>Of(e,r,n));let a=Df(e);return[qr(Yr(r,{x:-a,y:-a,width:e.width+2*a,height:e.height+2*a}))]}function kf(e,t,n){let r=Xr(t.flatMap(e=>Of(e,R.identity(),n)));return r.x<=Tf&&r.y<=Tf&&r.x+r.width>=e.width-Tf&&r.y+r.height>=e.height-Tf}function Af(e,t,n,r){let i=t.filter(({start:e})=>e.visible);if(!i.every(Sf)||!i.every(({start:e})=>wf(e,n,r))||!kf(e,i.map(({start:e})=>e),n))return null;let a=i.map(({start:e,placed:t})=>({x:t.x-e.x,y:t.y-e.y})),o=a.at(0);if(!o||!a.every(e=>gf(e.x,o.x)&&gf(e.y,o.y)))return null;let{x:s,y:c,width:l,height:u}=e;return{x:s+o.x,y:c+o.y,width:l,height:u}}let jf=[`x`,`y`,`width`,`height`];function Mf(e,t){return jf.some(n=>e[n]!==t[n])}function Nf(e,t){return[...t].flatMap(([t,n])=>{let r=e.getNode(t);return!r||!Mf(n,r)?[]:[t,...uf(e,r)]})}function Pf(e,t){let n=t.parentId?e.getNode(t.parentId):void 0;return n?n.layoutMode!==`NONE`&&t.layoutPositioning!==`ABSOLUTE`:!1}function Ff(e,t){let n=e.closest(t.id,t=>!ya.has(t.type)||Pf(e,t));return n!==void 0&&ya.has(n.type)}function If(e,t){return t?.type===`BOOLEAN_OPERATION`&&t.childIds.length>0&&!Ff(e,t)}function Lf(e,t,n={}){let r=of(e,n);if(!r.booleanBounds)return null;let i=Js(Nf(e,t)).filter(t=>If(e,e.getNode(t)));return i.length>0?xf(e,i,r):null}function Rf(e,t,n,r,i){let a=Math.round(r)-Math.round(n);if(i===`MAX`)return{position:e+a,size:t};if(i===`CENTER`)return{position:e+Math.round(r/2)-Math.round(n/2),size:t};if(i===`STRETCH`){let n=t+a;return n===0?{position:e,size:t}:n>0?{position:e,size:n}:{position:e+n,size:-n,flipped:!0}}if(i===`SCALE`&&n>0){let i=r/n;return{position:e*i,size:t*i}}return{position:e,size:t}}let zf=new Set([`STRETCH`,`SCALE`]);function Bf(e,t,n){return n===`MAX`?{position:e.position+e.size-t,size:t}:n===`CENTER`?{position:e.position+(e.size-t)/2,size:t}:{position:e.position,size:t}}function Vf(e,t,n,r,i){let a=zf.has(n);return i===null||a===zf.has(r)?{x:e,y:t}:a?{x:e,y:Bf(t,e.size/i,r)}:{x:Bf(e,t.size*i,n),y:t}}let Hf=new Set([`FRAME`,`COMPONENT`,`COMPONENT_SET`,`INSTANCE`,`SLIDE`]);function Uf(e,t,n,r){let i=Bf({position:e.x,size:e.width},t.width,n),a=Bf({position:e.y,size:e.height},t.height,r);return{x:i.position,y:a.position,width:i.size,height:a.size}}function Wf(e){let t=e.targetAspectRatio;return!t||!(t.x>0)||!(t.y>0)||e.type===`TEXT`&&e.textAutoResize!==`NONE`?null:t.x/t.y}function Gf(e,t,n){return t===`width`?{width:n,height:n/e}:{width:n*e,height:n}}let Kf=(e,t)=>{if(typeof e==`number`){if(t===3)return{mode:`rgb`,r:(e>>8&15|e>>4&240)/255,g:(e>>4&15|e&240)/255,b:(e&15|e<<4&240)/255};if(t===4)return{mode:`rgb`,r:(e>>12&15|e>>8&240)/255,g:(e>>8&15|e>>4&240)/255,b:(e>>4&15|e&240)/255,alpha:(e&15|e<<4&240)/255};if(t===6)return{mode:`rgb`,r:(e>>16&255)/255,g:(e>>8&255)/255,b:(e&255)/255};if(t===8)return{mode:`rgb`,r:(e>>24&255)/255,g:(e>>16&255)/255,b:(e>>8&255)/255,alpha:(e&255)/255}}},qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jf=e=>Kf(qf[e.toLowerCase()],6),Yf=/^#?([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{4}|[0-9a-f]{3})$/i,Xf=e=>{let t;return(t=e.match(Yf))?Kf(parseInt(t[1],16),t[1].length):void 0},Zf=`([+-]?\\d*\\.?\\d+(?:[eE][+-]?\\d+)?)`,Qf=`${Zf}%`,$f=`(?:${Zf}%|${Zf})`,ep=`(?:${Zf}%|${Zf}|none)`,tp=`(?:${Zf}(deg|grad|rad|turn)|${Zf})`,np=`\\s*,\\s*`;RegExp(`^`+ep+`$`);let rp=RegExp(`^rgba?\\(\\s*${Zf}${np}${Zf}${np}${Zf}\\s*(?:,\\s*${$f}\\s*)?\\)$`),ip=RegExp(`^rgba?\\(\\s*${Qf}${np}${Qf}${np}${Qf}\\s*(?:,\\s*${$f}\\s*)?\\)$`),ap=e=>{let t={mode:`rgb`},n;if(n=e.match(rp))n[1]!==void 0&&(t.r=n[1]/255),n[2]!==void 0&&(t.g=n[2]/255),n[3]!==void 0&&(t.b=n[3]/255);else if(n=e.match(ip))n[1]!==void 0&&(t.r=n[1]/100),n[2]!==void 0&&(t.g=n[2]/100),n[3]!==void 0&&(t.b=n[3]/100);else return;return n[4]===void 0?n[5]!==void 0&&(t.alpha=Math.max(0,Math.min(1,+n[5]))):t.alpha=Math.max(0,Math.min(1,n[4]/100)),t},op=(e,t)=>e===void 0?void 0:typeof e==`object`?e.mode===void 0?t?{...e,mode:t}:void 0:e:kp(e),sp=(e=`rgb`)=>t=>(t=op(t,e))===void 0?void 0:t.mode===e?t:cp[t.mode][e]?cp[t.mode][e](t):e===`rgb`?cp[t.mode].rgb(t):cp.rgb[e](cp[t.mode].rgb(t)),cp={},lp={},up=[],dp={},fp=e=>e,pp=e=>(cp[e.mode]={...cp[e.mode],...e.toMode},Object.keys(e.fromMode||{}).forEach(t=>{cp[t]||(cp[t]={}),cp[t][e.mode]=e.fromMode[t]}),e.ranges||={},e.difference||={},e.channels.forEach(t=>{if(e.ranges[t]===void 0&&(e.ranges[t]=[0,1]),!e.interpolate[t])throw Error(`Missing interpolator for: ${t}`);typeof e.interpolate[t]==`function`&&(e.interpolate[t]={use:e.interpolate[t]}),e.interpolate[t].fixup||(e.interpolate[t].fixup=fp)}),lp[e.mode]=e,(e.parse||[]).forEach(t=>{hp(t,e.mode)}),sp(e.mode)),mp=e=>lp[e],hp=(e,t)=>{if(typeof e==`string`){if(!t)throw Error(`'mode' required when 'parser' is a string`);dp[e]=t}else typeof e==`function`&&up.indexOf(e)<0&&up.push(e)},gp=/[^\x00-\x7F]|[a-zA-Z_]/,_p=/[^\x00-\x7F]|[-\w]/,Y={Function:`function`,Ident:`ident`,Number:`number`,Percentage:`percentage`,ParenClose:`)`,None:`none`,Hue:`hue`,Alpha:`alpha`},X=0;function vp(e){let t=e[X],n=e[X+1];return t===`-`||t===`+`?/\d/.test(n)||n===`.`&&/\d/.test(e[X+2]):t===`.`?/\d/.test(n):/\d/.test(t)}function yp(e){if(X>=e.length)return!1;let t=e[X];if(gp.test(t))return!0;if(t===`-`){if(e.length-X<2)return!1;let t=e[X+1];return!!(t===`-`||gp.test(t))}return!1}let bp={deg:1,rad:180/Math.PI,grad:9/10,turn:360};function xp(e){let t=``;if((e[X]===`-`||e[X]===`+`)&&(t+=e[X++]),t+=Sp(e),e[X]===`.`&&/\d/.test(e[X+1])&&(t+=e[X++]+Sp(e)),(e[X]===`e`||e[X]===`E`)&&((e[X+1]===`-`||e[X+1]===`+`)&&/\d/.test(e[X+2])?t+=e[X++]+e[X++]+Sp(e):/\d/.test(e[X+1])&&(t+=e[X++]+Sp(e))),yp(e)){let n=Cp(e);return n===`deg`||n===`rad`||n===`turn`||n===`grad`?{type:Y.Hue,value:t*bp[n]}:void 0}return e[X]===`%`?(X++,{type:Y.Percentage,value:+t}):{type:Y.Number,value:+t}}function Sp(e){let t=``;for(;/\d/.test(e[X]);)t+=e[X++];return t}function Cp(e){let t=``;for(;X<e.length&&_p.test(e[X]);)t+=e[X++];return t}function wp(e){let t=Cp(e);return e[X]===`(`?(X++,{type:Y.Function,value:t}):t===`none`?{type:Y.None,value:void 0}:{type:Y.Ident,value:t}}function Tp(e=``){let t=e.trim(),n=[],r;for(X=0;X<t.length;){if(r=t[X++],r===`
`||r===`	`||r===` `){for(;X<t.length&&(t[X]===`
`||t[X]===`	`||t[X]===` `);)X++;continue}if(r===`,`)return;if(r===`)`){n.push({type:Y.ParenClose});continue}if(r===`+`){if(X--,vp(t)){n.push(xp(t));continue}return}if(r===`-`){if(X--,vp(t)){n.push(xp(t));continue}if(yp(t)){n.push({type:Y.Ident,value:Cp(t)});continue}return}if(r===`.`){if(X--,vp(t)){n.push(xp(t));continue}return}if(r===`/`){for(;X<t.length&&(t[X]===`
`||t[X]===`	`||t[X]===` `);)X++;let e;if(vp(t)&&(e=xp(t),e.type!==Y.Hue)){n.push({type:Y.Alpha,value:e});continue}if(yp(t)&&Cp(t)===`none`){n.push({type:Y.Alpha,value:{type:Y.None,value:void 0}});continue}return}if(/\d/.test(r)){X--,n.push(xp(t));continue}if(gp.test(r)){X--,n.push(wp(t));continue}return}return n}function Ep(e){e._i=0;let t=e[e._i++];if(!t||t.type!==Y.Function||t.value!==`color`||(t=e[e._i++],t.type!==Y.Ident))return;let n=dp[t.value];if(!n)return;let r={mode:n},i=Dp(e,!1);if(!i)return;let a=mp(n).channels;for(let e=0,t,n;e<a.length;e++)t=i[e],n=a[e],t.type!==Y.None&&(r[n]=t.type===Y.Number?t.value:t.value/100,n===`alpha`&&(r[n]=Math.max(0,Math.min(1,r[n]))));return r}function Dp(e,t){let n=[],r;for(;e._i<e.length;){if(r=e[e._i++],r.type===Y.None||r.type===Y.Number||r.type===Y.Alpha||r.type===Y.Percentage||t&&r.type===Y.Hue){n.push(r);continue}if(r.type===Y.ParenClose){if(e._i<e.length)return;continue}return}if(!(n.length<3||n.length>4)){if(n.length===4){if(n[3].type!==Y.Alpha)return;n[3]=n[3].value}return n.length===3&&n.push({type:Y.None,value:void 0}),n.every(e=>e.type!==Y.Alpha)?n:void 0}}function Op(e,t){e._i=0;let n=e[e._i++];if(!n||n.type!==Y.Function)return;let r=Dp(e,t);if(r)return r.unshift(n.value),r}let kp=e=>{if(typeof e!=`string`)return;let t=Tp(e),n=t?Op(t,!0):void 0,r,i=0,a=up.length;for(;i<a;)if((r=up[i++](e,n))!==void 0)return r;return t?Ep(t):void 0};function Ap(e,t){if(!t||t[0]!==`rgb`&&t[0]!==`rgba`)return;let n={mode:`rgb`},[,r,i,a,o]=t;if(!(r.type===Y.Hue||i.type===Y.Hue||a.type===Y.Hue))return r.type!==Y.None&&(n.r=r.type===Y.Number?r.value/255:r.value/100),i.type!==Y.None&&(n.g=i.type===Y.Number?i.value/255:i.value/100),a.type!==Y.None&&(n.b=a.type===Y.Number?a.value/255:a.value/100),o.type!==Y.None&&(n.alpha=Math.min(1,Math.max(0,o.type===Y.Number?o.value:o.value/100))),n}let jp=e=>e===`transparent`?{mode:`rgb`,r:0,g:0,b:0,alpha:0}:void 0,Mp=(e,t,n)=>e+n*(t-e),Np=e=>{let t=[];for(let n=0;n<e.length-1;n++){let r=e[n],i=e[n+1];r===void 0&&i===void 0?t.push(void 0):r!==void 0&&i!==void 0?t.push([r,i]):t.push(r===void 0?[i,i]:[r,r])}return t},Z=(e=>t=>{let n=Np(t);return t=>{let r=t*n.length,i=t>=1?n.length-1:Math.max(Math.floor(r),0),a=n[i];return a===void 0?void 0:e(a[0],a[1],r-i)}})(Mp),Pp=e=>{let t=!1,n=e.map(e=>e===void 0?1:(t=!0,e));return t?n:e},Fp={mode:`rgb`,channels:[`r`,`g`,`b`,`alpha`],parse:[Ap,Xf,ap,Jf,jp,`srgb`],serialize:`srgb`,interpolate:{r:Z,g:Z,b:Z,alpha:{use:Z,fixup:Pp}},gamut:!0,white:{r:1,g:1,b:1},black:{r:0,g:0,b:0}},Ip=(e=0)=>Math.abs(e)**(563/256)*Math.sign(e),Lp=e=>{let t=Ip(e.r),n=Ip(e.g),r=Ip(e.b),i={mode:`xyz65`,x:.5766690429101305*t+.1855582379065463*n+.1882286462349947*r,y:.297344975250536*t+.6273635662554661*n+.0752914584939979*r,z:.0270313613864123*t+.0706888525358272*n+.9913375368376386*r};return e.alpha!==void 0&&(i.alpha=e.alpha),i},Rp=e=>Math.abs(e)**(256/563)*Math.sign(e),zp=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i={mode:`a98`,r:Rp(e*2.0415879038107465-t*.5650069742788597-.3447313507783297*n),g:Rp(e*-.9692436362808798+t*1.8759675015077206+.0415550574071756*n),b:Rp(e*.0134442806320312-t*.1183623922310184+1.0151749943912058*n)};return r!==void 0&&(i.alpha=r),i},Bp=(e=0)=>{let t=Math.abs(e);return t<=.04045?e/12.92:(Math.sign(e)||1)*((t+.055)/1.055)**2.4},Vp=({r:e,g:t,b:n,alpha:r})=>{let i={mode:`lrgb`,r:Bp(e),g:Bp(t),b:Bp(n)};return r!==void 0&&(i.alpha=r),i},Hp=e=>{let{r:t,g:n,b:r,alpha:i}=Vp(e),a={mode:`xyz65`,x:.4123907992659593*t+.357584339383878*n+.1804807884018343*r,y:.2126390058715102*t+.715168678767756*n+.0721923153607337*r,z:.0193308187155918*t+.119194779794626*n+.9505321522496607*r};return i!==void 0&&(a.alpha=i),a},Up=(e=0)=>{let t=Math.abs(e);return t>.0031308?(Math.sign(e)||1)*(1.055*t**(1/2.4)-.055):e*12.92},Wp=({r:e,g:t,b:n,alpha:r},i=`rgb`)=>{let a={mode:i,r:Up(e),g:Up(t),b:Up(n)};return r!==void 0&&(a.alpha=r),a},Gp=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Wp({r:e*3.2409699419045226-t*1.537383177570094-.4986107602930034*n,g:e*-.9692436362808796+t*1.8759675015077204+.0415550574071756*n,b:e*.0556300796969936-t*.2039769588889765+1.0569715142428784*n});return r!==void 0&&(i.alpha=r),i},Kp={...Fp,mode:`a98`,parse:[`a98-rgb`],serialize:`a98-rgb`,fromMode:{rgb:e=>zp(Hp(e)),xyz65:zp},toMode:{rgb:e=>Gp(Lp(e)),xyz65:Lp}},qp=e=>(e%=360)<0?e+360:e,Jp=(e,t)=>e.map((n,r,i)=>{if(n===void 0)return n;let a=qp(n);return r===0||e[r-1]===void 0?a:t(a-qp(i[r-1]))}).reduce((e,t)=>!e.length||t===void 0||e[e.length-1]===void 0?(e.push(t),e):(e.push(t+e[e.length-1]),e),[]),Yp=e=>Jp(e,e=>Math.abs(e)<=180?e:e-360*Math.sign(e)),Xp=[-.14861,1.78277,-.29227,-.90649,1.97294,0],Zp=Math.PI/180,Qp=180/Math.PI,$p=Xp[3]*Xp[4],em=Xp[1]*Xp[4],tm=Xp[1]*Xp[2]-Xp[0]*Xp[3],nm=({r:e,g:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=(tm*n+e*$p-t*em)/(tm+$p-em),a=n-i,o=(Xp[4]*(t-i)-Xp[2]*a)/Xp[3],s={mode:`cubehelix`,l:i,s:i===0||i===1?void 0:Math.sqrt(a*a+o*o)/(Xp[4]*i*(1-i))};return s.s&&(s.h=Math.atan2(o,a)*Qp-120),r!==void 0&&(s.alpha=r),s},rm=({h:e,s:t,l:n,alpha:r})=>{let i={mode:`rgb`};e=(e===void 0?0:e+120)*Zp,n===void 0&&(n=0);let a=t===void 0?0:t*n*(1-n),o=Math.cos(e),s=Math.sin(e);return i.r=n+a*(Xp[0]*o+Xp[1]*s),i.g=n+a*(Xp[2]*o+Xp[3]*s),i.b=n+a*(Xp[4]*o+Xp[5]*s),r!==void 0&&(i.alpha=r),i},im=(e,t)=>{if(e.h===void 0||t.h===void 0||!e.s||!t.s)return 0;let n=qp(e.h),r=qp(t.h),i=Math.sin((r-n+360)/2*Math.PI/180);return 2*Math.sqrt(e.s*t.s)*i},am=(e,t)=>{if(e.h===void 0||t.h===void 0)return 0;let n=qp(e.h),r=qp(t.h);return Math.abs(r-n)>180?n-(r-360*Math.sign(r-n)):r-n},om=(e,t)=>{if(e.h===void 0||t.h===void 0||!e.c||!t.c)return 0;let n=qp(e.h),r=qp(t.h),i=Math.sin((r-n+360)/2*Math.PI/180);return 2*Math.sqrt(e.c*t.c)*i},sm=(e=`rgb`,t=[1,1,1,0])=>{let n=mp(e),r=n.channels,i=n.difference,a=sp(e);return(e,n)=>{let o=a(e),s=a(n);return Math.sqrt(r.reduce((e,n,r)=>{let a=i[n]?i[n](o,s):o[n]-s[n];return e+(t[r]||0)*(isNaN(a)?0:a)**2},0))}},cm=e=>{let t=e.reduce((e,t)=>{if(t!==void 0){let n=t*Math.PI/180;e.sin+=Math.sin(n),e.cos+=Math.cos(n)}return e},{sin:0,cos:0}),n=Math.atan2(t.sin,t.cos)*180/Math.PI;return n<0?360+n:n},lm={mode:`cubehelix`,channels:[`h`,`s`,`l`,`alpha`],parse:[`--cubehelix`],serialize:`--cubehelix`,ranges:{h:[0,360],s:[0,4.614],l:[0,1]},fromMode:{rgb:nm},toMode:{rgb:rm},interpolate:{h:{use:Z,fixup:Yp},s:Z,l:Z,alpha:{use:Z,fixup:Pp}},difference:{h:im},average:{h:cm}},um=({l:e,a:t,b:n,alpha:r},i=`lch`)=>{t===void 0&&(t=0),n===void 0&&(n=0);let a=Math.sqrt(t*t+n*n),o={mode:i,l:e,c:a};return a&&(o.h=qp(Math.atan2(n,t)*180/Math.PI)),r!==void 0&&(o.alpha=r),o},dm=({l:e,c:t,h:n,alpha:r},i=`lab`)=>{n===void 0&&(n=0);let a={mode:i,l:e,a:t?t*Math.cos(n/180*Math.PI):0,b:t?t*Math.sin(n/180*Math.PI):0};return r!==void 0&&(a.alpha=r),a},fm=29**3/3**3,pm=6**3/29**3,mm={X:.3457/.3585,Y:1,Z:.2958/.3585},hm={X:.3127/.329,Y:1,Z:.3583/.329},gm=e=>e**3>pm?e**3:(116*e-16)/fm,_m=({l:e,a:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=(e+16)/116,a=t/500+i,o=i-n/200,s={mode:`xyz65`,x:gm(a)*hm.X,y:gm(i)*hm.Y,z:gm(o)*hm.Z};return r!==void 0&&(s.alpha=r),s},vm=e=>Gp(_m(e)),ym=e=>e>pm?Math.cbrt(e):(fm*e+16)/116,bm=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=ym(e/hm.X),a=ym(t/hm.Y),o=ym(n/hm.Z),s={mode:`lab65`,l:116*a-16,a:500*(i-a),b:200*(a-o)};return r!==void 0&&(s.alpha=r),s},xm=e=>{let t=bm(Hp(e));return e.r===e.b&&e.b===e.g&&(t.a=t.b=0),t},Sm=26/180*Math.PI,Cm=Math.cos(Sm),wm=Math.sin(Sm),Tm=100/Math.log(139/100),Em=({l:e,c:t,h:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i={mode:`lab65`,l:(Math.exp(e*1/Tm)-1)/.0039},a=(Math.exp(.0435*t*1*1)-1)/.075,o=a*Math.cos(n/180*Math.PI-Sm),s=a*Math.sin(n/180*Math.PI-Sm);return i.a=o*Cm-s/.83*wm,i.b=o*wm+s/.83*Cm,r!==void 0&&(i.alpha=r),i},Dm=({l:e,a:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=t*Cm+n*wm,a=.83*(n*Cm-t*wm),o=Math.sqrt(i*i+a*a),s={mode:`dlch`,l:Tm/1*Math.log(1+.0039*e),c:Math.log(1+.075*o)/(.0435*1*1)};return s.c&&(s.h=qp((Math.atan2(a,i)+Sm)/Math.PI*180)),r!==void 0&&(s.alpha=r),s},Om=e=>Em(um(e,`dlch`)),km=e=>dm(Dm(e),`dlab`),Am={mode:`dlab`,parse:[`--din99o-lab`],serialize:`--din99o-lab`,toMode:{lab65:Om,rgb:e=>vm(Om(e))},fromMode:{lab65:km,rgb:e=>km(xm(e))},channels:[`l`,`a`,`b`,`alpha`],ranges:{l:[0,100],a:[-40.09,45.501],b:[-40.469,44.344]},interpolate:{l:Z,a:Z,b:Z,alpha:{use:Z,fixup:Pp}}},jm={mode:`dlch`,parse:[`--din99o-lch`],serialize:`--din99o-lch`,toMode:{lab65:Em,dlab:e=>dm(e,`dlab`),rgb:e=>vm(Em(e))},fromMode:{lab65:Dm,dlab:e=>um(e,`dlch`),rgb:e=>Dm(xm(e))},channels:[`l`,`c`,`h`,`alpha`],ranges:{l:[0,100],c:[0,51.484],h:[0,360]},interpolate:{l:Z,c:Z,h:{use:Z,fixup:Yp},alpha:{use:Z,fixup:Pp}},difference:{h:om},average:{h:cm}};function Mm({h:e,s:t,i:n,alpha:r}){e=qp(e===void 0?0:e),t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.abs(e/60%2-1),a;switch(Math.floor(e/60)){case 0:a={r:n*(1+t*(3/(2-i)-1)),g:n*(1+t*(3*(1-i)/(2-i)-1)),b:n*(1-t)};break;case 1:a={r:n*(1+t*(3*(1-i)/(2-i)-1)),g:n*(1+t*(3/(2-i)-1)),b:n*(1-t)};break;case 2:a={r:n*(1-t),g:n*(1+t*(3/(2-i)-1)),b:n*(1+t*(3*(1-i)/(2-i)-1))};break;case 3:a={r:n*(1-t),g:n*(1+t*(3*(1-i)/(2-i)-1)),b:n*(1+t*(3/(2-i)-1))};break;case 4:a={r:n*(1+t*(3*(1-i)/(2-i)-1)),g:n*(1-t),b:n*(1+t*(3/(2-i)-1))};break;case 5:a={r:n*(1+t*(3/(2-i)-1)),g:n*(1-t),b:n*(1+t*(3*(1-i)/(2-i)-1))};break;default:a={r:n*(1-t),g:n*(1-t),b:n*(1-t)}}return a.mode=`rgb`,r!==void 0&&(a.alpha=r),a}function Nm({r:e,g:t,b:n,alpha:r}){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.max(e,t,n),a=Math.min(e,t,n),o={mode:`hsi`,s:e+t+n===0?0:1-3*a/(e+t+n),i:(e+t+n)/3};return i-a!==0&&(o.h=(i===e?(t-n)/(i-a)+(t<n)*6:i===t?(n-e)/(i-a)+2:(e-t)/(i-a)+4)*60),r!==void 0&&(o.alpha=r),o}let Pm={mode:`hsi`,toMode:{rgb:Mm},parse:[`--hsi`],serialize:`--hsi`,fromMode:{rgb:Nm},channels:[`h`,`s`,`i`,`alpha`],ranges:{h:[0,360]},gamut:`rgb`,interpolate:{h:{use:Z,fixup:Yp},s:Z,i:Z,alpha:{use:Z,fixup:Pp}},difference:{h:im},average:{h:cm}};function Fm({h:e,s:t,l:n,alpha:r}){e=qp(e===void 0?0:e),t===void 0&&(t=0),n===void 0&&(n=0);let i=n+t*(n<.5?n:1-n),a=i-(i-n)*2*Math.abs(e/60%2-1),o;switch(Math.floor(e/60)){case 0:o={r:i,g:a,b:2*n-i};break;case 1:o={r:a,g:i,b:2*n-i};break;case 2:o={r:2*n-i,g:i,b:a};break;case 3:o={r:2*n-i,g:a,b:i};break;case 4:o={r:a,g:2*n-i,b:i};break;case 5:o={r:i,g:2*n-i,b:a};break;default:o={r:2*n-i,g:2*n-i,b:2*n-i}}return o.mode=`rgb`,r!==void 0&&(o.alpha=r),o}function Im({r:e,g:t,b:n,alpha:r}){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.max(e,t,n),a=Math.min(e,t,n),o={mode:`hsl`,s:i===a?0:(i-a)/(1-Math.abs(i+a-1)),l:.5*(i+a)};return i-a!==0&&(o.h=(i===e?(t-n)/(i-a)+(t<n)*6:i===t?(n-e)/(i-a)+2:(e-t)/(i-a)+4)*60),r!==void 0&&(o.alpha=r),o}let Lm=(e,t)=>{switch(t){case`deg`:return+e;case`rad`:return e/Math.PI*180;case`grad`:return e/10*9;case`turn`:return e*360}},Rm=RegExp(`^hsla?\\(\\s*${tp}${np}${Qf}${np}${Qf}\\s*(?:,\\s*${$f}\\s*)?\\)$`),zm=e=>{let t=e.match(Rm);if(!t)return;let n={mode:`hsl`};return t[3]===void 0?t[1]!==void 0&&t[2]!==void 0&&(n.h=Lm(t[1],t[2])):n.h=+t[3],t[4]!==void 0&&(n.s=Math.min(Math.max(0,t[4]/100),1)),t[5]!==void 0&&(n.l=Math.min(Math.max(0,t[5]/100),1)),t[6]===void 0?t[7]!==void 0&&(n.alpha=Math.max(0,Math.min(1,+t[7]))):n.alpha=Math.max(0,Math.min(1,t[6]/100)),n};function Bm(e,t){if(!t||t[0]!==`hsl`&&t[0]!==`hsla`)return;let n={mode:`hsl`},[,r,i,a,o]=t;if(r.type!==Y.None){if(r.type===Y.Percentage)return;n.h=r.value}if(i.type!==Y.None){if(i.type===Y.Hue)return;n.s=i.value/100}if(a.type!==Y.None){if(a.type===Y.Hue)return;n.l=a.value/100}return o.type!==Y.None&&(n.alpha=Math.min(1,Math.max(0,o.type===Y.Number?o.value:o.value/100))),n}let Vm={mode:`hsl`,toMode:{rgb:Fm},fromMode:{rgb:Im},channels:[`h`,`s`,`l`,`alpha`],ranges:{h:[0,360]},gamut:`rgb`,parse:[Bm,zm],serialize:e=>`hsl(${e.h===void 0?`none`:e.h} ${e.s===void 0?`none`:e.s*100+`%`} ${e.l===void 0?`none`:e.l*100+`%`}${e.alpha<1?` / ${e.alpha}`:``})`,interpolate:{h:{use:Z,fixup:Yp},s:Z,l:Z,alpha:{use:Z,fixup:Pp}},difference:{h:im},average:{h:cm}};function Hm({h:e,s:t,v:n,alpha:r}){e=qp(e===void 0?0:e),t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.abs(e/60%2-1),a;switch(Math.floor(e/60)){case 0:a={r:n,g:n*(1-t*i),b:n*(1-t)};break;case 1:a={r:n*(1-t*i),g:n,b:n*(1-t)};break;case 2:a={r:n*(1-t),g:n,b:n*(1-t*i)};break;case 3:a={r:n*(1-t),g:n*(1-t*i),b:n};break;case 4:a={r:n*(1-t*i),g:n*(1-t),b:n};break;case 5:a={r:n,g:n*(1-t),b:n*(1-t*i)};break;default:a={r:n*(1-t),g:n*(1-t),b:n*(1-t)}}return a.mode=`rgb`,r!==void 0&&(a.alpha=r),a}function Um({r:e,g:t,b:n,alpha:r}){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.max(e,t,n),a=Math.min(e,t,n),o={mode:`hsv`,s:i===0?0:1-a/i,v:i};return i-a!==0&&(o.h=(i===e?(t-n)/(i-a)+(t<n)*6:i===t?(n-e)/(i-a)+2:(e-t)/(i-a)+4)*60),r!==void 0&&(o.alpha=r),o}let Wm={mode:`hsv`,toMode:{rgb:Hm},parse:[`--hsv`],serialize:`--hsv`,fromMode:{rgb:Um},channels:[`h`,`s`,`v`,`alpha`],ranges:{h:[0,360]},gamut:`rgb`,interpolate:{h:{use:Z,fixup:Yp},s:Z,v:Z,alpha:{use:Z,fixup:Pp}},difference:{h:im},average:{h:cm}};function Gm({h:e,w:t,b:n,alpha:r}){if(t===void 0&&(t=0),n===void 0&&(n=0),t+n>1){let e=t+n;t/=e,n/=e}return Hm({h:e,s:n===1?1:1-t/(1-n),v:1-n,alpha:r})}function Km(e){let t=Um(e);if(t===void 0)return;let n=t.s===void 0?0:t.s,r=t.v===void 0?0:t.v,i={mode:`hwb`,w:(1-n)*r,b:1-r};return t.h!==void 0&&(i.h=t.h),t.alpha!==void 0&&(i.alpha=t.alpha),i}function qm(e,t){if(!t||t[0]!==`hwb`)return;let n={mode:`hwb`},[,r,i,a,o]=t;if(r.type!==Y.None){if(r.type===Y.Percentage)return;n.h=r.value}if(i.type!==Y.None){if(i.type===Y.Hue)return;n.w=i.value/100}if(a.type!==Y.None){if(a.type===Y.Hue)return;n.b=a.value/100}return o.type!==Y.None&&(n.alpha=Math.min(1,Math.max(0,o.type===Y.Number?o.value:o.value/100))),n}let Jm={mode:`hwb`,toMode:{rgb:Gm},fromMode:{rgb:Km},channels:[`h`,`w`,`b`,`alpha`],ranges:{h:[0,360]},gamut:`rgb`,parse:[qm],serialize:e=>`hwb(${e.h===void 0?`none`:e.h} ${e.w===void 0?`none`:e.w*100+`%`} ${e.b===void 0?`none`:e.b*100+`%`}${e.alpha<1?` / ${e.alpha}`:``})`,interpolate:{h:{use:Z,fixup:Yp},w:Z,b:Z,alpha:{use:Z,fixup:Pp}},difference:{h:am},average:{h:cm}},Ym=.1593017578125,Xm=78.84375,Zm=.8359375,Qm=18.8515625,$m=18.6875;function eh(e){if(e<0)return 0;let t=e**(1/Xm);return 1e4*(Math.max(0,t-Zm)/(Qm-$m*t))**(1/Ym)}function th(e){if(e<0)return 0;let t=(e/1e4)**Ym;return((Zm+Qm*t)/(1+$m*t))**Xm}let nh=e=>Math.max(e/203,0),rh=({i:e,t,p:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=eh(e+.008609037037932761*t+.11102962500302593*n),a=eh(e-.00860903703793275*t-.11102962500302599*n),o=eh(e+.5600313357106791*t-.32062717498731885*n),s={mode:`xyz65`,x:nh(2.070152218389422*i-1.3263473389671556*a+.2066510476294051*o),y:nh(.3647385209748074*i+.680566024947227*a-.0453045459220346*o),z:nh(-.049747207535812*i-.0492609666966138*a+1.1880659249923042*o)};return r!==void 0&&(s.alpha=r),s},ih=(e=0)=>Math.max(e*203,0),ah=({x:e,y:t,z:n,alpha:r})=>{let i=ih(e),a=ih(t),o=ih(n),s=th(.3592832590121217*i+.6976051147779502*a-.0358915932320289*o),c=th(-.1920808463704995*i+1.1004767970374323*a+.0753748658519118*o),l=th(.0070797844607477*i+.0748396662186366*a+.8433265453898765*o),u={mode:`itp`,i:.5*s+.5*c,t:1.61376953125*s-3.323486328125*c+1.709716796875*l,p:4.378173828125*s-4.24560546875*c-.132568359375*l};return r!==void 0&&(u.alpha=r),u},oh={mode:`itp`,channels:[`i`,`t`,`p`,`alpha`],parse:[`--ictcp`],serialize:`--ictcp`,toMode:{xyz65:rh,rgb:e=>Gp(rh(e))},fromMode:{xyz65:ah,rgb:e=>ah(Hp(e))},ranges:{i:[0,.581],t:[-.369,.272],p:[-.164,.331]},interpolate:{i:Z,t:Z,p:Z,alpha:{use:Z,fixup:Pp}}},sh=e=>{if(e<0)return 0;let t=(e/1e4)**Ym;return((Zm+Qm*t)/(1+$m*t))**134.03437499999998},ch=(e=0)=>Math.max(e*203,0),lh=({x:e,y:t,z:n,alpha:r})=>{e=ch(e),t=ch(t),n=ch(n);let i=1.15*e-.15*n,a=.66*t+.34*e,o=sh(.41478972*i+.579999*a+.014648*n),s=sh(-.20151*i+1.120649*a+.0531008*n),c=sh(-.0166008*i+.2648*a+.6684799*n),l=(o+s)/2,u={mode:`jab`,j:.44*l/(1-.56*l)-16295499532821565e-27,a:3.524*o-4.066708*s+.542708*c,b:.199076*o+1.096799*s-1.295875*c};return r!==void 0&&(u.alpha=r),u},uh=16295499532821565e-27,dh=e=>{if(e<0)return 0;let t=e**(1/134.03437499999998);return 1e4*((Zm-t)/($m*t-Qm))**(1/Ym)},fh=e=>e/203,ph=({j:e,a:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=(e+uh)/(.44+.56*(e+uh)),a=dh(i+.13860504*t+.058047316*n),o=dh(i-.13860504*t-.058047316*n),s=dh(i-.096019242*t-.8118919*n),c={mode:`xyz65`,x:fh(1.661373024652174*a-.914523081304348*o+.23136208173913045*s),y:fh(-.3250758611844533*a+1.571847026732543*o-.21825383453227928*s),z:fh(-.090982811*a-.31272829*o+1.5227666*s)};return r!==void 0&&(c.alpha=r),c},mh=e=>{let t=lh(Hp(e));return e.r===e.b&&e.b===e.g&&(t.a=t.b=0),t},hh=e=>Gp(ph(e)),gh={mode:`jab`,channels:[`j`,`a`,`b`,`alpha`],parse:[`--jzazbz`],serialize:`--jzazbz`,fromMode:{rgb:mh,xyz65:lh},toMode:{rgb:hh,xyz65:ph},ranges:{j:[0,.222],a:[-.109,.129],b:[-.185,.134]},interpolate:{j:Z,a:Z,b:Z,alpha:{use:Z,fixup:Pp}}},_h=({j:e,a:t,b:n,alpha:r})=>{t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.sqrt(t*t+n*n),a={mode:`jch`,j:e,c:i};return i&&(a.h=qp(Math.atan2(n,t)*180/Math.PI)),r!==void 0&&(a.alpha=r),a},vh=({j:e,c:t,h:n,alpha:r})=>{n===void 0&&(n=0);let i={mode:`jab`,j:e,a:t?t*Math.cos(n/180*Math.PI):0,b:t?t*Math.sin(n/180*Math.PI):0};return r!==void 0&&(i.alpha=r),i},yh={mode:`jch`,parse:[`--jzczhz`],serialize:`--jzczhz`,toMode:{jab:vh,rgb:e=>hh(vh(e))},fromMode:{rgb:e=>_h(mh(e)),jab:_h},channels:[`j`,`c`,`h`,`alpha`],ranges:{j:[0,.221],c:[0,.19],h:[0,360]},interpolate:{h:{use:Z,fixup:Yp},c:Z,j:Z,alpha:{use:Z,fixup:Pp}},difference:{h:om},average:{h:cm}},bh=29**3/3**3,xh=6**3/29**3,Sh=e=>e**3>xh?e**3:(116*e-16)/bh,Ch=({l:e,a:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=(e+16)/116,a=t/500+i,o=i-n/200,s={mode:`xyz50`,x:Sh(a)*mm.X,y:Sh(i)*mm.Y,z:Sh(o)*mm.Z};return r!==void 0&&(s.alpha=r),s},wh=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Wp({r:e*3.1341359569958707-t*1.6173863321612538-.4906619460083532*n,g:e*-.978795502912089+t*1.916254567259524+.03344273116131949*n,b:e*.07195537988411677-t*.2289768264158322+1.405386058324125*n});return r!==void 0&&(i.alpha=r),i},Th=e=>wh(Ch(e)),Eh=e=>{let{r:t,g:n,b:r,alpha:i}=Vp(e),a={mode:`xyz50`,x:.436065742824811*t+.3851514688337912*n+.14307845442264197*r,y:.22249319175623702*t+.7168870538238823*n+.06061979053616537*r,z:.013923904500943465*t+.09708128566574634*n+.7140993584005155*r};return i!==void 0&&(a.alpha=i),a},Dh=e=>e>xh?Math.cbrt(e):(bh*e+16)/116,Oh=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Dh(e/mm.X),a=Dh(t/mm.Y),o=Dh(n/mm.Z),s={mode:`lab`,l:116*a-16,a:500*(i-a),b:200*(a-o)};return r!==void 0&&(s.alpha=r),s},kh=e=>{let t=Oh(Eh(e));return e.r===e.b&&e.b===e.g&&(t.a=t.b=0),t};function Ah(e,t){if(!t||t[0]!==`lab`)return;let n={mode:`lab`},[,r,i,a,o]=t;if(!(r.type===Y.Hue||i.type===Y.Hue||a.type===Y.Hue))return r.type!==Y.None&&(n.l=Math.min(Math.max(0,r.value),100)),i.type!==Y.None&&(n.a=i.type===Y.Number?i.value:i.value*125/100),a.type!==Y.None&&(n.b=a.type===Y.Number?a.value:a.value*125/100),o.type!==Y.None&&(n.alpha=Math.min(1,Math.max(0,o.type===Y.Number?o.value:o.value/100))),n}let jh={mode:`lab`,toMode:{xyz50:Ch,rgb:Th},fromMode:{xyz50:Oh,rgb:kh},channels:[`l`,`a`,`b`,`alpha`],ranges:{l:[0,100],a:[-125,125],b:[-125,125]},parse:[Ah],serialize:e=>`lab(${e.l===void 0?`none`:e.l} ${e.a===void 0?`none`:e.a} ${e.b===void 0?`none`:e.b}${e.alpha<1?` / ${e.alpha}`:``})`,interpolate:{l:Z,a:Z,b:Z,alpha:{use:Z,fixup:Pp}}},Mh={...jh,mode:`lab65`,parse:[`--lab-d65`],serialize:`--lab-d65`,toMode:{xyz65:_m,rgb:vm},fromMode:{xyz65:bm,rgb:xm},ranges:{l:[0,100],a:[-125,125],b:[-125,125]}};function Nh(e,t){if(!t||t[0]!==`lch`)return;let n={mode:`lch`},[,r,i,a,o]=t;if(r.type!==Y.None){if(r.type===Y.Hue)return;n.l=Math.min(Math.max(0,r.value),100)}if(i.type!==Y.None&&(n.c=Math.max(0,i.type===Y.Number?i.value:i.value*150/100)),a.type!==Y.None){if(a.type===Y.Percentage)return;n.h=a.value}return o.type!==Y.None&&(n.alpha=Math.min(1,Math.max(0,o.type===Y.Number?o.value:o.value/100))),n}let Ph={mode:`lch`,toMode:{lab:dm,rgb:e=>Th(dm(e))},fromMode:{rgb:e=>um(kh(e)),lab:um},channels:[`l`,`c`,`h`,`alpha`],ranges:{l:[0,100],c:[0,150],h:[0,360]},parse:[Nh],serialize:e=>`lch(${e.l===void 0?`none`:e.l} ${e.c===void 0?`none`:e.c} ${e.h===void 0?`none`:e.h}${e.alpha<1?` / ${e.alpha}`:``})`,interpolate:{h:{use:Z,fixup:Yp},c:Z,l:Z,alpha:{use:Z,fixup:Pp}},difference:{h:om},average:{h:cm}},Fh={...Ph,mode:`lch65`,parse:[`--lch-d65`],serialize:`--lch-d65`,toMode:{lab65:e=>dm(e,`lab65`),rgb:e=>vm(dm(e,`lab65`))},fromMode:{rgb:e=>um(xm(e),`lch65`),lab65:e=>um(e,`lch65`)},ranges:{l:[0,100],c:[0,150],h:[0,360]}},Ih=({l:e,u:t,v:n,alpha:r})=>{t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.sqrt(t*t+n*n),a={mode:`lchuv`,l:e,c:i};return i&&(a.h=qp(Math.atan2(n,t)*180/Math.PI)),r!==void 0&&(a.alpha=r),a},Lh=({l:e,c:t,h:n,alpha:r})=>{n===void 0&&(n=0);let i={mode:`luv`,l:e,u:t?t*Math.cos(n/180*Math.PI):0,v:t?t*Math.sin(n/180*Math.PI):0};return r!==void 0&&(i.alpha=r),i},Rh=(e,t,n)=>4*e/(e+15*t+3*n),zh=(e,t,n)=>9*t/(e+15*t+3*n),Bh=Rh(mm.X,mm.Y,mm.Z),Vh=zh(mm.X,mm.Y,mm.Z),Hh=e=>e<=xh?bh*e:116*Math.cbrt(e)-16,Uh=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Hh(t/mm.Y),a=Rh(e,t,n),o=zh(e,t,n);!isFinite(a)||!isFinite(o)?i=a=o=0:(a=13*i*(a-Bh),o=13*i*(o-Vh));let s={mode:`luv`,l:i,u:a,v:o};return r!==void 0&&(s.alpha=r),s},Wh=(e,t,n)=>4*e/(e+15*t+3*n),Gh=(e,t,n)=>9*t/(e+15*t+3*n),Kh=Wh(mm.X,mm.Y,mm.Z),qh=Gh(mm.X,mm.Y,mm.Z),Jh=({l:e,u:t,v:n,alpha:r})=>{if(e===void 0&&(e=0),e===0)return{mode:`xyz50`,x:0,y:0,z:0};t===void 0&&(t=0),n===void 0&&(n=0);let i=t/(13*e)+Kh,a=n/(13*e)+qh,o=mm.Y*(e<=8?e/bh:((e+16)/116)**3),s={mode:`xyz50`,x:9*i*o/(4*a),y:o,z:o*(12-3*i-20*a)/(4*a)};return r!==void 0&&(s.alpha=r),s},Yh={mode:`lchuv`,toMode:{luv:Lh,rgb:e=>wh(Jh(Lh(e)))},fromMode:{rgb:e=>Ih(Uh(Eh(e))),luv:Ih},channels:[`l`,`c`,`h`,`alpha`],parse:[`--lchuv`],serialize:`--lchuv`,ranges:{l:[0,100],c:[0,176.956],h:[0,360]},interpolate:{h:{use:Z,fixup:Yp},c:Z,l:Z,alpha:{use:Z,fixup:Pp}},difference:{h:om},average:{h:cm}},Xh={...Fp,mode:`lrgb`,toMode:{rgb:Wp},fromMode:{rgb:Vp},parse:[`srgb-linear`],serialize:`srgb-linear`},Zh={mode:`luv`,toMode:{xyz50:Jh,rgb:e=>wh(Jh(e))},fromMode:{xyz50:Uh,rgb:e=>Uh(Eh(e))},channels:[`l`,`u`,`v`,`alpha`],parse:[`--luv`],serialize:`--luv`,ranges:{l:[0,100],u:[-84.936,175.042],v:[-125.882,87.243]},interpolate:{l:Z,u:Z,v:Z,alpha:{use:Z,fixup:Pp}}},Qh=({r:e,g:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.cbrt(.412221469470763*e+.5363325372617348*t+.0514459932675022*n),a=Math.cbrt(.2119034958178252*e+.6806995506452344*t+.1073969535369406*n),o=Math.cbrt(.0883024591900564*e+.2817188391361215*t+.6299787016738222*n),s={mode:`oklab`,l:.210454268309314*i+.7936177747023054*a-.0040720430116193*o,a:1.9779985324311684*i-2.42859224204858*a+.450593709617411*o,b:.0259040424655478*i+.7827717124575296*a-.8086757549230774*o};return r!==void 0&&(s.alpha=r),s},$h=e=>{let t=Qh(Vp(e));return e.r===e.b&&e.b===e.g&&(t.a=t.b=0),t},eg=({l:e,a:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=(e+.3963377773761749*t+.2158037573099136*n)**3,a=(e-.1055613458156586*t-.0638541728258133*n)**3,o=(e-.0894841775298119*t-1.2914855480194092*n)**3,s={mode:`lrgb`,r:4.076741636075957*i-3.3077115392580616*a+.2309699031821044*o,g:-1.2684379732850317*i+2.6097573492876887*a-.3413193760026573*o,b:-.0041960761386756*i-.7034186179359362*a+1.7076146940746117*o};return r!==void 0&&(s.alpha=r),s},tg=e=>Wp(eg(e));function ng(e){let t=.206,n=1.206/1.03;return .5*(n*e-t+Math.sqrt((n*e-t)*(n*e-t)+4*.03*n*e))}function rg(e){return(e*e+.206*e)/(1.206/1.03*(e+.03))}function ig(e,t){let n,r,i,a,o,s,c,l;-1.88170328*e-.80936493*t>1?(n=1.19086277,r=1.76576728,i=.59662641,a=.75515197,o=.56771245,s=4.0767416621,c=-3.3077115913,l=.2309699292):1.81444104*e-1.19445276*t>1?(n=.73956515,r=-.45954404,i=.08285427,a=.1254107,o=.14503204,s=-1.2684380046,c=2.6097574011,l=-.3413193965):(n=1.35733652,r=-.00915799,i=-1.1513021,a=-.50559606,o=.00692167,s=-.0041960863,c=-.7034186147,l=1.707614701);let u=n+r*e+i*t+a*e*e+o*e*t,d=.3963377774*e+.2158037573*t,f=-.1055613458*e-.0638541728*t,p=-.0894841775*e-1.291485548*t;{let e=1+u*d,t=1+u*f,n=1+u*p,r=e*e*e,i=t*t*t,a=n*n*n,o=3*d*e*e,m=3*f*t*t,h=3*p*n*n,g=6*d*d*e,_=6*f*f*t,v=6*p*p*n,y=s*r+c*i+l*a,b=s*o+c*m+l*h,x=s*g+c*_+l*v;u-=y*b/(b*b-.5*y*x)}return u}function ag(e,t){let n=ig(e,t),r=eg({l:1,a:n*e,b:n*t}),i=Math.cbrt(1/Math.max(r.r,r.g,r.b));return[i,i*n]}function og(e,t,n,r,i,a=null){a||=ag(e,t);let o;if((n-i)*a[1]-(a[0]-i)*r<=0)o=a[1]*i/(r*a[0]+a[1]*(i-n));else{o=a[1]*(i-1)/(r*(a[0]-1)+a[1]*(i-n));{let a=n-i,s=r,c=.3963377774*e+.2158037573*t,l=-.1055613458*e-.0638541728*t,u=-.0894841775*e-1.291485548*t,d=a+s*c,f=a+s*l,p=a+s*u;{let e=i*(1-o)+o*n,t=o*r,a=e+t*c,s=e+t*l,m=e+t*u,h=a*a*a,g=s*s*s,_=m*m*m,v=3*d*a*a,y=3*f*s*s,b=3*p*m*m,x=6*d*d*a,S=6*f*f*s,ee=6*p*p*m,C=4.0767416621*h-3.3077115913*g+.2309699292*_-1,te=4.0767416621*v-3.3077115913*y+.2309699292*b,w=4.0767416621*x-3.3077115913*S+.2309699292*ee,T=te/(te*te-.5*C*w),E=-C*T,ne=-1.2684380046*h+2.6097574011*g-.3413193965*_-1,D=-1.2684380046*v+2.6097574011*y-.3413193965*b,O=-1.2684380046*x+2.6097574011*S-.3413193965*ee,k=D/(D*D-.5*ne*O),A=-ne*k,j=-.0041960863*h-.7034186147*g+1.707614701*_-1,re=-.0041960863*v-.7034186147*y+1.707614701*b,M=-.0041960863*x-.7034186147*S+1.707614701*ee,ie=re/(re*re-.5*j*M),ae=-j*ie;E=T>=0?E:1e6,A=k>=0?A:1e6,ae=ie>=0?ae:1e6,o+=Math.min(E,Math.min(A,ae))}}}return o}function sg(e,t,n=null){n||=ag(e,t);let r=n[0],i=n[1];return[i/r,i/(1-r)]}function cg(e,t,n){let r=ag(t,n),i=og(t,n,e,1,e,r),a=sg(t,n,r),o=.11516993+1/(7.4477897+4.1590124*n+t*(-2.19557347+1.75198401*n+t*(-2.13704948-10.02301043*n+t*(-4.24894561+5.38770819*n+4.69891013*t)))),s=.11239642+1/(1.6132032-.68124379*n+t*(.40370612+.90148123*n+t*(-.27087943+.6122399*n+t*(.00299215-.45399568*n-.14661872*t)))),c=i/Math.min(e*a[0],(1-e)*a[1]),l=e*o,u=(1-e)*s,d=.9*c*Math.sqrt(Math.sqrt(1/(1/(l*l*l*l)+1/(u*u*u*u))));return l=e*.4,u=(1-e)*.8,[Math.sqrt(1/(1/(l*l)+1/(u*u))),d,i]}function lg(e){let t=e.l===void 0?0:e.l,n=e.a===void 0?0:e.a,r=e.b===void 0?0:e.b,i={mode:`okhsl`,l:ng(t)};e.alpha!==void 0&&(i.alpha=e.alpha);let a=Math.sqrt(n*n+r*r);if(!a)return i.s=0,i;let[o,s,c]=cg(t,n/a,r/a),l;if(a<s){let e=.8*o,t=1-e/s;l=(a-0)/(e+t*(a-0))*.8}else{let e=s,t=.2*s*s*1.25*1.25/o,n=1-t/(c-s);l=.8+.2*((a-e)/(t+n*(a-e)))}return l&&(i.s=l,i.h=qp(Math.atan2(r,n)*180/Math.PI)),i}function ug(e){let t=e.h===void 0?0:e.h,n=e.s===void 0?0:e.s,r=e.l===void 0?0:e.l,i={mode:`oklab`,l:rg(r)};if(e.alpha!==void 0&&(i.alpha=e.alpha),!n||r===1)return i.a=i.b=0,i;let a=Math.cos(t/180*Math.PI),o=Math.sin(t/180*Math.PI),[s,c,l]=cg(i.l,a,o),u,d,f,p;n<.8?(u=1.25*n,d=0,f=.8*s,p=1-f/c):(u=5*(n-.8),d=c,f=.2*c*c*1.25*1.25/s,p=1-f/(l-c));let m=d+u*f/(1-p*u);return i.a=m*a,i.b=m*o,i}let dg={...Vm,mode:`okhsl`,channels:[`h`,`s`,`l`,`alpha`],parse:[`--okhsl`],serialize:`--okhsl`,fromMode:{oklab:lg,rgb:e=>lg($h(e))},toMode:{oklab:ug,rgb:e=>tg(ug(e))}};function fg(e){let t=e.l===void 0?0:e.l,n=e.a===void 0?0:e.a,r=e.b===void 0?0:e.b,i=Math.sqrt(n*n+r*r),a=i?n/i:1,o=i?r/i:1,[s,c]=sg(a,o),l=.5,u=1-l/s,d=c/(i+t*c),f=d*t,p=d*i,m=rg(f),h=p*m/f,g=eg({l:m,a:a*h,b:o*h}),_=Math.cbrt(1/Math.max(g.r,g.g,g.b,0));t/=_,i=i/_*ng(t)/t,t=ng(t);let v={mode:`okhsv`,s:i?(l+c)*p/(c*l+c*u*p):0,v:t?t/f:0};return v.s&&(v.h=qp(Math.atan2(r,n)*180/Math.PI)),e.alpha!==void 0&&(v.alpha=e.alpha),v}function pg(e){let t={mode:`oklab`};e.alpha!==void 0&&(t.alpha=e.alpha);let n=e.h===void 0?0:e.h,r=e.s===void 0?0:e.s,i=e.v===void 0?0:e.v,a=Math.cos(n/180*Math.PI),o=Math.sin(n/180*Math.PI),[s,c]=sg(a,o),l=.5,u=1-l/s,d=1-r*l/(l+c-c*u*r),f=r*c*l/(l+c-c*u*r),p=rg(d),m=f*p/d,h=eg({l:p,a:a*m,b:o*m}),g=Math.cbrt(1/Math.max(h.r,h.g,h.b,0)),_=rg(i*d),v=f*_/d;return t.l=_*g,t.a=v*a*g,t.b=v*o*g,t}let mg={...Wm,mode:`okhsv`,channels:[`h`,`s`,`v`,`alpha`],parse:[`--okhsv`],serialize:`--okhsv`,fromMode:{oklab:fg,rgb:e=>fg($h(e))},toMode:{oklab:pg,rgb:e=>tg(pg(e))}};function hg(e,t){if(!t||t[0]!==`oklab`)return;let n={mode:`oklab`},[,r,i,a,o]=t;if(!(r.type===Y.Hue||i.type===Y.Hue||a.type===Y.Hue))return r.type!==Y.None&&(n.l=Math.min(Math.max(0,r.type===Y.Number?r.value:r.value/100),1)),i.type!==Y.None&&(n.a=i.type===Y.Number?i.value:i.value*.4/100),a.type!==Y.None&&(n.b=a.type===Y.Number?a.value:a.value*.4/100),o.type!==Y.None&&(n.alpha=Math.min(1,Math.max(0,o.type===Y.Number?o.value:o.value/100))),n}let gg={...jh,mode:`oklab`,toMode:{lrgb:eg,rgb:tg},fromMode:{lrgb:Qh,rgb:$h},ranges:{l:[0,1],a:[-.4,.4],b:[-.4,.4]},parse:[hg],serialize:e=>`oklab(${e.l===void 0?`none`:e.l} ${e.a===void 0?`none`:e.a} ${e.b===void 0?`none`:e.b}${e.alpha<1?` / ${e.alpha}`:``})`};function _g(e,t){if(!t||t[0]!==`oklch`)return;let n={mode:`oklch`},[,r,i,a,o]=t;if(r.type!==Y.None){if(r.type===Y.Hue)return;n.l=Math.min(Math.max(0,r.type===Y.Number?r.value:r.value/100),1)}if(i.type!==Y.None&&(n.c=Math.max(0,i.type===Y.Number?i.value:i.value*.4/100)),a.type!==Y.None){if(a.type===Y.Percentage)return;n.h=a.value}return o.type!==Y.None&&(n.alpha=Math.min(1,Math.max(0,o.type===Y.Number?o.value:o.value/100))),n}let vg={...Ph,mode:`oklch`,toMode:{oklab:e=>dm(e,`oklab`),rgb:e=>tg(dm(e,`oklab`))},fromMode:{rgb:e=>um($h(e),`oklch`),oklab:e=>um(e,`oklch`)},parse:[_g],serialize:e=>`oklch(${e.l===void 0?`none`:e.l} ${e.c===void 0?`none`:e.c} ${e.h===void 0?`none`:e.h}${e.alpha<1?` / ${e.alpha}`:``})`,ranges:{l:[0,1],c:[0,.4],h:[0,360]}},yg=e=>{let{r:t,g:n,b:r,alpha:i}=Vp(e),a={mode:`xyz65`,x:.486570948648216*t+.265667693169093*n+.1982172852343625*r,y:.2289745640697487*t+.6917385218365062*n+.079286914093745*r,z:0*t+.0451133818589026*n+1.043944368900976*r};return i!==void 0&&(a.alpha=i),a},bg=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Wp({r:e*2.4934969119414263-t*.9313836179191242-.402710784450717*n,g:e*-.8294889695615749+t*1.7626640603183465+.0236246858419436*n,b:e*.0358458302437845-t*.0761723892680418+.9568845240076871*n},`p3`);return r!==void 0&&(i.alpha=r),i},xg={...Fp,mode:`p3`,parse:[`display-p3`],serialize:`display-p3`,fromMode:{rgb:e=>bg(Hp(e)),xyz65:bg},toMode:{rgb:e=>Gp(yg(e)),xyz65:yg}},Sg=e=>{let t=Math.abs(e);return t>=1/512?Math.sign(e)*t**(1/1.8):16*e},Cg=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i={mode:`prophoto`,r:Sg(e*1.3457868816471585-t*.2555720873797946-.0511018649755453*n),g:Sg(e*-.5446307051249019+t*1.5082477428451466+.0205274474364214*n),b:Sg(e*0+t*0+1.2119675456389452*n)};return r!==void 0&&(i.alpha=r),i},wg=(e=0)=>{let t=Math.abs(e);return t>=16/512?Math.sign(e)*t**1.8:e/16},Tg=e=>{let t=wg(e.r),n=wg(e.g),r=wg(e.b),i={mode:`xyz50`,x:.7977666449006423*t+.1351812974005331*n+.0313477341283922*r,y:.2880748288194013*t+.7118352342418731*n+899369387256e-16*r,z:0*t+0*n+.8251046025104602*r};return e.alpha!==void 0&&(i.alpha=e.alpha),i},Eg={...Fp,mode:`prophoto`,parse:[`prophoto-rgb`],serialize:`prophoto-rgb`,fromMode:{xyz50:Cg,rgb:e=>Cg(Eh(e))},toMode:{xyz50:Tg,rgb:e=>wh(Tg(e))}},Dg=1.09929682680944,Og=e=>{let t=Math.abs(e);return t>.018053968510807?(Math.sign(e)||1)*(Dg*t**.45-(Dg-1)):4.5*e},kg=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i={mode:`rec2020`,r:Og(e*1.7166511879712683-t*.3556707837763925-.2533662813736599*n),g:Og(e*-.6666843518324893+t*1.6164812366349395+.0157685458139111*n),b:Og(e*.0176398574453108-t*.0427706132578085+.9421031212354739*n)};return r!==void 0&&(i.alpha=r),i},Ag=1.09929682680944,jg=(e=0)=>{let t=Math.abs(e);return t<.018053968510807*4.5?e/4.5:(Math.sign(e)||1)*((t+Ag-1)/Ag)**(1/.45)},Mg=e=>{let t=jg(e.r),n=jg(e.g),r=jg(e.b),i={mode:`xyz65`,x:.6369580483012911*t+.1446169035862083*n+.1688809751641721*r,y:.262700212011267*t+.6779980715188708*n+.059301716469862*r,z:0*t+.0280726930490874*n+1.0609850577107909*r};return e.alpha!==void 0&&(i.alpha=e.alpha),i},Ng={...Fp,mode:`rec2020`,fromMode:{xyz65:kg,rgb:e=>kg(Hp(e))},toMode:{xyz65:Mg,rgb:e=>Gp(Mg(e))},parse:[`rec2020`],serialize:`rec2020`},Pg=.0037930732552754493,Fg=Math.cbrt(Pg),Ig=e=>Math.cbrt(e)-Fg,Lg=e=>{let{r:t,g:n,b:r,alpha:i}=Vp(e),a=Ig(.3*t+.622*n+.078*r+Pg),o=Ig(.23*t+.692*n+.078*r+Pg),s=Ig(.2434226892454782*t+.2047674442449682*n+.5518098665095535*r+Pg),c={mode:`xyb`,x:(a-o)/2,y:(a+o)/2,b:s-(a+o)/2};return i!==void 0&&(c.alpha=i),c},Rg=e=>(e+Fg)**3,zg={mode:`xyb`,channels:[`x`,`y`,`b`,`alpha`],parse:[`--xyb`],serialize:`--xyb`,toMode:{rgb:({x:e,y:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Rg(e+t)-Pg,a=Rg(t-e)-Pg,o=Rg(n+t)-Pg,s=Wp({r:11.031566904639861*i-9.866943908131562*a-.16462299650829934*o,g:-3.2541473810744237*i+4.418770377582723*a-.16462299650829934*o,b:-3.6588512867136815*i+2.7129230459360922*a+1.9459282407775895*o});return r!==void 0&&(s.alpha=r),s}},fromMode:{rgb:Lg},ranges:{x:[-.0154,.0281],y:[0,.8453],b:[-.2778,.388]},interpolate:{x:Z,y:Z,b:Z,alpha:{use:Z,fixup:Pp}}},Bg={mode:`xyz50`,parse:[`xyz-d50`],serialize:`xyz-d50`,toMode:{rgb:wh,lab:Oh},fromMode:{rgb:Eh,lab:Ch},channels:[`x`,`y`,`z`,`alpha`],ranges:{x:[0,.964],y:[0,.999],z:[0,.825]},interpolate:{x:Z,y:Z,z:Z,alpha:{use:Z,fixup:Pp}}},Vg={mode:`xyz65`,toMode:{rgb:Gp,xyz50:e=>{let{x:t,y:n,z:r,alpha:i}=e;t===void 0&&(t=0),n===void 0&&(n=0),r===void 0&&(r=0);let a={mode:`xyz50`,x:1.0479298208405488*t+.0229467933410191*n-.0501922295431356*r,y:.0296278156881593*t+.990434484573249*n-.0170738250293851*r,z:-.0092430581525912*t+.0150551448965779*n+.7518742899580008*r};return i!==void 0&&(a.alpha=i),a}},fromMode:{rgb:Hp,xyz50:e=>{let{x:t,y:n,z:r,alpha:i}=e;t===void 0&&(t=0),n===void 0&&(n=0),r===void 0&&(r=0);let a={mode:`xyz65`,x:.9554734527042182*t-.0230985368742614*n+.0632593086610217*r,y:-.0283697069632081*t+1.0099954580058226*n+.021041398966943*r,z:.0123140016883199*t-.0205076964334779*n+1.3303659366080753*r};return i!==void 0&&(a.alpha=i),a}},ranges:{x:[0,.95],y:[0,1],z:[0,1.088]},channels:[`x`,`y`,`z`,`alpha`],parse:[`xyz`,`xyz-d65`],serialize:`xyz-d65`,interpolate:{x:Z,y:Z,z:Z,alpha:{use:Z,fixup:Pp}}},Hg={mode:`yiq`,toMode:{rgb:({y:e,i:t,q:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i={mode:`rgb`,r:e+.95608445*t+.6208885*n,g:e-.27137664*t-.6486059*n,b:e-1.10561724*t+1.70250126*n};return r!==void 0&&(i.alpha=r),i}},fromMode:{rgb:({r:e,g:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i={mode:`yiq`,y:.29889531*e+.58662247*t+.11448223*n,i:.59597799*e-.2741761*t-.32180189*n,q:.21147017*e-.52261711*t+.31114694*n};return r!==void 0&&(i.alpha=r),i}},channels:[`y`,`i`,`q`,`alpha`],parse:[`--yiq`],serialize:`--yiq`,ranges:{i:[-.595,.595],q:[-.522,.522]},interpolate:{y:Z,i:Z,q:Z,alpha:{use:Z,fixup:Pp}}},Ug=e=>{let t={mode:e.mode,r:Math.max(0,Math.min(e.r===void 0?0:e.r,1)),g:Math.max(0,Math.min(e.g===void 0?0:e.g,1)),b:Math.max(0,Math.min(e.b===void 0?0:e.b,1))};return e.alpha!==void 0&&(t.alpha=e.alpha),t},Wg=e=>e!==void 0&&(e.r===void 0||e.r>=0&&e.r<=1)&&(e.g===void 0||e.g>=0&&e.g<=1)&&(e.b===void 0||e.b>=0&&e.b<=1);function Gg(e=`rgb`){let{gamut:t}=mp(e);if(!t)return e=>!0;let n=sp(typeof t==`string`?t:e);return e=>Wg(n(e))}function Kg(e=`rgb`){let{gamut:t}=mp(e);if(!t)return e=>op(e);let n=typeof t==`string`?t:e,r=sp(n),i=Gg(n);return e=>{let t=op(e);if(!t)return;let n=r(t);if(i(n))return t;let a=Ug(n);return t.mode===a.mode?a:sp(t.mode)(a)}}function qg(e=`rgb`,t=`oklch`,n=sm(`oklch`),r=.02){let i=sp(e),a=mp(e);if(!a.gamut)return e=>i(e);let o=Gg(e),s=Kg(e),c=sp(t),{ranges:l}=mp(t);if(!l.l||!l.c)throw Error(`LCH-like space expected`);return t=>{if(t=op(t),t===void 0)return;let u={...c(t)};if(u.l===void 0&&(u.l=0),u.c===void 0&&(u.c=0),u.l>=l.l[1]){let n={...a.white,mode:e};return t.alpha!==void 0&&(n.alpha=t.alpha),n}if(u.l<=l.l[0]){let n={...a.black,mode:e};return t.alpha!==void 0&&(n.alpha=t.alpha),n}if(o(u))return i(u);let d=0,f=u.c,p=(l.c[1]-l.c[0])/4e3,m=s(u);for(;f-d>p;)u.c=(d+f)*.5,m=s(u),o(u)||n&&r>0&&n(u,m)<=r?d=u.c:f=u.c;return i(o(u)?u:m)}}pp(Kp),pp(lm),pp(Am),pp(jm),pp(Pm),pp(Vm),pp(Wm),pp(Jm),pp(oh),pp(gh),pp(yh),pp(jh),pp(Mh),pp(Ph),pp(Fh),pp(Yh),pp(Xh),pp(Zh),pp(dg),pp(mg),pp(gg),pp(vg),pp(xg),pp(Eg),pp(Ng),pp(Fp),pp(zg),pp(Bg),pp(Vg),pp(Hg);function Jg(e){return e?{r:e.r??0,g:e.g??0,b:e.b??0,a:e.a??1}:{...di}}let Yg=sp(`lrgb`),Xg=sp(`rgb`),Zg=sp(`p3`),Qg=qg(`rgb`,`oklch`),$g=qg(`p3`,`oklch`);function e_(e){return[e.r,e.g,e.b].every(e=>e>=-1e-6&&e<=1.000001)}function t_(e,t){let{r:n,g:r,b:i}=t===`display-p3`?Zg(e):Xg(e);return{r:n,g:r,b:i,a:e.alpha??1}}function n_(e,t){let n=Jg(t_(e,t)),r=!e_(n),i=r?Jg(t_(t===`display-p3`?$g(e):Qg(e),t)):n,a=e=>Math.min(1,Math.max(0,e));return{color:{r:a(i.r),g:a(i.g),b:a(i.b),a:e.alpha??1},clipped:r}}function r_(e,t){return n_(e,t).color}function i_(e){let t=e===`display-p3`?`p3`:`rgb`,n=[{r:1,g:0,b:0},{r:0,g:1,b:0},{r:0,g:0,b:1}].map(e=>Yg({mode:t,...e}));return[`r`,`g`,`b`].flatMap(e=>n.map(t=>t[e]))}i_(`display-p3`);let a_=new Set([`rgb`,`hsl`,`hwb`]);function o_(e,t=`srgb`){let n=kp(e);if(!n||Object.values(n).some(e=>typeof e==`number`&&!Number.isFinite(e)))return null;let r=n.alpha??1;return a_.has(n.mode)?Jg({...Xg(n),a:r}):r_(n,t)}function s_(e,t=`srgb`){return o_(e,t)??{...di}}function c_(e){return{color:{...e,a:1},opacity:e.a}}function l_(e){return{r:e.color.r,g:e.color.g,b:e.color.b,a:e.opacity}}function u_(e){let t=e.strokes.find(e=>e.visible);return!e.strokesIncludedInLayout||t?.align!==`INSIDE`?{top:0,right:0,bottom:0,left:0}:e.independentStrokeWeights?{top:e.borderTopWeight,right:e.borderRightWeight,bottom:e.borderBottomWeight,left:e.borderLeftWeight}:{top:t.weight,right:t.weight,bottom:t.weight,left:t.weight}}let d_={HORIZONTAL:`relativeWidth`,VERTICAL:`relativeHeight`},f_={HORIZONTAL:`width`,VERTICAL:`height`};function p_(e){return d_[e]}let m_=new Set([`GROUP`,`BOOLEAN_OPERATION`]);function h_(e,t){let n=t.parentId?e.getNode(t.parentId):void 0;if(!(!n||n.type===`CANVAS`||n.id===e.rootId))return m_.has(n.type)?void 0:n}let g_=new Set([`FRAME`,`COMPONENT`,`COMPONENT_SET`,`INSTANCE`]);function __(e){return g_.has(e.type)}function v_(e,t){return e.closest(t.parentId??``,t=>e.getNode(t.parentId??``)?.type===`CANVAS`)}function y_(e,t){let n=v_(e,t);return n&&__(n)?n:void 0}function b_(e,t,n){let r=new Set,i=e.getNode(t);for(;i?.parentId&&!r.has(i.id);){r.add(i.id);let a=e.getNode(i.parentId);if(!a)return null;if(a.type===`CANVAS`)return __(i)?i.id===t?n:i:null;i=a}return null}function x_(e,t){return e.layoutMode!==`NONE`&&t.layoutPositioning!==`ABSOLUTE`}function S_(e,t,n){let r=e[f_[n]];if(!x_(e,t))return r;let i=u_(e),a=n===`HORIZONTAL`?e.paddingLeft+e.paddingRight+i.left+i.right:e.paddingTop+e.paddingBottom+i.top+i.bottom;return Math.max(0,r-a)}function C_(e,t,n,r){if(r===`VIEWPORT`)return y_(e,t)?.[f_[n]];let i=h_(e,t);return i?S_(i,t,n):void 0}function w_(e,t){return Math.min(ui,Math.max(0,t*e.percent/100))}function T_(e,t,n,r){let i={width:[`x`,`flipsX`,e.relativeWidth,e.horizontalConstraint],height:[`y`,`flipsY`,e.relativeHeight,e.verticalConstraint]},a={...t},o=(e,t)=>{let[n,r,,o]=i[e],s=a[r]?a[n]+a[e]:a[n];a[r]=!1;let c=Math.min(t,ui),l=Bf({position:s,size:a[e]},c,o);a[n]=l.position,a[e]=l.size},s=[];for(let e of[`width`,`height`]){let t=i[e][2],a=t&&(t.basis===`VIEWPORT`?r:n)?.[e];!t||a==null||(o(e,w_(t,a)),s.push(e))}let c=Wf(e);return c===null||s.length!==1||(s[0]===`width`?o(`height`,a.width/c):o(`width`,a.height*c)),a}let E_=[`opacity`,`width`,`height`,`cornerRadius`,`topLeftRadius`,`topRightRadius`,`bottomLeftRadius`,`bottomRightRadius`,`strokeWeight`,`borderTopWeight`,`borderBottomWeight`,`borderLeftWeight`,`borderRightWeight`,`itemSpacing`,`counterAxisSpacing`,`paddingLeft`,`paddingTop`,`paddingRight`,`paddingBottom`,`gridRowGap`,`gridColumnGap`],D_=[`color`,`opacity`],O_=[`offsetX`,`offsetY`,`radius`,`spread`,`color`,`refractionRadius`,`specularAngle`,`specularIntensity`,`chromaticAberration`,`splay`,`refractionIntensity`,`startRadius`,`startOffsetX`,`startOffsetY`,`endOffsetX`,`endOffsetY`,`noiseSizeX`,`noiseSizeY`,`density`,`opacity`,`secondaryColor`],k_=`shape`;function A_(e,t){return e.vertices.length===t.vertices.length&&e.segments.length===t.segments.length&&e.segments.every((e,n)=>e.start===t.segments[n].start&&e.end===t.segments[n].end)}function j_(e,t,n){if(e.length%2!=0||t.length%6!=0)return null;let r=e.length/2,i=Array.from({length:r},(t,r)=>({...n?.vertices[r],x:e[r*2],y:e[r*2+1]})),a=[];for(let e=0;e<t.length;e+=6){let[i,o,s,c,l,u]=t.slice(e,e+6);if(!Number.isInteger(i)||!Number.isInteger(o)||i<0||o<0||i>=r||o>=r)return null;a.push({...n?.segments[e/6],start:i,end:o,tangentStart:{x:s,y:c},tangentEnd:{x:l,y:u}})}let o={vertices:i,segments:a,regions:[]};return n&&A_(n,o)?{...o,regions:n.regions}:o}function M_(e,t){let n=[];for(let r of e.keyframes){let e=j_(r.points,r.segments,t);if(!e)return null;n.push({time:r.time,value:{type:`PATH`,value:e},easing:r.easing,...r.easingVariableId&&{easingVariableId:r.easingVariableId}})}return{operation:e.operation,keyframes:n}}function N_(e,t){let n=e?.[k_];if(!(!e||!n))return{...e,[k_]:{...n,keyframes:n.keyframes.map(e=>{let n=e.value.type===`PATH`?t(e.value.value):null;return n?{...e,value:{type:`PATH`,value:n}}:e})}}}function P_(e){let t=e.derivedTextGlyphs??[];return t.length===0?!1:!!e.textPathData||!!e.textPathBox||t.some(e=>(e.rotation??0)!==0)}let F_=[`type`,`x`,`y`,`width`,`height`,`flipX`,`flipY`,`vectorNetwork`,`fillGeometry`,`strokeGeometry`,`derivedTextGlyphs`,`strokes`,`textPathData`,`textPathBox`,`keyframeTracks`],I_=new Set([...Hf,...ya]);function L_(e,t,n,r,i,a=null){let{x:o,y:s}=Vf(Rf(e.x,e.width,t.width,n.width,r),Rf(e.y,e.height,t.height,n.height,i),r,i,a),c={x:o.position,y:s.position,width:o.size,height:s.size};return o.flipped&&(c.flipsX=!0),s.flipped&&(c.flipsY=!0),c}function R_(e,t,n){return L_(e,t,n,`SCALE`,`SCALE`)}function z_(e,t){return e>0?t/e:1}function B_(e,t,n,r,i){if(!e||t<=0&&n<=0)return null;let a=z_(t,r),o=z_(n,i);return a===1&&o===1?null:{vertices:e.vertices.map(e=>({...e,x:e.x*a,y:e.y*o})),segments:e.segments.map(e=>({...e,tangentStart:{x:e.tangentStart.x*a,y:e.tangentStart.y*o},tangentEnd:{x:e.tangentEnd.x*a,y:e.tangentEnd.y*o}})),regions:e.regions}}function V_(e){return{type:e.type,x:e.x,y:e.y,width:e.width,height:e.height,flipX:e.flipX,flipY:e.flipY,vectorNetwork:e.vectorNetwork?Ya(e.vectorNetwork):null,fillGeometry:Xa(e.fillGeometry),strokeGeometry:Xa(e.strokeGeometry),derivedTextGlyphs:io(e.derivedTextGlyphs),strokes:Wa(e.strokes),textPathData:e.textPathData?structuredClone(e.textPathData):null,textPathBox:e.textPathBox?{...e.textPathBox}:null,keyframeTracks:e.keyframeTracks}}function H_(e,t,n){return e?.length?e.map(e=>({...e,x:e.x*t,y:e.y*n,scaleX:(e.scaleX??1)*t,scaleY:(e.scaleY??1)*n,commandsBlob:new Uint8Array(e.commandsBlob)})):e}function U_(e){return(e.vectorNetwork?.segments.length??0)>0}function W_(e,t,n){if(e.length===0)return e;let r=(Math.abs(t)+Math.abs(n))/2;return e.map(e=>({...Ra(e),weight:e.weight*r}))}function G_(e,t,n,r,i){if(t<=0&&n<=0)return{};let a=z_(t,r),o=z_(n,i);if(a===1&&o===1)return{};let s={},c=B_(e.vectorNetwork,t,n,r,i);c&&(s.vectorNetwork=c);let l=N_(e.keyframeTracks,e=>B_(e,t,n,r,i));l&&(s.keyframeTracks=l),e.fillGeometry.length>0&&(s.fillGeometry=$a(e.fillGeometry,a,o));let u=e.type===`TEXT`||e.type===`VECTOR`&&!U_(e);e.strokeGeometry.length>0&&(s.strokeGeometry=u?$a(e.strokeGeometry,a,o):[]);let d=P_(e);return d&&(s.derivedTextGlyphs=H_(e.derivedTextGlyphs,a,o),e.textPathBox&&(s.textPathBox={x:e.textPathBox.x*a,y:e.textPathBox.y*o,width:e.textPathBox.width*a,height:e.textPathBox.height*o})),e.strokes.length>0&&d&&(s.strokes=W_(e.strokes,a,o)),s}function K_(e,t,n,r){let i=e.type===`VECTOR`?e.vectorNetwork:null,a=i&&(t.width<=0||t.height<=0)?Fn(i):null,o=t.width>0?t.width:a?.width??0,s=t.height>0?t.height:a?.height??0;return G_(e,o,s,n||o,r||s)}function q_(e){return{vectorNetwork:e.vectorNetwork?Ya(e.vectorNetwork):null,fillGeometry:Xa(e.fillGeometry),strokeGeometry:Xa(e.strokeGeometry),derivedTextGlyphs:io(e.derivedTextGlyphs),strokes:Wa(e.strokes),textPathBox:e.textPathBox?{...e.textPathBox}:null,keyframeTracks:e.keyframeTracks}}function J_(e,t){return z_(e.width,t.width)!==1||z_(e.height,t.height)!==1}function Y_(e,t,n){return J_(e,n)?G_(e,e.width,e.height,n.width,n.height):J_(e,t)?q_(e):{}}function X_(e){return an(e,F_)}function Z_(e,t,n=V_){let r=e.getNode(t);if(!r||!I_.has(r.type))return null;let i=new Map,a=t=>{let r=e.getNode(t);if(r)for(let t of r.childIds){let r=e.getNode(t);r&&(i.set(t,n(r)),a(t))}};return a(t),i.size>0?i:null}function Q_(e,t,n=!1,r=!1){let i={},a=e.flipX!==n,o=e.flipY!==r;return a!==t.flipX&&(i.flipX=a),o!==t.flipY&&(i.flipY=o),i}function $_(e,t,n,r){if(!t)return e;let i=Uf(e,{width:t.width??e.width,height:t.height??e.height},n,r);return e.flipsX&&t.width===void 0&&(i.flipsX=!0),e.flipsY&&t.height===void 0&&(i.flipsY=!0),i}function ev(e,t){let n=e.graph.getNode(t),r=e.originals.get(t);return n&&r?{...n,...r}:n}function tv(e,t){let n=ev(e,t),r=e.changes.get(t);return n&&r?{...n,...r}:n}function nv(e,t,n){e.changes.set(t,{...e.changes.get(t),...n})}function rv(e,t,n,r,i){let a=e.keptSizes.get(t.id),{flipsX:o,flipsY:s,...c}=$_(r,a,t.horizontalConstraint,t.verticalConstraint),l=i?R.mapPoint(i,c):c;e.changes.set(t.id,{...c,...l,...Q_(n,t,o,s),...Y_(n,t,c)});let u=t.layoutMode===`NONE`?c:{width:a?.width??t.width,height:a?.height??t.height};sv(e,t.id,n,u)}function iv(e,t,n,r,i){for(let a of t.childIds){let t=e.graph.getNode(a),o=e.originals.get(a),s=ev(e,a);if(!(!t||!o||!s)){if(ya.has(t.type)){iv(e,s,R.multiply(n,ja(s)),r,i);continue}rv(e,t,o,T_(t,L_({...R.mapPoint(n,o),width:o.width,height:o.height},r,i,t.horizontalConstraint,t.verticalConstraint,Wf(t)),null,e.viewport),R.invert(n))}}av(e,t.id)}function av(e,t){let n=tv(e,t);if(!n)return;let{x:r,y:i,width:a,height:o}=n;if(nv(e,t,{x:r,y:i,width:a,height:o}),!n.childIds.some(t=>{let n=ev(e,t),r=tv(e,t);return n&&r&&Mf(n,r)}))return;let s={rootId:e.graph.rootId,getNode:t=>tv(e,t)},c=_f(s,n,n.childIds.flatMap(e=>s.getNode(e)??[]),{booleanBounds:t=>Af(t,ov(e,t),t=>ev(e,t),t=>tv(e,t))});for(let[t,n]of c??[])nv(e,t,n)}function ov(e,t){return t.childIds.flatMap(t=>{let n=ev(e,t),r=tv(e,t);return n&&r?[{start:n,placed:r}]:[]})}function sv(e,t,n,r){let i=e.graph.getNode(t);if(!i)return;let a=ya.has(i.type);for(let t of i.childIds){let o=e.originals.get(t),s=e.graph.getNode(t);if(!(!o||!s)){if(i.layoutMode!==`NONE`&&s.layoutPositioning!==`ABSOLUTE`){sv(e,t,o,s);continue}if(!a&&ya.has(s.type)){let t={...s,...o};iv(e,t,ja(t),n,r);continue}rv(e,s,o,a?R_(o,n,r):T_(s,L_(o,n,r,s.horizontalConstraint,s.verticalConstraint,Wf(s)),r,e.viewport),null)}}}function cv(e,t,n,r,i,a=new Map){let o=b_(e,t,r),s={graph:e,originals:i,keptSizes:a,changes:new Map,viewport:o};return sv(s,t,n,r),s.changes}function lv(e,t){let n=t=>({x:e[0]*t.x+e[1]*t.y,y:e[3]*t.x+e[4]*t.y});return{vertices:t.vertices.map(t=>({...t,x:e[0]*t.x+e[1]*t.y+e[2],y:e[3]*t.x+e[4]*t.y+e[5]})),segments:t.segments.map(e=>({...e,tangentStart:n(e.tangentStart),tangentEnd:n(e.tangentEnd)})),regions:t.regions.map(e=>Ja(e))}}function uv(e){let t={x:0,y:0};return{vertices:e.vertices,segments:e.segments.map(e=>({start:e.start,end:e.end,tangentStart:e.tangentStart??{...t},tangentEnd:e.tangentEnd??{...t}})),regions:e.regions??[]}}function dv(e,t){return e==null?null:e*t}function fv(e,t){return e?.unit===`PIXELS`?zr(e.value*t):e}function pv(e,t){return e.map(e=>({...structuredClone(e),offset:{x:e.offset.x*t,y:e.offset.y*t},radius:e.radius*t,spread:e.spread*t,...e.progressive?{progressive:{...structuredClone(e.progressive),startRadius:e.progressive.startRadius*t}}:{}}))}function mv(e,t){return e.map(e=>({...structuredClone(e),scale:e.scale==null?void 0:e.scale*t,spacing:e.spacing==null?void 0:e.spacing*t,patternSpacing:e.patternSpacing?{x:e.patternSpacing.x*t,y:e.patternSpacing.y*t}:void 0,noiseSize:e.noiseSize?{x:e.noiseSize.x*t,y:e.noiseSize.y*t}:void 0}))}function hv(e,t){return mv(e,t).map(e=>({...e,weight:e.weight*t,dashPattern:e.dashPattern?.map(e=>e*t)}))}let gv=[`fontSize`,`lineHeight`,`letterSpacing`,`paragraphSpacing`,`paragraphIndent`,`listSpacing`],_v=[`fontSize`,`lineHeight`,`letterSpacing`],vv=[`textDecorationThickness`,`textUnderlineOffset`],yv=new Set(gv);function bv(e){return yv.has(e)}function xv(e){return typeof e==`object`&&!!e&&`unit`in e&&`value`in e}function Sv(e,t){return typeof e==`number`?Nr(e,t):xv(e)?Vr(e,t):e}function Cv(e,t){return wv(e,[t])}function wv(e,t){let n={...e};for(let[r,i]of Object.entries(e))bv(r)&&Object.assign(n,{[r]:t.reduce(Sv,i)});return n}function Tv(e,t){return e.map(e=>({...structuredClone(e),style:{...structuredClone(e.style),...Cv(an(e.style,_v),t),...tn(rn(an(e.style,vv),e=>e===void 0),e=>fv(e??null,t))}}))}function Ev(e,t){return e.map(e=>Cv(e,t))}function Dv(e,t){return e.map(e=>({...structuredClone(e),offset:e.offset==null?void 0:e.offset*t,sectionSize:e.sectionSize==null?void 0:e.sectionSize*t,gutterSize:e.gutterSize==null?void 0:e.gutterSize*t}))}function Ov(e,t){return e.map(e=>({...e,value:e.sizing===`FIXED`?e.value*t:e.value}))}function kv(e,t){return N_(e,e=>lv([t,0,0,0,t,0,0,0,1],e))??e}function Av(e,t){if(!e)return null;let n=Ya(e);for(let e of n.vertices)e.x*=t,e.y*=t;for(let e of n.segments)e.tangentStart.x*=t,e.tangentStart.y*=t,e.tangentEnd.x*=t,e.tangentEnd.y*=t;for(let e of n.regions)e.fills&&=mv(e.fills,t);return n}function jv(e,t){if(!e.textPathData&&!P_(e))return{};let n=e.textPathBox;return{derivedTextGlyphs:io(e.derivedTextGlyphs)?.map(e=>({...e,x:e.x*t,y:e.y*t,fontSize:Nr(e.fontSize,t),...e.advance===void 0?{}:{advance:e.advance*t}}))??null,textPathBox:n&&{x:n.x*t,y:n.y*t,width:n.width*t,height:n.height*t}}}let Mv=(e,t)=>e*t;function Nv(e,t){return Sv(e,t)}let Pv={width:Mv,height:Mv,minWidth:dv,maxWidth:dv,minHeight:dv,maxHeight:dv,cornerRadius:Mv,topLeftRadius:Mv,topRightRadius:Mv,bottomRightRadius:Mv,bottomLeftRadius:Mv,fontSize:Nv,lineHeight:Nv,letterSpacing:Nv,paragraphSpacing:Nv,paragraphIndent:Nv,listSpacing:Nv,textDecorationThickness:fv,textUnderlineOffset:fv,styleRuns:Tv,textParagraphs:Ev,derivedTextHeight:dv,itemSpacing:Mv,counterAxisSpacing:dv,paddingTop:Mv,paddingRight:Mv,paddingBottom:Mv,paddingLeft:Mv,gridColumnGap:Mv,gridRowGap:Mv,gridTemplateColumns:Ov,gridTemplateRows:Ov,strokes:hv,strokeWeight:Mv,dashPattern:(e,t)=>e.map(e=>e*t),borderTopWeight:Mv,borderRightWeight:Mv,borderBottomWeight:Mv,borderLeftWeight:Mv,effects:pv,fills:mv,layoutGrids:Dv,vectorNetwork:Av,keyframeTracks:kv,fillGeometry:(e,t)=>$a(e,t,t),strokeGeometry:(e,t)=>$a(e,t,t)},Fv=Object.keys(Pv);function Iv(e){return Pv[e]}function Lv(e,t,n){let r=Iv(e);return r&&n!==1?r(t,n):t}function Rv(e,t,n){let r={x:n?e.x*t:e.x,y:n?e.y*t:e.y};for(let n of Fv)Reflect.set(r,n,Iv(n)?.(e[n],t));return Object.assign(r,jv(e,t))}function zv(e,t){let n={...e.variableBindingScales},r={...e.variableAssignmentScales};for(let i of mn)i in e.boundVariables&&(n[i]=(n[i]??1)*t),e.type===`INSTANCE`&&(r[i]=(r[i]??1)*t);return{variableBindingScales:n,variableAssignmentScales:r}}let Bv=[`fills`,`strokes`,`effects`,`opacity`,`blendMode`],Vv=[`strokeWeight`,`strokeAlign`,`strokeCap`,`strokeJoin`,`strokeMiterLimit`,`dashPattern`,`independentStrokeWeights`,`borderTopWeight`,`borderRightWeight`,`borderBottomWeight`,`borderLeftWeight`],Hv=[`cornerRadius`,`topLeftRadius`,`topRightRadius`,`bottomRightRadius`,`bottomLeftRadius`,`independentCorners`,`cornerSmoothing`],Uv=[`text`,`fontSize`,`fontFamily`,`fontWeight`,`italic`,`letterSpacing`,`styleRuns`,`fontVariations`,`opticalSizeFromFontSize`,`fontFeatures`,`textParagraphs`,`listSpacing`,`paragraphSpacing`,`paragraphIndent`,`hangingList`,`leadingTrim`],Wv=[...Uv,`lineHeight`,`textCase`,`textDirection`,`textAlignHorizontal`,`textAlignVertical`],Gv=[`width`,`height`,`textAutoResize`,`maxLines`],Kv=[`fontFamily`,`fontSize`,`fontWeight`,`italic`,`lineHeight`,`letterSpacing`,`paragraphSpacing`,`paragraphIndent`,`textAlignHorizontal`,`textAlignVertical`,`textCase`,`textDecoration`,`textDecorationStyle`,`textDecorationThickness`,`textUnderlineOffset`,`textDecorationFills`,`textDecorationSkipInk`,`fontFeatures`,`fontVariations`,`opticalSizeFromFontSize`];function qv(e,t){return Object.fromEntries(e.map(e=>[e,t]))}let Jv={role:`overridable`},Yv={role:`overridable`,copiesOnly:!0},Xv={role:`followed`},Zv={...qv(po,{role:`overridable`,unapplied:!0}),...qv(ho,Jv),...qv(Bv,Jv),...qv(Vv,Jv),...qv(Hv,Jv),...qv(mo,Jv),...qv([`itemReverseZIndex`,`gridPosition`,`clipsContent`,`layoutGrids`,`arcData`,`pointCount`,`starInnerRadius`,`variableModes`],Jv),boundVariables:{role:`overridable`,unapplied:!0},...qv(gi,Jv),fillStyleId:{role:`overridable`,owner:`fills`},...qv([`name`,`text`,...Kv,`fontStyle`,`textDirection`,`textAutoResize`,`textTruncation`,`maxLines`,`leadingTrim`,`listSpacing`,`hangingList`],Yv),styleRuns:{role:`overridable`,copiesOnly:!0,owner:`text`},textParagraphs:{role:`overridable`,copiesOnly:!0,owner:`text`},...qv([`layoutGrow`,`layoutAlignSelf`,`locked`,`visible`],Yv),...qv([...fo,`horizontalConstraint`,`verticalConstraint`,`layoutPositioning`,`counterAxisAlignContent`,`isMask`,`maskType`,`maskIsOutline`,`booleanOperation`,`isExposedInstance`,`connectorStart`,`connectorEnd`,`connectorLineType`,`connectorStartCap`,`connectorEndCap`,`shapeWithTextType`,`slide`,`animation`,`keyframeTracks`,`timeline`,`motionPresets`,`shapeUserHeight`,`shapeTruncates`],Xv),shrinksPastPadding:{role:`followed`,root:!0}},Qv=Object.keys(Zv);function $v(e){return Object.hasOwn(Zv,e)?Zv[e]:void 0}function ey(e){return $v(e)?.role===`overridable`}let ty=Qv,ny=Qv.filter(ey);Qv.filter(e=>Zv[e].role===`followed`);let ry=ny.filter(e=>!Zv[e].copiesOnly),iy=Qv.filter(e=>Zv[e].root===!0),ay=[...ry,...iy];function oy(e){return Zv[e].owner}function sy(e){return ey(e)&&!Zv[e].unapplied}function cy(e,t){return Object.hasOwn(e,t)}function ly(e,t){let n=Ni(t);if(n!==null)return e.boundVariables[n]??null;let r=Ji(t);if(r!==void 0)return e.variableModes[r]??null;let i=Gi(t);if(i!==void 0)return e.componentPropertyAssignments[i]??null;if(cy(e,t))return Lv(t,e[t],1/e.componentScale)}function uy(e,t,n){return Lv(e,t,n)}let dy=new Set([`text`,`visible`]);function fy(e,t,n,r=()=>!1){let i={};if(e.size===0)return i;for(let[a,o]of e){if(o===void 0||!sy(a)||r(a)||Object.hasOwn(n,a)&&!dy.has(a))continue;let e=a;Reflect.set(i,e,uy(e,o,t))}return i}function py(e,t){let n;for(let[r,i]of e){let e=Ji(r);e===void 0||i!==null&&typeof i!=`string`||(n??={...t},i===null?Reflect.deleteProperty(n,e):n[e]=i)}return n}function my(e,t,n,r=t){let i,a=e.get(`boundVariables`),o=[];if(vi(a)&&Pi(e.keys())){for(let e of Object.keys(r.boundVariables))Object.hasOwn(a,e)||o.push([e,null]);for(let[e,t]of Object.entries(a))o.push([e,t])}for(let[t,n]of e)o.push([Ni(t),n]);for(let[e,a]of o){if(e===null||a!==null&&typeof a!=`string`)continue;i??={boundVariables:{...r.boundVariables},variableBindingScales:{...r.variableBindingScales}};let{boundVariables:o,variableBindingScales:s}=i;if(a===null){Reflect.deleteProperty(o,e),Reflect.deleteProperty(s,e);continue}if(o[e]=a,r.variableBindingScales[e]!==void 0)continue;if(Object.hasOwn(t.boundVariables,e)){let n=t.variableBindingScales[e];n!==void 0&&(s[e]=n);continue}let c=zv({...t,boundVariables:{[e]:a},variableBindingScales:{}},n).variableBindingScales?.[e];c===void 0?Reflect.deleteProperty(s,e):s[e]=c}return i}function hy(e,t){for(let[n,r]of t.instanceOverrides.layers){let i=e.getNode(yi(t.id,Ci(n)));if(i)for(let[e,t]of r){if(Ai(t))continue;let n=ly(i,e);n!==void 0&&r.set(e,n)}}for(let e of t.instanceOverrides.self.keys()){let n=ly(t,e);n!==void 0&&t.instanceOverrides.self.set(e,n)}}function gy(e,t){let n=bi(t.id);if(n){let t=e.getNode(n.owner);return t?{owner:t,path:n.path}:void 0}return t.type===`INSTANCE`?{owner:t,path:[]}:void 0}function _y(e,t,n,r=ly(t,n)){let i=gy(e,t);if(i)return e.willChangeNode(i.owner),ea(i.owner.instanceOverrides,i.path,n,r),i.owner}function vy(e,t,n){let r=gy(e,t);return r?Qi(r.owner.instanceOverrides,r.path,n):void 0}function yy(e,t,n){let r=gy(e,t);return!!r&&$i(r.owner.instanceOverrides,r.path,n)}function by(e,t,n){let r=gy(e,t);if(!(!r||!$i(r.owner.instanceOverrides,r.path,n)))return e.willChangeNode(r.owner),ta(r.owner.instanceOverrides,r.path,n),r.owner}function xy(e,t){let n=gy(e,t);return new Set(n?Zi(n.owner.instanceOverrides,n.path).keys():[])}function Sy(e,t){let{layers:n}=e.instanceOverrides,r=new Set,i=new Set;if(n.size===0)return r;for(let a of t){let t=bi(a.id);if(t?.owner!==e.id)continue;let o=Si(t.path);n.has(o)&&r.add(o),a.type===`INSTANCE`&&i.add(o)}if(i.size===0)return r;for(let e of n.keys()){let t=Ci(e);t.some((e,n)=>i.has(Si(t.slice(0,n))))&&r.add(e)}return r}function Cy(e,t){let n=Qi(e.instanceOverrides,t,`componentId`);return typeof n==`string`||Ai(n)!==void 0}function wy(e,t){let n=gy(e,t);return n!==void 0&&n.path.length>0&&Cy(n.owner,n.path)}function Ty(e,t){for(let n=t.length-1;n>=1;n--)if(Cy(e,t.slice(0,n)))return n;return 0}function Ey(e,t){let n=gy(e,t);if(!(!n||n.path.length===0))return Dy(e,n.path.slice(Ty(n.owner,n.path)))}function Dy(e,t){if(t.length===0)return;let[n,...r]=t,i=e.getNode(r.length===0?n:yi(n,r));if(i)return i;for(let n=1;n<t.length;n++){let[r,...i]=t.slice(n),a=e.getNode(i.length===0?r:yi(r,i));if(a&&L(Ti(e,a),t))return a}}function Oy(e,t){let n=[];for(let r=Ey(e,t);r&&!n.includes(r);)n.push(r),r=Ey(e,r);return n}function ky(e,t){let n=new Set,r=t.componentId?e.getNode(t.componentId):void 0;for(;r?.type===`INSTANCE`&&r.componentId&&!n.has(r.id);)n.add(r.id),r=e.getNode(r.componentId);return r?.type===`COMPONENT`?r:void 0}function Ay(e,t){if(t===`fills`||t===`fillStyleId`)return e.has(t)||e.has(`fills`);let n=Ni(t);return n!==null&&Sn(n)?.list===`fills`&&(e.has(t)||e.has(`fills`)||Pi(e))}function jy(e,t){return e.closest(t,e=>e.type===`INSTANCE`)}function My(e){return e.componentPropertyReferences.find(e=>e.field===`SLOT_CONTENT`)?.propertyId}function Ny(e,t,n=My(t)){if(!n||!t.parentId)return!1;let r=e.closest(t.parentId,e=>e.type===`INSTANCE`);if(!r||!Object.hasOwn(r.componentPropertyAssignments,n))return!1;let i=gy(e,r);return!i||i.path.length===0||Cy(i.owner,i.path)?!0:$i(i.owner.instanceOverrides,i.path,Wi(n))}function Py(e,t){if(!t.parentId)return!1;let n=e.closest(t.parentId,t=>t.type===`INSTANCE`||Ny(e,t));return!!n&&n.type!==`INSTANCE`}function Fy(e,t,n){let r=ky(e,t);return[r,r?.parentId?e.nodes.get(r.parentId):void 0].flatMap(e=>e?.componentPropertyDefinitions??[]).find(e=>e.id===n&&e.type===`SLOT`)?.name}function Iy(e,t){let n=[],r=t=>{for(let i of t.childIds){let t=e.nodes.get(i);t&&(My(t)?n.push(t):t.type!==`INSTANCE`&&r(t))}};return r(t),n}function Ly(e,t){let n=[],r=t=>{for(let i of t.childIds){let t=e.nodes.get(i);!t||My(t)||(t.type===`INSTANCE`?n.push(t):r(t))}};return r(t),n}function Ry(e,t,n){let r=t;for(let t of n)r&&=Ly(e,r).find(e=>e.name===t);return r}function zy(e,t){let n={slots:[],propertyIds:[]},r=(i,a)=>{for(let t of Ly(e,i))r(t,[...a,t.name]);for(let r of Iy(e,i)){let o=My(r);if(!o||!Ny(e,r,o))continue;i.id===t.id&&n.propertyIds.push(o);let s=Fy(e,i,o),c=[...a,s].join(`\0`);if(!s||n.slots.some(e=>[...e.path,e.name].join(`\0`)===c))continue;let l=[...r.childIds];for(let n of l)e.insertChildAt(n,t.id,t.childIds.length);n.slots.push({path:a,name:s,content:l,owner:i,propertyId:o}),i.id!==t.id&&Hy(e,i,o)}};return r(t,[]),n}function By(e,t,n){return!(e===n.owner&&t===n.propertyId)&&Object.hasOwn(e.componentPropertyAssignments,t)}function Vy(e,t,n){if(!(n.slots.length===0&&n.propertyIds.length===0)){e.updateNode(t.id,{componentPropertyAssignments:Object.fromEntries(Object.entries(t.componentPropertyAssignments).filter(([e])=>!n.propertyIds.includes(e)))});for(let r of n.slots){let n=Ry(e,t,r.path),i=n&&Iy(e,n).find(t=>{let i=My(t);return!!i&&Fy(e,n,i)===r.name}),a=i&&My(i);if(!n||!i||!a||By(n,a,r)){for(let t of r.content)e.deleteNode(t);continue}for(let t of Array.from(i.childIds))e.deleteNode(t);for(let[t,n]of r.content.entries())e.insertChildAt(n,i.id,t);Uy(e,n,a)}}}function Hy(e,t,n){e.updateNode(t.id,{componentPropertyAssignments:nn(t.componentPropertyAssignments,[n])});let r=by(e,t,Wi(n));r&&e.updateNode(r.id,{instanceOverrides:r.instanceOverrides})}function Uy(e,t,n){if(e.updateNode(t.id,{componentPropertyAssignments:{...t.componentPropertyAssignments,[n]:``}}),!xi(t.id))return;let r=_y(e,t,Wi(n),``);r&&e.updateNode(r.id,{instanceOverrides:r.instanceOverrides})}let Wy=[`weight`,`align`,`cap`,`join`,`dashPattern`],Gy={weight:`strokeWeight`,align:`strokeAlign`,cap:`strokeCap`,join:`strokeJoin`,dashPattern:`dashPattern`};function Ky(e,t){return t===`dashPattern`?e.dashPattern??[]:e[t]}function qy(e,t){return e.map(e=>{let n=Ra(e);for(let e of Wy){let r=t[e];r!==void 0&&Reflect.set(n,e,structuredClone(r))}return n})}function Jy(e,t){if(t.strokes){let n=t.strokes.at(0);if(!n)return{};let r={};for(let i of Wy){let a=Gy[i],o=a in t?t[a]:e[a],s=Ky(n,i)??o;L(o,s)||Reflect.set(r,a,structuredClone(s))}let i=r.strokeCap??t.strokeCap??e.strokeCap,a=r.strokeJoin??t.strokeJoin??e.strokeJoin;return t.strokes.some(e=>e.cap===void 0||e.join===void 0)&&(r.strokes=t.strokes.map(e=>({...Ra(e),cap:e.cap??i,join:e.join??a}))),r}if(e.strokes.length===0)return{};let n={},r=!1;for(let e of Wy){let i=t[Gy[e]];i!==void 0&&(Reflect.set(n,e,i),r=!0)}if(!r)return{};let i=qy(e.strokes,n);return L(i,e.strokes)?{}:{strokes:i}}let Yy={whole:`strokeWeight`,sides:[`borderTopWeight`,`borderRightWeight`,`borderBottomWeight`,`borderLeftWeight`],independent:`independentStrokeWeights`};var Xy=class extends Error{name=`VariableFormulaError`};function Zy(e){return typeof e==`object`&&`operator`in e}function Qy(e){return typeof e==`object`&&`aliasId`in e}function $y(e,t,n=0){if(n>64)throw new Xy(`Formula is too deeply nested`);return Zy(e)?t.operation(e,e.operands.map(e=>$y(e,t,n+1))):Qy(e)?t.reference(e.aliasId):t.literal(e)}function eb(e,t){return $y(e,{literal:e=>typeof e==`object`?{...e}:e,reference:e=>({aliasId:t(e)}),operation:({operator:e},t)=>({operator:e,operands:t})})}function tb(e){if(typeof e==`string`)return e;if(typeof e==`boolean`)return String(e);if(typeof e==`number`&&Number.isFinite(e))return nb(e)}function nb(e){let t=Math.fround(e);if(Math.abs(t)<1e-6)return`0`;if(Number.isInteger(t))return String(Math.min(2147483647,Math.max(-2147483648,t)));let n=Math.abs(t)*100,r=Math.floor(n),i=n-r===.5?r+r%2:Math.round(n);return`${t<0?`-`:``}${Math.floor(i/100)}.${String(i%100).padStart(2,`0`)}`}let rb=new Set([`false`,`no`,`off`]);function ib(e){if(typeof e==`boolean`)return e;if(typeof e==`number`)return e!==0;if(typeof e==`string`)return e!==``&&!rb.has(e.trim().toLowerCase())}let ab=[`FLOAT`,`FLOAT`],ob=[`FLOAT`,`BOOLEAN`,`STRING`],sb={add:{spellings:[`+`],arity:2,precedence:5,associative:!0,overloads:[{operands:ab,result:`FLOAT`},{operands:[`STRING`,`STRING`],result:`STRING`},...[`FLOAT`,`BOOLEAN`].flatMap(e=>[{operands:[`STRING`,e],result:`STRING`},{operands:[e,`STRING`],result:`STRING`}])],needs:`adds numbers or joins text`,apply:([e,t])=>typeof e==`number`&&typeof t==`number`?e+t:`${tb(e)??``}${tb(t)??``}`},subtract:cb(`-`,5,(e,t)=>e-t),multiply:{...cb(`*`,6,(e,t)=>e*t),associative:!0},divide:cb(`/`,6,(e,t)=>{if(t===0)throw new Xy(`Cannot divide by zero`);return e/t}),negate:{spellings:[`-`],arity:1,precedence:7,overloads:[{operands:[`FLOAT`],result:`FLOAT`}],needs:`needs numbers`,apply:([e])=>-Number(e)},equal:ub(`==`,(e,t)=>e===t),notEqual:ub(`!=`,(e,t)=>e!==t),less:lb(`<`,(e,t)=>e<t),lessOrEqual:lb(`<=`,(e,t)=>e<=t),greater:lb(`>`,(e,t)=>e>t),greaterOrEqual:lb(`>=`,(e,t)=>e>=t),and:db([`and`,`&&`],2,(e,t)=>e&&t),or:db([`or`,`||`],1,(e,t)=>e||t),not:{spellings:[`not`,`!`],arity:1,precedence:7,overloads:[{operands:[`BOOLEAN`],result:`BOOLEAN`}],needs:`needs true or false`,apply:([e])=>e!==!0},text:{spellings:[`text`],call:!0,arity:1,overloads:ob.map(e=>({operands:[e],result:`STRING`})),needs:`needs a number, text, or true or false`,apply:([e])=>tb(e)??``},truthy:{spellings:[`truthy`],call:!0,arity:1,overloads:ob.map(e=>({operands:[e],result:`BOOLEAN`})),needs:`needs a number, text, or true or false`,apply:([e])=>ib(e)??!1},if:{spellings:[`if`],call:!0,arity:3,overloads:[`FLOAT`,`BOOLEAN`,`STRING`,`COLOR`].map(e=>({operands:[`BOOLEAN`,e,e],result:e})),needs:`needs true or false, then two values of the same type`,apply:([e,t,n])=>e===!0?t:n}};function cb(e,t,n){return{spellings:[e],arity:2,precedence:t,overloads:[{operands:ab,result:`FLOAT`}],needs:`needs numbers`,apply:([e,t])=>n(Number(e),Number(t))}}function lb(e,t){return{spellings:[e],arity:2,precedence:4,nonAssociative:!0,overloads:[{operands:ab,result:`BOOLEAN`}],needs:`needs numbers`,apply:([e,n])=>t(Number(e),Number(n))}}function ub(e,t){return{spellings:[e],arity:2,precedence:3,nonAssociative:!0,overloads:ob.map(e=>({operands:[e,e],result:`BOOLEAN`})),needs:`compares two numbers, two texts, or two true or false values`,apply:([e,n])=>t(e,n)}}function db(e,t,n){return{spellings:e,arity:2,precedence:t,associative:!0,overloads:[{operands:[`BOOLEAN`,`BOOLEAN`],result:`BOOLEAN`}],needs:`needs true or false`,apply:([e,t])=>n(e===!0,t===!0)}}let fb=Object.keys(sb);function pb(e){return new Map(fb.filter(t=>e(sb[t])).flatMap(e=>sb[e].spellings.map(t=>[t,e])))}let mb=pb(({arity:e,call:t})=>e===2&&!t),hb=pb(({arity:e,call:t})=>e===1&&!t);pb(({call:e})=>e===!0),new Set([...mb.keys(),...hb.keys()].filter(e=>/^\p{L}+$/u.test(e)));function gb(e){return Object.hasOwn(sb,e)}function _b(e){return sb[e].arity}function vb(e){return sb[e].spellings[0]}function yb(e){return sb[e].call===!0}new Set(fb.flatMap(e=>{let{nonAssociative:t,precedence:n}=sb[e];return t&&n!==void 0?[n]:[]}));function bb(e){return sb[e].overloads}function xb(e){let{call:t,needs:n}=sb[e],r=vb(e);return{name:t?`${r}()`:r,needs:n}}function Sb(e,t){return sb[e].apply(t)}function Cb(e,t){let n=[];if(t.length!==_b(e))return n;for(let{operands:r,result:i}of bb(e)){let e=!0;for(let n=0;e&&n<r.length;n++)e=t[n]===void 0||t[n]===r[n];e&&!n.includes(i)&&n.push(i)}return n}function wb(e,t){for(let n of bb(e)){let{operands:e}=n,r=e.length===t.length;for(let n=0;r&&n<e.length;n++)r=e[n]===t[n];if(r)return n}}function Tb(e,t){let n=wb(e,t);if(n)return n.result;let r=_b(e),{name:i,needs:a}=xb(e);throw t.length===r?new Xy(`${i} ${a}`):yb(e)?new Xy(`${i} takes ${r} ${r===1?`value`:`values`}`):new Xy(`Wrong number of operands for ${e}`)}function Eb(e){let t={...e};return[`r`,`g`,`b`,`a`].every(e=>Number.isFinite(t[e]))}function Db(e){if(typeof e==`number`)return`FLOAT`;if(typeof e==`boolean`)return`BOOLEAN`;if(typeof e==`string`)return`STRING`;if(Eb(e))return`COLOR`;throw new Xy(`Formulas use numbers, text, true or false, and colors`)}function Ob(e,t=()=>void 0){return $y(e,{literal:Db,reference:t,operation:({operator:e},t)=>{if(t.every(e=>e!==void 0))return Tb(e,t);let n=Cb(e,t);return n.length||Tb(e,t.map(e=>e??`FLOAT`)),n.length===1?n[0]:void 0}})}function kb(e){if(typeof e!=`number`)Db(e);else if(!Number.isFinite(e))throw new Xy(`Formula result must be finite`);return e}function Ab(e,t){return $y(e,{literal:kb,reference:e=>{let n=t(e);if(n===void 0)throw new Xy(`Cannot resolve variable ${e}`);return kb(n)},operation:({operator:e},t)=>{if(!gb(e))throw new Xy(`Unknown formula operator ${String(e)}`);return Tb(e,t.map(Db)),kb(Sb(e,t))}})}function jb(e){return typeof e==`object`&&`expression`in e&&e.expression===`UNSUPPORTED`}function Mb(e){if(jb(e))return Bs(e.references);if(typeof e!=`object`)return[];if(`aliasId`in e)return[e.aliasId];if(`expression`in e&&e.expression===`FORMULA`){let t=[];return eb(e.value,e=>(t.push(e),e)),t}return`expression`in e?[...Mb(e.color),...Mb(e.opacity)]:[]}function Nb(e,t){if(jb(e))return;if(typeof e!=`object`)return e;if(`aliasId`in e)return t(e.aliasId);if(!(`expression`in e))return e;if(e.expression===`FORMULA`){let n=Ab(e.value,t);if(Db(n)!==e.type)throw new Xy(`Wrong formula result type`);return n}let n=As(yc,e),r=`aliasId`in n.color?t(n.color.aliasId):n.color,i=typeof n.opacity==`object`?t(n.opacity.aliasId):n.opacity;if(!(!r||typeof r!=`object`||!Object.values(r).every(Number.isFinite)||typeof i!=`number`||!Number.isFinite(i)))return{...r,a:Math.min(1,Math.max(0,i/100))}}function Pb(e,t){return e.variableCollections.get(t)?.defaultModeId??``}function Fb(e,t,n){return Lb(e,t,n)??Pb(e,n)}function Ib(e,t,n){let r=e.variableCollections.get(t);return!r||r.modes.some(e=>e.modeId===n)}function Lb(e,t,n){let r=e.nodes.get(t);for(;r;){let t=r.variableModes[n];if(t&&Ib(e,n,t))return t;r=r.parentId?e.nodes.get(r.parentId):void 0}return null}function Rb(e,t){let n=[...t],r=new Set,i=new Set;for(let t=n.pop();t!==void 0;t=n.pop()){if(r.has(t))continue;r.add(t);let a=e.variables.get(t);if(a){i.add(a.collectionId);for(let e of Object.values(a.valuesByMode))ku(n,Mb(e))}}return i}function zb(e,t,n,r){let i=e.variables.get(t);return Wb(e,t,t=>n&&i?.collectionId===t?n:Pb(e,t),r)}var Bb=class extends Xy{code;variableId;name=`VariableResolutionError`;constructor(e,t,n){super(n),this.code=e,this.variableId=t}};function Vb(e,t){return t===`COLOR`?typeof e==`object`&&`r`in e:t===`EASING`?typeof e==`object`&&`easing`in e:t===`BOOLEAN`?typeof e==`boolean`:t===`STRING`?typeof e==`string`:typeof e==`number`}function Hb(e,t,n,r=new Set,i,a){let o=i?.get(t);if(o!==void 0)return o;if(r.has(t))throw new Bb(`cycle`,t,`Circular variable reference`);if(r.size>=64)throw new Bb(`depth`,t,`Too many linked variables`);let s=e.variables.get(t);if(!s)throw new Bb(`missing-variable`,t,`Missing variable: ${t}`);let c=a?.get(t)??qb(e,s,n(s.collectionId));if(c===void 0)throw new Bb(`missing-value`,t,`Missing value: ${s.name}`);return Ub(e,s,c,n,r,i,a)}function Ub(e,t,n,r,i,a,o){let s=t.id;i.add(s);try{let c=Nb(n,t=>Hb(e,t,r,i,a,o));if(c===void 0||!Vb(c,t.type))throw new Bb(`type`,s,`Wrong result type: ${t.name}`);if(typeof c==`number`&&!Number.isFinite(c))throw new Bb(`non-finite`,s,`Non-finite value: ${t.name}`);return a?.set(s,c),c}finally{i.delete(s)}}function Wb(e,t,n,r,i){let a=i?.get(t);if(a!==void 0)return a;let o=e.variables.get(t);if(!o)return;let s=t;for(let a=r?.size??0;a<64;a++){let a=s===t?o:e.variables.get(s);if(!a||r?.has(s))return;let c=qb(e,a,n(a.collectionId));if(typeof c==`object`&&`aliasId`in c){s=c.aliasId;continue}return Kb(typeof c==`object`&&`expression`in c?Gb(e,a,c,n,r,i):c,o.type)}}function Gb(e,t,n,r,i,a){try{return Ub(e,t,n,r,i??new Set,a??new Map)}catch{return}}function Kb(e,t){if(!(e===void 0||!Vb(e,t)))return typeof e==`number`&&!Number.isFinite(e)?void 0:e}function qb(e,t,n){let r=t.valuesByMode;if(Object.hasOwn(r,n))return r[n];let i=e.variableCollections.get(t.collectionId)?.defaultModeId??``;return Object.hasOwn(r,i)?r[i]:Object.values(r).at(0)}function Jb(e,t){let n=zb(e,t);if(n&&typeof n==`object`&&`r`in n)return n}function Yb(e,t){let n=zb(e,t);return typeof n==`number`?n:void 0}function Xb(e,t,n){let r=Qb(e,t,n);if(r&&typeof r==`object`&&`r`in r)return r}function Zb(e,t,n){let r=Qb(e,t,n);return typeof r==`number`?r:void 0}function Qb(e,t,n){return Wb(e,n,n=>Fb(e,t,n))}function $b(e,t,n){let r=Qb(e,t,n);return typeof r==`string`?r:void 0}function ex(e,t){let n=[],r=[...t];for(let t=r.pop();t!==void 0;t=r.pop()){let i=e.getNode(t);if(i){n.push(i);for(let e of i.childIds)r.push(e)}}return n}let tx=new WeakMap,nx=[`fills`,`strokes`];function rx(e){let t=[];for(let[n,r]of Object.entries(e.boundVariables)){let i=Sn(n);i&&e[i.list].at(i.index)&&t.push({field:n,...i,variableId:r})}return t}function ix(e){for(let t in e.boundVariables)if(Sn(t))return!0;return!1}let ax=1e-6;function ox(e,t){return Math.abs(e.r-t.r)<=ax&&Math.abs(e.g-t.g)<=ax&&Math.abs(e.b-t.b)<=ax&&Math.abs(e.a-t.a)<=ax}function sx(e,t,n){let r={};for(let i of Rb(e,[n]))r[i]=Lb(e,t.id,i);return r}function cx(e,t,n,r,i){let a=tx.get(e)?.get(t.field);return a?.variableId===t.variableId?!ox(a.color,r)||!L(a.modes,i):!ox(l_(n),r)}function lx(e,t){let n=tx.get(e);n&&tx.set(t,new Map(n))}function ux(e,t,n,r){let i=tx.get(e);i||(i=new Map,tx.set(e,i)),i.set(t.field,{variableId:t.variableId,color:{...n},modes:r})}function dx(e,t){Object.assign(e,c_(t))}function fx(e,t){return ox(l_(e),t)&&e.color.a===1}function px(e,t,n){let r=gy(e,t);return!!r&&!$i(r.owner.instanceOverrides,r.path,n)}function mx(e,t,n){let r=nx.every(r=>!n[r]||px(e,t,r)),i=()=>e.updateNode(t.id,n);r?e.applyComponentDerivedDuring(i):i()}function hx(e,t,n){let r,i;for(let a of rx(t)){let o=e.resolveColorVariableForNode(t.id,a.variableId),s=t[a.list].at(a.index);if(!o||!s)continue;let c=sx(e,t,a.variableId),l=cx(t,a,s,o,c);ux(t,a,o,c),!(!n(a.field)&&!l||fx(s,o))&&(a.list===`fills`?(r??=Ua(t.fills),dx(r[a.index],o)):(i??=Wa(t.strokes),dx(i[a.index],o)))}let a={};r&&(a.fills=r),i&&(a.strokes=i),(r||i)&&mx(e,t,a)}function gx(e,t,n){let r;for(let[i,a]of Object.entries(n.boundVariables??{})){let o=Sn(i),s=o?.list===`fills`?n.fills?.at(o.index):void 0,c=s&&a&&e.resolveColorVariableForNode(t,a);!o||!s||!c||fx(s,c)||(r??=Ua(n.fills??[]),dx(r[o.index],c))}return r??null}let _x=()=>!1,vx=()=>!0;function yx(e,t){ix(t)&&hx(e,t,_x)}function bx(e,t,n){Sn(n)&&hx(e,t,e=>e===n)}function xx(e,t){for(let n of ex(e,[t]))Sx(e,n)}function Sx(e,t){ix(t)&&hx(e,t,vx)}function Cx(e,t){for(let n of ex(e,[t]))yx(e,n)}function wx(e,t,n){for(let r of rx(t)){if(!n[r.list])continue;let i=e.resolveColorVariableForNode(t.id,r.variableId);i&&ux(t,r,i,sx(e,t,r.variableId))}}function Tx(e,t,n){if(e.isApplyingImportedState||e.variableCollections.size===0)return;let r=e.nodes.get(t)?.parentId;if(!r)return;let i=n&&e.nodes.has(n)?n:null,a=new Set([...e.variableCollections.keys()].filter(t=>!i||Lb(e,i,t)!==Lb(e,r,t)));if(a.size===0)return;let o=new Map,s=t=>{let n=o.get(t);return n===void 0&&(n=[...Rb(e,[t])].some(e=>a.has(e)),o.set(t,n)),n};for(let n of ex(e,[t]))rx(n).some(e=>s(e.variableId))&&hx(e,n,_x)}function Ex(e,t,n){return e[n].some((r,i)=>{let a=`${n}/${i}/color`;return a in t&&t[a]!==e.boundVariables[a]})}function Dx(e,t,n){let r=n.boundVariables??t.boundVariables;for(let i of nx)!n[i]&&Ex(t,r,i)&&Object.assign(n,{[i]:i===`fills`?Ua(t.fills):Wa(t.strokes)}),n[i]?.forEach((n,a)=>{let o=`${i}/${a}/color`,s=r[o];if(!s)return;let c={field:o,list:i,index:a,variableId:s},l=t[i].at(a),u=l!==void 0&&t.boundVariables[o]===s;u&&(n.color={...l.color},n.opacity=l.opacity);let d=e.resolveColorVariableForNode(t.id,s);if(!d)return;let f=sx(e,t,s);(!u||cx(t,c,l,d,f))&&dx(n,d),ux(t,c,d,f)})}let Ox=[`derivedSymbolData`,`derivedSymbolDataLayoutVersion`],kx=[`symbolData`,`componentPropAssignments`,...Ox];function Ax(e){return e.type===`INSTANCE`&&e.componentId===null?an(e.source.fig.rawNodeFields,[...kx]):{}}function jx(e){let{symbolData:t}=Ax(e);return vi(t)&&Oi(t.symbolID)?t.symbolID:void 0}function Mx(e,t){for(let n of[t,...Oy(e,t)]){if(n.type!==`INSTANCE`||n.componentId!==null)return;let t=Ai(vy(e,n,`componentId`));if(t)return t;if(!xi(n.id))return jx(n)}}function Nx(e,t){for(let n of e.getChildren(t.id))e.deleteNode(n.id);e.updateNode(t.id,{componentId:null})}function Px(e,t){if(!xi(t.id))return;let n=Mx(e,t);if(!n)return;let r=Oy(e,t).find(({id:e})=>!xi(e)),i=r?Ax(r):{},a=!r||!L(n,jx(r)),o=!r||!L(t.componentPropertyAssignments,r.componentPropertyAssignments),s=nn(i,[...a?Ox:[],...o?[`componentPropAssignments`]:[]]),c={...vi(i.symbolData)?i.symbolData:{},symbolID:n},{source:l}=t,u={...l.fig.rawNodeFields,...structuredClone({...s,symbolData:c})};return{...l,fig:{...l.fig,rawNodeFields:u}}}function Fx(e,t){let n=new Map;for(let r of Oy(e,t)){let t=gy(e,r);if(t)for(let[e,r]of Zi(t.owner.instanceOverrides,t.path))n.has(e)||n.set(e,r)}return n}function Ix(e,t,n){let r=bi(t.id)?.owner;return[t,...e.flattenTree(t.id).map(({node:e})=>e)].filter(e=>{let t=bi(e.id);return!!t&&t.owner===r&&wi(t.path,n)})}function Lx(e,t,n){let r=Fi(),{prefix:i}=t;na(n,(e,t,n)=>{if(!wi(e,i))return;let a=e.slice(i.length);(a.length>0||t!==`componentId`)&&ea(r,a,t,n)});for(let n of Ix(e,t.node,i)){let t=(bi(n.id)?.path??[]).slice(i.length);for(let[i,a]of Fx(e,n))t.length===0&&i===`componentId`||$i(r,t,i)||ea(r,t,i,a)}return r}function Rx(e,t){return zx(e,gy(e,t)?.owner,e.getChildren(t.id))}function zx(e,t,n){let r=new Map,i=new Set,a=[],o=(t,n)=>{let s=bi(t.id);if(!s&&t.type===`INSTANCE`)return;let c=n;if(s&&n)r.set(t.id,yi(n.owner,s.path.slice(n.prefix.length)));else if(s){let n=e.nextNodeId(i);r.set(t.id,n),t.type===`INSTANCE`&&(a.push({node:t,prefix:s.path}),c={owner:n,prefix:s.path})}for(let n of e.getChildren(t.id))o(n,c)};for(let e of n)o(e,null);if(r.size===0)return r;let s=t?a.map(n=>Lx(e,n,t.instanceOverrides)):[],c=a.map(({node:t})=>Px(e,t)),l=new Set([...r.keys()].flatMap(e=>{let t=bi(e);return t?[Si(t.path)]:[]}));if(e.renameNodes(r),a.forEach(({node:t},n)=>{let r=c[n];r&&e.updateNode(t.id,{source:r})}),!t)return r;a.forEach((t,n)=>e.updateNode(t.node.id,{instanceOverrides:s[n]}));let u=Fi();return na(t.instanceOverrides,(e,t,n)=>{let r=a.some(t=>wi(e,t.prefix));(e.length===0||!l.has(Si(e))&&!r)&&ea(u,e,t,n)}),e.updateNode(t.id,{instanceOverrides:u}),r}function Bx(e,t,n){let r=e.getNode(n);if(!r||e.isDescendant(n,t.id))return r;zx(e,t,[r])}function Vx(e,t,n){let r=e.nodes.get(t);return!!r&&yy(e,r,n)}function Hx(e,t){let n=t.parentId?jy(e,t.parentId):void 0;return Math.fround(t.componentScale/(n?.componentScale??1))}function Ux(e,t){let n=[],r=t=>t.parentId?jy(e,t.parentId):void 0,i=t.type===`INSTANCE`?t:r(t);for(;i&&n.length<e.nodes.size;)n.push(i),i=r(i);let a=n.at(0)?.componentScale??1,o=t.componentScale/a,s=n.map(t=>({instance:t,factor:Hx(e,t),outward:t.componentScale})),c=Math.fround(o);return c!==1&&s.unshift({instance:null,factor:c,outward:t.componentScale}),s}function Wx(e,t){return Ux(e,t).map(e=>e.factor)}function Gx(e,t,n){let r=new Set;for(let i of[t,...Oy(e,t)]){let t=gy(e,i);t&&$i(t.owner.instanceOverrides,t.path,n)&&r.add(t.owner.id)}return t=>r.size>0&&[t,...Oy(e,t)].some(e=>r.has(e.id))}function Kx(e,t,n){let r=Ux(e,t),i=Gx(e,t,Mi(n)),a=r.findLastIndex(({instance:e})=>e!==null&&i(e));return r.slice(Math.max(0,a))}function qx(e,t,n,r,i){let a=Dn(n)!==null;if(n===`rotation`||i===void 0&&!a)return Nr(r,i??1);if(a)return Pr(Nr(r,i??1),Wx(e,t));let o=Kx(e,t,n);return Pr(Nr(r,Math.fround((i??1)/(o.at(0)?.outward??1))),o.map(e=>e.factor))}function Jx(e,t,n,r,i){if(i)return bv(n)?Pr(r,Wx(e,t)):r;let a=t.variableBindingScales[n];return n===`opacity`?r*(a??1):qx(e,t,n,r,a)}let Yx={width:`height`,height:`width`},Xx={width:`HORIZONTAL`,height:`VERTICAL`};function Zx(e){return e===`width`||e===`height`}function Qx(e,t,n,r,i){let a=Wf(t),o=Yx[n];return a===null||t[n]===r||o in t.boundVariables||i(o)||tf(e,t,Xx[o])!==`FIXED`?{}:{[o]:Gf(a,n,r)[o]}}function $x(e,t,n,r){for(let i of po){let a=n[i];if(a!==void 0)return Qx(e,t,i,a,r)}return{}}function eS(e,t,n){if(t.width===void 0&&t.height===void 0)return{};let r=K_(e,e,t.width??e.width,t.height??e.height);return n.strokeWeight?nn(r,[`strokes`]):r}function tS(e,t,n,r,i){let a=$x(e,t,n,i);return{...a,...eS(t,{...n,...a},r)}}let nS=[`fontFamily`,`fontWeight`,`italic`,`fontStyle`,`fontSize`,`lineHeight`,`letterSpacing`,`textDecoration`,`textCase`,`fontFeatures`],rS=[`paragraphSpacing`,`paragraphIndent`,`listSpacing`,`leadingTrim`],iS={fill:[`fills`],stroke:[`strokes`],text:[...nS,...rS],effect:[`effects`],grid:[`layoutGrids`]},aS=[`fontFamily`,`fontWeight`,`italic`];function oS(e){return e.getPages(!0).find(e=>e.internalOnly)||e.createNode(`CANVAS`,e.rootId,{name:`Internal Only Canvas`,width:0,height:0,internalOnly:!0})}let sS=new Set(iS.text);function cS(e){return sS.has(e)}let lS=new Set(nS),uS=Object.freeze({});function dS(e){let t;for(let n in e.boundVariables)lS.has(n)&&(t??={},t[n]=e.boundVariables[n]);return t??uS}function fS(e){let t=new Map;return n=>{if(!t.has(n)){let r=e.getSharedStyleNode(n,`TEXT`);t.set(n,r&&dS(r))}return t.get(n)}}function pS(e,t,n){let r=t&&n(t)?Object.keys(e).filter(cS):[];return r.length===0?e:nn(e,r)}function mS(e,t){return e&&t(e)||uS}function hS(e,t){return e.type===`TEXT`?pS(e.boundVariables,e.textStyleId,t):e.boundVariables}function gS(e,t){return pS(e.style.boundVariables??uS,e.style.textStyleId,t)}function _S(e,t){return e.type===`TEXT`?mS(e.textStyleId,t):uS}function vS(e,t){return mS(e.style.textStyleId,t)}function yS(e,t){return t===uS?e:sn(e)?t:{...e,...t}}function bS(e,t){return yS(hS(e,t),_S(e,t))}function xS(e,t){return yS(gS(e,t),vS(e,t))}function SS(e,t){let n=t,r=t;for(;r&&!(r.type===`COMPONENT`||r.type===`COMPONENT_SET`);)r.type===`INSTANCE`&&(n=r),r=r.parentId?e.getNode(r.parentId):void 0;return n}function CS(e,t,n){if(!gn(n)){t.variableBindingScales=nn(t.variableBindingScales,[n]);return}let r=SS(e,t);t.variableBindingScales={...t.variableBindingScales,[n]:r.variableAssignmentScales[n]??1}}let wS=new Set([`lineHeight`,`letterSpacing`]),TS=[`fontSize`,`fontWeight`,`letterSpacing`,`lineHeight`],ES=new Set(TS);function DS(e){return hn.has(e)||ES.has(e)}function OS(e,t){return wS.has(e)?zr(t):t}function kS(e,t,n=fS(e)){let r=_S(t,n);return AS(e,t,bS(t,n),r)}function AS(e,t,n,r){let i={};for(let[a,o]of Object.entries(n)){if(!DS(a)||Zx(a)&&Vx(e,t.id,a))continue;let n=e.resolveNumberVariableForNode(t.id,o);if(n===void 0||!Number.isFinite(n))continue;let s=Jx(e,t,a,n,a in r);if(!Number.isFinite(s))continue;let c=OS(a,a===`opacity`?Math.max(0,Math.min(1,s)):s);L(t[a],c)||Object.assign(i,{[a]:c})}let a=n=>Vx(e,t.id,n);return{...i,...tS(e,t,i,n,a)}}function jS(e,t){let n={},r=n=>{let r=t.boundVariables[n];if(!(!r||Vx(e,t.id,n)))return e.resolveVariableForNode(t.id,r)},i=t.type===`TEXT`?tb(r(`text`)):void 0;i!==void 0&&i!==t.text&&(n.text=i);let a=ib(r(`visible`));return a!==void 0&&a!==t.visible&&(n.visible=a),n}function MS(e,t,n=fS(e)){let r=NS(e,t,e=>xS(e,n)),i=r.styleRuns??t.styleRuns,a;for(let[n,r]of i.entries()){let o=gx(e,t.id,r.style);o&&(a??=[...i],a[n]={...r,style:{...r.style,fills:o}})}return a?{styleRuns:a}:r}function NS(e,t,n){let r,i=()=>{let n=e.getNode(t.id);return r??=n?Wx(e,{...n,componentScale:t.componentScale}):[t.componentScale],r},a=t.styleRuns.map(r=>{let a=n(r),o=r.style;for(let n of TS){let r=a[n];if(!r)continue;let s=e.resolveNumberVariableForNode(t.id,r);if(s===void 0||!Number.isFinite(s))continue;let c=OS(n,bv(n)?Pr(s,i()):s);L(o[n],c)||(o={...o,[n]:c})}return o===r.style?r:{...r,style:o}});return a.some((e,n)=>e!==t.styleRuns[n])?{styleRuns:a}:{}}function PS(e,t,n){if(t.type!==`TEXT`)return{};let r=_S(t,n);return{...AS(e,t,r,r),...NS(e,t,e=>vS(e,n))}}function FS(e,t,n){return typeof n==`number`?t===`offsetX`?{...e,offset:{...e.offset,x:n}}:t===`offsetY`?{...e,offset:{...e.offset,y:n}}:t===`radius`||t===`spread`?{...e,[t]:n}:e:t===`color`?{...e,color:n}:e}function IS(e,t,n,r){if(t!==void 0)return qx(e,n,r,t,n.variableBindingScales[r])}function LS(e,t){let n;for(let[r,i]of Object.entries(t.boundVariables)){let a=Dn(r);if(!a)continue;let o=(n??t.effects).at(a.index);if(!o||!kn(o.type).includes(a.property))continue;let s=a.property===`color`?e.resolveColorVariableForNode(t.id,i):IS(e,e.resolveNumberVariableForNode(t.id,i),t,r);if(s==null||typeof s==`number`&&!Number.isFinite(s))continue;let c=FS(o,a.property,s);L(c,o)||(n??=[...t.effects],n[a.index]=c)}return n?{effects:n}:{}}let RS={VISIBLE:`visible`,TEXT:`text`,INSTANCE_SWAP:`componentId`};function zS(e,t,n){let r=t.componentId?e.nodes.get(t.componentId):void 0;for(let t=0;r?.type===`INSTANCE`&&t<16;t++)r=r.componentId?e.nodes.get(r.componentId):void 0;let i=r?.parentId?e.nodes.get(r.parentId):void 0,a=i?.type===`COMPONENT_SET`?i:void 0;return[r,a].flatMap(e=>e?.componentPropertyDefinitions??[]).some(e=>e.id===n)}function BS(e,t,n){let r=t.parentId?e.nodes.get(t.parentId):void 0;for(;r;){if(r.type===`INSTANCE`){if(Object.hasOwn(r.componentPropertyAssignments,n))return{instance:r,value:r.componentPropertyAssignments[n]};if(zS(e,r,n))return}r=r.parentId?e.nodes.get(r.parentId):void 0}}function VS(e,t,n){return BS(e,t,n)?.value}function HS(e,t){let n=[];return t.parentId&&e.closest(t.parentId,e=>(e.type===`INSTANCE`&&n.push(e),!1)),n}function US(e,t,n,r){let i=gy(e,n);return!i||!$i(i.owner.instanceOverrides,i.path,r)?-1:t.indexOf(i.owner)}function WS(e,t,n,r){let i=HS(e,t),a=US(e,i,t,`text`);if(a<0)return!1;let o=US(e,i,r.instance,Wi(n));return a>(o<0?i.indexOf(r.instance):o)}function GS(e,t){KS(e,t);for(let n of e.getChildren(t.id))GS(e,n)}function KS(e,t){for(let n of t.componentPropertyReferences){let r=RS[n.field];if(!r)continue;let i=VS(e,t,n.propertyId);i!==void 0&&(r===`visible`?e.updateNode(t.id,{visible:i===`true`}):r===`text`?e.updateNode(t.id,{text:i}):r===`componentId`&&t.type===`INSTANCE`&&e.nodes.has(i)&&ky(e,t)?.id!==i&&e.swapInstanceComponent(t.id,i))}}function qS(e,t,n){let r=new Set;for(let i of n.componentPropertyReferences){let n=RS[i.field];if(!n)continue;let a=BS(e,t,i.propertyId);a&&(i.field===`TEXT`&&WS(e,t,i.propertyId,a)||r.add(n))}return r}function JS(e,t,n){let r={};for(let i of n.componentPropertyReferences){let n=BS(e,t,i.propertyId);n&&(i.field===`TEXT`&&t.type===`TEXT`?WS(e,t,i.propertyId,n)||(r.text=n.value):i.field===`VISIBLE`&&(r.visible=n.value===`true`))}return r}let YS=new Set(Uv);function XS(e,t,n,r){let i={...t,...r};if(i.type===`TEXT`){if(Wv.every(e=>L(i[e],n[e])))return{width:!1,height:!1};let e=i.textAutoResize;return{width:e===`WIDTH_AND_HEIGHT`,height:e===`WIDTH_AND_HEIGHT`||e===`HEIGHT`}}let a=t=>{let n=tf(e,i,t);return n===`FILL`||n===`HUG`&&i.layoutMode!==`NONE`};return{width:a(`HORIZONTAL`),height:a(`VERTICAL`)}}function ZS(e,t,n,r,i){let a=XS(e,n,r,t);if(a.width&&Reflect.deleteProperty(t,`width`),a.height&&Reflect.deleteProperty(t,`height`),!i)return;let o={...n,...t},s=Uf(i.placed,o,o.horizontalConstraint,o.verticalConstraint);i.x&&o.width!==i.placed.width&&(t.x=s.x),i.y&&o.height!==i.placed.height&&(t.y=s.y)}function QS(e,t){t.type!==`TEXT`||!t.derivedLayout||Object.keys(e).some(e=>YS.has(e))&&(e.derivedLayout=null)}let $S={whole:`cornerRadius`,sides:[`topLeftRadius`,`topRightRadius`,`bottomLeftRadius`,`bottomRightRadius`],independent:`independentCorners`};function eC(e,t,n){let r=t/e.componentScale;if(!Number.isFinite(r)||r<=0)throw Error(`Invalid component coordinate scale`);let i=r===1?e:{...e,...Rv(e,r,!0),...zv(e,r)};return n?tC(tC(i,n,$S),n,Yy):i}function tC(e,t,{whole:n,sides:r,independent:i}){return!t[i]||e[i]||r.every(t=>e[t]===e[n])?e:{...e,...Object.fromEntries(r.map(t=>[t,e[n]]))}}let nC={100:`Thin`,200:`ExtraLight`,300:`Light`,400:`Regular`,500:`Medium`,600:`SemiBold`,700:`Bold`,800:`ExtraBold`,900:`Black`},rC=new Map([{weight:100,names:[`thin`,`hairline`,`extrathin`,`ultrathin`]},{weight:200,names:[`extralight`,`ultralight`]},{weight:300,names:[`light`]},{weight:400,names:[`regular`,`normal`,`book`,`roman`,`plain`]},{weight:500,names:[`medium`]},{weight:600,names:[`semibold`,`demibold`]},{weight:700,names:[`bold`]},{weight:800,names:[`extrabold`,`ultrabold`]},{weight:900,names:[`black`,`heavy`]}].flatMap(({names:e,weight:t})=>e.map(e=>[e,t])));function iC(e){return e.toLowerCase().replace(/italic|oblique/u,``).replace(/[^a-z0-9]+/gu,``)}let aC=new RegExp([`ultracondensed`,`ultracompressed`,`extracompressed`,`extracondensed`,`compressed`,`condensed`,`narrow`,`semicompressed`,`semicondensed`,`demicondensed`,`semiexpanded`,`semiextended`,`expanded`,`extended`,`wide`,`extraexpanded`,`extraextended`,`ultraexpanded`,`ultraextended`].toSorted((e,t)=>t.length-e.length).join(`|`),`u`);function oC(e){let t=e.match(/(?:^|[^0-9])([1-9]00)(?:[^0-9]|$)/u)?.[1];return t?Number(t):rC.get(e)??400}function sC(e){let t=e??``;return{weight:oC(iC(t).replace(aC,``)),italic:/(?:italic|oblique)/iu.test(t)}}function cC(e){let t=Math.min(900,Math.max(100,Math.round(e/100)*100));return nC[t]??`Regular`}function lC(e,t=!1){let n=cC(e);return t?`${n} Italic`:n}function uC(e,t=!1){let n=cC(e);return t?n===`Regular`?`Italic`:`${n} Italic`:n}function dC(e){return e.toLowerCase().replace(/\s+/gu,``)}function fC({fontWeight:e,italic:t,fontStyle:n}){let r=lC(e,t);if(!n)return r;let i=dC(n);return(t?[!0,!1]:[!1]).flatMap(t=>[lC(e,t),uC(e,t)]).map(dC).includes(i)?r:n}let pC=[...Wv,`width`,`height`];function mC(e,t){return fC(e)===fC(t)&&pC.every(n=>L(e[n],t[n]))}function hC(e,t,n){n.type!==`TEXT`||!n.textPathData||!n.derivedTextGlyphs||mC({...t,...e},n)&&(t.textPathData&&mC(t,n)||(e.textPathData=structuredClone(n.textPathData),e.textPathBox=n.textPathBox?{...n.textPathBox}:null,e.derivedTextGlyphs=io(n.derivedTextGlyphs),e.strokeGeometry=[]))}let gC=new Set([`x`,`y`,`width`,`height`,`flipX`,`flipY`]);function _C(e,t){let n=R.identity(),r=e.closest(t.id,e=>ya.has(e.type)?(n=R.multiply(ja(e),n),!1):!0);return r?{frame:r,toFrame:n}:null}function vC(e,t,n,r,i){if(ya.has(t.type))return t;let a=_C(e,n),o=_C(e,r);if(!a||!o)return t;let s={width:a.frame.width*i,height:a.frame.height*i};if(s.width===o.frame.width&&s.height===o.frame.height)return t;let c=R.multiply(R.scaled(i,i),R.multiply(a.toFrame,R.scaled(1/i,1/i))),{flipsX:l,flipsY:u,...d}=L_({...R.mapPoint(c,t),width:t.width,height:t.height},s,o.frame,t.horizontalConstraint,t.verticalConstraint,Wf(t)),f=R.invert(o.toFrame),p=f?R.mapPoint(f,d):d,m={...t,...d,...p,...Q_(t,t,l,u)};return[...gC].some(e=>m[e]!==t[e])?m:t}function yC(e,t){let n=e.getNode(t);if(!n||!ya.has(n.type))return;let r=_f(e,n,e.getChildren(t),of(e));for(let[t,n]of r??[])e.updateNode(t,n)}function bC(e,t,n){e[t]=n}function xC(e,t,n){if(n===`fills`)bC(e,n,Ua(t.fills));else if(n===`strokes`)bC(e,n,Wa(t.strokes));else if(n===`effects`)bC(e,n,Ga(t.effects));else if(n===`styleRuns`)bC(e,n,qa(t.styleRuns));else if(n===`boundVariables`)bC(e,n,{...t.boundVariables}),bC(e,`variableBindingScales`,{...t.variableBindingScales});else if(n===`variableModes`)bC(e,n,{...t.variableModes});else if(n===`gridPosition`)bC(e,n,t.gridPosition?{...t.gridPosition}:null);else if(n===`targetAspectRatio`)bC(e,n,t.targetAspectRatio?{...t.targetAspectRatio}:null);else if(n===`booleanOperation`)bC(e,n,t.booleanOperation??`UNION`);else{let r=t[n];bC(e,n,Array.isArray(r)?structuredClone(r):r)}}let SC=ty.filter(e=>e!==`boundVariables`).map(e=>({key:e,owner:oy(e),placement:gC.has(e),position:e===`x`||e===`y`}));function CC(e,t,n,r,{compParent:i,instParent:a,factor:o,skip:s,recorded:c={}}){let l=a.layoutMode!==`NONE`&&r.layoutPositioning!==`ABSOLUTE`,u=l?r:vC(e,r,i,a,o);for(let{key:e,owner:i,placement:a,position:o}of SC){if(l&&o)continue;if(Object.hasOwn(c,e)){L(n[e],c[e])||Reflect.set(t,e,c[e]);continue}if(s(e)||i&&s(i))continue;let d=a?u:r;n[e]===d[e]||L(n[e],d[e])||xC(t,d,e)}return t.fills&&(t.fillStyleId=wC(c,s,n,r)),QS(t,n),{placed:u,x:!l&&!s(`x`),y:!l&&!s(`y`)}}function wC(e,t,n,r){return Object.hasOwn(e,`fillStyleId`)?e.fillStyleId:t(`fillStyleId`)?n.fillStyleId:r.fillStyleId}function TC(e,t,n,r=()=>!1,i){let a=kC(t,n);DC(e,t,n,r,a),OC(e,t,n,r,a),(n.fills||n.strokes||n.boundVariables)&&(FC(e,t,n),Dx(e,t,n)),EC(t,n,r),i&&hC(n,t,i);let o;for(let e of Object.keys(n)){let r=t[e],i=n[e];r!==i&&!L(r,i)&&(o??={},Reflect.set(o,e,i))}o&&(o.fills&&n.fillStyleId!==void 0&&(o.fillStyleId=n.fillStyleId),e.updateNode(t.id,o))}function EC(e,t,n){let r=t.strokes,i=r?.at(0);if(!r||!i)return;let a={},o=!1;for(let s of Wy){let c=Gy[s],l=n(c),u=l?t[c]??e[c]:t[c];u!==void 0&&(l?r.some(e=>!L(u,Ky(e,s))):!L(u,Ky(i,s)))&&(Reflect.set(a,s,u),o=!0)}o&&(t.strokes=qy(r,a))}function DC(e,t,n,r,i){let a=n.boundVariables??t.boundVariables,o=n.boundVariables?AC(t.boundVariables,a):[],s=PC(e),c=n.textStyleId===void 0?t.textStyleId:n.textStyleId,l=bS({type:t.type,textStyleId:c,boundVariables:a},s),u=c!==t.textStyleId||i?Object.keys(l):[],d=Js([...Object.keys(n),...o,...u]).filter(e=>DS(e)&&l[e]&&!r(e));if(jC(e,t,n,s),d.length===0)return;FC(e,t,n);let f={...t,...n},p=an(kS(e,f,s),d);Object.assign(n,p,tS(e,f,p,l,r))}function OC(e,t,n,r,i){let a=n.boundVariables??t.boundVariables,o=n.boundVariables?AC(t.boundVariables,a):[],s=[`text`,`visible`].filter(e=>(i||n[e]!==void 0||o.includes(e))&&a[e]&&!r(e));if(s.length===0)return;FC(e,t,n);let c=jS(e,{...t,...n});Object.assign(n,an(c,s))}function kC(e,t){return t.variableModes!==void 0&&!L(t.variableModes,e.variableModes)}function AC(e,t){return Js([...Object.keys(e),...Object.keys(t)]).filter(n=>e[n]!==t[n])}function jC(e,t,n,r){if(!n.styleRuns)return;FC(e,t,n);let i={id:t.id,styleRuns:n.styleRuns,componentScale:n.componentScale??t.componentScale};Object.assign(n,MS(e,i,r))}let MC=new WeakMap;function NC(e,t){if(MC.has(e)){t();return}MC.set(e,fS(e));try{t()}finally{MC.delete(e)}}function PC(e){return MC.get(e)??fS(e)}function FC(e,t,n){n.variableModes&&!L(n.variableModes,t.variableModes)&&e.updateNode(t.id,{variableModes:n.variableModes})}function IC(e,t){let n=Ei(t),r=e.getNode(n.owner);return r?{owner:r,scope:n}:void 0}function LC(e){return bi(e.id)?.path??[]}function RC(e,t,n,r){if(r.type!==`INSTANCE`)return null;let i=Qi(t.instanceOverrides,n,`componentId`);return typeof i==`string`?i:Ai(i)?null:ky(e,r)?.id??r.componentId}function zC(e,t){return t.type===`INSTANCE`&&Cy(e.owner,LC(t))}function BC(e,t){let n=bi(t.id);if(!n)return!0;let r=e.getNode(n.owner);return!r||Cy(r,n.path)||Py(e,t)}function VC(e,t,n,r,i,a=`deep`){let o=Di(e,t.scope,n),s=Bx(e,t.owner,o);if(s)return s;let c=n.componentScale*i.componentScale/r.componentScale,l=eC(n,c),u=lo(l,n.id,a),d=bi(o)?.path??[],f=[],p=[],{layers:m}=t.owner.instanceOverrides;if(m.size>0&&d.length>0){let r={...n,id:o,parentId:i.id},a=qS(e,r,n),s=Zi(t.owner.instanceOverrides,d),m=my(s,l,c);m&&(Object.assign(u,m),f=UC(l.boundVariables,m.boundVariables),p=HC.filter(e=>!a.has(e)&&!s.has(e)&&Object.hasOwn(m.boundVariables,e)&&m.boundVariables[e]!==l.boundVariables[e]));let h=fy(s,c,u.boundVariables??n.boundVariables,e=>a.has(e));if(a.size>0&&Object.assign(h,JS(e,r,n)),QS(h,n),Object.assign(u,h),h.variableModes&&!L(h.variableModes,l.variableModes)){let t=u.boundVariables??l.boundVariables,{type:r}=n;f=UC({},bS({type:r,textStyleId:u.textStyleId??null,boundVariables:t},fS(e))).filter(e=>!Object.hasOwn(h,e)),p=HC.filter(e=>!a.has(e)&&!s.has(e)&&Object.hasOwn(t,e))}EC(n,u,e=>Object.hasOwn(h,e))}let h=e.createNode(n.type,i.id,{...u,componentId:RC(e,t.owner,d,n),instanceOverrides:Fi(),componentScale:c},o);if(lx(n,h),f.length>0||p.length>0){let t=an(kS(e,h),f),n=tS(e,h,t,h.boundVariables,t=>yy(e,h,t)),r=an(jS(e,h),p);e.updateNode(h.id,{...t,...n,...r})}return h}let HC=[`text`,`visible`];function UC(e,t){return Object.entries(t).filter(([t,n])=>DS(t)&&e[t]!==n).map(([e])=>e)}function WC(e,t,n,r){if(!zC(t,n))return{source:r,context:t};let i=n.componentId?e.getNode(n.componentId):void 0;return i?{source:i,context:{owner:t.owner,scope:Ei(n)}}:void 0}function GC(e,t,n){return t.id===n.id||e.isDescendant(n.id,t.id)}function KC(e,t,n,r,i=`deep`){if(!GC(e,n,r))for(let a of e.getChildren(n.id)){let o=VC(e,t,a,n,r,i),s=WC(e,t,o,a);s&&s.source.childIds.length>0&&KC(e,s.context,s.source,o,i)}}function qC(e){return{...e,matched:new Set,leftovers:new Set}}let JC=new WeakMap;function YC(e){let t=JC.get(e);return t||(t={byOwner:new Map,removals:[]},JC.set(e,t)),t}function XC(e,t){if(t.keys.length===0)return;let n=YC(e);for(n.removals.push(t);n.removals.length>200;){let e=n.removals.shift();for(let[t,r]of e?.keys??[]){let i=n.byOwner.get(t);!i||i.get(r)?.removals!==e||(i.delete(r),i.size===0&&n.byOwner.delete(t))}}}function ZC(e,t){return t.length===0?e:yi(e,t)}function QC(e,t){let{owner:n,prefix:r}=Ei({id:t});for(let t=r.length;t>=0;t--){let i=e.get(ZC(n,r.slice(0,t)));if(i===void 0)continue;let a=Ei({id:i});return ZC(a.owner,[...a.prefix,...r.slice(t)])}return t}function $C(e,t,n){let r=t=>QC(e,t);return{nodes:n.nodes.map(e=>({...e,id:r(e.id),parentId:e.parentId===null?null:r(e.parentId),childIds:e.childIds.map(r)})),overrides:new Map([...n.overrides].map(([e,n])=>[Si(Ei({id:r(yi(t,Ci(e)))}).prefix),n])),removals:n.removals}}function ew(e,t){let n=JC.get(e);if(!n)return;let r=new Set([...t.keys()].map(e=>Ei({id:e}).owner)),i=[],a=[],o=new Map;for(let e of r){let r=n.byOwner.get(e);if(r)for(let[n,s]of r){let r=QC(t,n),c=Ei({id:r}).owner;if((r===n||c!==e)&&i.push([e,n,s]),r===n)continue;a.push([c,r,$C(t,e,s)]);let l=[[c,r]];c!==e&&l.push([e,n]);let u=o.get(s.removals)??new Map;o.set(s.removals,u.set(n,l))}}if(a.length!==0){for(let[e,t]of o)e.keys=e.keys.flatMap(e=>t.get(e[1])??[e]);for(let e of r)n.byOwner.delete(e);for(let[e,t,r]of[...i,...a]){let i=n.byOwner.get(e)??new Map;n.byOwner.set(e,i.set(t,r))}}}let tw=new WeakMap;function nw(e,t){let n=tw.get(e);if(n)return t(n);let r={keys:[]};tw.set(e,r);try{return t(r)}finally{tw.delete(e),XC(e,r)}}function rw(e,t,n,r){let i=YC(e),a=i.byOwner.get(t.owner.id),o=a?.get(n);if(!a||!o)return;a.delete(n),a.size===0&&i.byOwner.delete(t.owner.id);let s=o.nodes.at(0);if(!s||e.nodes.has(s.id))return;let c=new Set;for(let t of o.nodes)(e.nodes.has(t.id)||t.parentId&&c.has(t.parentId))&&c.add(t.id);for(let t of o.nodes){if(c.has(t.id))continue;let{id:n,type:i,parentId:a,childIds:o,...l}=structuredClone(t);e.createNodeWithId(n,i,n===s.id?r:a,l)}let l=[...c].flatMap(e=>{let t=bi(e);return t?[t.path]:[]}),u=[...o.overrides].filter(([e])=>!l.some(t=>wi(Ci(e),t)));if(u.length>0){e.willChangeNode(t.owner);for(let[e,n]of u)t.owner.instanceOverrides.layers.set(e,new Map(n));e.updateNode(t.owner.id,{instanceOverrides:t.owner.instanceOverrides})}return e.nodes.get(s.id)}function iw(e,t,n){let r=YC(e),{owner:i}=t;for(let a of t.leftovers){let o=e.nodes.get(a);if(!o||t.matched.has(a))continue;let s=[],c=t=>{s.push(structuredClone(t));for(let n of e.getChildren(t.id))c(n)};c(o);let{layers:l}=i.instanceOverrides,u=new Map([...Sy(i,s)].map(e=>[e,new Map(l.get(e))]));if(u.size>0){e.willChangeNode(i);for(let e of u.keys())l.delete(e);e.updateNode(i.id,{instanceOverrides:i.instanceOverrides})}let d=r.byOwner.get(i.id);d||(d=new Map,r.byOwner.set(i.id,d)),d.set(a,{nodes:s,overrides:u,removals:n}),n.keys.push([i.id,a]),e.deleteNode(a)}t.leftovers.clear()}function aw(e,t){let n=new Set;return e.closest(t,t=>{if(t.type===`COMPONENT`&&n.add(t.id),t.type===`INSTANCE`){let r=ky(e,t);r&&n.add(r.id)}return!1}),n}function ow(e,t,n){let r=aw(e,n);if(r.size===0)return!1;let i=new Set;function a(t){if(r.has(t))return!0;if(i.has(t))return!1;i.add(t);let n=e.getNode(t);return n?n.type===`INSTANCE`&&n.componentId&&a(n.componentId)?!0:n.childIds.some(a):!1}return a(t)}function sw(e,t,n){return e.getNode(t)?.type===`COMPONENT`&&!ow(e,t,n)}let cw=e=>!1;function lw(e){let t=new Set;for(let n of e){let e=Pi(n);for(let r of n)(r!==`boundVariables`||e)&&t.add(r)}return e=>{if(t.has(e))return!0;let n=Ni(e);if(n===null)return!1;let r=Sn(n);return r?t.has(r.list):t.has(`effects`)&&Dn(n)!==null}}function uw(e){return sn(e.boundVariables)&&sn(e.variableBindingScales)}function dw(e,t,n,r){if(r(`boundVariables`)||uw(t)&&uw(e))return;let i={...t.boundVariables},a={...t.variableBindingScales};for(let n of new Set([...Object.keys(t.boundVariables),...Object.keys(e.boundVariables),...Object.keys(e.variableBindingScales)]))r(Mi(n))&&(Object.hasOwn(e.boundVariables,n)?i[n]=e.boundVariables[n]:Reflect.deleteProperty(i,n),e.variableBindingScales[n]===void 0?Reflect.deleteProperty(a,n):a[n]=e.variableBindingScales[n]);n.boundVariables=i,n.variableBindingScales=a}function fw(e,t,n){return n(t)||t in e.boundVariables&&(n(`boundVariables`)||n(Mi(t)))}function pw(e){if(e.size===0)return cw;let t=new Set(e.keys()),n=lw([t]),r=aS.some(e=>t.has(e));return e=>n(e)||Ay(t,e)||e===`fontStyle`&&r}let mw={HORIZONTAL:`width`,VERTICAL:`height`};function hw(e,t,n){for(let r of[`HORIZONTAL`,`VERTICAL`]){let i=mw[r],a=p_(r);if(t[i]===void 0)continue;let o=a in t?t[a]:n[a];if(!o)continue;let s=C_(e,{...n,...t},r,o.basis);s!==void 0&&(t[i]=w_(o,s))}}function gw(e,t,n){if(t.type!==`INSTANCE`||!t.componentId)return;let r=e.getNode(t.componentId);if(!r)return;let i=Ei(t),a=(t,r)=>{for(let o of e.getChildren(t.id)){let t=e.getNode(Di(e,i,o));t?.parentId===r.id&&n(o,t)&&!Ny(e,t)&&a(o,t)}};a(r,t)}function _w(e,t){if(t.type!==`INSTANCE`)return[];let n=ky(e,t);if(!n)return[];let r=n.parentId?e.getNode(n.parentId):null;return r?.type===`COMPONENT_SET`?[r,n]:[n]}function vw(e,t){let n=new Map;for(let r of _w(e,t))for(let e of r.componentPropertyDefinitions)n.has(e.id)||n.set(e.id,e);return[...n.values()]}function yw(e,t){let n=e.getNode(t);if(n?.type===`COMPONENT`)return n;if(n?.type===`COMPONENT_SET`){let t=n.childIds.find(t=>e.getNode(t)?.type===`COMPONENT`);return t?e.getNode(t)??null:null}for(let n of e.getAllNodes())if(n.type===`COMPONENT`&&(n.componentKey===t||n.sourceLibraryKey===t||n.source.id===t))return n;return null}function bw(e,t,n){let r=[];return gw(e,t,(e,t)=>{let i=e.componentPropertyReferences.find(e=>e.propertyId===n);return i&&r.push({node:t,field:i.field,source:e}),!0}),r}function xw(e,t,n,r){let i=gy(e,t);if(!i||i.path.length===0)return;let{owner:a,path:o}=i;e.willChangeNode(a),ea(a.instanceOverrides,o,n,r),e.updateNode(a.id,{instanceOverrides:a.instanceOverrides})}function Sw(e,t,n){for(let r of t)r.field!==`TEXT`||r.node.type!==`TEXT`||(e.updateNode(r.node.id,{text:n}),xw(e,r.node,`text`,n))}function Cw(e,t,n){for(let r of t)r.field===`VISIBLE`&&(e.updateNode(r.node.id,{visible:n===`true`}),xw(e,r.node,`visible`,n===`true`))}function ww(e,t,n){for(let r of t)r.field!==`INSTANCE_SWAP`||r.node.type!==`INSTANCE`||(e.swapInstanceComponent(r.node.id,n.id),xw(e,r.node,`name`,n.name))}function Tw(e,t,n,r){let i=e.getNode(t);if(i?.type!==`INSTANCE`||n.type===`VARIANT`)return null;let a=bw(e,i,n.id),o=n.type===`INSTANCE_SWAP`?yw(e,r):null;return n.type===`INSTANCE_SWAP`&&!o?null:(n.type===`TEXT`?Sw(e,a,r):n.type===`BOOLEAN`?Cw(e,a,r):o&&ww(e,a,o),e.updateNode(i.id,{componentPropertyAssignments:{...i.componentPropertyAssignments,[n.id]:n.type===`INSTANCE_SWAP`&&o?o.id:r}}),n.type===`INSTANCE_SWAP`?o:i)}function Ew(e,t){let n=e.getNode(t);if(n?.type!==`INSTANCE`)return[];let r=new Map(vw(e,n).map(e=>[e.id,e])),i=[];for(let[a,o]of Object.entries(n.componentPropertyAssignments)){let n=r.get(a);n&&n.type!==`VARIANT`&&(Tw(e,t,n,o),i.push(n))}return i}let Dw=`componentId`,Ow=new WeakMap;function kw(e,t){let n=Ow.get(e.graph);!n&&t&&(n=new Map,Ow.set(e.graph,n));let r=n?.get(e.instance.id);return!r&&n&&t&&(r=new Map,n.set(e.instance.id,r)),r}function Aw(e,t){let n=Ow.get(e);if(!n)return;let r=[...t].map(([e,t])=>[t,n.get(e)]);for(let e of t.keys())n.delete(e);for(let e of t.values())n.delete(e);for(let[e,t]of r)t&&n.set(e,t)}function jw(e,t){let n=[],r=t;for(;r.id!==e.instance.id;){let t=r.parentId?e.graph.getNode(r.parentId):void 0;if(!t)return;let i=0;for(let n of t.childIds){if(n===r.id)break;e.graph.getNode(n)?.name===r.name&&i++}n.push(`${r.name}\u0000${i}`),r=t}return n.reverse().join(``)}function Mw(e,t,n){let r=new Map;for(let[e,i]of n)(e!==Dw||Ai(i))&&r.set(e,i===void 0?ly(t,e):i);let i=n.has(Dw)?Nw(e,t,n):void 0;if(r.size===0&&!i)return;let{variableBindingScales:a}=zv(t,1/t.componentScale);return{fields:r,bindings:{boundVariables:t.boundVariables,variableBindingScales:on(a??{},(e,n)=>Object.hasOwn(t.boundVariables,n)&&t.variableBindingScales[n]!==void 0)},swappedTo:i}}function Nw(e,t,n){if(t.type!==`INSTANCE`)return;let r=n.get(Dw);return typeof r==`string`?r:ky(e,t)?.id}function Pw(e,t){let n=LC(t),r=Zi(e.owner.instanceOverrides,n);if(n.length===0||r.size===0)return;let i=Mw(e.graph,t,r);return e.willChange(),e.owner.instanceOverrides.layers.delete(Si(n)),i}function Fw(e,t){let n=jw(e,t),r=Pw(e,t);n&&r?kw(e,!0).set(n,r):n&&kw(e,!1)?.delete(n);for(let n of e.graph.getChildren(t.id))Fw(e,n)}function Iw(e,t,n){let{swappedTo:r}=n;return t.componentId!==null&&Ai(n.fields.get(Dw))?Nx(e.graph,t):r&&t.type===`INSTANCE`&&e.graph.getNode(r)&&ky(e.graph,t)?.id!==r&&e.graph.swapInstanceComponent(t.id,r),e.graph.getNode(t.id)??t}function Lw(e,t,n){let r=Iw(e,t,n),i=LC(r);if(i.length===0||n.fields.size===0)return;e.willChange();let a=Zi(e.owner.instanceOverrides,i),o=new Map([...a,...n.fields]);e.owner.instanceOverrides.layers.set(Si(i),o);let s=Ey(e.graph,r),c=s?qS(e.graph,r,s):new Set,l=zw(o,r),u=my(l,r,r.componentScale),d={...u};u&&(d.variableBindingScales={...u.variableBindingScales,...Rw(r,n.bindings,l)}),Object.assign(d,fy(o,r.componentScale,d.boundVariables??r.boundVariables,e=>c.has(e)));let f=py(o,d.variableModes??r.variableModes);f&&(d.variableModes=f);for(let e of po){let t=(d.boundVariables??r.boundVariables)[e];o.has(e)&&!t&&!c.has(e)&&Object.assign(d,{[e]:uy(e,o.get(e),r.componentScale)})}let p=Bw(o);p&&(d.componentPropertyAssignments={...r.componentPropertyAssignments,...p}),EC(r,d,e=>o.has(e));let m=rn(d,(e,t)=>L(e,r[t]));sn(m)||e.graph.updateNode(r.id,m),p&&Ew(e.graph,r.id)}function Rw(e,t,n){let{variableBindingScales:r}=zv({...e,...t},e.componentScale);return on(r??{},(e,r)=>t.variableBindingScales[r]!==void 0&&n.get(Mi(r))===t.boundVariables[r])}function zw(e,t){let n=e.get(`boundVariables`);if(!Qt(n)||!Pi(e.keys()))return e;let r=new Map(e);for(let e of Js([...Object.keys(t.boundVariables),...Object.keys(n)])){let t=Mi(e);if(r.has(t))continue;let i=n[e];r.set(t,typeof i==`string`?i:null)}return r}function Bw(e){let t;for(let[n,r]of e){let e=Gi(n);e===void 0||typeof r!=`string`||(t??={},t[e]=r)}return t}function Vw(e,t){let n=kw(e,!1);if(!n?.size)return;let r=t=>{let i=jw(e,t),a=i?n.get(i):void 0;a&&Lw(e,t,a);for(let n of e.graph.getChildren(t.id))r(n)};r(t)}function Hw(e){return typeof e==`string`?e:e.paint}function Uw(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name===`Uint8Array`&&`BYTES_PER_ELEMENT`in e&&e.BYTES_PER_ELEMENT===1}let Ww=e=>e?`"${e}" `:``;function Gw(e,t=``){if(typeof e!=`number`)throw TypeError(Ww(t)+`expected number, got `+typeof e);if(!Number.isSafeInteger(e)||e<0)throw RangeError(Ww(t)+`expected integer >= 0, got `+e);return e}function Kw(e,t,n=``){if(Uw(e)&&(t===void 0||e.length===t))return e;t!==void 0&&Gw(t,`length`);let r=Uw(e),i=t===void 0?``:` of length ${t}`,a=r?`length=${e.length}`:`type=${typeof e}`,o=Ww(n)+`expected Uint8Array`+i+`, got `+a;throw r?RangeError(o):TypeError(o)}let qw=typeof Uint8Array.from([]).toHex==`function`&&typeof Uint8Array.fromHex==`function`,Jw=Array.from({length:256},(e,t)=>t.toString(16).padStart(2,`0`));function Yw(e){if(Kw(e),qw)return e.toHex();let t=``;for(let n=0;n<e.length;n++)t+=Jw[e[n]];return t}let Xw=new TextDecoder,Zw=(e,t=0,n=e.length)=>Xw.decode(e.slice(t,n)),Qw=(e,t=0,n=e.length)=>e.slice(t,n).reduce((e,t)=>e+`0${t.toString(16)}`.slice(-2),``),$w=(e,t)=>new DataView(e.buffer,e.byteOffset+t),eT=(e,t=0)=>$w(e,t).getInt16(0,!0),tT=(e,t=0)=>$w(e,t).getUint16(0,!1),nT=(e,t=0)=>$w(e,t).getUint16(0,!0),rT=(e,t=0)=>{let n=$w(e,t);return n.getUint16(0,!0)+(n.getUint8(2)<<16)},iT=(e,t=0)=>$w(e,t).getInt32(0,!0),aT=(e,t=0)=>$w(e,t).getUint32(0,!1),oT=(e,t=0)=>$w(e,t).getUint32(0,!0),sT=(e,t,n)=>$w(e,t).getBigUint64(0,!n),cT={readUInt16BE:tT,readUInt16LE:nT,readUInt32BE:aT,readUInt32LE:oT};function lT(e,t,n=0,r=!1){let i=`readUInt${t}${r?`BE`:`LE`}`;return cT[i](e,n)}function uT(e,t){if(e.length-t<8)return;let n=aT(e,t);if(!(e.length-t<n))return{name:Zw(e,4+t,8+t),offset:t,size:n}}function dT(e,t,n){let r=n;for(;r<e.length&&!(e.length-r<4);){if(aT(e,r)<8){r+=8;continue}let n=uT(e,r);if(!n)break;if(n.name===t)return n;r+=n.size}}let fT={validate:e=>Zw(e,0,2)===`BM`,calculate:e=>({height:Math.abs(iT(e,22)),width:oT(e,18)})};function pT(e,t){let n=e[t];return n===0?256:n}function mT(e,t){let n=6+t*16;return{height:pT(e,n+1),width:pT(e,n)}}let hT={validate(e){let t=nT(e,0),n=nT(e,4);return t!==0||n===0?!1:nT(e,2)===1},calculate(e){let t=nT(e,4);if(6+t*16>e.length)throw TypeError(`Invalid ICO`);let n=mT(e,0);if(t===1)return n;let r=[];for(let n=0;n<t;n+=1)r.push(mT(e,n));return{width:n.width,height:n.height,images:r}}},gT={validate(e){let t=nT(e,0),n=nT(e,4);return t!==0||n===0?!1:nT(e,2)===2},calculate:e=>hT.calculate(e)},_T={validate:e=>oT(e,0)===542327876,calculate:e=>({height:oT(e,12),width:oT(e,16)})},vT=/^GIF8[79]a/,yT={validate:e=>vT.test(Zw(e,0,6)),calculate:e=>({height:nT(e,8),width:nT(e,6)})},bT={avif:`avif`,mif1:`heif`,msf1:`heif`,heic:`heic`,heix:`heic`,hevc:`heic`,hevx:`heic`},xT={validate(e){if(Zw(e,4,8)!==`ftyp`)return!1;let t=dT(e,`ftyp`,0);return t?Zw(e,t.offset+8,t.offset+12)in bT:!1},calculate(e){let t=dT(e,`meta`,0),n=t&&dT(e,`iprp`,t.offset+12),r=n&&dT(e,`ipco`,n.offset+8);if(!r)throw TypeError(`Invalid HEIF, no ipco box found`);let i=Zw(e,8,12),a=[],o=r.offset+8;for(;o<r.offset+r.size;){let t=dT(e,`ispe`,o);if(!t)break;if(t.size<20)throw TypeError(`Invalid HEIF`);let n=aT(e,t.offset+12),i=aT(e,t.offset+16),s=dT(e,`clap`,o),c=n,l=i;s&&s.size>=16&&s.offset<r.offset+r.size&&(c=n-aT(e,s.offset+12)),a.push({height:l,width:c});let u=t.offset+t.size;if(u<=o)throw TypeError(`Invalid HEIF`);o=u}if(a.length===0)throw TypeError(`Invalid HEIF, no sizes found`);return{width:a[0].width,height:a[0].height,type:i,...a.length>1?{images:a}:{}}}},ST={ICON:32,"ICN#":32,"icm#":16,icm4:16,icm8:16,"ics#":16,ics4:16,ics8:16,is32:16,s8mk:16,icp4:16,icl4:32,icl8:32,il32:32,l8mk:32,icp5:32,ic11:32,ich4:48,ich8:48,ih32:48,h8mk:48,icp6:64,ic12:32,it32:128,t8mk:128,ic07:128,ic08:256,ic13:256,ic09:512,ic14:512,ic10:1024};function CT(e,t){let n=t+4;if(n+4>e.length)throw TypeError(`Invalid ICNS`);return[Zw(e,t,n),aT(e,n)]}function wT(e){let t=ST[e];return{width:t,height:t,type:e}}let TT={validate:e=>Zw(e,0,4)===`icns`,calculate(e){let t=e.length,n=aT(e,4),r=8,i=[];for(;r<n&&r<t;){let t=CT(e,r),n=t[1];if(n<8)throw TypeError(`Invalid ICNS`);let a=wT(t[0]);i.push(a),r+=n}if(i.length===0)throw TypeError(`Invalid ICNS, no sizes found`);return{width:i[0].width,height:i[0].height,...i.length>1?{images:i}:{}}}},ET={validate:e=>aT(e,0)===4283432785,calculate:e=>({height:aT(e,12),width:aT(e,8)})},DT={validate(e){if(Zw(e,4,8)!==`jP  `)return!1;let t=dT(e,`ftyp`,0);return t?Zw(e,t.offset+8,t.offset+12)===`jp2 `:!1},calculate(e){let t=dT(e,`jp2h`,0),n=t&&dT(e,`ihdr`,t.offset+8);if(n)return{height:aT(e,n.offset+8),width:aT(e,n.offset+12)};throw TypeError(`Unsupported JPEG 2000 format`)}};function OT(e){return Qw(e,2,6)===`45786966`}function kT(e,t){return{height:tT(e,t),width:tT(e,t+2)}}function AT(e,t){let n=lT(e,16,14,t);for(let r=0;r<n;r++){let n=16+r*12,i=n+12;if(n>e.length)return;let a=e.slice(n,i);if(lT(a,16,0,t)===274)return lT(a,16,2,t)!==3||lT(a,32,4,t)!==1?void 0:lT(a,16,8,t)}}function jT(e,t){let n=e.slice(2,t),r=Qw(n,6,8),i=r===`4d4d`;if(i||r===`4949`)return AT(n,i)}function MT(e,t){if(t>e.length)throw TypeError(`Corrupt JPG, exceeded buffer limits`)}let NT={validate:e=>Qw(e,0,2)===`ffd8`,calculate(e){let t=e.slice(4),n,r;for(;t.length;){let e=tT(t,0);if(MT(t,e),t[e]!==255){t=t.slice(1);continue}if(OT(t)&&(n=jT(t,e)),r=t[e+1],r===192||r===193||r===194){let r=kT(t,e+5);return n?{height:r.height,orientation:n,width:r.width}:r}t=t.slice(e+2)}throw TypeError(`Invalid JPG, no size found`)}};var PT=class{input;endianness;byteOffset=2;bitOffset=0;constructor(e,t){this.input=e,this.endianness=t}getBits(e=1){let t=0,n=0;for(;n<e;){if(this.byteOffset>=this.input.length)throw Error(`Reached end of input`);let r=this.input[this.byteOffset],i=8-this.bitOffset,a=Math.min(e-n,i);if(this.endianness===`little-endian`){let e=(1<<a)-1,i=r>>this.bitOffset&e;t|=i<<n}else{let e=(r&(1<<a)-1<<8-this.bitOffset-a)>>8-this.bitOffset-a;t=t<<a|e}n+=a,this.bitOffset+=a,this.bitOffset===8&&(this.byteOffset++,this.bitOffset=0)}return t}};function FT(e,t){if(t)return 8*(1+e.getBits(5));let n=[9,13,18,30][e.getBits(2)];return 1+e.getBits(n)}function IT(e,t,n,r){return t&&n===0?8*(1+e.getBits(5)):n===0?FT(e,!1):Math.floor(r*[1,1.2,4/3,1.5,16/9,5/4,2][n-1])}let LT={validate:e=>Qw(e,0,2)===`ff0a`,calculate(e){let t=new PT(e,`little-endian`),n=t.getBits(1)===1,r=FT(t,n);return{width:IT(t,n,t.getBits(3),r),height:r}}};function RT(e){let t=dT(e,`jxlc`,0);if(t)return e.slice(t.offset+8,t.offset+t.size);let n=zT(e);if(n.length>0)return BT(n)}function zT(e){let t=[],n=0;for(;n<e.length;){let r=dT(e,`jxlp`,n);if(!r)break;if(r.size<12)throw TypeError(`Invalid JXL`);t.push(e.slice(r.offset+12,r.offset+r.size)),n=r.offset+r.size}return t}function BT(e){let t=e.reduce((e,t)=>e+t.length,0),n=new Uint8Array(t),r=0;for(let t of e)n.set(t,r),r+=t.length;return n}let VT={validate:e=>{if(Zw(e,4,8)!==`JXL `)return!1;let t=dT(e,`ftyp`,0);return t?Zw(e,t.offset+8,t.offset+12)===`jxl `:!1},calculate(e){let t=RT(e);if(t)return LT.calculate(t);throw TypeError(`Invalid JXL`)}},HT={validate:e=>{let t=Zw(e,1,7);return[`KTX 11`,`KTX 20`].includes(t)},calculate:e=>{let t=e[5]===49?`ktx`:`ktx2`,n=t===`ktx`?36:20;return{height:oT(e,n+4),width:oT(e,n),type:t}}},UT=`CgBI`,WT={validate(e){if(Zw(e,1,8)===`PNG\r

`){let t=Zw(e,12,16);if(t===UT&&(t=Zw(e,28,32)),t!==`IHDR`)throw TypeError(`Invalid PNG`);return!0}return!1},calculate(e){return Zw(e,12,16)===UT?{height:aT(e,36),width:aT(e,32)}:{height:aT(e,20),width:aT(e,16)}}},GT={P1:`pbm/ascii`,P2:`pgm/ascii`,P3:`ppm/ascii`,P4:`pbm`,P5:`pgm`,P6:`ppm`,P7:`pam`,PF:`pfm`},KT={default:e=>{let t=[];for(;e.length>0;){let n=e.shift();if(n[0]!==`#`){t=n.split(` `);break}}if(t.length===2)return{height:Number.parseInt(t[1],10),width:Number.parseInt(t[0],10)};throw TypeError(`Invalid PNM`)},pam:e=>{let t={};for(;e.length>0;){let n=e.shift();if(n.length>16||n.charCodeAt(0)>128)continue;let[r,i]=n.split(` `);if(r&&i&&(t[r.toLowerCase()]=Number.parseInt(i,10)),t.height&&t.width)break}if(t.height&&t.width)return{height:t.height,width:t.width};throw TypeError(`Invalid PAM`)}},qT={validate:e=>Zw(e,0,2)in GT,calculate(e){let t=Zw(e,0,2),n=GT[t],r=Zw(e,3).split(/[\r\n]+/);return(KT[n]||KT.default)(r)}},JT={validate:e=>Zw(e,0,4)===`8BPS`,calculate:e=>({height:aT(e,14),width:aT(e,18)})},YT=/<svg\s([^>"']|"[^"]*"|'[^']*')*>/,XT={height:/\sheight=(['"])([^%]+?)\1/,root:YT,viewbox:/\sviewBox=(['"])(.+?)\1/i,width:/\swidth=(['"])([^%]+?)\1/},ZT=2.54,QT={in:96,cm:96/ZT,em:16,ex:8,m:96/ZT*100,mm:96/ZT/10,pc:96/72/12,pt:96/72,px:1},$T=RegExp(`^([0-9.]+(?:e\\d+)?)(${Object.keys(QT).join(`|`)})?$`);function eE(e){let t=$T.exec(e);if(t)return Math.round(Number(t[1])*(QT[t[2]]||1))}function tE(e){let t=e.split(` `);return{height:eE(t[3]),width:eE(t[2])}}function nE(e){let t=e.match(XT.width),n=e.match(XT.height),r=e.match(XT.viewbox);return{height:n&&eE(n[2]),viewbox:r&&tE(r[2]),width:t&&eE(t[2])}}function rE(e){return{height:e.height,width:e.width}}function iE(e,t){let n=t.width/t.height;return e.width?{height:Math.floor(e.width/n),width:e.width}:e.height?{height:e.height,width:Math.floor(e.height*n)}:{height:t.height,width:t.width}}let aE={validate:e=>YT.test(Zw(e,0,1e3)),calculate(e){let t=Zw(e).match(XT.root);if(t){let e=nE(t[0]);if(e.width&&e.height)return rE(e);if(e.viewbox)return iE(e,e.viewbox)}throw TypeError(`Invalid SVG`)}},oE={validate(e){return nT(e,0)===0&&nT(e,4)===0},calculate(e){return{height:nT(e,14),width:nT(e,12)}}},sE={TAG:{WIDTH:256,HEIGHT:257,COMPRESSION:259},TYPE:{SHORT:3,LONG:4,LONG8:16},ENTRY_SIZE:{STANDARD:12,BIG:20},COUNT_SIZE:{STANDARD:2,BIG:8}};function cE(e,{isBigEndian:t,isBigTiff:n}){let r=n?Number(sT(e,8,t)):lT(e,32,4,t),i=n?sE.COUNT_SIZE.BIG:sE.COUNT_SIZE.STANDARD;return e.slice(r+i)}function lE(e,t,n,r){switch(t){case sE.TYPE.SHORT:return lT(e,16,n,r);case sE.TYPE.LONG:return lT(e,32,n,r);case sE.TYPE.LONG8:{let t=Number(sT(e,n,r));if(t>2**53-1)throw TypeError(`Value too large`);return t}default:return 0}}function uE(e,t){let n=t?sE.ENTRY_SIZE.BIG:sE.ENTRY_SIZE.STANDARD;if(e.length>n)return e.slice(n)}function dE(e,{isBigEndian:t,isBigTiff:n}){let r={},i=e;for(;i?.length;){let e=lT(i,16,0,t),a=lT(i,16,2,t),o=n?Number(sT(i,4,t)):lT(i,32,4,t);if(e===0)break;o===1&&(a===sE.TYPE.SHORT||a===sE.TYPE.LONG||n&&a===sE.TYPE.LONG8)&&(r[e]=lE(i,a,n?12:8,t)),i=uE(i,n)}return r}function fE(e){let t=Zw(e,0,2),n=lT(e,16,2,t===`MM`);return{isBigEndian:t===`MM`,isBigTiff:n===43}}function pE(e,t){let n=lT(e,16,4,t),r=lT(e,16,6,t);if(n!==8||r!==0)throw TypeError(`Invalid BigTIFF header`)}let mE=new Set([`49492a00`,`4d4d002a`,`49492b00`,`4d4d002b`]),hE={validate:e=>{let t=Qw(e,0,4);return mE.has(t)},calculate(e){let t=fE(e);t.isBigTiff&&pE(e,t.isBigEndian);let n=dE(cE(e,t),t),r={height:n[sE.TAG.HEIGHT],width:n[sE.TAG.WIDTH],type:t.isBigTiff?`bigtiff`:`tiff`};if(n[sE.TAG.COMPRESSION]&&(r.compression=n[sE.TAG.COMPRESSION]),!r.width||!r.height)throw TypeError(`Invalid Tiff. Missing tags`);return r}};function gE(e){return{height:1+rT(e,7),width:1+rT(e,4)}}function _E(e){return{height:1+((e[4]&15)<<10|e[3]<<2|(e[2]&192)>>6),width:1+((e[2]&63)<<8|e[1])}}function vE(e){return{height:eT(e,8)&16383,width:eT(e,6)&16383}}let yE=new Map([[`bmp`,fT],[`cur`,gT],[`dds`,_T],[`gif`,yT],[`heif`,xT],[`icns`,TT],[`ico`,hT],[`j2c`,ET],[`jp2`,DT],[`jpg`,NT],[`jxl`,VT],[`jxl-stream`,LT],[`ktx`,HT],[`png`,WT],[`pnm`,qT],[`psd`,JT],[`svg`,aE],[`tga`,oE],[`tiff`,hE],[`webp`,{validate(e){let t=Zw(e,0,4)===`RIFF`,n=Zw(e,8,12)===`WEBP`,r=Zw(e,12,15)===`VP8`;return t&&n&&r},calculate(e){let t=Zw(e,12,16),n=e.slice(20,30);if(t===`VP8X`){let e=n[0],t=(e&192)==0,r=(e&1)==0;if(t&&r)return gE(n);throw TypeError(`Invalid WebP`)}if(t===`VP8 `&&n[0]!==47)return vE(n);let r=Qw(n,3,6);if(t===`VP8L`&&r!==`9d012a`)return _E(n);throw TypeError(`Invalid WebP`)}}]]),bE=Array.from(yE.keys()),xE=new Map([[0,`heif`],[56,`psd`],[66,`bmp`],[68,`dds`],[71,`gif`],[73,`tiff`],[77,`tiff`],[82,`webp`],[105,`icns`],[137,`png`],[255,`jpg`]]);function SE(e){let t=e[0],n=xE.get(t);return n&&yE.get(n)?.validate(e)?n:bE.find(t=>yE.get(t)?.validate(e))}let CE={disabledTypes:[]};function wE(e){let t=SE(e);if(t!==void 0){if(CE.disabledTypes.indexOf(t)>-1)throw TypeError(`disabled file type: ${t}`);let n=yE.get(t)?.calculate(e);if(n!==void 0){if(n.type=n.type??t,n.images&&n.images.length>1){let e=n.images.reduce((e,t)=>t.width*t.height>e.width*e.height?t:e,n.images[0]);n.width=e.width,n.height=e.height}return n}}throw TypeError(`unsupported file type: ${t}`)}let TE={png:`image/png`,jpg:`image/jpeg`,gif:`image/gif`,webp:`image/webp`,avif:`image/avif`};function EE(e){let t;try{t=wE(e)}catch{return null}let n=t.type===void 0?void 0:TE[t.type];return!n||!(t.width>0&&t.height>0)?null:{type:n,width:t.width,height:t.height,orientation:t.orientation}}function DE(e){return e.type===`IMAGE`||e.type===`VIDEO`?e.imageHash:void 0}function OE(e){return[...e].flatMap(e=>DE(e)??[])}function kE(e,t){return Fs(e.pluginData,t)}function AE(e,t,n,r=[],i=[]){let a=new Set([...OE(t),...i]),o=new Map(kE(e,n).map(e=>[e.image,e]));for(let e of r)o.set(e.image,e);return zs(e.pluginData,n,[...o.values()].filter(e=>a.has(e.image)))}function jE(e){return{key:e.key,rename(t,n){let r=e.decode(t),i=r?n(r.image):null;return r&&i&&i!==r.image?e.encode({...r,image:i}):null}}}jE(J.shader),jE(J.mesh);function ME(e){return kE(e,J.shader)}function NE(e){return e.flatMap(e=>e.type===`SHADER`&&e.shader?[e.shader.image]:[])}function PE(e,t,n=[],r=[]){return AE(e,t,J.shader,n,NE(r))}let FE={fill:`fills`,stroke:`strokes`},IE=[`fill`,`stroke`];function LE(e,t){return e.pluginData.filter(e=>Ns(e,t))}let RE=e=>({layer:t})=>LE(t,e),zE=({copy:e,layer:t,kept:n})=>{let r=J.okhcl;return IE.flatMap(i=>LE(n(FE[i])?e:t,r).filter(e=>r.decode(e.value)?.kind===i))},BE=({copy:e,layer:t,kept:n})=>{let r=J.iconTint,i=IE.flatMap(i=>{let a=Ps((n(FE[i])?e:t).pluginData,r)?.find(e=>Hw(e)===i);return a===void 0?[]:[a]});return i.length>0?[Is(r,i)]:[]};function VE(e,t){return({copy:n,layer:r,synced:i,kept:a})=>{let o=[{list:`fills`,images:OE(i.fills)},{list:`strokes`,images:OE(i.strokes)},...t?[{list:`effects`,images:NE(i.effects)}]:[]],s=new Map;for(let{list:t,images:i}of o){let o=LE(a(t)?n:r,e);for(let t of i){let n=o.find(n=>e.decode(n.value)?.image===t);n&&!s.has(t)&&s.set(t,n)}}return[...s.values()]}}let HE=new Map([[J.okhcl.key,zE],[J.iconTint.key,BE],[J.shader.key,VE(J.shader,!0)],[J.mesh.key,VE(J.mesh,!1)],[J.lottie.key,({copy:e,layer:t})=>{let n=J.lottie,r=LE(e,n);return r.some(e=>n.decode(e.value)?.detached)?r:LE(t,n)}]]),UE=new Set([J.listingPart.key]);function WE(e){let t;for(let n of jl){if(e.swapped&&!UE.has(n.key))continue;let r=(HE.get(n.key)??RE(n))(e);L(LE(e.copy,n),r)||(t=[...Ls(t??e.copy.pluginData,[n]),...r])}return t}function GE(e,t,n){if(t.type!==`INSTANCE`||n.type!==`INSTANCE`)return t;let r=ky(e,t),i=ky(e,n);if(!r||!i||r.id===i.id)return t;let a=(e,t)=>Object.fromEntries([...Object.entries(e).filter(([e])=>!e.startsWith(`fills/`)),...Object.entries(t).filter(([e])=>e.startsWith(`fills/`))]);return{...t,...an(i,iy),fills:i.fills,fillStyleId:i.fillStyleId,boundVariables:a(t.boundVariables,i.boundVariables),variableBindingScales:a(t.variableBindingScales,i.variableBindingScales)}}let KE=[`strokes`,`strokeWeight`,`strokeAlign`,`strokeCap`,`strokeJoin`,`strokeMiterLimit`,`dashPattern`],qE=(e,t)=>Math.abs(e-t)<=.001;function JE(e,t){if(!e||!t)return e===t;if(e.vertices.length!==t.vertices.length||e.segments.length!==t.segments.length)return!1;let n=e.vertices.every((e,n)=>{let{x:r,y:i,...a}=e,{x:o,y:s,...c}=t.vertices[n];return qE(r,o)&&qE(i,s)&&L(a,c)}),r=e.segments.every((e,n)=>{let r=t.segments[n];return e.start===r.start&&e.end===r.end&&qE(e.tangentStart.x,r.tangentStart.x)&&qE(e.tangentStart.y,r.tangentStart.y)&&qE(e.tangentEnd.x,r.tangentEnd.x)&&qE(e.tangentEnd.y,r.tangentEnd.y)});return n&&r&&L(e.regions,t.regions)}function YE(e,t,n){if(n.type!==`VECTOR`)return;let r=e.width??t.width,i=e.height??t.height,a=n.width>0?r/n.width:1,o=n.height>0?i/n.height:1,s=a!==1||o!==1,c=n.vectorNetwork?(e=>s?lv([a,0,0,0,o,0,0,0,1],e):Ya(e))(n.vectorNetwork):null;if(JE(t.vectorNetwork,c))return;let l=e=>s?$a(e,a,o):Xa(e),u=KE.every(r=>L(e[r]??t[r],n[r]));e.vectorNetwork=c,e.fillGeometry=l(n.fillGeometry),e.strokeGeometry=u?l(n.strokeGeometry):[]}function XE(e,t,n,r){let i=pw(Zi(t.owner.instanceOverrides,LC(n)));if(!zC(t,n))return i;let a=xy(e,r);return a.size===0?i:e=>i(e)||Ay(a,e)}let ZE=new Map;function QE(e,t){let{layers:n}=e.owner.instanceOverrides,r=LC(t);return n.size===0||r.length===0?ZE:Zi(e.owner.instanceOverrides,r)}function $E(e,t,{compParent:n,instParent:r,compChild:i,instChild:a},o){let s=qS(e,a,i),c=QE(t,a),l=e=>{let t=c.get(Mi(e));return typeof t==`string`&&t!==a.boundVariables[e]},u=s.size===0&&o===cw?cw:e=>s.has(e)||fw(a,e,o)&&!l(e),d=i.componentScale*r.componentScale/n.componentScale,f=zC(t,a)?GE(e,i,a):i,p=eC(f,d,a),m={};if(a.componentScale!==d&&(m.componentScale=d),L(a.componentPropertyReferences,i.componentPropertyReferences)||(m.componentPropertyReferences=structuredClone(i.componentPropertyReferences)),a.type===`INSTANCE`&&i.type!==`INSTANCE`)m.type=i.type,m.componentId=null;else if(a.type===`INSTANCE`){let n=RC(e,t.owner,LC(a),i);n!==a.componentId&&(m.componentId=n)}dw(a,p,m,o);let h=my(c,p,d,m.boundVariables&&m.variableBindingScales?{boundVariables:m.boundVariables,variableBindingScales:m.variableBindingScales}:a);h&&Object.assign(m,h);let g=fy(c,d,m.boundVariables??a.boundVariables,e=>s.has(e)),_=CC(e,m,a,p,{compParent:n,instParent:r,factor:d/i.componentScale,skip:u,recorded:g}),v=WE({copy:a,layer:i,synced:{fills:m.fills??a.fills,strokes:m.strokes??a.strokes,effects:m.effects??a.effects},kept:u,swapped:f!==i});return v&&(m.pluginData=v),Object.assign(m,JS(e,a,i)),ZS(e,m,a,p,_),YE(m,a,p),TC(e,a,m,u,p),_.placed!==p}function eD(e,t,n){let r=new Map(n.map((e,t)=>[e,t])),i=new Map(t.childIds.map((e,t)=>[e,r.get(e)??n.length+t]));t.childIds.toSorted((e,t)=>(i.get(e)??0)-(i.get(t)??0)).forEach((n,r)=>{t.childIds[r]!==n&&e.insertChildAt(n,t.id,r)})}function tD(e,t,n,r,i){let a=Di(e,t.scope,i),o=e.getNode(a);if(o?.parentId===r.id)return{copy:o,created:!1};let s=o&&Bx(e,t.owner,a);if(s){if(s.id===r.id||e.isDescendant(r.id,s.id))return;if(!Py(e,s))return e.insertChildAt(a,r.id,r.childIds.length),{copy:s,created:!1};zx(e,t.owner,[s])}let c=rw(e,t,a,r.id);return c?{copy:c,created:!1}:{copy:VC(e,t,i,n,r),created:!0}}function nD(e,t){return bi(t)?.owner===e.owner.id}function rD(e,t,n,r){if(GC(e,n,r))return!1;let i=[],a=new Set,o=!1;for(let s of e.getChildren(n.id)){let c=tD(e,t,n,r,s);if(!c)continue;let{copy:l,created:u}=c;i.push(l.id),a.add(l.id),t.matched.add(l.id),$E(e,t,{compParent:n,instParent:r,compChild:s,instChild:l},XE(e,t,l,s))&&(o=!0);let d=!zC(t,l)&&!Ny(e,l,My(s))&&(s.childIds.length>0||l.childIds.length>0);if(d)rD(e,t,s,l)&&(o=!0);else if(u){let n=WC(e,t,l,s);n&&KC(e,n.context,n.source,l)}u&&(d?(KS(e,l),Sx(e,l)):(GS(e,l),xx(e,l.id)))}for(let e of r.childIds)!a.has(e)&&nD(t,e)&&t.leftovers.add(e);return eD(e,r,i),o&&yC(e,r.id),o}function iD(e,t,n,r,i){let a=qC(t);rD(e,a,n,r),iw(e,a,i)}function aD(e,t){if(t.parentId)return e.closest(t.parentId,t=>t.type===`INSTANCE`&&BC(e,t))}function oD(e,t,n){let r=bi(n.id)?.path,{prefix:i}=Ei(t);if(!(!r||r.length<=i.length))return Dy(e,r.slice(i.length))}function sD(e,t,n){let r=aD(e,t),i=r&&IC(e,r),a=r&&oD(e,r,t),o=t.parentId?e.getNode(t.parentId):void 0,s=a?.parentId?e.getNode(a.parentId):void 0;if(!i||!a||!o||!s)return;let c=qC(i);$E(e,c,{compParent:s,instParent:o,compChild:a,instChild:t},XE(e,c,t,a)),!zC(c,t)&&!Ny(e,t,My(a))&&rD(e,c,a,t),iw(e,c,n)}let cD=[`textPathData`,`textPathBox`,`exportSettings`];function lD(e,t){return e.previousSources.get(t)??Ey(e.graph,t)}function uD(e,t){return Zi(e.context.owner.instanceOverrides,LC(t))}function dD(e,t){let n=e.namesakeOrdinals.get(t.id);if(n!==void 0)return n;let r=t.parentId?e.graph.getNode(t.parentId):void 0,i=new Map;for(let t of r?.childIds??[]){let n=e.graph.getNode(t);if(n){let r=i.get(n.name)??0;i.set(n.name,r+1),e.namesakeOrdinals.set(t,r)}}return e.namesakeOrdinals.get(t.id)??0}function fD(e,t,n,r){let i=e.linked.get(n.name)??[];return e.linked.set(n.name,i),i[r]===void 0?(i[r]=t,!0):!1}function pD(e,t){let n=e.unlinked.get(t.name);n?n.push(t):e.unlinked.set(t.name,[t])}function mD(e,t,n){let r={linked:new Map,unlinked:new Map};for(let i of t.childIds){let t=e.graph.getNode(i);if(!t||e.parked.has(i))continue;let a=lD(e,t);a?fD(r,t,a,dD(e,a))||n.push(t):pD(r,t)}return r}function hD(e,t,n){let r=e.linked.get(t),i=r?.[n];return r&&i?(r[n]=void 0,i):e.unlinked.get(t)?.shift()}function gD(e){let t=[];for(let n of e.linked.values())for(let e of n)e&&t.push(e);for(let n of e.unlinked.values())ku(t,n);return t}function _D(e){e.changed||=(e.graph.willChangeNode(e.context.owner),!0)}function vD(e,t){let{owner:n}=e.context,r=e.graph.flattenTree(t.id).map(({node:e})=>e);for(let i of Sy(n,[t,...r]))_D(e),n.instanceOverrides.layers.delete(i)}function yD(e,t){vD(e,t),e.graph.deleteNode(t.id)}function bD(e,t,n){let{owner:r,scope:i}=e.context,a=Di(e.graph,i,n),o=bi(t.id),s=bi(a);if(a===t.id||!o||!s||o.owner!==r.id)return;let c=new Map,l=n=>{let i=bi(n.id);if(i?.owner===r.id&&wi(i.path,o.path)){c.set(n.id,yi(r.id,[...s.path,...i.path.slice(o.path.length)]));let a=n===t?void 0:lD(e,n);a&&e.previousSources.set(n,a)}for(let t of e.graph.getChildren(n.id))l(t)};l(t);let{layers:u}=r.instanceOverrides;for(let[t,n]of Array.from(u)){let r=Ci(t);wi(r,o.path)&&(_D(e),u.delete(t),u.set(Si([...s.path,...r.slice(o.path.length)]),n))}e.graph.renameNodes(c)}function xD(e){return{graph:e.graph,instance:e.instance,owner:e.context.owner,willChange:()=>_D(e)}}function SD(e,t){let n=xD(e);for(let e of t)Fw(n,e);for(let n of t)yD(e,n)}function CD(e,t){return t.type===`INSTANCE`&&Cy(e.context.owner,LC(t))}function wD(e,t,n){let r=uD(e,t);if(r.size===0)return cw;let i=new Set(r.keys()),a=lw([i]);return e=>a(e)||Ay(i,e)||n!==void 0&&TD(t,n,e,i)}function TD(e,t,n,r){let i=Ni(n);if(i!==null)return(r.has(n)||Pi(r))&&!L(e.boundVariables[i],t.boundVariables[i]);if(n===`boundVariables`||!r.has(n))return!1;let a=n;return!L(e[a],t[a])}function ED(e,t,n){let r={};for(let e of cD)t[e]!==n[e]&&!L(t[e],n[e])&&Object.assign(r,{[e]:structuredClone(n[e])});Object.keys(r).length>0&&e.updateNode(t.id,r)}function DD(e,t){let n=new Set;for(let r of uD(e,t).keys()){let e=Gi(r);e!==void 0&&n.add(e)}return n}function OD(e,t,n){if(L(t.componentPropertyAssignments,n.componentPropertyAssignments))return!1;let r=DD(e,t),i={...n.componentPropertyAssignments};for(let[e,n]of Object.entries(t.componentPropertyAssignments))r.has(e)&&(i[e]=n);return L(i,t.componentPropertyAssignments)?!1:(e.graph.updateNode(t.id,{componentPropertyAssignments:i}),!0)}function kD(e,t,n,r){let i=VC(e.graph,e.context,r,t,n),a=WC(e.graph,e.context,i,r);return a&&a.source.childIds.length>0&&KC(e.graph,a.context,a.source,i),xx(e.graph,i.id),i}function AD(e,t,n){let r=[],i=new Map,a=mD(e,n,r),o=new Map,s=t.childIds.map((t,n)=>{let r=e.graph.getNode(t);if(!r)return;let s=o.get(r.name)??0;o.set(r.name,s+1);let c=hD(a,r.name,s);if(!c||c.type===r.type)return c;i.set(n,c)});return ku(r,gD(a)),{matched:s,stale:r,retyped:i}}function jD(e,t,n,r){if(t.type!==n.type||e.parked.has(t.id))return!1;let i=lD(e,t);if(!i)return t.name===n.name;let a=i.parentId?e.graph.getNode(i.parentId):void 0;return i.name===n.name&&a?.childIds[r]===i.id}function MD(e,t,n){let r=t.childIds,i=n.childIds;if(r.length!==i.length)return!1;for(let t=0;t<r.length;t++){let n=e.graph.getNode(r[t]),a=e.graph.getNode(i[t]);if(!n||!a||!jD(e,a,n,t))return!1}return!0}function ND(e,t,n){t.childIds.forEach((r,i)=>{let a=e.graph.getNode(r),o=e.graph.getNode(n.childIds[i]);a&&o&&FD(e,{compParent:t,instParent:n,compChild:a,instChild:o})})}function PD(e,t,n){if(MD(e,t,n)){ND(e,t,n);return}let{graph:r}=e,{matched:i,stale:a,retyped:o}=AD(e,t,n);SD(e,[...a,...o.values()]),t.childIds.forEach((a,o)=>{let s=r.getNode(a);if(!s||!i[o]&&e.parked.has(Di(r,e.context.scope,s)))return;let c=i[o]??kD(e,t,n,s);n.childIds[o]!==c.id&&r.insertChildAt(c.id,n.id,o),c===i[o]?FD(e,{compParent:t,instParent:n,compChild:s,instChild:c}):(GS(r,c),Vw(xD(e),c),Cx(r,c.id))})}function FD(e,t){let{compChild:n,instChild:r}=t,i=lD(e,r);bD(e,r,n),e.previousSources.delete(r);let a=CD(e,r),o=wD(e,r,i);if($E(e.graph,e.context,t,o),i!==n&&ED(e.graph,r,n),a||Ny(e.graph,r,My(n)))return;let s=r.type===`INSTANCE`&&OD(e,r,n);PD(e,n,r),s&&Ew(e.graph,r.id)}function ID(e,t,n,r){let i=IC(e,t);if(!i)return;let a={graph:e,instance:t,context:i,changed:!1,parked:r,namesakeOrdinals:new Map,previousSources:new Map};PD(a,n,t),a.changed&&e.updateNode(i.owner.id,{instanceOverrides:i.owner.instanceOverrides})}function LD(e,t){let n=new Map,r=new Set,i=[],a=(t,o)=>{let s=bi(t.id),c=o,l=o?.prefix??[],u=s&&o&&s.owner===o.from&&wi(s.path,l);if(s&&o&&u)i.push({id:t.id,path:s.path.slice(l.length),scope:o});else{let i=e.nextNodeId(r);n.set(t.id,i),t.type===`INSTANCE`&&(c={from:s?.owner??t.id,owner:i,prefix:s?.path??[]})}for(let n of e.getChildren(t.id))a(n,c)};a(t,null);let o=e=>n.get(e)??e;for(let{id:e,path:t,scope:r}of i)n.set(e,yi(r.owner,t.map(o)));return n}function RD(e,t,n){let r=bi(t.id),i=n.get(t.id);if(t.type!==`INSTANCE`||!r||!i||xi(i))return;let a=e.getNode(r.owner);return a?Lx(e,{node:t,prefix:r.path},a.instanceOverrides):void 0}function zD(e){let t={};for(let n of ay)xC(t,e,n);return t}function BD(e,t,n,r={}){let i=e.nodes.get(t);if(i?.type!==`COMPONENT`||!sw(e,t,n))return null;let a={...zD(i),name:i.name},o=e.createNode(`INSTANCE`,n,{...a,...r,componentId:t}),s=IC(e,o);return s&&KC(e,s,i,o),VD(e,i,o),xx(e,o.id),o}function VD(e,t,n){if(n.childIds.length===0)return;let r=eC(t,n.componentScale);if(r.width===n.width&&r.height===n.height)return;let i=Z_(e,n.id,X_);if(i){for(let t=0;t<=i.size;t++){let t=cv(e,n.id,r,n,i),a=[...t].some(([t,n])=>UD(e,t,n));for(let[n,r]of t)HD(e,n,r);if(!a)break}Lf(e,i)}}function HD(e,t,n){let r=e.nodes.get(t);if(!r)return;let i=rn(n,(e,t)=>r[t]===e);sn(i)||e.updateNode(t,i)}function UD(e,t,n){let r=e.nodes.get(t);if(!r||r.layoutMode===`NONE`)return!1;let{width:i=r.width,height:a=r.height}=n;return i!==r.width||a!==r.height}function WD(e,t,n,r=`deep`){let i=e.nodes.get(t),a=e.nodes.get(n);if(!i||!a||i.type!==`INSTANCE`)return;let o=IC(e,i);o&&KC(e,o,a,i,r)}function GD(e,t,n){let r=gy(e,t);if(!r||r.path.length===0)return;let i=Ii(r.owner.instanceOverrides);ea(i,r.path,`componentId`,n),e.updateNode(r.owner.id,{instanceOverrides:i})}function KD(e){return ey(e)||Ni(e)!==null}function qD(e,t){let n=gy(e,t);if(!n||n.path.length===0)return;let{owner:r}=n,i;for(let n of[t,...e.flattenTree(t.id).map(e=>e.node)]){let t=bi(n.id);if(t?.owner===r.id)for(let[a,o]of Fx(e,n)){let e=i??r.instanceOverrides;!KD(a)||$i(e,t.path,a)||(i??=Ii(r.instanceOverrides),ea(i,t.path,a,o))}}i&&e.updateNode(r.id,{instanceOverrides:i})}function JD(e,t,n){let r=ky(e,t),i=r?.parentId?e.nodes.get(r.parentId):void 0;if(i?.type===`COMPONENT_SET`&&n.parentId===i.id)return r;let a=[Ey(e,t),t.componentId?e.nodes.get(t.componentId):void 0];return a.find(e=>e?.name===t.name)??a[1]}function YD(e,t,n,{keepName:r=!1}={}){let i=e.nodes.get(t),a=e.nodes.get(n);if(!i||a?.type!==`COMPONENT`||i.type!==`INSTANCE`||i.parentId&&!sw(e,n,i.parentId))return;let o=JD(e,i,a);qD(e,i),GD(e,i,n);let s=eO(e,i,eC(a,i.componentScale,i)),c={componentId:n,...s.updates};!r&&(!o||i.name===o.name)&&(c.name=a.name),Dx(e,i,c),EC(i,c,s.kept);let l=zy(e,i);e.updateNode(t,c),ID(e,i,a,ZD(l)),Vy(e,i,l)}let XD=new Set;function ZD(e){return e.slots.length===0?XD:new Set(e.slots.flatMap(e=>e.content))}function QD(e,t){return wy(e,t)?new Set([...Fx(e,t).keys()].filter(KD)):$D}let $D=new Set;function eO(e,t,n){let r=lw([xy(e,t),QD(e,t)]),i={};dw(t,n,i,r);let a=e=>fw(t,e,r);for(let e of ay)e!==`boundVariables`&&!a(e)&&xC(i,n,e);return hw(e,i,t),{updates:i,kept:a}}let tO=new WeakMap;function nO(e,t){oO(e,t,uO(e,t))}function rO(e,t){nw(e,()=>{for(let n of t)nO(e,n)})}function iO(e,t){let n=e.nodes.get(t),r=n?.type===`INSTANCE`?n.componentId:null;!n||!r||oO(e,r,[n,...Oy(e,n).filter(e=>e.type===`INSTANCE`&&e.componentId===r)])}function aO(e,t,n,r){let i=eC(t,n.componentScale,n),{updates:a,kept:o}=eO(e,n,i);ZS(e,a,n,i),TC(e,n,a,o);let s=IC(e,n);s&&iD(e,s,t,n,r)}function oO(e,t,n){let r=e.nodes.get(t);if(r?.type!==`COMPONENT`)return;let i=tO.get(e);if(i||(i=new Set,tO.set(e,i)),!i.has(t)){i.add(t);try{NC(e,()=>{nw(e,t=>{let i=[];for(let a of n)BC(e,a)?aO(e,r,a,t):i.push(a);let a=e=>bi(e.id)?.path.length??0;for(let n of i.toSorted((e,t)=>a(e)-a(t)))e.getNode(n.id)===n&&sD(e,n,t)})})}finally{i.delete(t)}}}function sO(e,t){let n=Rx(e,t);return e.updateNode(t.id,{type:`FRAME`,componentId:null,instanceOverrides:Fi()}),n}function cO(e,t){let n=e.nodes.get(t);if(n?.type!==`INSTANCE`)return;let r=bi(n.id);if(!r)return sO(e,n),n;let i=e.nodes.get(r.owner);if(i?.type===`INSTANCE`)return cO(e,sO(e,i).get(t)??t)}function lO(e,t){let n=e.nodes.get(t);if(n?.componentId)return e.nodes.get(n.componentId)}function uO(e,t){let n=e.instanceIndex.get(t);if(!n)return[];let r=[];for(let t of n){let n=e.nodes.get(t);n&&r.push(n)}return r}function dO(e,t,n){let r=e.getNode(t),i=r&&gy(e,r);if(!i||!$i(i.owner.instanceOverrides,i.path,n))return;let a=Ii(i.owner.instanceOverrides);ta(a,i.path,n),e.updateNode(i.owner.id,{instanceOverrides:a})}function fO(e){return e===`HORIZONTAL`||e===`VERTICAL`}function pO(e,t){return t.layoutMode!==void 0&&!fO(t.layoutMode)&&!(`shrinksPastPadding`in t)&&e.shrinksPastPadding?{shrinksPastPadding:!1}:{}}let mO=new Set([...fo,...po,`vectorNetwork`,`fillGeometry`,`strokeGeometry`]),hO=new Set([`x`,`y`]);var gO=class{layers=new Map;changedInputs=0;get changedInputCount(){return this.changedInputs}record(e,t,n){let r=this.layers.get(e.id);r||(r={before:{},changed:new Set,edited:new Set},this.layers.set(e.id,r));for(let i of Object.keys(t))Object.hasOwn(r.before,i)||Object.assign(r.before,{[i]:e[i]}),Object.is(e[i],t[i])||r.changed.add(i),n&&mO.has(i)&&r.edited.add(i);this.countChangedInputs(e,t)}countChangedInputs(e,t){for(let n of Object.keys(t))!hO.has(n)&&!Object.is(e[n],t[n])&&this.changedInputs++}*updates(e){for(let[t,{before:n,changed:r,edited:i}]of this.layers){let a=e(t);if(!a)continue;let o={};for(let e of Object.keys(n))r.has(e)&&Object.is(a[e],n[e])||Object.assign(o,{[e]:a[e]});let s=Object.keys(o);s.length>0&&(yield[a,o,s.filter(e=>i.has(e))])}}};let _O=new Set([...Wv,`textDecoration`,`fills`,`width`,`height`]),vO=new Set(Wv);function yO(e,t){let n={},r=Object.keys(t).filter(n=>!L(e[n],t[n]));e.textPicture&&r.some(e=>_O.has(e))&&(n.textPicture=null);let i=r.some(e=>vO.has(e))||Gv.some(e=>r.includes(e));if(i&&!(`derivedLayout`in t)&&(n.derivedLayout=null),i&&!t.derivedTextGlyphs){let i=!!e.textPathData&&r.every(e=>e===`width`||e===`height`),a=r.includes(`textPathBox`)&&!!t.textPathBox;e.derivedTextGlyphs&&!i&&(n.derivedTextGlyphs=null),e.textPathData&&!i&&!a&&(n.textPathData=null)}return n}let bO=new Set([...fo,...po,`parentId`,`childIds`,`layoutMode`,`layoutDirection`,`layoutWrap`,`primaryAxisSizing`,`counterAxisSizing`,`itemSpacing`,`counterAxisSpacing`,`paddingTop`,`paddingRight`,`paddingBottom`,`paddingLeft`,`layoutGrow`,`layoutAlignSelf`,`layoutPositioning`,`minWidth`,`maxWidth`,`minHeight`,`maxHeight`,`visible`,`text`,`fontSize`,`lineHeight`,`letterSpacing`,`styleRuns`,`textAutoResize`]);function xO(e,t,n,r){let i=e.nodes.get(t);if(!i||(n=Object.fromEntries(Object.entries(n).filter(([,e])=>e!==void 0)),Object.keys(n).every(e=>i[e]===n[e])))return null;Object.keys(n).some(e=>bO.has(e))&&e.clearAbsPosCache();let a=n;return i.type===`TEXT`&&(a={...yO(i,n),...n}),n.vectorNetwork&&(a={...a,vectorNetwork:uv(n.vectorNetwork)}),r?.(i,a),e.positionPreviewVersion++,Object.assign(i,a),a}let SO=new Set([`source`,`sharedStyleType`]);function CO(e){for(let t of SO)if(t in e)return!0;return!1}function wO(e){return e.sharedStyleType&&e.source.id?e.source.id:null}var TO=class{nodes;nodeIdsByStyleId=new Map;indexed=null;constructor(e){this.nodes=e}styleNode(e,t){if(!e)return;let n=this.current();for(let r of this.nodeIdsByStyleId.get(e)??[]){let i=n.get(r);if(i?.sharedStyleType===t&&i.source.id===e)return i}}added(e){this.indexed&&this.add(e)}removed(e){this.indexed&&this.remove(e)}willChange(e,t){let n=CO(t);return n&&this.removed(e),n}didChange(e,t){t&&this.added(e)}invalidate(){this.indexed=null}current(){let e=this.nodes();if(this.indexed!==e){this.nodeIdsByStyleId.clear();for(let t of e.values())this.add(t);this.indexed=e}return e}add(e){let t=wO(e);if(!t)return;let n=this.nodeIdsByStyleId.get(t);n||(n=new Set,this.nodeIdsByStyleId.set(t,n)),n.add(e.id)}remove(e){let t=wO(e),n=t?this.nodeIdsByStyleId.get(t):void 0;!t||!n||(n.delete(e.id),n.size===0&&this.nodeIdsByStyleId.delete(t))}};function EO(e,t){if(t.length===0)return;let n=new Set(e.source.editedFields);for(let e of t)n.add(e);e.source.editedFields=[...n]}let DO=new Set([`FRAME`,`RECTANGLE`,`ELLIPSE`,`POLYGON`,`STAR`,`VECTOR`]);function OO(e,t,n){let r=Na(t,n);if(!(r!==null&&(r.x!==1||r.y!==1))||!DO.has(e.type)||e.childIds.length>0)return Pa(e,t,n);let i=kO(e.width*r.x),a=kO(e.height*r.y),o=Pa({...e,width:i,height:a},t,n);return o?{...o,width:i,height:a,...K_(e,e,i,a)}:null}function kO(e){return Math.round(e*1e6)/1e6}function AO(e){return e.styleRuns.some(e=>e.style.hyperlink?.type===`NODE`)}var jO=class{nodes;ids=new Set;indexed=null;constructor(e){this.nodes=e}changed(e){this.indexed&&AO(e)&&this.ids.add(e.id)}renamed(e){let t=this.current();return[...this.ids].flatMap(n=>{let r=t.get(n),i=r?.styleRuns.some(({style:{hyperlink:t}})=>t?.type===`NODE`&&e.has(t.value));return!r||!i?[]:[{node:r,changes:{styleRuns:_i(r.styleRuns,{variable:e=>e,style:e=>e,node:t=>e.get(t)??t})}}]})}current(){let e=this.nodes();if(this.indexed!==e){this.ids.clear();for(let t of e.values())AO(t)&&this.ids.add(t.id);this.indexed=e}return e}};function MO(e){return e.replace(/\s+/g,` `).trim()||`Text`}function NO(e,t){if(e.type!==`TEXT`||`name`in t||!(`text`in t)&&t.autoRename!==!0||!(t.autoRename??e.autoRename))return{};let n=MO(t.text??e.text);return n===e.name?{}:{name:n}}function PO(e,t){return e.type!==`TEXT`||!(`name`in t)||`autoRename`in t?NO(e,t):e.name===MO(e.text)?{}:{autoRename:!1}}function FO(e){for(let t of e.layers.values())for(let e of t.keys())if(Gi(e)!==void 0)return!0;return!1}function IO(e,t,n,r){let i={},a=e.componentId?n.component(e.componentId,t.componentId):null;a!==e.componentId&&(i.componentId=a);let o=Yi(e.instanceOverrides,{node:e=>n.layer(e,a),swapProperty:r,variable:n.variable,link:n.link});L(o,e.instanceOverrides)||(i.instanceOverrides=o);let s=new Map(t.componentPropertyDefinitions.map(e=>[e.id,e.defaultValue])),c=e.componentPropertyDefinitions.map(e=>e.type===`INSTANCE_SWAP`&&e.defaultValue?{...e,defaultValue:n.component(e.defaultValue,s.get(e.id)??null)}:e);L(c,e.componentPropertyDefinitions)||(i.componentPropertyDefinitions=c);let l=tn(e.componentPropertyAssignments,(e,i)=>r(i)?n.component(e,t.componentPropertyAssignments[i]??null):e);L(l,e.componentPropertyAssignments)||(i.componentPropertyAssignments=l);for(let t of[`connectorStart`,`connectorEnd`]){let r=e[t],a=r?.nodeId?n.endpoint(r.nodeId):null;r&&a&&a!==r.nodeId&&(i[t]={...r,nodeId:a})}if(n.link){let t=_i(e.styleRuns,{variable:e=>e,style:e=>e,node:n.link});L(t,e.styleRuns)||(i.styleRuns=t)}return i}function LO(e,t,n={}){let r=e=>t.get(e)??n.aliases?.get(e)??e,i={component:r,layer:r,endpoint:r,link:n.followTextLinks?r:void 0,variable:e=>e},a=[...t.values()].flatMap(t=>e.getNode(t)??[]),o=Vi(a),s=Hi(()=>e.getAllNodes());for(let t of a){let n=new Set(Bi(vw(e,t))),r=FO(t.instanceOverrides),a=IO(t,t,i,e=>o.has(e)||n.has(e)||r&&s(e));Object.keys(a).length>0&&e.updateNode(t.id,a)}}function RO(e,t){return e===t?0:e<t?-1:1}function zO(e){let t=Math.floor(e/94),n=String.fromCharCode(33+e%94);return`~`.repeat(t)+n}function BO(e,t){if(e!==null&&t!==null&&e>=t)return null;let n=e??``,r=t??``,i=0;for(;i<n.length&&i<r.length&&n[i]===r[i];)i++;let a=i<n.length?n.charCodeAt(i):32,o=t!==null&&i<t.length?t.charCodeAt(i):127;if(o-a>1)return n.slice(0,i)+String.fromCharCode(Math.floor((a+o)/2));if(i<n.length)return n.slice(0,i+1)+(BO(n.slice(i+1),null)??`O`);let s=t?.slice(i+1)??``;return!t||s===``?null:t.slice(0,i+1)+(BO(null,s)??``)}function VO(e,t,n){for(let r=BO(e,t);r!==null;r=BO(r,t)){if(r+n<t)return r+n;if(!t.startsWith(r))return null}return null}function HO(e,t,n=``){let r=BO(e,t);return r===null?(BO(e,null)??`O`)+n:n?t===null?r+n:VO(e,t,n)??r:r}function UO(e,t){return BO(e,t)!==null}function WO(e){let t=``;for(let n of e){if(!n||n<=t)return!1;t=n}return!0}function GO(e){let t=[],n=new Map;for(let r=0;r<e.length;r++){let i=e[r];if(!i)continue;let a=0,o=t.length;for(;a<o;){let n=a+o>>1;(e[t[n]]??``)<i?a=n+1:o=n}a===0&&r>0&&!UO(null,i)||(a>0&&n.set(r,t[a-1]),t[a]=r)}let r=new Set;for(let e=t.at(-1);e!==void 0;e=n.get(e))r.add(e);return r}function KO(e,t={}){if(WO(e))return e.slice();let n=[],r=null,i=[],a=(e,n,r)=>{if(t.suffix){let e=HO(n,r,t.suffix());return r===null||e<r?e:null}let i=zO(e);return(n===null||i>n)&&(r===null||i<r)?i:BO(n,r)},o=e=>{let t=[],n=r;for(let r of i){let i=a(r,n,e);if(i===null)return null;t.push(i),n=i}return t},s=GO(e);for(let t=0;t<e.length;t++){let a=e[t],c=a&&s.has(t)?o(a):null;a&&c?(i.forEach((e,t)=>n[e]=c[t]),n[t]=a,r=a,i=[]):i.push(t)}let c=o(null)??[];return i.forEach((e,t)=>n[e]=c[t]),n}function qO(e){let t=Sn(e);return t?t.list:Dn(e)?`effects`:ey(e)?e:null}function JO(e,t,n=[],r){let i=e.nodes.get(t),a=i&&gy(e,i);if(!i||!a)return;let{owner:o,path:s}=a;e.willChangeNode(o);let c=o.instanceOverrides;ea(c,s,`boundVariables`,ly(i,`boundVariables`));let l=[...Zi(c,s).keys()].map(Ni).filter(e=>e!==null);for(let e of n.length>0?n:l){let t=Mi(e);ea(c,s,t,ly(i,t));let n=r===`keep`?qO(e):null;n&&ea(c,s,n,ly(i,n))}if(e.updateNode(o.id,{instanceOverrides:c}),r===`forget`)for(let r of n){let n=qO(r);n&&dO(e,t,n)}}let YO=G(V(),es()),XO=vs(),ZO=W(),QO=H({r:YO,g:YO,b:YO,a:YO});function $O(e,t){let n=t.get(e);if(n)return n;let r=e>0?G(H({operator:Cs(pc),operands:G(z($O(e-1,t)),os(1),is(3))}),$o(e=>e.operands.length===_b(e.operator),`Wrong number of operands`)):void 0,i=bs(e=>typeof e==`number`?YO:typeof e==`boolean`?XO:typeof e==`string`?ZO:typeof e==`object`&&e&&`operator`in e&&r?r:typeof e==`object`&&e&&`aliasId`in e?vc:QO);return t.set(e,i),i}function ek(e){try{let t=Ob(e.value);return t===void 0||t===e.type}catch{return!1}}let tk=G(H({expression:xs(`FORMULA`),type:Cs([`FLOAT`,`BOOLEAN`,`STRING`,`COLOR`]),value:$O(64,new Map)}),$o(ek,`Formula operands do not fit their operators`));function nk(e){return[...e.variables.values()].filter(t=>!t.deleted&&!e.variableCollections.get(t.collectionId)?.deleted)}function rk(e){return[...e.variableCollections.values()].filter(e=>!e.deleted)}function ik(e,t){return[...e.variables.values()].filter(e=>e.collectionId===t&&e.deleted)}function ak(e,t){return[...e.variableCollections.get(t)?.variableIds??[],...ik(e,t).map(e=>e.id)]}function ok(e,t){e.willChangeVariable(t.id),e.variables.set(t.id,t);let n=e.variableCollections.get(t.collectionId);n&&n.variableIds.includes(t.id)!==!t.deleted&&(e.willChangeCollection(n.id),n.variableIds=t.deleted?n.variableIds.filter(e=>e!==t.id):[...n.variableIds,t.id])}function sk(e,t){let n=e.variables.get(t);if(!n)return;e.willChangeVariable(t),e.variables.delete(t);let r=e.variableCollections.get(n.collectionId);r&&(e.willChangeCollection(r.id),r.variableIds=r.variableIds.filter(e=>e!==t));for(let n of e.nodes.values())Object.values(n.boundVariables).includes(t)&&(e.willChangeNode(n),n.boundVariables=rn(n.boundVariables,e=>e===t),n.variableBindingScales=rn(n.variableBindingScales,(e,t)=>!(t in n.boundVariables)),e.emitter.emit(`node:updated`,n.id,{boundVariables:{...n.boundVariables},variableBindingScales:{...n.variableBindingScales}}),JO(e,n.id))}function ck(e,t){let n=e.variables.get(t);!n||n.deleted||ok(e,{...n,deleted:!0})}function lk(e,t){let n=e.variableCollections.get(t);if(!(!n||n.deleted)){for(let t of n.variableIds)ck(e,t);uk(e,{...n,deleted:!0})}}function uk(e,t){e.willChangeCollection(t.id),e.variableCollections.set(t.id,t)}function dk(e,t){return t===void 0?e===`COLOR`?{...di}:e===`FLOAT`||e===`TIMING`?0:e===`BOOLEAN`?!1:e===`EASING`?{easing:`IN_CUBIC`}:``:t}function fk(e,t,n,r,i,a){let o=e.variableCollections.get(i);if(!o)throw Error(`Collection "${i}" not found`);let s=t(),c=dk(r,a),l={};for(let e of o.modes)l[e.modeId]=structuredClone(c);let u={id:s,name:n,type:r,collectionId:i,valuesByMode:l,description:``,hiddenFromPublishing:!1};return ok(e,u),u}function pk(e,t,n){let r=t(),i=t(),a={id:r,name:n,modes:[{modeId:i,name:`Mode 1`}],defaultModeId:i,variableIds:[]};return uk(e,a),a}function mk(e,t){let n=e.variableCollections.get(t);if(n){for(let t of Array.from(n.variableIds))sk(e,t);for(let n of ik(e,t))sk(e,n.id)}e.willChangeCollection(t),e.variableCollections.delete(t)}function hk(e,t,n,r,i){let a=e.variableCollections.get(t);if(!a)return;e.willChangeCollection(t),a.modes.push({modeId:n,name:r});let o=i??a.defaultModeId;for(let r of ak(e,t)){let t=e.variables.get(r);t&&(e.willChangeVariable(r),t.valuesByMode[n]=structuredClone(t.valuesByMode[o]??Object.values(t.valuesByMode)[0]))}}function gk(e,t,n,r,i){if(!e.variableCollections.has(n))return;let a=t();return hk(e,n,a,r,i),a}function _k(e,t,n){let r=e.variableCollections.get(t);if(!(!r||r.modes.length<=1)){e.willChangeCollection(t),r.modes=r.modes.filter(e=>e.modeId!==n),r.defaultModeId===n&&(r.defaultModeId=r.modes[0].modeId);for(let r of ak(e,t)){let t=e.variables.get(r);t&&(e.willChangeVariable(r),t.valuesByMode=nn(t.valuesByMode,[n]))}}}function vk(e,t,n,r){let i=e.variableCollections.get(t);if(!i)return;let a=i.modes.find(e=>e.modeId===n);a&&(e.willChangeCollection(t),a.name=r)}function yk(e,t,n){let r=e.variableCollections.get(t);r&&r.modes.some(e=>e.modeId===n)&&(e.willChangeCollection(t),r.defaultModeId=n,r.modes=bk(xk(r)))}function bk(e){if(e.every(e=>!e.sortPosition))return e;let t=KO(e.map(e=>e.sortPosition));return e.map((e,n)=>({...e,sortPosition:t[n]}))}function xk(e){let[t,n]=Ks(e.modes,t=>t.modeId===e.defaultModeId);return[...t,...n]}function Sk(e,t){let n=e.variableCollections.get(t);return n?n.variableIds.map(t=>e.variables.get(t)).filter(e=>e!==void 0):[]}function Ck(e,t){return nk(e).filter(e=>e.type===t)}function wk(e,t,n,r){let i=e.at(t.index);if(!i)throw Error(`Index ${t.index} out of range for effects (length ${e.length})`);if(!kn(i.type).includes(t.property))throw Error(`A ${i.type} effect has no bindable ${t.property} ("${r}")`);if(n!==An(t.property))throw Error(`Cannot bind ${n} variable to effect field "${r}"`)}function Tk(e,t,n,r,i){if(r.type!==`COLOR`)throw Error(`Cannot bind ${r.type} variable to color field "${i}"`);let a=t[n.list].length;if(n.index>=a)throw Error(`Index ${n.index} out of range for ${n.list} (length ${a})`);n.list in t.boundVariables&&(e.willChangeNode(t),t.boundVariables=nn(t.boundVariables,[n.list]))}let Ek=new Set(uc);function Dk(e){return Ek.has(e)}function Ok(e,t,n){if(gn(t)){if(n.type!==`FLOAT`)throw Error(`Cannot bind ${n.type} variable to scalar field "${t}"`);return!0}if(_n.has(t)){if(!(t===`text`?vn:[`STRING`]).includes(n.type))throw Error(`Cannot bind ${n.type} variable to string field "${t}"`);return!0}if(yn.has(t)){if(!bn.some(e=>e===n.type))throw Error(`Cannot bind ${n.type} variable to boolean field "${t}"`);return!0}if(e.sharedStyleType!==`TEXT`||!Dk(t))return!1;let r=t===`fontStyle`?`STRING`:`FLOAT`;if(n.type!==r)throw Error(`Cannot bind ${n.type} variable to text style field "${t}"`);return!0}function kk(e,t,n,r){let i=e.nodes.get(t);if(!i)return;let a=e.variables.get(r);if(!a)throw Error(`Variable "${r}" not found`);let o=Sn(n);o&&Tk(e,i,o,a,n);let s=Dn(n);if(s&&wk(i.effects,s,a.type,n),!(Ok(i,n,a)||o!==null||s!==null))throw Error(`Unknown binding field "${n}"`);let c=i.boundVariables[n]!==r;e.willChangeNode(i),i.boundVariables={...i.boundVariables,[n]:r},CS(e,i,n),c&&JO(e,t,[n],`forget`),e.emitter.emit(`node:updated`,t,{boundVariables:{...i.boundVariables},variableBindingScales:{...i.variableBindingScales}}),o&&bx(e,i,n)}function Ak(e,t,n){let r=e.nodes.get(t);r&&n in r.boundVariables&&(e.willChangeNode(r),r.boundVariables=nn(r.boundVariables,[n]),r.variableBindingScales=nn(r.variableBindingScales,[n]),JO(e,t,[n],`keep`),e.emitter.emit(`node:updated`,t,{boundVariables:{...r.boundVariables},variableBindingScales:{...r.variableBindingScales}}))}function jk(e){return e.type===`INSTANCE`?e.componentId:null}function Mk(e,t){sa(e.childIds)?e.childIds=[t]:e.childIds.push(t)}var Nk=class{idGenerator;nodes=new Map;images=new Map;variables=new Map;variableCollections=new Map;rootId;figKiwiVersion=null;figSchemaDeflated=null;documentColorSpace=`srgb`;documentKind=`design`;enabledLibraries=new Map;emitter=new Kt;absPosCache=new Map;scopeDepths={preview:0,sourceMetadata:0,importedState:0,layout:0,derivedLayout:0,componentDerived:0,peerChanges:0};previewObservers=[];changeObservers=new Set;outsideWaits=new Map;outsideWrites=0;importedIdGenerator;layoutWrites=null;positionPreviewVersion=0;instanceIndex=new Map;connectorIds=new Set;sharedStyleIndex=new TO(()=>this.nodes);textLinks=new jO(()=>this.nodes);constructor(e=Gd){this.idGenerator=e;let t=va(this.idGenerator,`FRAME`,{name:`Document`,width:0,height:0});this.rootId=t.id,this.nodes.set(t.id,t),this.addPage(`Page 1`)}addPage(e){return this.createNode(`CANVAS`,this.rootId,{name:e,width:0,height:0})}getPages(e=!1){return this.getChildren(this.rootId).filter(t=>t.type===`CANVAS`&&(e||!t.internalOnly))}getAllNodes(){return this.nodes.values()}getNode(e){return this.nodes.get(e)}onNodeEvents(e){return uo(this.emitter,e)}observeNodeChanges(e){return this.changeObservers.add(e),()=>this.changeObservers.delete(e)}async waitOutsideEdit(e){let t=this.pauseOpenEdits();try{return await e}finally{t()}}runOutsideEdits(e){let t=this.pauseOpenEdits();this.outsideWrites++;try{return e()}finally{this.outsideWrites--,t()}}get isWritingOutsideEdits(){return this.outsideWrites>0}applyPeerChangesDuring(e){return this.withScope(`peerChanges`,()=>this.runOutsideEdits(e))}get isApplyingPeerChanges(){return this.scopeDepths.peerChanges>0}pauseOpenEdits(){let e=[...this.changeObservers];for(let t of e){let e=this.outsideWaits.get(t)??0;e===0&&t.pause?.(),this.outsideWaits.set(t,e+1)}return()=>{for(let t of e){let e=(this.outsideWaits.get(t)??1)-1;if(e>0){this.outsideWaits.set(t,e);continue}this.outsideWaits.delete(t),this.changeObservers.has(t)&&t.resume?.()}}}willChangeNode(e){if(e)for(let t of this.changeObservers)t.before(e)}willChangeVariable(e){for(let t of this.changeObservers)t.beforeRecord?.(`variable`,e)}willChangeCollection(e){for(let t of this.changeObservers)t.beforeRecord?.(`collection`,e)}countDescendants(e){let t=this.nodes.get(e);if(!t)return 0;let n=0,r=[...t.childIds];for(;r.length>0;){let e=r.pop();if(e===void 0)break;n++;let t=this.nodes.get(e);if(t)for(let e of t.childIds)r.push(e)}return n}addVariable(e){ok(this,e)}removeVariable(e){sk(this,e)}deleteVariable(e){ck(this,e)}addCollection(e){uk(this,e)}createVariable(e,t,n,r){return fk(this,()=>this.generateEntityId(),e,t,n,r)}createCollection(e){let t=new Set;return pk(this,()=>this.generateEntityId(t),e)}createMode(e,t,n){return gk(this,()=>this.generateEntityId(),e,t,n)}removeCollection(e){mk(this,e)}deleteCollection(e){lk(this,e)}getNodeVariableModeId(e,t){return Fb(this,e,t)}addMode(e,t,n,r){hk(this,e,t,n,r)}removeMode(e,t){_k(this,e,t)}renameMode(e,t,n){vk(this,e,t,n)}setDefaultMode(e,t){yk(this,e,t)}resolveVariable(e,t,n){return zb(this,e,t,n)}resolveColorVariable(e){return Jb(this,e)}resolveNumberVariable(e){return Yb(this,e)}resolveColorVariableForNode(e,t){return Xb(this,e,t)}resolveNumberVariableForNode(e,t){return Zb(this,e,t)}resolveVariableForNode(e,t){return Qb(this,e,t)}resolveStringVariableForNode(e,t){return $b(this,e,t)}getVariablesForCollection(e){return Sk(this,e)}getVariablesByType(e){return Ck(this,e)}getLiveVariables(){return nk(this)}getLiveCollections(){return rk(this)}bindVariable(e,t,n){kk(this,e,t,n)}unbindVariable(e,t){Ak(this,e,t)}getChildren(e){let t=this.nodes.get(e);return t?t.childIds.map(e=>this.nodes.get(e)).filter(e=>e!==void 0):[]}isContainer(e){let t=this.nodes.get(e);return t?Sa.has(t.type):!1}isDescendant(e,t){return this.closest(e,e=>e.id===t)!==void 0}isWithin(e,t){return e===t||this.isDescendant(e,t)}closest(e,t){let n=this.nodes.get(e);for(let e=0;n&&e<this.nodes.size;e++){if(t(n))return n;n=n.parentId?this.nodes.get(n.parentId):void 0}}pageOf(e){return this.closest(e,e=>e.type===`CANVAS`)?.id??null}clearAbsPosCache(){this.absPosCache.clear()}getAbsolutePosition(e){let t=this.absPosCache.get(e);if(t)return t;let n=this.getNode(e);if(!n)return{x:0,y:0};let r=Da(n,this);return this.absPosCache.set(e,r),r}getAbsoluteBounds(e){let t=this.getAbsolutePosition(e),n=this.nodes.get(e);return{x:t.x,y:t.y,width:n?.width??0,height:n?.height??0}}generateEntityId(e){let t=1/0;for(let n=0;n<t;n++){let n=(this.importedIdGenerator??this.idGenerator)();if(this.isEntityIdTaken(n)||e?.has(n)){t===1/0&&(t=this.entityIdCount()+(e?.size??0)+1);continue}return e?.add(n),n}throw Error(`The ID generator only returned IDs that are in use`)}entityIdCount(){let e=this.nodes.size+this.variables.size+this.variableCollections.size;for(let t of this.variableCollections.values())e+=t.modes.length;return e}isEntityIdTaken(e){if(this.nodes.has(e)||this.variables.has(e)||this.variableCollections.has(e))return!0;for(let t of this.variableCollections.values())for(let n of t.modes)if(n.modeId===e)return!0;return!1}reindexInstances(){this.instanceIndex=new Map;for(let e of this.nodes.values())this.indexIfInstance(e)}indexInstance(e,t){let n=this.instanceIndex.get(e);n||(n=new Set,this.instanceIndex.set(e,n)),n.add(t)}unindexInstance(e,t){this.instanceIndex.get(e)?.delete(t)}reindexInstance(e,t){let n=jk(e);n!==t&&(t&&this.unindexInstance(t,e.id),n&&this.indexInstance(n,e.id))}registerNode(e,t){return e.parentId=t,this.nodes.set(e.id,e),this.announceCreated(e),e}announceCreated(e){e.type===`CONNECTOR`&&this.connectorIds.add(e.id),this.sharedStyleIndex.added(e),this.textLinks.changed(e);for(let t of this.changeObservers)t.created(e);this.indexIfInstance(e),this.emitter.emit(`node:created`,e)}indexIfInstance(e){e.type===`INSTANCE`&&e.componentId&&this.indexInstance(e.componentId,e.id)}withBufferedEvents(e){return this.emitter.batch(e)}createNode(e,t,n={},r){if(r!==void 0&&this.nodes.has(r))throw Error(`Node id ${r} is in use`);let i=va(()=>r??this.generateEntityId(),e,n);r!==void 0&&(i.id=r),Object.assign(i,Jy(i,n),this.textName(PO(i,n),t));let a=this.nodes.get(t);return this.willChangeNode(a),a&&Mk(a,i.id),this.registerNode(i,t)}createNodeWithId(e,t,n,r={}){let i=va(()=>e,t,r);i.id=e;let a=n?this.nodes.get(n):void 0;return a&&!a.childIds.includes(e)&&(this.willChangeNode(a),Mk(a,e)),this.registerNode(i,n)}withScope(e,t){this.scopeDepths[e]++;try{return t()}finally{this.scopeDepths[e]--}}runPreviewUpdates(e,t){t&&this.previewObservers.push(t);try{this.withScope(`preview`,e)}finally{t&&this.previewObservers.pop()}}preserveSourceMetadataDuring(e){return this.withScope(`sourceMetadata`,e)}get isPreservingSourceMetadata(){return this.scopeDepths.sourceMetadata>0}applyImportedStateDuring(e,t){let n=this.importedIdGenerator;this.importedIdGenerator=t??n;try{return this.withScope(`importedState`,()=>this.preserveSourceMetadataDuring(e))}finally{this.importedIdGenerator=n}}get isApplyingImportedState(){return this.scopeDepths.importedState>0}applyDerivedLayoutDuring(e){this.withScope(`derivedLayout`,e)}applyComponentDerivedDuring(e){this.withScope(`componentDerived`,()=>this.preserveSourceMetadataDuring(e))}get isApplyingComponentDerived(){return this.scopeDepths.componentDerived>0}get isApplyingDerivedLayout(){return this.scopeDepths.derivedLayout>0}withLayoutMutations(e){let t=this.scopeDepths.layout===0;this.scopeDepths.layout++,t&&(this.layoutWrites=new gO);try{e()}finally{try{t&&this.publishLayoutUpdates()}finally{this.scopeDepths.layout--}}}publishLayoutUpdates(){let e=this.layoutWrites;if(this.layoutWrites=null,e)for(let[t,n,r]of e.updates(e=>this.nodes.get(e)))EO(t,r),this.emitter.emit(`node:updated`,t.id,n)}get isApplyingLayout(){return this.scopeDepths.layout>0}get layoutChangedInputCount(){return this.layoutWrites?.changedInputCount??0}updateNodePositionPreview(e,t,n){this.updateNodePreview(e,{x:t,y:n})}updateNodePreview(e,t){let n=this.nodes.get(e);n&&(t=this.impliedChanges(n,t));let r=xO(this,e,t,(e,t)=>{this.layoutWrites?.countChangedInputs(e,t);for(let t of this.changeObservers)t.previewed?.(e);for(let n of this.previewObservers)n(e,t)});r&&this.emitter.emit(`node:previewUpdated`,e,r)}updateNode(e,t){if(this.scopeDepths.preview>0){this.updateNodePreview(e,t);return}let n=this.nodes.get(e);n&&this.applyNodeChanges(n,this.impliedChanges(n,rn(t,pn)))}getSharedStyleNode(e,t){return this.sharedStyleIndex.styleNode(e,t)}styleIndexWillChange(e,t){return!this.isApplyingLayout&&this.sharedStyleIndex.willChange(e,t)}impliedChanges(e,t){let n=this.isApplyingLayout?t:Xl(e,t),r={...Jy(e,n),...pO(e,n),...this.textName(NO(e,n),e.parentId)};return sn(r)?n:{...n,...r}}textName(e,t){return this.isApplyingImportedState||sn(e)||t&&this.closest(t,e=>e.type===`INSTANCE`||Yl(e))?{}:e}restoreNodeProperties(e,t,n){let r=this.nodes.get(e);r&&this.applyNodeChanges(r,t,n)}applyNodeChanges(e,t,n=[]){let{id:r}=e;if(this.willChangeNode(e),n.length){t={...t};for(let e of n)Reflect.set(t,e,void 0)}Object.keys(t).some(e=>go.has(e))&&this.absPosCache.clear();let i=jk(e);this.markEdited(e,Object.keys(t)),e.type===`TEXT`&&(t={...rn(yO(e,t),(t,n)=>Object.is(e[n],t)),...t}),t.vectorNetwork&&(t={...t,vectorNetwork:uv(t.vectorNetwork)}),this.layoutWrites?.record(e,t,this.scopeDepths.sourceMetadata===0&&!this.isApplyingDerivedLayout);let a=this.styleIndexWillChange(e,t);Object.assign(e,t),this.followListBindings(e,t);for(let t of n)Reflect.deleteProperty(e,t);this.reindexInstance(e,i),this.sharedStyleIndex.didChange(e,a),t.styleRuns&&this.textLinks.changed(e),this.publishNodeUpdate(r,t)}followListBindings(e,t){t.fills&&Mn(e,`fills`,t),t.strokes&&Mn(e,`strokes`,t),t.effects&&Mn(e,`effects`,t),(t.fills||t.strokes)&&!this.isApplyingImportedState&&wx(this,e,t)}markEdited(e,t){this.scopeDepths.sourceMetadata===0&&!this.isApplyingLayout&&EO(e,t)}publishNodeUpdate(e,t){this.layoutWrites||this.emitter.emit(`node:updated`,e,t)}reparentNode(e,t){let n=this.nodes.get(e);if(!n||e===this.rootId||this.isDescendant(t,e))return;let r=n.parentId?this.nodes.get(n.parentId):void 0,i=this.nodes.get(t);if(!i||n.parentId===t)return;let a=n.parentId;this.willChangeNode(n),this.willChangeNode(r),this.willChangeNode(i),this.absPosCache.clear();let o=Ta(r,this),s=Ta(i,this);r&&(r.childIds=r.childIds.filter(t=>t!==e)),n.parentId=t,Mk(i,e);let c=an(n,fo),l={};if(Fa(o)&&Fa(s))n.x+=o[2]-s[2],n.y+=o[5]-s[5];else{let e=OO(n,R.multiply(o,ja(n)),s);e&&(Object.assign(n,an(e,fo)),l=nn(e,fo))}this.markEdited(n,fo.filter(e=>n[e]!==c[e])),sn(l)||this.updateNode(e,l),this.emitter.emit(`node:reparented`,e,a,t),Tx(this,e,a)}insertChildAt(e,t,n){let r=this.nodes.get(e),i=this.nodes.get(t);if(!r||!i||this.isDescendant(t,e))return;let a=r.parentId,o=a?this.nodes.get(a):void 0;this.willChangeNode(r),this.willChangeNode(o),this.willChangeNode(i),o&&(o.childIds=o.childIds.filter(t=>t!==e)),i.childIds=i.childIds.filter(t=>t!==e);let s=Math.min(n,i.childIds.length);i.childIds.splice(s,0,e),r.parentId=t,this.absPosCache.clear(),this.emitter.emit(`node:reordered`,e,t,s,a),a!==t&&Tx(this,e,a)}deleteNode(e){let t=this.nodes.get(e);if(!(!t||e===this.rootId)){if(this.willChangeNode(t),t.parentId){let n=this.nodes.get(t.parentId);this.willChangeNode(n),n&&(n.childIds=n.childIds.filter(t=>t!==e))}for(let e of Array.from(t.childIds))this.deleteNode(e);t.type===`INSTANCE`&&t.componentId&&this.unindexInstance(t.componentId,e),this.connectorIds.delete(e),this.sharedStyleIndex.removed(t),this.nodes.delete(e),this.emitter.emit(`node:deleted`,e,t.parentId)}}nextNodeId(e){return this.generateEntityId(e)}renameNodes(e){let t=this.planRenames(e);t&&this.emitter.batch(()=>{this.removeRenamed(t),this.moveRenamed(t),this.addRenamed(t),Aw(this,t.sources),ew(this,t.sources);for(let e of this.changeObservers)e.renamed?.(t.sources)})}planRenames(e){let t=[...e].flatMap(([e,t])=>{let n=this.nodes.get(e);return n&&e!==t?[{node:n,from:e,to:t}]:[]});if(t.length===0)return;let n=new Map(t.map(({from:e,to:t})=>[e,t])),r=new Set;for(let{from:e,to:i}of t){if(e===this.rootId)throw Error(`The document root keeps its id`);if(r.has(i))throw Error(`Node id ${i} is given twice`);if(r.add(i),this.nodes.has(i)&&!n.has(i))throw Error(`Node id ${i} is in use`)}let i=new Set(t.map(({node:e})=>e)),a=new Set,o=[];for(let{node:e}of t){let t=e.parentId?this.nodes.get(e.parentId):void 0;t&&a.add(t),e.childIds.some(e=>n.has(e))&&a.add(e);for(let t of this.getChildren(e.id))i.has(t)||o.push(t)}let s=e=>{let t=-1;return this.closest(e.id,()=>(t++,!1)),t};return{byDepth:t.map(e=>({...e,depth:s(e.node)})).toSorted((e,t)=>e.depth-t.depth),sources:n,renamedNodes:i,lists:a,movedChildren:o,followers:[...this.renamedConnectorEnds(n),...this.textLinks.renamed(n)]}}renamedConnectorEnds(e){return[...this.connectorIds].flatMap(t=>{let n=this.nodes.get(t);if(!n)return[];let r={};for(let t of[`connectorStart`,`connectorEnd`]){let i=n[t],a=i?.nodeId?e.get(i.nodeId):void 0;i&&a&&(r[t]={...i,nodeId:a})}return sn(r)?[]:[{node:n,changes:r}]})}removeRenamed({byDepth:e,movedChildren:t,followers:n}){for(let{node:t}of e)this.willChangeNode(t),this.willChangeNode(t.parentId?this.nodes.get(t.parentId):void 0);for(let e of t)this.willChangeNode(e);for(let{node:e}of n)this.willChangeNode(e);for(let{node:t,from:n}of e.toReversed())t.type===`INSTANCE`&&t.componentId&&this.unindexInstance(t.componentId,n),this.connectorIds.delete(n),this.sharedStyleIndex.removed(t),this.emitter.emit(`node:deleted`,n,t.parentId);for(let{from:t}of e)this.nodes.delete(t)}moveRenamed({byDepth:e,sources:t,lists:n,movedChildren:r,followers:i}){let a=e=>t.get(e)??e;for(let{node:t,to:n}of e)t.id=n,this.nodes.set(n,t),t.parentId=t.parentId&&a(t.parentId);for(let e of n)e.childIds=e.childIds.map(a);for(let e of r)e.parentId=e.parentId&&a(e.parentId);for(let{node:e,changes:t}of i)Object.assign(e,t);this.absPosCache.clear()}addRenamed({byDepth:e,renamedNodes:t,movedChildren:n,followers:r}){for(let{node:t}of e)this.announceCreated(t);for(let e of n)this.emitter.emit(`node:updated`,e.id,{parentId:e.parentId});for(let{node:e,changes:n}of r)t.has(e)||this.emitter.emit(`node:updated`,e.id,n)}hitTest(e,t,n){return Dd(this,e,t,n)}hitTestDeep(e,t,n,r=0,i){return Od(this,e,t,n,r,i)}hitTestSelectable(e,t,n,r,i){return Md(this,e,t,n,r,i)}hitTestOpenContainer(e,t,n){return Pd(this,e,t,n)}isOpenContainer(e,t=!0){return Nd(this,e,t)}isPointInNode(e,t,n){return Fd(this,e,t,n)}hitTestDropTarget(e,t,n,r,i){return Bd(this,e,t,n,r,i)}cloneTree(e,t,n={}){let r=this.nodes.get(e);if(!r)return null;let i=LD(this,r),a=this.cloneSubtree(r,t,n,i);return LO(this,i),Tx(this,a.id,r.parentId),a}cloneSubtree(e,t,n,r){let i=lo(e,null),a=r.get(e.id);a&&!xi(a)&&(i.source=Px(this,e)??i.source),i.source&&={...i.source,id:null,orderKey:null},i.status=null;let o=RD(this,e,r);o&&(i.instanceOverrides=o);let s=this.createNode(e.type,t,{...i,...n},r.get(e.id));lx(e,s),e.status&&EO(s,[`status`]);for(let t of this.getChildren(e.id))this.cloneSubtree(t,s.id,{},r);return s}createInstance(e,t,n={}){return BD(this,e,t,n)}populateInstanceChildren(e,t,n=`deep`){WD(this,e,t,n)}swapInstanceComponent(e,t,n){YD(this,e,t,n)}syncInstances(e){nO(this,e)}syncInstancesTogether(e){rO(this,e)}syncInstance(e){iO(this,e)}detachInstance(e){return cO(this,e)}getMainComponent(e){return lO(this,e)}getInstances(e){return uO(this,e)}flattenTree(e,t=0){let n=e??this.rootId,r=this.nodes.get(n);if(!r)return[];let i=[],a=[{node:r,depth:t,index:0}],o=new Set([r]);for(;a.length>0;){let e=a.at(-1);if(!e)break;if(e.index>=e.node.childIds.length){a.pop();continue}let t=this.nodes.get(e.node.childIds[e.index++]);if(!t)continue;let n=t.childIds.length>0;n&&o.has(t)||(i.push({node:t,depth:e.depth}),n&&(o.add(t),a.push({node:t,depth:e.depth+1,index:0})))}return i}};function Pk(e){return{rootId:e.rootId,nodes:[...e.nodes],images:[...e.images],variables:[...e.variables],variableCollections:[...e.variableCollections],instanceIndex:[...e.instanceIndex].map(([e,t])=>[e,[...t]]),figKiwiVersion:e.figKiwiVersion,figSchemaDeflated:e.figSchemaDeflated,documentColorSpace:e.documentColorSpace,documentKind:e.documentKind,enabledLibraries:[...e.enabledLibraries]}}function Fk(e,t){e.preserveSourceMetadataDuring(()=>{for(let n of t.nodes){let t=e.getNode(n.id);if(!t){e.createNodeWithId(n.id,n.type,n.parentId,n);continue}let r=Object.keys(t).filter(e=>!(e in n));e.restoreNodeProperties(n.id,n,r)}for(let n of t.removed){let t=e.getNode(n);if(!t)continue;let r=t.childIds.filter(t=>e.getNode(t)?.parentId===n);r.length!==t.childIds.length&&e.restoreNodeProperties(n,{childIds:r},[])}for(let n of t.removed)e.deleteNode(n);for(let[n,r]of t.variables)e.willChangeVariable(n),r?e.variables.set(n,r):e.variables.delete(n);for(let[n,r]of t.collections)e.willChangeCollection(n),r?e.variableCollections.set(n,r):e.variableCollections.delete(n);t.settings&&(e.documentColorSpace=t.settings.colorSpace,e.documentKind=t.settings.kind,e.enabledLibraries=new Map(t.settings.libraries))})}let Ik={sessionID:4294967295,localID:4294967295};function Lk(e){return e.sessionID===Ik.sessionID&&e.localID===Ik.localID}function Q(e){return`${e.sessionID}:${e.localID}`}function Rk(e){let t=e.match(/^(?:VariableID:|VariableCollectionId:)?(\d+):(\d+)$/);if(t)return{sessionID:Number.parseInt(t[1],10),localID:Number.parseInt(t[2],10)};let[n,r]=e.split(`:`);return{sessionID:Number.parseInt(n,10),localID:Number.parseInt(r,10)}}let zk={duration:2,autoplay:!0,loop:!0,muted:!1};function Bk(){return{easing:`CUSTOM_CUBIC`,bezier:{x1:.5,y1:0,x2:.5,y2:1}}}Object.freeze({listType:`NONE`,indentation:0});let Vk=[`listSpacing`,`paragraphSpacing`,`paragraphIndent`];function Hk(e){return Vk.some(t=>e[t]!==void 0)}function Uk(e,t,n){let{[t]:r,...i}=e;return n===void 0?i:{...i,[t]:n}}function Wk(e,t){let n=e.slice(0,t).map(e=>({...e}));for(;n.length>0;){let e=n[n.length-1];if(e.listType!==`NONE`||e.indentation!==0||Hk(e))break;n.pop()}return n}function Gk(e,t){return e.listType===`NONE`?{...e,indentation:Math.max(0,Math.min(5,Math.round(t)))}:{...e,indentation:Kk(t)}}function Kk(e){return Math.max(1,Math.min(5,Math.round(e)))}function qk(e,t){let n=Oy(e,t),r=[t,...n].find(e=>e.type===`INSTANCE`),i=r?.componentId?e.getNode(r.componentId):void 0;return i&&!n.includes(i)?[...n,i]:n}function Jk(e,t){e.preserveSourceMetadataDuring(()=>{for(let n of t.nodes.values()){let t=xy(e,n),r={};for(let i of qk(e,n).toReversed())for(let e of ty)!i.source.editedFields.includes(e)||t.has(e)||Object.assign(r,{[e]:structuredClone(i[e])});Object.keys(r).length&&e.updateNode(n.id,r)}})}function Yk(e){let t=Math.fround(e);for(let e=1;e<10;e++){let n=Number(t.toPrecision(e));if(Math.fround(n)===t)return n}return e}function Xk(e){return e===`commandsBlob`||e===`vectorNetworkBlob`||e===`dataBlob`}function Zk(e,t){return Qk(e,t)}function Qk(e,t){return e instanceof Uint8Array?e:Array.isArray(e)?e.map(e=>Qk(e,t)):!e||typeof e!=`object`?e:Object.fromEntries(Object.entries(e).map(([e,n])=>[e,Xk(e)&&typeof n==`number`?t(n):Qk(n,t)]))}function $k(e){if(!e||typeof e!=`object`)return!1;let t=e;return Number.isFinite(t.sessionID)&&Number.isFinite(t.localID)}function eA(e,t){return e?`fig-guide:${e.sessionID}:${e.localID}`:`guide:${t}`}function tA(e){if(!Array.isArray(e))return[];let t=[];for(let[n,r]of e.entries()){if(!r||typeof r!=`object`)continue;let e=r;if(typeof e.offset!=`number`||!Number.isFinite(e.offset))continue;let i=$k(e.guid)?e.guid:void 0;e.axis===`X`?t.push({id:eA(i,n),axis:`x`,position:e.offset,...i?{figGuid:i}:{}}):e.axis===`Y`&&t.push({id:eA(i,n),axis:`y`,position:e.offset,...i?{figGuid:i}:{}})}return t}Object.freeze({r:1,g:0,b:0,a:.1});function nA(e){return e.type!==void 0||e.alignment!==void 0}let rA=new Set(`SQUARE.ELLIPSE.DIAMOND.TRIANGLE_UP.TRIANGLE_DOWN.ROUNDED_RECTANGLE.PARALLELOGRAM_RIGHT.PARALLELOGRAM_LEFT.ENG_DATABASE.ENG_QUEUE.ENG_FILE.ENG_FOLDER.TRAPEZOID.PREDEFINED_PROCESS.SHIELD.DOCUMENT_SINGLE.DOCUMENT_MULTIPLE.MANUAL_INPUT.HEXAGON.CHEVRON.PENTAGON.OCTAGON.STAR.PLUS.ARROW_LEFT.ARROW_RIGHT.SUMMING_JUNCTION.OR.SPEECH_BUBBLE.INTERNAL_STORAGE`.split(`.`));function iA(e){return typeof e==`string`&&rA.has(e)}function aA(e){let t={};for(let n of e.split(`,`).map(e=>e.trim())){let e=n.indexOf(`=`);e!==-1&&(t[n.slice(0,e).trim()]=n.slice(e+1).trim())}return t}function oA(e,t){let n=e.baselines??[];if(e.logicalIndexToCharacterOffsetMap?.length!==t.length+1||n.length!==1)return!1;let r=n[0].position.y;return(e.glyphs??[]).every(e=>(e.rotation??0)===0&&e.position.y===r)}function sA(e){if(!e.emojiCodePoints?.length)return{};let t={emojiCodePoints:[...e.emojiCodePoints]};return e.emojiImageSet===`NOTO`&&(t.emojiImageSet=`NOTO`),t}function cA(e,t,n){if(!e||oA(e,n))return[];let r=[],i=e.truncationStartIndex??-1,a=e.glyphs??[];for(let e of i>=0?a.slice(0,i):a){let n=e.commandsBlob===void 0?void 0:t[e.commandsBlob];if(!n)return[];let i=e.advance*e.fontSize;r.push({commandsBlob:n,x:e.position.x,y:e.position.y,fontSize:e.fontSize,firstCharacter:e.firstCharacter,rotation:e.rotation,advance:Number.isFinite(i)?i:void 0,...sA(e)})}return r}let lA=new Int32Array(1),uA=new Float32Array(lA.buffer),dA=new TextDecoder;var fA=class{_data;_index;length;constructor(e){if(e&&!(e instanceof Uint8Array))throw Error(`Must initialize a ByteBuffer with a Uint8Array`);this._data=e||new Uint8Array(256),this._index=0,this.length=e?e.length:0}get offset(){return this._index}set offset(e){this._index=e}get bytes(){return this._data}toUint8Array(){return this._data.subarray(0,this.length)}readByte(){return this._data[this._index++]}readByteArray(){let e=this.readVarUint(),t=this._index;return this._index=t+e,this._data.slice(t,t+e)}skipByteArray(){let e=this.readVarUint();this._index+=e}readVarFloat(){let e=this._index,t=this._data,n=t[e];if(n===0)return this._index=e+1,0;let r=n|t[e+1]<<8|t[e+2]<<16|t[e+3]<<24;return this._index=e+4,r=r<<23|r>>>9,lA[0]=r,uA[0]}readVarUint(){let e=this._data,t=this._index,n=e[t++],r=n&127;return n<128||(n=e[t++],r|=(n&127)<<7,n<128)||(n=e[t++],r|=(n&127)<<14,n<128)||(n=e[t++],r|=(n&127)<<21,n<128)?(this._index=t,r):(n=e[t++],r|=(n&127)<<28,this._index=t,r>>>0)}readVarInt(){let e=this.readVarUint()|0;return e&1?~(e>>>1):e>>>1}readVarUint64(){let e=BigInt(0),t=BigInt(0),n=BigInt(7),r=this.readByte();for(;r&128&&t<56;)e|=BigInt(r&127)<<t,t+=n,r=this.readByte();return e|=BigInt(r)<<t,e}readVarInt64(){let e=this.readVarUint64(),t=BigInt(1),n=e&t;return e>>=t,n?~e:e}readString(){let e=this._index,t=this.findStringTerminator(e);return this._index=t+1,dA.decode(this._data.subarray(e,t))}skipString(){this._index=this.findStringTerminator(this._index)+1}findStringTerminator(e){let t=this._data,n=e;for(;n<t.length&&t[n]!==0;)n++;if(n>=t.length)throw Error(`Unterminated string in Kiwi message`);return n}_growBy(e){if(this.length+e>this._data.length){let t=new Uint8Array(this.length+e<<1);t.set(this._data),this._data=t}this.length+=e}writeByte(e){let t=this.length;this._growBy(1),this._data[t]=e}writeByteArray(e){if(!(e instanceof Uint8Array)&&!Array.isArray(e))throw TypeError(`Expected byte array`);this.writeVarUint(e.length);let t=this.length;this._growBy(e.length),this._data.set(e,t)}writeVarFloat(e){let t=this.length;uA[0]=e;let n=lA[0];if(n=n>>>23|n<<9,!(n&255)){this.writeByte(0);return}this._growBy(4);let r=this._data;r[t]=n,r[t+1]=n>>8,r[t+2]=n>>16,r[t+3]=n>>24}writeVarUint(e){if(e<0||e>4294967295)throw Error(`Outside uint range: `+e);do{let t=e&127;e>>>=7,this.writeByte(e?t|128:t)}while(e)}writeVarInt(e){if(e<-2147483648||e>2147483647)throw Error(`Outside int range: `+e);this.writeVarUint((e<<1^e>>31)>>>0)}writeVarUint64(e){if(typeof e==`string`)e=BigInt(e);else if(typeof e!=`bigint`)throw Error(`Expected bigint but got ${typeof e}: ${String(e)}`);if(e<0||e>BigInt(`0xFFFFFFFFFFFFFFFF`))throw Error(`Outside uint64 range: `+e);let t=BigInt(127),n=BigInt(7);for(let r=0;e>t&&r<8;r++)this.writeByte(Number(e&t)|128),e>>=n;this.writeByte(Number(e))}writeVarInt64(e){if(typeof e==`string`)e=BigInt(e);else if(typeof e!=`bigint`)throw Error(`Expected bigint but got ${typeof e}: ${String(e)}`);if(e<-BigInt(`0x8000000000000000`)||e>BigInt(`0x7FFFFFFFFFFFFFFF`))throw Error(`Outside int64 range: `+e);let t=BigInt(1);this.writeVarUint64(e<0?~(e<<t):e<<t)}writeString(e){let t;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);if(n+1===e.length||r<55296||r>=56320)t=r;else{let i=e.charCodeAt(++n);t=(r<<10)+i+-56613888}if(t===0)throw Error(`Cannot encode a string containing the null character`);t<128?this.writeByte(t):(t<2048?this.writeByte(t>>6&31|192):(t<65536?this.writeByte(t>>12&15|224):(this.writeByte(t>>18&7|240),this.writeByte(t>>12&63|128)),this.writeByte(t>>6&63|128)),this.writeByte(t&63|128))}this.writeByte(0)}};function pA(e){return JSON.stringify(e)}function mA(e,t,n){var r=Error(e);throw r.line=t,r.column=n,r}let $={BOOL:0,BYTE:1,INT:2,UINT:3,FLOAT:4,STRING:5,INT64:6,UINT64:7,ENUM:8,STRUCT:9,MESSAGE:10},hA=new Map([[`bool`,$.BOOL],[`byte`,$.BYTE],[`int`,$.INT],[`uint`,$.UINT],[`float`,$.FLOAT],[`string`,$.STRING],[`int64`,$.INT64],[`uint64`,$.UINT64]]),gA={ENUM:$.ENUM,STRUCT:$.STRUCT,MESSAGE:$.MESSAGE},_A=Symbol(`header bytes`),vA=Symbol(`header start`),yA=Symbol(`header whole decoder`);function bA(e){let t=Reflect.get(e,_A),n=Reflect.get(e,vA),r=Reflect.get(e,yA);if(!(t instanceof Uint8Array)||typeof n!=`number`||typeof r!=`function`)return;let i=new fA(t);return i.offset=n,r(i)}function xA(e,t,n){Reflect.defineProperty(e,t,{value:n,enumerable:!1})}function SA(){throw Error(`Attempted to parse invalid message`)}function CA(e,t){let n=new Map;for(let t of e.definitions)n.set(t.name,t);let r=new Map,i=e.definitions.map(e=>{let n=[],i=[],a=[],o=new Map,s=new Map;if(e.kind===`ENUM`)for(let t of e.fields)a[t.value]=t.name,o.set(t.name,t.value);let c=t?.[e.name],l={name:e.name,kind:e.kind,fields:n,byId:i,positions:s,names:a,values:o,header:e.kind===`MESSAGE`&&c!==void 0};return r.set(e.name,l),l});return e.definitions.forEach((e,a)=>{if(e.kind===`ENUM`)return;let o=i[a],s=o.fields,c=o.byId,l=o.positions,u=t?.[e.name];for(let t of e.fields){let e=wA(t,u,n,r);l.set(t.name,s.length),s.push(e),c[t.value]=e}}),i}function wA(e,t,n,r){let i=e.type;i===null&&mA(`Invalid type null for field `+pA(e.name),e.line,e.column);let a=hA.get(i),o=a===void 0?n.get(i):void 0;return a===void 0&&!o&&mA(`Invalid type `+pA(i)+` for field `+pA(e.name),e.line,e.column),{name:e.name,id:e.value,isArray:e.isArray,isDeprecated:e.isDeprecated,type:a??gA[o.kind],definition:o?r.get(o.name)??null:null,kept:t===void 0||t.includes(e.name)}}function TA(e,t,n){let r=n?.preserveUnknownEnums,i=CA(e,t),a=new Map(i.map(e=>[e.name,e])),o=0,s=new WeakMap,c=e=>{let t=a.get(e);return t||mA(`Invalid type `+pA(e),0,0),t},l=(e,t)=>{switch(e.type){case $.BOOL:return!!t.readByte();case $.BYTE:return t.readByte();case $.INT:return t.readVarInt();case $.UINT:return t.readVarUint();case $.FLOAT:return t.readVarFloat();case $.STRING:return t.readString();case $.INT64:return t.readVarInt64();case $.UINT64:return t.readVarUint64();case $.ENUM:{let n=t.readVarUint();return e.definition.names[n]??(r?n:void 0)}default:return _(e.definition,t)}},u=new Map,d=e=>{let t=e.definition;if(t?.kind!==`STRUCT`)return!1;let n=u.get(t);if(n!==void 0)return n;let r=t.fields.every(e=>!e.isArray&&d(e));return u.set(t,r),r},f=(e,t)=>{let n=t.readVarUint();return(n>t.length-t.offset||n>0&&d(e))&&SA(),n},p=(e,t)=>{if(!e.isArray)return l(e,t);if(e.type===$.BYTE)return t.readByteArray();let n=f(e,t);return Array.from({length:n},()=>l(e,t))},m=(e,t)=>{switch(e.type){case $.BOOL:case $.BYTE:t.readByte();return;case $.INT:case $.UINT:case $.ENUM:t.readVarUint();return;case $.FLOAT:t.readVarFloat();return;case $.STRING:t.skipString();return;case $.INT64:case $.UINT64:t.readVarUint64();return;case $.STRUCT:for(let n of e.definition.fields)h(n,t);return;default:{let n=e.definition.byId;for(let e=t.readVarUint();e!==0;e=t.readVarUint())h(n[e]??SA(),t)}}},h=(e,t)=>{if(!e.isArray){m(e,t);return}if(e.type===$.BYTE){t.skipByteArray();return}for(let n=f(e,t);n>0;n--)m(e,t)},g=(e,t,n)=>{e.isDeprecated?h(e,t):n[e.name]=p(e,t)},_=(e,t)=>{let n={};if(e.kind===`STRUCT`){for(let r of e.fields)g(r,t,n);return n}let r=e.header&&o===0;r&&(xA(n,_A,t.bytes),xA(n,vA,t.offset),xA(n,yA,v(e)));let i=e.byId;for(let e=t.readVarUint();e!==0;e=t.readVarUint()){let a=i[e]??SA();r&&!a.kept?h(a,t):g(a,t,n)}return n},v=e=>{let t=s.get(e);return t||(t=t=>{o++;try{return _(e,t)}finally{o--}},s.set(e,t)),t},y=(e,t,n)=>{switch(e.type){case $.BOOL:case $.BYTE:n.writeByte(t);return;case $.INT:n.writeVarInt(t);return;case $.UINT:n.writeVarUint(t);return;case $.FLOAT:n.writeVarFloat(t);return;case $.STRING:n.writeString(t);return;case $.INT64:n.writeVarInt64(t);return;case $.UINT64:n.writeVarUint64(t);return;case $.ENUM:{let i=e.definition,a=r&&typeof t==`number`&&Object.is(t,t>>>0)?t:i.values.get(t);if(a===void 0)throw Error(`Invalid value `+JSON.stringify(t)+` for enum `+pA(i.name));n.writeVarUint(a);return}default:ee(e.definition,t,n)}},b=(e,t,n)=>{if(!e.isArray){y(e,t,n);return}if(e.type===$.BYTE){n.writeByteArray(t);return}let r=t;r.length>0&&d(e)&&SA(),n.writeVarUint(r.length);for(let t of r)y(e,t,n)},x=(e,t)=>{let n=Object.getPrototypeOf(t);if(n!==Object.prototype&&n!==null)return e.fields;let r=[];for(let n of Object.getOwnPropertyNames(t)){let t=e.positions.get(n);t!==void 0&&r.push(t)}return r.sort((e,t)=>e-t).map(t=>e.fields[t])},S=(e,t,n)=>{for(let r of x(e,t)){if(r.isDeprecated)continue;let e=t[r.name];e!=null&&(n.writeVarUint(r.id),b(r,e,n))}n.writeVarUint(0)},ee=(e,t,n)=>{if(e.kind===`MESSAGE`){S(e,t,n);return}for(let r of e.fields){if(r.isDeprecated)continue;let e=t[r.name];if(e==null)throw Error(`Missing required field `+pA(r.name));b(r,e,n)}};return{definitions:i,definition:c,read:p,skip:h,write:b,decode:_,encode:ee}}function EA(e,t){let n=TA(e,t),r={ByteBuffer:fA,schema:n};for(let e of n.definitions){if(e.kind===`ENUM`){let t={};for(let[n,r]of e.values)t[n]=r,t[r]=n;r[e.name]=t;continue}r[`decode`+e.name]=t=>n.decode(e,t instanceof r.ByteBuffer?t:new r.ByteBuffer(t)),r[`encode`+e.name]=(t,i)=>{let a=i??new r.ByteBuffer;return n.encode(e,t,a),i?void 0:a.toUint8Array()}}return r}let DA=[`bool`,`byte`,`int`,`uint`,`float`,`string`,`int64`,`uint64`];function OA(e){let t=new Map;for(let n of e.definitions){let{name:e,line:r,column:i}=n;(DA.includes(e)||t.has(e))&&mA(`The type `+pA(e)+` is defined twice`,r,i),(e===`ByteBuffer`||e===`package`||e===`__proto__`)&&mA(`The type name `+pA(e)+` is reserved`,r,i),t.set(e,n)}for(let e of t.values())kA(e,t);let n=new Set,r=new Set;function i(e){if(!(e?.kind!==`STRUCT`||r.has(e))){n.has(e)&&mA(`Recursive nesting of `+pA(e.name)+` is not allowed`,e.line,e.column),n.add(e);for(let n of e.fields)!n.isArray&&n.type!==null&&i(t.get(n.type));n.delete(e),r.add(e)}}for(let e of t.values())i(e)}function kA(e,t){let n=new Set,r=new Set;for(let{name:i,type:a,value:o,line:s,column:c}of e.fields)i===`__proto__`&&mA(`Reserved field name `+pA(i),s,c),n.has(i)&&mA(`The field `+pA(i)+` is defined twice in `+pA(e.name),s,c),n.add(i),e.kind!==`ENUM`&&(a===null||!DA.includes(a)&&!t.has(a))&&mA(`Invalid type for field `+pA(i),s,c),e.kind===`MESSAGE`&&(o<=0&&mA(`The id for field `+pA(i)+` must be positive`,s,c),r.has(o)&&mA(`The id for field `+pA(i)+` is used twice`,s,c),r.add(o))}let AA=[`ENUM`,`STRUCT`,`MESSAGE`];function jA(e){let t=e instanceof fA?e:new fA(e),n=t.readVarUint(),r=[];for(let e=0;e<n;e++){let e=t.readString(),n=t.readByte();if(!Object.hasOwn(AA,n))throw Error(`Invalid Kiwi definition kind`);let i=t.readVarUint(),a=[];for(let e=0;e<i;e++){let e=t.readString(),r=t.readVarInt(),i=!!(t.readByte()&1),o=t.readVarUint();a.push({name:e,line:0,column:0,type:AA[n]===`ENUM`?null:r,isArray:i,isDeprecated:!1,value:o})}r.push({name:e,line:0,column:0,kind:AA[n],fields:a})}for(let e=0;e<n;e++){let t=r[e].fields;for(let e=0;e<t.length;e++){let n=t[e],i=n.type;if(i!==null&&i<0){if(~i>=DA.length)throw Error(`Invalid type `+i);n.type=DA[~i]}else{if(i!==null&&i>=r.length)throw Error(`Invalid type `+i);n.type=i===null?null:r[i].name}}}let i={package:null,definitions:r};return OA(i),i}function MA(e){let t=new fA,n=e.definitions,r={};t.writeVarUint(n.length);for(let e=0;e<n.length;e++)r[n[e].name]=e;for(let e=0;e<n.length;e++){let i=n[e];t.writeString(i.name),t.writeByte(AA.indexOf(i.kind)),t.writeVarUint(i.fields.length);for(let e=0;e<i.fields.length;e++){let n=i.fields[e],a=n.type===null?-1:DA.indexOf(n.type);t.writeString(n.name),t.writeVarInt(a===-1?r[n.type]:~a),t.writeByte(+!!n.isArray),t.writeVarUint(n.value)}}return t.toUint8Array()}let NA=/((?:-|\b)\d+\b|[=;{}]|\[\]|\[deprecated\]|\b[A-Za-z_][A-Za-z0-9_]*\b|\/\/.*|\s+)/g,PA=/^[A-Za-z_][A-Za-z0-9_]*$/,FA=/^\/\/.*|\s+$/,IA=/^=$/,LA=/^$/,RA=/^;$/,zA=/^-?\d+$/,BA=/^\{$/,VA=/^\}$/,HA=/^\[\]$/,UA=/^enum$/,WA=/^struct$/,GA=/^message$/,KA=/^package$/,qA=/^\[deprecated\]$/;function JA(e){let t=e.split(NA),n=[],r=0,i=0;for(let e=0;e<t.length;e++){let a=t[e];e&1?FA.test(a)||n.push({text:a,line:i+1,column:r+1}):a!==``&&mA(`Syntax error `+pA(a),i+1,r+1);let o=a.split(`
`);o.length>1&&(r=0),i+=o.length-1,r+=o[o.length-1].length}return n.push({text:``,line:i,column:r}),n}function YA(e){function t(){return e[s]}function n(e){return e.test(t().text)?(s++,!0):!1}function r(e,r){if(!n(e)){let e=t();mA(`Expected `+r+` but found `+pA(e.text),e.line,e.column)}}function i(){let e=t();mA(`Unexpected token `+pA(e.text),e.line,e.column)}let a=[],o=null,s=0;for(n(KA)&&(o=t().text,r(PA,`identifier`),r(RA,`";"`));s<e.length&&!n(LA);){let e=[],o;n(UA)?o=`ENUM`:n(WA)?o=`STRUCT`:n(GA)?o=`MESSAGE`:i();let s=t();for(r(PA,`identifier`),r(BA,`"{"`);!n(VA);){let i=null,a=!1,s=!1;o!==`ENUM`&&(i=t().text,r(PA,`identifier`),a=n(HA));let c=t();r(PA,`identifier`);let l=null;o!==`STRUCT`&&(r(IA,`"="`),l=t(),r(zA,`integer`),(l.text|0)+``!==l.text&&mA(`Invalid integer `+pA(l.text),l.line,l.column));let u=t();n(qA)&&(o!==`MESSAGE`&&mA(`Cannot deprecate this field`,u.line,u.column),s=!0),r(RA,`";"`),e.push({name:c.text,line:c.line,column:c.column,type:i,isArray:a,isDeprecated:s,value:l===null?e.length+1:l.text|0})}a.push({name:s.text,line:s.line,column:s.column,kind:o,fields:e})}return{package:o,definitions:a}}function XA(e){let t=YA(JA(e));return OA(t),t}function ZA(e,t){let n=e.definitions.map(e=>({...e,fields:[...e.fields]})),r=new Map(n.map(e=>[e.name,e])),i=!1;for(let e of t.definitions){let t=r.get(e.name);if(!t){n.push(structuredClone(e)),i=!0;continue}if(t.kind!==e.kind||t.kind===`STRUCT`)continue;let a=new Set(t.fields.map(e=>e.name)),o=new Set(t.fields.map(e=>e.value));for(let n of e.fields)a.has(n.name)||o.has(n.value)||(t.fields.push({...n}),o.add(n.value),i=!0)}return i?{...e,definitions:n}:null}var QA=XA(`enum MessageType {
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
`);function $A(e,t){let n=e.readVarUint();return t?.kind===`ENUM`?t.names[n]??null:null}function ej(e,t,n){let r=null,i=null,a=null,o=null,s=null,c=null,l=null,u=null,d=!1;for(let f=e.readVarUint();f!==0;f=e.readVarUint()){let p=n.byId[f];if(!p)throw Error(`Invalid field ${f} in Kiwi NodeChange`);switch(p.name){case`guid`:r=e.readVarUint(),i=e.readVarUint();break;case`parentIndex`:a=e.readVarUint(),o=e.readVarUint(),s=e.offset,e.skipString();break;case`phase`:c=$A(e,p.definition);break;case`type`:l=$A(e,p.definition);break;case`name`:l===`DOCUMENT`||l===`CANVAS`?u=e.readString():e.skipString();break;case`internalOnly`:d=!!e.readByte();break;default:t.skip(p,e)}}if(l!==`DOCUMENT`&&l!==`CANVAS`||r===null||i===null)return null;let f=null;if(s!==null){let t=e.offset;e.offset=s,f=e.readString(),e.offset=t}let p=a===null||o===null?null:`${a}:${o}`;return{sourceId:`${r}:${i}`,parentId:p,position:f,phase:c,type:l,name:u??`Page`,internalOnly:d}}function tj(e,t){let n=e.definition(`Message`),r=e.definition(`NodeChange`);if(n.kind!==`MESSAGE`||r.kind!==`MESSAGE`)return[];let i=new fA(t),a=[];for(let t=i.readVarUint();t!==0;t=i.readVarUint()){let o=n.byId[t];if(!o)throw Error(`Invalid field ${t} in Kiwi Message`);if(o.name!==`nodeChanges`||!o.isArray){e.skip(o,i);continue}for(let t=i.readVarUint();t>0;t--){let t=ej(i,e,r);t&&a.push(t)}break}let o=a.find(e=>e.type===`DOCUMENT`&&e.phase!==`REMOVED`)?.sourceId;return a.filter(e=>e.type===`CANVAS`&&e.phase!==`REMOVED`&&(!o||e.parentId===o)).sort((e,t)=>{let n=e.position??``,r=t.position??``;return n<r?-1:+(n>r)}).map(({sourceId:e,name:t,position:n,internalOnly:r})=>({sourceId:e,name:t,position:n,internalOnly:r}))}new Set((QA.definitions.find(e=>e.name===`OpenTypeFeature`)?.fields??[]).map(e=>e.name));let nj={fontVariantCommonLigatures:!0,fontVariantContextualLigatures:!0,fontVariantDiscretionaryLigatures:!1,fontVariantHistoricalLigatures:!1,fontVariantOrdinal:!1,fontVariantSlashedZero:!1,fontVariantNumericFigure:`NORMAL`,fontVariantNumericSpacing:`NORMAL`,fontVariantNumericFraction:`NORMAL`,fontVariantCaps:`NORMAL`,fontVariantPosition:`NORMAL`,toggledOnOTFeatures:[],toggledOffOTFeatures:[]},rj=Object.keys(nj),ij=[[`fontVariantCommonLigatures`,`LIGA`],[`fontVariantContextualLigatures`,`CALT`],[`fontVariantDiscretionaryLigatures`,`DLIG`],[`fontVariantHistoricalLigatures`,`HLIG`],[`fontVariantOrdinal`,`ORDN`],[`fontVariantSlashedZero`,`ZERO`]],aj=[[`fontVariantNumericFigure`,{LINING:`LNUM`,OLDSTYLE:`ONUM`}],[`fontVariantNumericSpacing`,{PROPORTIONAL:`PNUM`,TABULAR:`TNUM`}],[`fontVariantNumericFraction`,{DIAGONAL:`FRAC`,STACKED:`AFRC`}],[`fontVariantCaps`,{SMALL:`SMCP`,PETITE:`PCAP`,ALL_SMALL:[`SMCP`,`C2SC`],ALL_PETITE:[`PCAP`,`C2PC`],UNICASE:`UNIC`,TITLING:`TITL`}],[`fontVariantPosition`,{SUB:`SUBS`,SUPER:`SUPS`}]];Object.fromEntries(ij.map(([e,t])=>[t,e]));function oj(e,t,n){let r=t.toUpperCase();e.some(e=>e.tag===r)||e.push({tag:r,enabled:n})}function sj(e){let t=[];for(let[n,r]of ij){let i=e[n];i!==void 0&&oj(t,r,i)}for(let[n,r]of aj){let i=r[String(e[n])];if(Array.isArray(i))for(let e of i)oj(t,e,!0);else i&&oj(t,i,!0)}for(let n of e.toggledOnOTFeatures??[])oj(t,n,!0);for(let n of e.toggledOffOTFeatures??[])oj(t,n,!1);return t}function cj(e){return String.fromCharCode(e>>24&255,e>>16&255,e>>8&255,e&255)}function lj(e){let t=[];for(let n of e.fontVariations??[]){if(typeof n.value!=`number`)continue;let e=typeof n.axisTag==`number`?cj(n.axisTag):n.axisName||``;e&&t.push({axis:e,value:n.value})}return t}function uj(e,t){return fO(t)&&(e??0)<1}let dj=[`textData`,`derivedTextData`,`textUserLayoutVersion`,`textExplicitLayoutVersion`],fj=[`strokeGeometry`,`vectorData`],pj={fillStyleId:[`styleIdForFill`],strokeStyleId:[`styleIdForStrokeFill`],textStyleId:[`styleIdForText`],effectStyleId:[`styleIdForEffect`],gridStyleId:[`styleIdForGrid`],fills:[`fillPaints`,`backgroundPaints`,`backgroundColor`],strokes:[`strokePaints`],effects:[`effects`],blendMode:[`blendMode`],layoutGrids:[`layoutGrids`],guides:[`guides`],exportSettings:[`exportSettings`],status:[`sectionStatusInfo`],cornerRadius:[`cornerRadius`],independentCorners:[`rectangleCornerRadiiIndependent`],topLeftRadius:[`rectangleTopLeftCornerRadius`,`rectangleCornerRadiiIndependent`],topRightRadius:[`rectangleTopRightCornerRadius`,`rectangleCornerRadiiIndependent`],bottomLeftRadius:[`rectangleBottomLeftCornerRadius`,`rectangleCornerRadiiIndependent`],bottomRightRadius:[`rectangleBottomRightCornerRadius`,`rectangleCornerRadiiIndependent`],cornerSmoothing:[`cornerSmoothing`],borderTopWeight:[`borderTopWeight`,...fj],borderRightWeight:[`borderRightWeight`,...fj],borderBottomWeight:[`borderBottomWeight`,...fj],borderLeftWeight:[`borderLeftWeight`,...fj],independentStrokeWeights:[`borderStrokeWeightsIndependent`,`borderTopWeight`,`borderRightWeight`,`borderBottomWeight`,`borderLeftWeight`,...fj],strokeWeight:[`strokeWeight`,...fj],strokeAlign:[`strokeAlign`,...fj],strokeJoin:[`strokeJoin`,...fj],strokeMiterLimit:[`miterLimit`,...fj],strokeCap:[...fj],dashPattern:[...fj],text:[...dj],styleRuns:[...dj],fontSize:[`fontSize`,...dj],fontFamily:[`fontName`,`fontVersion`,...dj],fontWeight:[`semanticWeight`,...dj],italic:[`semanticItalic`,...dj],fontStyle:[`fontName`,`fontVersion`,...dj],textAlignHorizontal:[`textAlignHorizontal`,...dj],textAlignVertical:[`textAlignVertical`,...dj],lineHeight:[`lineHeight`,...dj],letterSpacing:[`letterSpacing`,`textTracking`,...dj],textAutoResize:[`textAutoResize`,...dj],textDecorationStyle:[`textDecorationStyle`,...dj],textDecorationThickness:[`textDecorationThickness`,...dj],textDecorationFills:[`textDecorationFillPaints`,...dj],textUnderlineOffset:[`textUnderlineOffset`,...dj],leadingTrim:[`leadingTrim`,...dj],maxLines:[`maxLines`,...dj],textParagraphs:[...dj],listSpacing:[`listSpacing`,...dj],paragraphSpacing:[`paragraphSpacing`,...dj],paragraphIndent:[`paragraphIndent`,...dj],hangingList:[`hangingList`,...dj],fontVariations:[`fontVariations`,...dj],opticalSizeFromFontSize:[`detachOpticalSizeFromFontSize`,...dj],fontFeatures:[...rj,...dj],minWidth:[`minSize`],minHeight:[`minSize`],maxWidth:[`maxSize`],maxHeight:[`maxSize`],vectorNetwork:[`vectorData`,`fillGeometry`,`strokeGeometry`],fillGeometry:[`fillGeometry`,`vectorData`],strokeGeometry:[`strokeGeometry`,`vectorData`],isMask:[`mask`],maskType:[`maskType`],maskIsOutline:[`maskIsOutline`],componentPropertyDefinitions:[`componentPropDefs`,`stateGroupPropertyValueOrders`],componentPropertyReferences:[`componentPropRefs`],componentPropertyAssignments:[`componentPropAssignments`],componentPropertyValues:[`variantPropSpecs`],variantPropSpecs:[`variantPropSpecs`]},mj=new Set;function hj(e=[]){return e.length===0?mj:new Set(e.flatMap(e=>pj[e]??[]))}function gj(e){let t=hj(e.source.editedFields??[]);return t.size===0?e.source.fig.rawNodeFields:Object.fromEntries(Object.entries(e.source.fig.rawNodeFields).filter(([e])=>!t.has(e)))}function _j(e){return Object.getPrototypeOf(e)===Object.prototype}function vj(e){if(typeof e!=`object`||!e)return e;if(Array.isArray(e))return e.map(e=>vj(e));if(!_j(e))return structuredClone(e);let t={};for(let n of Object.keys(e))t[n]=vj(e[n]);return t}function yj(e){return vj(e)}function bj(e){let t=e?.value?.expressionValue;return t?.expressionFunction===`KEYFRAME`?t.expressionArguments?.[0]:e}function xj(e,t=0){if(t>64)throw Error(`Variable expression exceeds maximum depth`);let n=e?.value;if(e?.dataType===`EXPRESSION`&&!n?.expressionValue)throw Error(`Missing variable expression value`);if(!n)return;if(n.alias)return{multiplier:1,reference:n.alias};if(typeof n.floatValue==`number`&&Number.isFinite(n.floatValue))return{multiplier:n.floatValue};let r=n.expressionValue;return r&&Sj(e,r,t)}function Sj(e,t,n){switch(t.expressionFunction){case`KEYFRAME`:return xj(bj(e),n+1);case`STRINGIFY`:case`IS_TRUTHY`:return wj(t);case`MULTIPLY`:if(t.expressionArguments?.length)return Tj(t.expressionArguments,n)}throw Error(`Unsupported variable expression ${t.expressionFunction}`)}function Cj(e){try{return xj(e)}catch{return}}function wj(e){let t=e.expressionArguments??[],n=t.length===1?t[0].value?.alias:void 0,r=e.expressionFunction;if(!n)throw Error(`Variable expression ${r} must wrap one alias`);return{multiplier:1,reference:n}}function Tj(e,t){let n={multiplier:1};for(let r of e){let e=xj(r,t+1);if(!e||n.reference&&e.reference)throw Error(`Variable expression is not a constant multiplied by one alias`);n.multiplier*=e.multiplier,e.reference&&(n.reference=e.reference)}if(!Number.isFinite(n.multiplier))throw Error(`Variable expression has a non-finite multiplier`);return n}function Ej(e,t,n=0){if(n>64)throw Error(`Variable expression exceeds maximum depth`);e?.value?.alias&&t(e.value.alias,e);for(let r of e?.value?.expressionValue?.expressionArguments??[])Ej(r,t,n+1)}function Dj(e,t){return{dataType:`EXPRESSION`,resolvedDataType:`FLOAT`,value:{expressionValue:{expressionFunction:`MULTIPLY`,expressionArguments:[{dataType:`FLOAT`,resolvedDataType:`FLOAT`,value:{floatValue:t}},e]}}}}let Oj={exposure:`exposure`,contrast:`contrast`,saturation:`vibrance`,temperature:`temperature`,tint:`tint`,highlights:`highlights`,shadows:`shadows`};$t(Oj);function kj(e,t){if(!t)return;let n=on(tn(e,e=>t[e]),Boolean);return sn(n)?void 0:n}function Aj(e,t){t?.guid?e.customEffectId=Q(t.guid):t?.assetRef&&(e.customEffectAssetRef={...t.assetRef})}function jj(e){return Yw(e instanceof Uint8Array?e:Uint8Array.from(Object.values(e)))}function Mj(e){let t=e?.hash;if(t!==void 0)return typeof t==`string`?t:jj(t)}function Nj(e){if(e)return{m00:e.m00,m01:e.m01,m02:e.m02,m10:e.m10,m11:e.m11,m12:e.m12}}function Pj(e){bj(e.colorVar)?.value?.alias}function Fj(e){let t=Pj(e);return t?{color:{...t,a:e.color?.a??1},opacity:e.opacity??t.a}:{color:Jg(e.color),opacity:e.opacity??1}}function Ij(e){let{color:t,opacity:n}=Fj(e);return{type:e.type,color:t,opacity:n,visible:e.visible??!0,blendMode:e.blendMode??`NORMAL`}}function Lj(e,t){!t.type.startsWith(`GRADIENT`)||!t.stops||(e.gradientStops=t.stops.map(e=>({color:Jg(e.color),position:e.position})),t.transform&&(e.gradientTransform=Nj(t.transform)))}function Rj(e,t){if(t.type!==`IMAGE`&&t.type!==`VIDEO`)return;let n=Mj(t.image);n&&(e.imageHash=n);let r=t.type===`VIDEO`?Mj(t.video):void 0;r&&(e.videoHash=r),e.imageScaleMode=t.imageScaleMode===`STRETCH`?`CROP`:t.imageScaleMode??`FILL`,t.transform&&e.imageScaleMode===`CROP`&&(e.imageTransform=Nj(t.transform)),t.rotation&&(e.imageRotation=t.rotation);let i=kj(Oj,t.paintFilter);i?.contrast&&(i.contrast/=.3),i&&(e.filters=i)}function zj(e,t){t.sourceNodeId&&(e.sourceNodeId=Q(t.sourceNodeId)),t.scale&&(e.scale=t.scale),t.spacing&&(e.spacing=t.spacing),t.patternSpacing&&(e.patternSpacing=t.patternSpacing),t.patternTileType&&(e.patternTileType=t.patternTileType),t.verticalAlignment&&(e.verticalAlignment=t.verticalAlignment),t.horizontalAlignment&&(e.horizontalAlignment=t.horizontalAlignment),t.noiseType&&(e.noiseType=t.noiseType),t.density!==void 0&&(e.density=t.density),t.noiseSize&&(e.noiseSize=t.noiseSize),Aj(e,t.customEffectId),t.componentPropAssignments&&(e.componentPropAssignments=t.componentPropAssignments)}function Bj(e){let t=Ij(e);return Lj(t,e),Rj(t,e),zj(t,e),t}function Vj(e){return e?e.map(Bj):[]}function Hj(e){return e===`INSIDE`||e===`OUTSIDE`?e:`CENTER`}function Uj(e,t,n,r,i,a){if(!e)return[];let o=Hj(n);return e.map(e=>({...Bj(e),weight:t??1,align:o,cap:r??`NONE`,join:i??`MITER`,dashPattern:a??[]}))}let Wj={DROP_SHADOW:`DROP_SHADOW`,INNER_SHADOW:`INNER_SHADOW`,LAYER_BLUR:`LAYER_BLUR`,BACKGROUND_BLUR:`BACKGROUND_BLUR`,FOREGROUND_BLUR:`FOREGROUND_BLUR`,GLASS:`GLASS`,NOISE:`NOISE`,GRAIN:`TEXTURE`,CUSTOM:`SHADER`};function Gj(e){return Wj[e]??null}function Kj(e){let t=0;return e.map(e=>Gj(e.type)?t++:null)}function qj(e){return e?e.flatMap(e=>{let t=Gj(e.type);if(!t)return[];let n={type:t,color:Jg(e.color),offset:e.offset??{x:0,y:0},radius:e.radius??0,spread:e.spread??0,visible:e.visible??!0,blendMode:e.blendMode??`NORMAL`,showShadowBehindNode:e.showShadowBehindNode??!0};return e.type===`GLASS`&&(n.glass=eM(e)),e.type===`NOISE`&&(n.noise=Jj(e)),e.type===`GRAIN`&&(n.texture=Yj(e)),e.type===`CUSTOM`&&(Aj(n,e.customEffectId),e.componentPropAssignments&&(n.componentPropAssignments=structuredClone(e.componentPropAssignments))),e.blurOpType===`PROGRESSIVE`&&Qj(e.type)&&(n.progressive=$j(e)),[n]}):[]}function Jj(e){let t={noiseType:e.noiseType??mi.noiseType,noiseSize:Zj(e.noiseSize,mi.noiseSize),density:Xj(e.density,mi.density,0,1)};return t.noiseType===`DUOTONE`&&(t.secondaryColor=Jg(e.secondaryColor??e.color)),t.noiseType===`MULTITONE`&&(t.opacity=Xj(e.opacity,1,0,1)),e.seed!==void 0&&Number.isFinite(e.seed)&&(t.seed=e.seed),t}function Yj(e){let t={noiseSize:Zj(e.noiseSize,hi.noiseSize),clipToShape:e.clipToShape??hi.clipToShape};return e.seed!==void 0&&Number.isFinite(e.seed)&&(t.seed=e.seed),t}function Xj(e,t,n,r){return e!==void 0&&Number.isFinite(e)?Ys(e,n,r):t}function Zj(e,t){return{x:Xj(e?.x,t.x,0,100),y:Xj(e?.y,t.y,0,100)}}function Qj(e){return e===`FOREGROUND_BLUR`||e===`LAYER_BLUR`||e===`BACKGROUND_BLUR`}function $j(e){return{startRadius:e.startRadius??0,startOffset:{...e.startOffset??{x:.5,y:0}},endOffset:{...e.endOffset??{x:.5,y:1}}}}function eM(e){return{refraction:e.refractionIntensity??pi.refraction,depth:e.refractionRadius??pi.depth,lightAngle:e.specularAngle??pi.lightAngle,lightIntensity:e.specularIntensity??pi.lightIntensity,dispersion:e.chromaticAberration??pi.dispersion}}let tM={color:`colorVar`,radius:`radiusVar`,spread:`spreadVar`,offsetX:`xVar`,offsetY:`yVar`};function nM(e,t){let n=Cj(e[tM[t]]);return n?.reference?{reference:n.reference,multiplier:n.multiplier}:void 0}function rM(e){return Cn.flatMap(t=>iM(e[tM[t]]))}function iM(e){let t=[];try{Ej(e,e=>t.push(e))}catch{return[]}return t}function aM(e){let t=Kj(e);return e.flatMap((e,n)=>{let r=t[n],i=Gj(e.type);return r===null||!i?[]:kn(i).flatMap(t=>{let n=nM(e,t),i=n?.reference.guid;return!n||!i?[]:[{field:En(r,t),guid:i,multiplier:n.multiplier}]})})}function oM(e){return Object.fromEntries(aM(e).map(({field:e,guid:t})=>[e,Q(t)]))}function sM(e){return Math.abs(e-1)<=1e-6}function cM(e=[]){return Object.fromEntries(aM(e).filter(({multiplier:e})=>!sM(e)).map(({field:e,multiplier:t})=>[e,t]))}function lM(e={},t=1){return on(tn(on(e,(e,t)=>!!Dn(t)),e=>(e??1)/t),e=>!sM(e))}let uM={};function dM(e){return e.variableModeBySetMap?.entries??[]}function fM(e){let t=e.variableSetID?.guid;return t?Q(t):void 0}function pM(e){let t=new Map;for(let n of dM(e)){let e=fM(n);e&&t.set(e,n.variableModeID?Q(n.variableModeID):void 0)}return t}function mM(e,t){return`variableModeBySetMap`in t?hM(e,t,`clear`):uM}function hM(e,t,n){let r=[],i=new Map;for(let a of[...dM(e),...dM(t)]){let e=fM(a);e?a.variableModeID||n===`keep`?i.set(e,a):i.delete(e):r.push(a)}let a=[...i.values(),...r];return{variableModeBySetMap:{entries:structuredClone(a)}}}let gM={cornerRadius:`CORNER_RADIUS`,topLeftRadius:`RECTANGLE_TOP_LEFT_CORNER_RADIUS`,topRightRadius:`RECTANGLE_TOP_RIGHT_CORNER_RADIUS`,bottomLeftRadius:`RECTANGLE_BOTTOM_LEFT_CORNER_RADIUS`,bottomRightRadius:`RECTANGLE_BOTTOM_RIGHT_CORNER_RADIUS`,strokeWeight:`STROKE_WEIGHT`,borderTopWeight:`BORDER_TOP_WEIGHT`,borderBottomWeight:`BORDER_BOTTOM_WEIGHT`,borderLeftWeight:`BORDER_LEFT_WEIGHT`,borderRightWeight:`BORDER_RIGHT_WEIGHT`,itemSpacing:`STACK_SPACING`,paddingLeft:`STACK_PADDING_LEFT`,paddingTop:`STACK_PADDING_TOP`,paddingRight:`STACK_PADDING_RIGHT`,paddingBottom:`STACK_PADDING_BOTTOM`,counterAxisSpacing:`STACK_COUNTER_SPACING`,gridRowGap:`GRID_ROW_GAP`,gridColumnGap:`GRID_COLUMN_GAP`,text:`TEXT_DATA`,visible:`VISIBLE`,opacity:`OPACITY`,width:`WIDTH`,height:`HEIGHT`,minWidth:`MIN_WIDTH`,maxWidth:`MAX_WIDTH`,minHeight:`MIN_HEIGHT`,maxHeight:`MAX_HEIGHT`,x:`X_POSITION`,y:`Y_POSITION`,rotation:`ROTATION`,fontSize:`FONT_SIZE`,letterSpacing:`LETTER_SPACING`,lineHeight:`LINE_HEIGHT`,fontFamily:`FONT_FAMILY`};function _M(e){if(e.variableField===`FONT_STYLE`)return e.variableData?.resolvedDataType===`FLOAT`?`fontWeight`:`fontStyle`;if(e.variableField===`PARAGRAPH_SPACING`)return`paragraphSpacing`;if(e.variableField===`PARAGRAPH_INDENT`)return`paragraphIndent`}function vM(e,t){let n=e.variableField&&bM[e.variableField];if(n)return[n];if(!t)return[];if(e.variableField===`FONT_STYLE`)return[`fontStyle`,`fontWeight`];let r=_M(e);return r?[r]:[]}function yM(e){let t=_M(e),n=t?xj(e.variableData)?.reference?.guid:void 0;return t&&n?{field:t,variableId:Q(n)}:void 0}let bM=Object.fromEntries(Object.entries(gM).map(([e,t])=>[t,e])),xM=[`variableConsumptionMap`,`parameterConsumptionMap`],SM=.01;function CM(e){return e===`ALIAS`||e===`EXPRESSION`}let wM={};function TM(e){return typeof e==`object`&&e?e:wM}let EM=new WeakMap;function DM(e){let t=TM(e.variableConsumptionMap),n=TM(e.parameterConsumptionMap),r=EM.get(t),i=r?.get(n);if(i)return i;let a=OM(e);return r||EM.set(t,r=new WeakMap),r.set(n,a),a}function OM(e){let t=e.parameterConsumptionMap,n=new Map,r=[];for(let i of[...e.variableConsumptionMap?.entries??[],...t?.entries??[]])i.variableField?n.set(i.variableField,i):r.push(i);return[...r,...n.values()]}function kM(e,t){let n=DM(t);if(n.length===0)return;let r=[],i=new Map;for(let t of[...DM(e),...n]){let e=t.variableField?i.get(t.variableField):void 0;if(e!==void 0){r[e]=t;continue}t.variableField&&i.set(t.variableField,r.length),r.push(t)}return r}function AM(e,t){let n=kM(e,t);return n?{parameterConsumptionMap:{entries:n.map(e=>yj(e))}}:{}}function jM(e,t){let n=kM(e,t);return n?{parameterConsumptionMap:{entries:n}}:{}}function MM(e,t){return{...jM(e,t),...mM(e,t)}}let NM=[`COLOR`,`FLOAT`,`STRING`,`BOOLEAN`];function PM(e){return NM.some(t=>t===e)}function FM(e,t){let n=!1;return Ej(e.variableData,e=>{n||=e.guid!==void 0&&Q(e.guid)===t}),n}function IM(e,t){let n=[],r=(e,r)=>{e.guid!==void 0&&Q(e.guid)===t&&n.push(r.resolvedDataType)};for(let t of e)for(let e of DM(t))Ej(e.variableData,r);return n.find(PM)}let LM={fontFamily:`FONT_FAMILY`,fontStyle:`FONT_STYLE`,fontSize:`FONT_SIZE`,letterSpacing:`LETTER_SPACING`,lineHeight:`LINE_HEIGHT`,paragraphSpacing:`PARAGRAPH_SPACING`,paragraphIndent:`PARAGRAPH_INDENT`},RM=$t(LM),zM={fontFamily:`STRING`,fontStyle:`STRING`,fontSize:`FLOAT`,letterSpacing:`FLOAT`,lineHeight:`FLOAT`,paragraphSpacing:`FLOAT`,paragraphIndent:`FLOAT`};function BM(e){return Object.hasOwn(LM,e)}function VM(e){let t=e.source.fig.rawNodeFields.textData,n=Qt(t)?t.styleOverrideTable:void 0;return Array.isArray(n)?n.filter(Qt):[]}function HM(e,t,n,r){return Object.entries(t).flatMap(([t,i])=>{if(!i||!BM(t))return[];let a=n.variables.get(i)??{id:i,type:IM(VM(e),i)??zM[t]};return[GM(LM[t],a,n,r)]})}function UM(e){let t={};for(let n of DM(e)){let e=n.variableField&&RM[n.variableField],r=e?xj(n.variableData)?.reference?.guid:void 0;e&&r&&(t[e]=Q(r))}return t}function WM(e,t,n){let r=e.variables.get(t);return r?.key?{assetRef:{key:r.key,...r.version?{version:r.version}:{}}}:{guid:n?.get(t)??Rk(t)}}function GM(e,t,n,r,i=1,a=!1){if(!Number.isFinite(i))throw Error(`Non-finite variable binding multiplier`);let o={dataType:`ALIAS`,resolvedDataType:t.type,value:{alias:WM(n,t.id,r)}},s;return e===`VISIBLE`?s=`IS_TRUTHY`:e===`TEXT_DATA`&&t.type!==`STRING`&&(s=`STRINGIFY`),s?{variableField:e,variableData:{dataType:`EXPRESSION`,resolvedDataType:s===`IS_TRUTHY`?`BOOLEAN`:`STRING`,value:{expressionValue:{expressionFunction:s,expressionArguments:[o]}}}}:t.type!==`FLOAT`||!a&&i===1?{variableField:e,variableData:o}:{variableField:e,variableData:Dj(o,i)}}function KM(e,t){return e===`opacity`?SM:e===`rotation`?1:t}function qM(e){let t=e.variableField?bM[e.variableField]:void 0;if(!t)return;let n=bj(e.variableData),r=xj(n);if(n?.value?.expressionValue&&!r?.reference)throw Error(`Variable expression must contain one alias`);let i=r?.reference?.guid;return i?{field:t,variableId:Q(i),multiplier:r.multiplier}:void 0}function JM(e){let t={};for(let n of DM(e)){let e=qM(n);e&&gn(e.field)&&(t[e.field]=e.multiplier*(e.field===`opacity`?SM:1))}return{...t,...cM(e.effects)}}function YM(e=1){return e===1?{}:Object.fromEntries(Object.entries(XM(gM,e)).filter(([,e])=>e!==1))}function XM(e,t,n={}){let r={};for(let i of Object.keys(e))gn(i)&&(r[i]=n[i]??KM(i,t));return r}function ZM(e,t){return e===`opacity`?{opacity:Math.max(0,Math.min(1,t*SM))}:gn(e)?{[e]:OS(e,t)}:void 0}let QM={translationX:`MOTION_TRANSLATION_X`,translationY:`MOTION_TRANSLATION_Y`,translation:`MOTION_TRANSLATION_XY`,rotation:`MOTION_ROTATION`,scaleX:`MOTION_SCALE_X`,scaleY:`MOTION_SCALE_Y`,scale:`MOTION_SCALE_XY`,translationZ:`TRANSFORM_3D_TRANSLATION_Z`,rotationX:`TRANSFORM_3D_ROTATION_X`,rotationY:`TRANSFORM_3D_ROTATION_Y`,rotationZ:`TRANSFORM_3D_ROTATION_Z`,perspective:`SCENE_3D_PERSPECTIVE`,trimStart:`PATH_TRIM_START`,trimEnd:`PATH_TRIM_END`},$M=new Map([...E_.map(e=>[gM[e],e]),...Object.entries(QM).map(([e,t])=>[t,`motion/${e}`])]);new Map([...$M].map(([e,t])=>[t,e]));let eN={color:`colorVar`,opacity:`opacityVar`},tN={offsetX:`xVar`,offsetY:`yVar`,opacity:`effectOpacityVar`},nN=Object.fromEntries(O_.map(e=>[e,tN[e]??`${e}Var`])),rN=new Set([`opacity`]),iN=new Set([`KEYFRAME_TRACK`,`KEYFRAME`,`ANIMATION_PRESET_INSTANCE`]),aN=H({sessionID:V(),localID:V()}),oN=B({dataType:U(W()),value:U(B({alias:U(B({guid:U(aN)}))}))});function sN(e){let{bezierEasing:t,springEasing:n}=e.easingValue??{};return As(Sc,{easing:e.easingType,...t&&{bezier:{x1:t.p1x??0,y1:t.p1y??0,x2:t.p2x??0,y2:t.p2y??0}},...n&&{spring:{stiffness:n.stiffness??0,damping:n.damping??0,mass:n.mass??1,...n.springType&&{type:n.springType},...n.springPlatform&&{platform:n.springPlatform}}}})}let cN=B({presets:z(B({animationPresetId:U(B({guid:U(aN)}))}))});function lN(e){if(e.animationPresets===void 0)return[];let t=js(cN,e.animationPresets);return t.success?t.output.presets.flatMap(({animationPresetId:e})=>e?.guid?[Q(e.guid)]:[]):[]}let uN=B({backingCodeComponentId:B({guid:U(aN),assetRef:U(B({key:W(),version:U(W())}))})});function dN(e,t){let n=js(uN,e);if(!n.success||t.type!==`CODE_COMPONENT`)return!1;let{guid:r,assetRef:i}=n.output.backingCodeComponentId;return r&&t.guid?Q(r)===Q(t.guid):!!i&&i.key===t.key&&(i.version===void 0||i.version===t.version)}let fN=B({textDataValue:U(B({characters:W()})),textValue:U(W()),floatValue:U(V()),boolValue:U(vs()),easingValue:U(B({easingType:U(W())}))}),pN=z(B({id:aN,name:W(),varValue:U(B({value:U(fN)}))})),mN=z(B({defID:aN,varValue:U(B({value:U(fN)}))}));function hN(e){if(e){if(e.textDataValue)return e.textDataValue.characters;if(e.textValue!==void 0)return e.textValue;if(e.floatValue!==void 0)return Yk(e.floatValue);if(e.boolValue!==void 0)return e.boolValue;if(e.easingValue?.easingType)return sN(e.easingValue)}}function gN({instance:e,definition:t}){let n=typeof t.name==`string`?t.name:``,r=n.startsWith(`motion.preset_name.`)?n.slice(19):``;if(!cl.includes(r))return null;let i=js(pN,t.componentPropDefs??[]),a=js(mN,e.componentPropAssignments??[]);if(!i.success||!a.success)return null;let o={},s=new Map;for(let e of i.output){s.set(Q(e.id),e.name);let t=hN(e.varValue?.value);t!==void 0&&(o[e.name]=t)}for(let e of a.output){let t=s.get(Q(e.defID)),n=hN(e.varValue?.value);t&&n!==void 0&&(o[t]=n)}let c=js(Ds([_s(),V()]),e.timelineOffset);return{...e.guid&&{id:Q(e.guid)},kind:r,settings:o,offset:c.success?Number(c.output)/1e6:0}}function _N(e,t){return lN(e).flatMap(e=>{let n=t(e);return(n&&gN(n))??[]})}function vN(e,t,n){let r=e.graph.getSharedStyleNode(t,n);if(r){let{key:e,version:t}=gj(r);if(typeof e==`string`)return{assetRef:{key:e,...typeof t==`string`?{version:t}:{}}}}return{guid:(r&&e.nodeIdToGuid?.get(r.id))??e.nodeIdToGuid?.get(t)??Rk(t)}}function yN(e,t,n,r){return bN(e,n,t.boundVariables[r])}function bN(e,t,n){if(!n){if(!t.colorVar)return t;let{colorVar:e,...n}=t;return n}return{...t,colorVar:{dataType:`ALIAS`,resolvedDataType:`COLOR`,value:{alias:WM(e.graph,n,e.varIdToGuid)}}}}function xN(e,t){return t.fills.map((n,r)=>yN(e,t,e.fillToKiwiPaint(n),`fills/${r}/color`))}function SN(e,t){return t.strokes.map((n,r)=>yN(e,t,e.fillToKiwiPaint(n),`strokes/${r}/color`))}let CN=B({valueType:U(W()),value:U(B({floatValue:U(V()),colorValue:U(H({r:V(),g:V(),b:V(),a:V()})),vectorValue:U(H({x:V(),y:V()})),boolValue:U(vs())}))}),wN=B({type:xs(`KEYFRAME`),timelinePosition:U(Ds([_s(),V()])),keyframeValue:U(CN),easingData:U(B({easingType:U(W()),easingValue:U(B({}))}))}),TN=B({type:xs(`KEYFRAME_TRACK`),guid:aN,keyframeOperation:U(Cs([`SET`,`SCALE`,`OFFSET`]))}),EN=B({value:B({keyframeTrackParameterValue:B({parameters:z(B({value:U(B({manual:U(B({keyframeTrackId:B({guid:U(aN)})}))}))}))})})});function DN(e){let t=e?.value?.expressionValue;if(t?.expressionFunction!==`KEYFRAME`)return;let n=js(EN,t.expressionArguments?.[1]);if(!n.success)return;let r=n.output.value.keyframeTrackParameterValue.parameters.find(e=>e.value?.manual)?.value?.manual?.keyframeTrackId.guid;return r&&Q(r)}let ON=e=>typeof e==`object`&&e?e:{},kN=e=>Array.isArray(e)?e.map(ON):[];function AN(e){let t=new Map,n=(e,n)=>{let r=DN(n);r&&t.set(e,r)};for(let t of kN(ON(e.parameterConsumptionMap).entries)){let e=$M.get(String(t.variableField));e&&n(e,t.variableData)}for(let[t,r]of[[`fills`,e.fillPaints],[`strokes`,e.strokePaints]])kN(r).forEach((e,r)=>{for(let i of D_)n(`${t}/${r}/${i}`,e[eN[i]])});let r=e.effects??[],i=Kj(r);return r.forEach((e,t)=>{let r=i[t];if(r!==null)for(let t of O_)n(`effects/${r}/${t}`,ON(e)[nN[t]])}),t}let jN=({x:e,y:t})=>({x:Yk(e),y:Yk(t)}),MN=({r:e,g:t,b:n,a:r})=>({r:Yk(e),g:Yk(t),b:Yk(n),a:Yk(r)}),NN=({x1:e,y1:t,x2:n,y2:r})=>({x1:Yk(e),y1:Yk(t),x2:Yk(n),y2:Yk(r)});function PN(e,t){let n=js(CN,e),r=n.success?n.output.value:void 0;if(!r)return null;if(r.floatValue!==void 0){let e=Yk(r.floatValue);return{type:`FLOAT`,value:t?e/100:e}}return r.colorValue?{type:`COLOR`,value:MN(r.colorValue)}:r.vectorValue?{type:`VECTOR`,value:jN(r.vectorValue)}:r.boolValue===void 0?null:{type:`BOOLEAN`,value:r.boolValue}}function FN(e){return{...e,...e.bezier&&{bezier:NN(e.bezier)},...e.spring&&{spring:{...e.spring,stiffness:Yk(e.spring.stiffness),damping:Yk(e.spring.damping),mass:Yk(e.spring.mass)}}}}function IN(e,t){let n=js(wN,e);if(!n.success)return null;let{timelinePosition:r,keyframeValue:i,easingData:a}=n.output,o=PN(i,t);return o?{time:Number(r??0)/1e6,value:o,easing:a?.easingType?FN(sN(a)):Bk()}:null}function LN(e,t){let n=js(TN,e.track);if(!n.success)return null;let r=rN.has(t),i=e.keyframes.flatMap(e=>IN(e,r)??[]).toSorted((e,t)=>e.time-t.time);return{operation:n.output.keyframeOperation??`SET`,keyframes:i}}function RN(e,t){let n={};for(let[r,i]of AN(e)){let e=t(i),a=e&&LN(e,r);a&&(n[r]=a)}return n}let zN=B({timelineDuration:U(Ds([_s(),V()])),videoPlayback:U(B({autoplay:U(vs()),mediaLoop:U(vs()),muted:U(vs())}))});function BN(e){let t=js(zN,e);if(!t.success)return null;let{timelineDuration:n,videoPlayback:r}=t.output;return n===void 0&&!r?null:{duration:n===void 0?zk.duration:Number(n)/1e6,autoplay:r?.autoplay??zk.autoplay,loop:r?.mediaLoop??zk.loop,muted:r?.muted??zk.muted}}function VN(e,t,n){return t===0&&n===0?e:Qa(e,1,0,0,1,t,n)}function HN(e,t,n){let r=[...e.fillGeometry??[],...e.strokeGeometry??[]],i=r.length>0?li(r):null,a=i?.x??0,o=i?.y??0,s=i?i.x+i.width:t,c=i?i.y+i.height:n;for(let t of e.derivedTextGlyphs??[]){let e=t.fontSize||0;a=Math.min(a,t.x-e*.25),o=Math.min(o,t.y-e),s=Math.max(s,t.x+e),c=Math.max(c,t.y+e*.35)}return{left:Math.max(0,-a+ +(a<0)),top:Math.max(0,-o+ +(o<0)),right:Math.max(0,s-t+ +(s>t)),bottom:Math.max(0,c-n+ +(c>n))}}function UN(e,t,n){e.strokeGeometry&&e.strokeGeometry.length>0&&(e.strokeGeometry=VN(e.strokeGeometry,t,n)),e.fillGeometry&&e.fillGeometry.length>0&&(e.fillGeometry=VN(e.fillGeometry,t,n)),e.derivedTextGlyphs?.length&&(e.derivedTextGlyphs=e.derivedTextGlyphs.map(e=>({...e,x:e.x+t,y:e.y+n})))}function WN(e,t){if(e.nodeType!==`TEXT`||!t)return;e.textPathData=t;let n=e.width??0,r=e.height??0;e.textPathBox={x:0,y:0,width:n,height:r};let i=HN(e,n,r);if(i.left===0&&i.top===0&&i.right===0&&i.bottom===0)return;let a=i.left,o=i.top;e.x=(e.x??0)-a,e.y=(e.y??0)-o,e.width=n+i.left+i.right,e.height=r+i.top+i.bottom,(a!==0||o!==0)&&(e.textPathBox={x:a,y:o,width:n,height:r},UN(e,a,o))}function GN(e){return e instanceof Uint8Array?e:new Uint8Array(Object.values(e))}function KN(e,t){if(e instanceof Uint8Array)return e;if(Array.isArray(e))return e.map(e=>KN(e,t));if(!e||typeof e!=`object`)return e;let n={};for(let[r,i]of Object.entries(e))if(Xk(r)&&typeof i==`number`){let e=t[i];n[r]=e==null?i:{__openPencilFigmaBlob:GN(e)}}else n[r]=KN(i,t);return n}let{boundVariables:qN,exportSettings:JN,libraryLayer:YN,librarySource:XN,shapeTrack:ZN,textPathBox:QN}=J,$N={PNG:`png`,JPEG:`jpg`,SVG:`svg`,PDF:`pdf`,LOTTIE:`lottie`,DOTLOTTIE:`dotlottie`};function eP(e,t){return t.decode(e.pluginData?.find(e=>e.pluginID===`open-pencil`&&e.key===t.key)?.value)}function tP(e,t){let n=eP(e,ZN);return n?M_(n,t):null}function nP(e){return eP(e,QN)??null}function rP(e){let t=eP(e,qN)??{},n=t=>{if(Dn(t))return e.effects!==void 0;let n=Sn(t)?.list;return n===`fills`?e.fillPaints!==void 0:n===`strokes`&&e.strokePaints!==void 0};t=Object.fromEntries(Object.entries(t).filter(([e])=>!n(e)));for(let n of DM(e)){let r=qM(n)??(e.styleType===`TEXT`?yM(n):void 0);r?t={...nn(t,vM(n,e.styleType===`TEXT`)),[r.field]:r.variableId}:n.variableField&&!CM(n.variableData?.dataType)&&(t=nn(t,vM(n,e.styleType===`TEXT`)))}return e.fillPaints?.forEach((e,n)=>{let r=bj(e.colorVar)?.value?.alias?.guid;r&&(t[`fills/${n}/color`]=Q(r))}),e.strokePaints?.forEach((e,n)=>{let r=bj(e.colorVar)?.value?.alias?.guid;r&&(t[`strokes/${n}/color`]=Q(r))}),e.effects&&Object.assign(t,oM(e.effects)),t}function iP(e){return typeof e==`string`?$N[e]??null:e===0?`png`:e===1?`jpg`:e===2?`svg`:e===3?`pdf`:e===7?`lottie`:e===8?`dotlottie`:null}function aP(e){return eP(e,JN)||(e.exportSettings??[]).flatMap(e=>{let t=js(lP,e);if(!t.success)return[];let n=iP(t.output.imageType);return n?[uP(t.output,n)]:[]})}function oP(e,t){let n=typeof t==`number`?e[t]:t;return e.find(e=>e===n)}let sP=[`CONTENT_SCALE`,`CONTENT_WIDTH`,`CONTENT_HEIGHT`],cP=[`IF_NEEDED`,`ALWAYS`],lP=B({imageType:Os(),suffix:U(W()),constraint:U(B({type:Os(),value:U(G(V(),es()))})),contentsOnly:U(vs()),useAbsoluteBounds:U(vs()),colorProfile:U(Os()),svgOutlineText:U(vs()),svgIDMode:U(Os()),svgForceStrokeMasks:U(vs())});function uP(e,t){let n=oP(sP,e.constraint?.type)??`CONTENT_SCALE`,r=e.constraint?.value,i=oP(cP,e.svgIDMode),a=n!==`CONTENT_SCALE`&&r!==void 0;return Bc({scale:n===`CONTENT_SCALE`&&r!==void 0?Vc(r):1,format:t,size:a?{type:n===`CONTENT_WIDTH`?`WIDTH`:`HEIGHT`,value:r}:void 0,suffix:e.suffix,contentsOnly:e.contentsOnly,useAbsoluteBounds:e.useAbsoluteBounds,colorProfile:oP(cc,e.colorProfile),svgOutlineText:e.svgOutlineText,svgIdAttribute:i===void 0?void 0:i===`ALWAYS`,svgSimplifyStroke:e.svgForceStrokeMasks===void 0?void 0:!e.svgForceStrokeMasks})}function dP(e){return(e.pluginData??[]).map(e=>({pluginId:e.pluginID,key:e.key,value:e.value}))}function fP(e){return eP(e,XN)??null}function pP(e){return eP(e,YN)??null}function mP(e){return(e.pluginRelaunchData??[]).map(e=>({pluginId:e.pluginID,command:e.command,message:e.message,isDeleted:e.isDeleted}))}let hP=e=>Math.fround(e);function gP(e,t){return!e||t===void 0||Math.abs(hP(e.size)-hP(t))>.01?null:{percent:e.percent,basis:e.basis}}function _P(e){let t=eP(e,J.relativeSize);return{relativeWidth:gP(t?.width,e.size?.x),relativeHeight:gP(t?.height,e.size?.y)}}let vP=[`NONE`,`DISSOLVE`,`SLIDE_FROM_LEFT`,`SLIDE_FROM_RIGHT`,`SLIDE_FROM_BOTTOM`,`SLIDE_FROM_TOP`,`PUSH_FROM_LEFT`,`PUSH_FROM_RIGHT`,`PUSH_FROM_BOTTOM`,`PUSH_FROM_TOP`,`MOVE_FROM_LEFT`,`MOVE_FROM_RIGHT`,`MOVE_FROM_TOP`,`MOVE_FROM_BOTTOM`,`SLIDE_OUT_TO_LEFT`,`SLIDE_OUT_TO_RIGHT`,`SLIDE_OUT_TO_TOP`,`SLIDE_OUT_TO_BOTTOM`,`MOVE_OUT_TO_LEFT`,`MOVE_OUT_TO_RIGHT`,`MOVE_OUT_TO_TOP`,`MOVE_OUT_TO_BOTTOM`,`SMART_ANIMATE`],yP=[`FADE`,`SLIDE_FROM_LEFT`,`SLIDE_FROM_RIGHT`,`SLIDE_FROM_TOP`,`SLIDE_FROM_BOTTOM`];function bP(e){let t=e?.dataType===`ALIAS`?e.value?.alias?.guid:void 0;return t&&Q(t)}function xP(e){return fc.includes(e)}function SP(e,t=[]){let n=t.map(Yk);if(e===`CUSTOM_CUBIC`&&n.length>=4){let[e,t,r,i]=n;return{easing:`CUSTOM_CUBIC`,bezier:{x1:e,y1:t,x2:r,y2:i}}}if(e===`CUSTOM_SPRING`&&n.length>=3){let[e,t,r]=n;return{easing:`CUSTOM_SPRING`,spring:{stiffness:t,damping:r,mass:e,type:`PHYSICAL`}}}return e&&xP(e)&&!e.startsWith(`CUSTOM_`)?ol(e):ol(`OUT_CUBIC`)}let CP=[`transitionDurationVar`,`easingVar`,`transitionTimeoutVar`];function wP(e){return typeof e==`object`&&!!e}function TP(e){if(!(!wP(e)||!wP(e.value)||!wP(e.value.alias)))return e.value.alias}function EP(e){let t=[],n=[e.prototypeInteractions,e.objectAnimations].filter(Array.isArray).flat();for(let e of n){if(!wP(e))continue;let n=[e.event,...Array.isArray(e.actions)?e.actions:[]];for(let e of n)if(wP(e))for(let n of CP){let r=TP(e[n]);r&&t.push(r)}}return t}let DP=B({transitionNodeID:aN,animationType:Cs(yP),animationPhase:U(Cs([`IN`,`OUT`]),`IN`),transitionDuration:U(V(),0),easingType:U(W()),easingFunction:U(z(V())),transitionDurationVar:U(oN),easingVar:U(oN)}),OP=B({isDeleted:U(vs()),event:U(B({interactionType:U(W())})),actions:z(Os())});function kP(e,t,n){if(!Array.isArray(t.objectAnimations))return;let r=0;for(let i of t.objectAnimations){let t=js(OP,i);if(!t.success||t.output.isDeleted)continue;let a=(t.output.event?.interactionType??`ON_CLICK`)===`ON_CLICK`;for(let[i,o]of t.output.actions.entries()){let t=js(DP,o);if(!t.success)continue;let s=n(Q(t.output.transitionNodeID));if(!s)continue;let c=bP(t.output.transitionDurationVar),l=bP(t.output.easingVar),u={style:t.output.animationType,phase:t.output.animationPhase,trigger:i===0&&a?`ON_CLICK`:`AFTER_PREVIOUS`,duration:Yk(t.output.transitionDuration),easing:SP(t.output.easingType,t.output.easingFunction),...c&&{durationVariableId:c},...l&&{easingVariableId:l},order:r++};e.updateNode(s,{animation:u})}}}let AP=B({type:U(W()),text:U(W()),children:U(z(bs(()=>AP)))}),jP=G(W(),ls(),H({root:AP}));function MP(e){return e.type===`linebreak`?`
`:e.text??(e.children??[]).map(MP).join(``)}function NP(e){return(e.children??[]).flatMap(e=>{if(e.type===`list`)return NP(e);let[t,n]=Ks(e.children??[],({type:e})=>e===`list`);if(t.length===0)return[MP(e)];let r=n.map(MP).join(``);return[...r?[r]:[],...t.flatMap(NP)]})}function PP(e){let t=js(jP,e);return t.success?NP(t.output.root).join(`
`):``}let FP=B({id:U(aN),isDeleted:U(vs()),event:B({interactionType:Cs([`ON_CLICK`,`AFTER_TIMEOUT`]),transitionTimeout:U(V(),0),transitionTimeoutVar:U(oN)}),actions:G(z(B({navigationType:xs(`NAVIGATE`),transitionType:Cs([`INSTANT_TRANSITION`,...vP]),transitionDuration:U(V(),0),easingType:U(W(),`OUT_CUBIC`),easingFunction:U(z(V())),transitionDurationVar:U(oN),easingVar:U(oN)})),rs(1))});function IP(e){if(Array.isArray(e))for(let[t,n]of e.entries()){let e=js(FP,n);if(e.success&&!e.output.isDeleted)return{index:t,record:e.output}}}function LP(e){if(e.interactionType===`ON_CLICK`)return{type:`ON_CLICK`};let t=bP(e.transitionTimeoutVar);return{type:`AFTER_DELAY`,delay:Yk(e.transitionTimeout),...t&&{delayVariableId:t}}}function RP(e){let t=IP(e.prototypeInteractions)?.record;if(!t)return null;let[n]=t.actions,r=bP(n.transitionDurationVar),i=bP(n.easingVar);return{style:n.transitionType===`INSTANT_TRANSITION`?`NONE`:n.transitionType,duration:Yk(n.transitionDuration),easing:SP(n.easingType,n.easingFunction),...r&&{durationVariableId:r},...i&&{easingVariableId:i},timing:LP(t.event)}}function zP(e){return e.type===`SLIDE`?{skipped:e.isSkippedSlide===!0,notes:PP(e.slideSpeakerNotes),transition:RP(e)}:null}let{statuses:BP}=J,VP={READY_FOR_DEV:`ready-for-dev`,COMPLETED:`completed`};VP.READY_FOR_DEV,s_(`#14ae5c`);let HP={id:VP.COMPLETED,name:`Completed`,color:s_(`#8a8a8a`)};s_(`#b3b3b3`),s_(`#0d99ff`),{...HP},s_(`#14ae5c`),s_(`#b3b3b3`),s_(`#9747ff`),s_(`#f24822`),s_(`#0d99ff`),{...HP};function UP(e){return e===VP.READY_FOR_DEV?`READY_FOR_DEV`:e===VP.COMPLETED?`COMPLETED`:null}let WP=H({status:hs(Cs([`NONE`,`BUILD`,`COMPLETED`]),`NONE`)});function GP(e){let t=js(WP,e.sectionStatusInfo),n=t.success?t.output.status:`NONE`;return n===`BUILD`?`READY_FOR_DEV`:n===`COMPLETED`?`COMPLETED`:null}function KP(e){let t=GP(e),n=eP(e,J.status)??null;return n!==null&&UP(n)===t?n:t?VP[t]:null}let qP=[`fontSize`,`fontName`,`lineHeight`,`letterSpacing`,`textDecoration`,`textCase`,`paragraphSpacing`,`paragraphIndent`,`listSpacing`,`leadingTrim`];function JP(e,t,n){if(t?.guid)return e.get(Q(t.guid));if(!t?.assetRef||!n)return;let{key:r,version:i}=t.assetRef,a=(i?n.get(`${r}@${i}`):void 0)??n.get(r);return a?e.get(a):void 0}function YP(e){let t=new Map;for(let n of e)if(n.guid&&typeof n.key==`string`){let e=Q(n.guid);t.set(n.key,e),typeof n.version==`string`&&t.set(`${n.key}@${n.version}`,e)}return t}function XP(e,t){return n=>{let r=JP(e,n,t);return r?.type===`TEXT`&&r.styleType===`TEXT`?r:void 0}}let ZP={textDecoration:`NONE`,textCase:`ORIGINAL`,paragraphSpacing:0,paragraphIndent:0,listSpacing:0,leadingTrim:`NONE`};function QP(e){let t={...ZP};for(let n of qP)e[n]!==void 0&&Object.assign(t,{[n]:e[n]});return t}function $P(e,t,n){let r=JP(e,t.styleIdForFill,n);r?.styleType===`FILL`&&r.fillPaints&&(t.fillPaints=r.fillPaints)}function eF(e,t,n){let r=JP(e,t.styleIdForStrokeFill,n);r?.styleType===`FILL`&&r.fillPaints&&(t.strokePaints=r.fillPaints)}function tF(e,t,n){let r=JP(e,t.styleIdForEffect,n);r?.styleType===`EFFECT`&&r.effects&&(t.effects=r.effects);let i=JP(e,t.styleIdForGrid,n);i?.styleType===`GRID`&&i.layoutGrids&&(t.layoutGrids=i.layoutGrids)}function nF(e,t,n){let r=JP(e,t.styleIdForText,n);r?.type!==`TEXT`||r.styleType!==`TEXT`||Object.assign(t,QP(r))}function rF(e,t,n){$P(e,t,n),eF(e,t,n),tF(e,t,n),nF(e,t,n)}function iF(e){if(!e||typeof e!=`object`||!(`guid`in e))return null;let t=e.guid;return!t||typeof t!=`object`||Lk(t)?null:Q(t)}function aF(e,t){let n=e.derivedTextData?.fontMetaData?.find(({key:e})=>e.family===t.family&&e.style===t.style);if(n?.fontWeight!==void 0)return{fontWeight:n.fontWeight,italic:n.fontStyle===`ITALIC`};let{weight:r,italic:i}=sC(t.style);return{fontWeight:r,italic:i}}function oF(e){switch(e){case`UNDERLINE`:return`UNDERLINE`;case`STRIKETHROUGH`:return`STRIKETHROUGH`;default:return`NONE`}}let sF={value:10,units:`RAW`};function cF(e){return e?.value===void 0?null:e.units===`PIXELS`?zr(e.value):e.units===`PERCENT`?Br(e.value):null}let lF={value:100,units:`PERCENT`};function uF(e){return e?.units===lF.units&&e.value===lF.value}function dF(e){return!e||uF(e)?null:e.units===`PIXELS`?zr(e.value):e.units===`PERCENT`?Br(e.value):e.units===`RAW`?Br(e.value*100):null}function fF(e){return e?e.units===`PIXELS`?zr(e.value):Br(e.value):Ir}let pF=new Set([`ORIGINAL`,`UPPER`,`LOWER`,`TITLE`,`SMALL_CAPS`,`SMALL_CAPS_FORCED`]);function mF(e){if(!e||typeof e!=`object`)return;let t=e;if(typeof t.url==`string`&&t.url!==``)return{type:`URL`,value:t.url};if(t.guid&&!Lk(t.guid))return{type:`NODE`,value:Q(t.guid)}}function hF(e){let t={};return e.fillPaints?.forEach((e,n)=>{let r=e.colorVar?.value?.alias?.guid;r&&(t[`fills/${n}/color`]=Q(r))}),t}function gF(e,t,n){pF.has(t.textCase)&&(e.textCase=t.textCase);let r=mF(t.hyperlink);r&&(e.hyperlink=r);for(let[r,i]of[[`textStyleId`,`styleIdForText`],[`fillStyleId`,`styleIdForFill`]]){if(t[i]===void 0)continue;let a=iF(t[i]);a!==iF(n[i])&&(e[r]=a)}let i={...eP(n,J.textRunBindings)?.[String(t.styleID)],...UM(t),...hF(t)};sn(i)||(e.boundVariables=i)}function _F(e,t){let n=t.textDecoration;if(n&&(e.textDecoration=oF(n)),t.textDecorationStyle&&(e.textDecorationStyle=t.textDecorationStyle),t.textDecorationThickness&&(e.textDecorationThickness=cF(t.textDecorationThickness)),t.textDecorationSkipInk!==void 0&&(e.textDecorationSkipInk=t.textDecorationSkipInk),t.textUnderlineOffset&&(e.textUnderlineOffset=cF(t.textUnderlineOffset)),t.textDecorationFillPaints){let n=Vj(t.textDecorationFillPaints);n.length>0&&(e.textDecorationFills=n)}}function vF(e,t){let n={};if(e.fontName){n.fontFamily=e.fontName.family;let r=aF(t,e.fontName);n.fontWeight=r.fontWeight,n.italic=r.italic,n.fontStyle=e.fontName.style||null}e.fontSize!==void 0&&(n.fontSize=e.fontSize);let r=lj(e);r.length>0&&(n.fontVariations=r),e.detachOpticalSizeFromFontSize!==void 0&&(n.opticalSizeFromFontSize=!e.detachOpticalSizeFromFontSize);let i=sj(e);return i.length>0&&(n.fontFeatures=i),e.letterSpacing&&(n.letterSpacing=fF(e.letterSpacing)),e.lineHeight&&(n.lineHeight=dF(e.lineHeight)),_F(n,e),e.fillPaints&&(n.fills=Vj(e.fillPaints)),gF(n,e,t),n}function yF(e,t){let n=new Map;for(let r of e){let e=r.styleID;if(e===void 0||e===0)continue;let i=vF(r,t);Object.keys(i).length>0&&n.set(e,i)}return n}function bF(e,t){let n=[],r=e[0],i=0;for(let a=1;a<=e.length;a++)if(a===e.length||e[a]!==r){let o=t.get(r);o&&n.push({start:i,length:a-i,style:o}),a<e.length&&(r=e[a],i=a)}return n}function xF(e,t,n,r){for(let e of n.values())e.hyperlink??=r;return n.set(0,{hyperlink:r}),Array.from({length:t},(t,n)=>e[n]??0)}function SF(e){let t=e.textData,n=mF(e.hyperlink),r=t?.characters.length??0,i=yF(t?.styleOverrideTable??[],e),a=n?xF(t?.characterStyleIDs??[],r,i,n):t?.characterStyleIDs??[];return a.length===0||i.size===0?[]:bF(a,i)}function CF(e){return e.lineType===`ORDERED_LIST`?`ORDERED`:e.lineType===`UNORDERED_LIST`?`UNORDERED`:e.lineType===`CHECKLIST`?`CHECKLIST`:`NONE`}function wF(e,t=[]){if(!e)return[];let n=new Map(t.map(e=>[e.styleID,e])),r=e.map(e=>{let t=CF(e),r={listType:t,indentation:e.indentationLevel??0,...t===`CHECKLIST`&&e.isLineChecked?{checked:!0}:{}};r.listType!==`NONE`&&(r=Gk(r,r.indentation));let i=e.styleId?n.get(e.styleId):void 0;for(let e of Vk){let t=i?.[e];t!==void 0&&(r=Uk(r,e,t))}return r});return Wk(r,r.length)}function TF(e,t){return DF(e,t).network}function EF(e){if(!e?.fillPaints)return{};let t=Vj(e.fillPaints),n=iF(e.styleIdForFill);return n?{fills:t,fillStyleId:n}:{fills:t}}function DF(e,t){let n=new DataView(e.buffer,e.byteOffset,e.byteLength),r=0,i=n.getUint32(r,!0);r+=4;let a=n.getUint32(r,!0);r+=4;let o=n.getUint32(r,!0);r+=4;let s=new Map;for(let e of t??[])s.set(e.styleID,e);let c=[];for(let e=0;e<i;e++){let e=n.getUint32(r,!0);r+=4;let t=n.getFloat32(r,!0);r+=4;let i=n.getFloat32(r,!0);r+=4;let a=s.get(e),o={x:t,y:i,handleMirroring:a?.handleMirroring??`NONE`};a?.strokeCap&&(o.strokeCap=a.strokeCap),a?.strokeJoin&&(o.strokeJoin=a.strokeJoin),a?.cornerRadius!==void 0&&(o.cornerRadius=a.cornerRadius),c.push(o)}let l=[],u=[];for(let e=0;e<a;e++){u.push(n.getUint32(r,!0)),r+=4;let e=n.getUint32(r,!0);r+=4;let t=n.getFloat32(r,!0);r+=4;let i=n.getFloat32(r,!0);r+=4;let a=n.getUint32(r,!0);r+=4;let o=n.getFloat32(r,!0);r+=4;let s=n.getFloat32(r,!0);r+=4,l.push({start:e,end:a,tangentStart:{x:t,y:i},tangentEnd:{x:o,y:s}})}let d=[];for(let e=0;e<o;e++){let e=n.getUint32(r,!0),t=(e&1)==1?`NONZERO`:`EVENODD`,i=s.get(e>>>1);r+=4;let a=n.getUint32(r,!0);r+=4;let o=[];for(let e=0;e<a;e++){let e=n.getUint32(r,!0);r+=4;let t=[];for(let i=0;i<e;i++)t.push(n.getUint32(r,!0)),r+=4;o.push(t)}d.push({windingRule:t,loops:o,...EF(i)})}return{network:{vertices:c,segments:l,regions:d},segmentStyles:u}}let OF=33554431;function kF(e){let{segmentStyles:t}=DF(e),n=t.findIndex(e=>(e&OF)==OF);return Math.max(n,0)}function AF(e){return e===`ODD`||e===`EVENODD`?`EVENODD`:`NONZERO`}function jF(e,t){let n=t?.regions??[];return e.length===n.length?e.map((e,t)=>({...e,windingRule:n[t].windingRule})):e.length===1&&n.length>0&&n.every(e=>e.windingRule===n[0].windingRule)?[{...e[0],windingRule:n[0].windingRule}]:e}function MF(e,t){let n=e.vectorData;if(n?.vectorNetworkBlob===void 0)return null;let r=n.vectorNetworkBlob;if(r<0||r>=t.length)return null;try{let i=TF(t[r],n.styleOverrideTable),a=n.normalizedSize,o=e.size?.x??0,s=e.size?.y??0,c=a&&a.x>0&&o>0?o/a.x:1,l=a&&a.y>0&&s>0?s/a.y:1;if(c!==1||l!==1){for(let e of i.vertices)e.x*=c,e.y*=l;for(let e of i.segments)e.tangentStart={x:e.tangentStart.x*c,y:e.tangentStart.y*l},e.tangentEnd={x:e.tangentEnd.x*c,y:e.tangentEnd.y*l}}return i}catch{return null}}function NF(e,t){if(!e||e.length===0)return[];let n=[];for(let r of e){if(r.commandsBlob===void 0||r.commandsBlob<0||r.commandsBlob>=t.length)continue;let e=t[r.commandsBlob];e.length!==0&&n.push({windingRule:AF(r.windingRule),commandsBlob:e})}return n}function PF(e){let t={},n=e.variableModeBySetMap;for(let e of n?.entries??[]){let n=e.variableSetID?.guid,r=e.variableModeID;!n||!r||(t[Q(n)]=Q(r))}return t}let FF={DOCUMENT:`DOCUMENT`,VARIABLE:`VARIABLE`,CANVAS:`CANVAS`,FRAME:`FRAME`,RECTANGLE:`RECTANGLE`,ROUNDED_RECTANGLE:`ROUNDED_RECTANGLE`,ELLIPSE:`ELLIPSE`,TEXT:`TEXT`,LINE:`LINE`,STAR:`STAR`,REGULAR_POLYGON:`POLYGON`,VECTOR:`VECTOR`,BOOLEAN_OPERATION:`BOOLEAN_OPERATION`,GROUP:`GROUP`,SECTION:`SECTION`,COMPONENT:`COMPONENT`,COMPONENT_SET:`COMPONENT_SET`,INSTANCE:`INSTANCE`,SYMBOL:`COMPONENT`,CONNECTOR:`CONNECTOR`,SHAPE_WITH_TEXT:`SHAPE_WITH_TEXT`,STICKY:`STICKY`,SLIDE:`SLIDE`,SLIDE_ROW:`SLIDE_ROW`,SLIDE_GRID:`SLIDE_GRID`,CODE_COMPONENT:`CODE_COMPONENT`,TEXT_PATH:`TEXT`};function IF(e){return e?FF[e]??`RECTANGLE`:`RECTANGLE`}function LF(e){if(e.type!==`BOOLEAN_OPERATION`)return;let t=e.booleanOperation;switch(t){case`SUBTRACT`:case`INTERSECT`:return t;case`EXCLUDE`:case`XOR`:return`EXCLUDE`;default:return`UNION`}}function RF(e){switch(e){case`HORIZONTAL`:return`HORIZONTAL`;case`VERTICAL`:return`VERTICAL`;default:return`NONE`}}function zF(e){switch(e){case`RESIZE_TO_FIT`:case`RESIZE_TO_FIT_WITH_IMPLICIT_SIZE`:return`HUG`;default:return`FIXED`}}function BF(e){switch(e){case`CENTER`:return`CENTER`;case`MAX`:return`MAX`;case`SPACE_BETWEEN`:case`SPACE_EVENLY`:return`SPACE_BETWEEN`;default:return`MIN`}}function VF(e){switch(e){case`CENTER`:return`CENTER`;case`MAX`:return`MAX`;case`STRETCH`:return`STRETCH`;case`BASELINE`:return`BASELINE`;default:return`MIN`}}function HF(e){switch(e){case`MIN`:return`MIN`;case`CENTER`:return`CENTER`;case`MAX`:return`MAX`;case`STRETCH`:return`STRETCH`;case`BASELINE`:return`BASELINE`;default:return`AUTO`}}function UF(e){switch(e){case`CENTER`:return`CENTER`;case`MAX`:return`MAX`;case`STRETCH`:return`STRETCH`;case`SCALE`:return`SCALE`;default:return`MIN`}}function WF(e){return e?{startingAngle:e.startingAngle??0,endingAngle:e.endingAngle??2*Math.PI,innerRadius:e.innerRadius??0}:null}function GF(e){return e===void 0?100:Number.isFinite(e)?e:0}function KF(e){return e!==void 0&&Number.isFinite(e)?e:0}function qF(e){return[e.m00,e.m01,e.m10,e.m11].every(Number.isFinite)}function JF(e){let t=GF(e.size?.x),n=GF(e.size?.y),r=e.transform,i=KF(r?.m02),a=KF(r?.m12),o=0,s=0,c=!1,l=IF(e.type);if(r&&qF(r)&&l!==`DOCUMENT`&&l!==`VARIABLE`){let{m00:e,m01:u,m10:d,m11:f}=r;c=e*f-u*d<0;let p=Pa({type:l,width:t,height:n,flipX:c},[e,u,i,d,f,a,0,0,1],R.identity());p&&({x:i,y:a,rotation:o,skew:s}=p)}return{x:i,y:a,width:t,height:n,rotation:o,skew:s,flipX:c,flipY:!1}}function YF(e){return{cornerRadius:e.cornerRadius??0,topLeftRadius:e.rectangleTopLeftCornerRadius??e.cornerRadius??0,topRightRadius:e.rectangleTopRightCornerRadius??e.cornerRadius??0,bottomRightRadius:e.rectangleBottomRightCornerRadius??e.cornerRadius??0,bottomLeftRadius:e.rectangleBottomLeftCornerRadius??e.cornerRadius??0,independentCorners:e.rectangleCornerRadiiIndependent??!1,cornerSmoothing:e.cornerSmoothing??0}}function XF(e){let t={};return e.count!==void 0&&(t.pointCount=Ys(e.count,_u.min,_u.max)),e.starInnerScale!==void 0&&Number.isFinite(e.starInnerScale)&&(t.starInnerRadius=Ys(e.starInnerScale,0,1)),t}function ZF(e){if(!e.lineHeight||uF(e.lineHeight))return null;let t=e.derivedTextData?.baselines?.[0];return e.lineHeight.units===`PIXELS`&&t!==void 0&&Number.isFinite(t.lineHeight)&&t.lineHeight<e.lineHeight.value&&!QF(e,t.firstCharacter,t.endCharacter)?zr(t.lineHeight):dF(e.lineHeight)}function QF(e,t,n){let r=new Set((e.textData?.styleOverrideTable??[]).filter(e=>e.lineHeight).map(e=>e.styleID));return(e.textData?.characterStyleIDs??[]).slice(t,n).some(e=>e!==0&&r.has(e))}function $F(e){return{textDecoration:oF(e.textDecoration),textDecorationStyle:e.textDecorationStyle??`SOLID`,textDecorationThickness:cF(e.textDecorationThickness),textDecorationFills:Vj(e.textDecorationFillPaints),textDecorationSkipInk:e.textDecorationSkipInk??!0,textUnderlineOffset:cF(e.textUnderlineOffset)}}function eI(e){return{textParagraphs:wF(e.textData?.lines,e.textData?.styleOverrideTable),listSpacing:e.listSpacing??0,paragraphSpacing:e.paragraphSpacing??0,paragraphIndent:e.paragraphIndent??0,hangingList:e.hangingList??!1}}function tI(e){return typeof e==`number`&&Number.isFinite(e)&&e>0?e:0}function nI(e){return e.type===`SHAPE_WITH_TEXT`?{shapeWithTextType:iA(e.shapeWithTextType)?e.shapeWithTextType:`SQUARE`,shapeUserHeight:tI(e.shapeUserHeight),shapeTruncates:e.shapeTruncates===!0}:{}}function rI(e,t){let n=e.fontName?aF(e,e.fontName):{fontWeight:400,italic:!1};return{text:e.textData?.characters??``,fontSize:e.fontSize??14,fontFamily:e.fontName?.family??`Inter`,fontWeight:n.fontWeight,italic:n.italic,fontStyle:e.fontName?.style||null,textAlignHorizontal:e.textAlignHorizontal??`LEFT`,textAlignVertical:e.textAlignVertical??`TOP`,textAutoResize:fI(e),textCase:e.textCase??`ORIGINAL`,...$F(e),leadingTrim:e.leadingTrim??`NONE`,lineHeight:ZF(e),letterSpacing:fF(e.letterSpacing),maxLines:e.maxLines??null,...eI(e),styleRuns:SF(e),fontVariations:lj(e),opticalSizeFromFontSize:e.detachOpticalSizeFromFontSize!==!0,fontFeatures:sj(e),textTruncation:e.textTruncation===`ENDING`?`ENDING`:`DISABLED`,textDirection:eP(e,J.textDirection)??`AUTO`,...iI(e,t)}}function iI(e,t){let n=e.derivedTextData?.layoutSize;return{derivedLayout:n?{width:n.x,height:n.y}:null,derivedTextHeight:aI(e)?null:oI(e),derivedTextGlyphs:cA(e.derivedTextData,t,e.textData?.characters??``)}}function aI(e){return e.textAutoResize===`HEIGHT`||e.textAutoResize===`WIDTH_AND_HEIGHT`}function oI(e){let t=e.derivedTextData?.baselines??[];if(t.length===0)return null;let n=t.map(e=>e.lineY??e.position.y-e.lineAscent);return Au(t.map((e,t)=>n[t]+e.lineHeight))-ju(n)}function sI(e){let t=e.stackPadding??0;return{paddingTop:e.stackVerticalPadding??t,paddingBottom:e.stackPaddingBottom??t,paddingLeft:e.stackHorizontalPadding??t,paddingRight:e.stackPaddingRight??t}}function cI(e,t,n,r){let i=n===`HUG`||r===`HUG`,a=(e.fillPaints?.some(e=>e.visible!==!1)??!1)||(e.strokePaints?.some(e=>e.visible!==!1)??!1);if(t===`NONE`||!i||!a)return;let{x:o,y:s,width:c,height:l}=JF(e);return{x:o,y:s,width:c,height:l}}function lI(e,t){let n=e?.value?.[t];return typeof n==`number`&&Number.isFinite(n)&&n>0?n:null}function uI(e,t){let n=e?.value?.[t];return typeof n==`number`&&Number.isFinite(n)&&n>=0?n:null}function dI(e){let t=e.targetAspectRatio?.value;return!t||!Number.isFinite(t.x)||!Number.isFinite(t.y)?null:{x:t.x,y:t.y}}function fI(e){return e.textAutoResize??`NONE`}function pI(e){let t=IF(e.type);return t===`DOCUMENT`||t===`VARIABLE`||wI(e)?null:Wf({type:t,targetAspectRatio:dI(e),textAutoResize:fI(e)})}function mI(e){let t=RF(e.stackMode);return{layoutMode:t,primaryAxisSizing:e.stackPrimarySizing===void 0&&(t===`HORIZONTAL`||t===`VERTICAL`)?`HUG`:zF(e.stackPrimarySizing),counterAxisSizing:zF(e.stackCounterSizing)}}function hI(e){let{layoutMode:t,primaryAxisSizing:n,counterAxisSizing:r}=mI(e),i=cI(e,t,n,r);return{layoutMode:t,itemSpacing:e.stackSpacing??0,...sI(e),primaryAxisSizing:n,counterAxisSizing:r,primaryAxisAlign:BF(e.stackPrimaryAlignItems??e.stackJustify),counterAxisAlign:VF(e.stackCounterAlignItems??e.stackCounterAlign),layoutWrap:e.stackWrap===`WRAP`?`WRAP`:`NO_WRAP`,counterAxisSpacing:Number.isNaN(e.stackCounterSpacing)?null:e.stackCounterSpacing??0,layoutPositioning:e.stackPositioning===`ABSOLUTE`?`ABSOLUTE`:`AUTO`,layoutGrow:e.stackChildPrimaryGrow??0,layoutAlignSelf:HF(e.stackChildAlignSelf),counterAxisAlignContent:e.stackCounterAlignContent===`SPACE_BETWEEN`?`SPACE_BETWEEN`:`AUTO`,itemReverseZIndex:e.stackReverseZIndex??!1,strokesIncludedInLayout:e.bordersTakeSpace??!1,shrinksPastPadding:uj(e.stackLayoutVersion,t),layoutDirection:eP(e,J.layoutDirection)??`AUTO`,...i?{derivedLayout:i}:{}}}function gI(e){return e.strokeCap??`NONE`}function _I(e,t){return e.strokeJoin??t?.vertices.find(e=>e.strokeJoin)?.strokeJoin??`MITER`}function vI(e){return e===`FILL`||e===`TEXT`||e===`EFFECT`||e===`GRID`?e:null}function yI(e){return Array.isArray(e)?structuredClone(e).filter(nA).map(e=>({...e,color:e.color??{...fi}})):[]}function bI(e,t){if(e.type!==`TEXT_PATH`)return null;let n=e.vectorData,r=n?.vectorNetworkBlob,i=n?.normalizedSize;if(typeof r!=`number`||!i||i.x<=0||i.y<=0)return null;let a=t[r],o=e.textPathStart;try{return{network:TF(a,n.styleOverrideTable),normalizedSize:{x:i.x,y:i.y},tValue:o?.tValue??0,forward:o?.forward??!0,startSegment:kF(a)}}catch{return null}}function xI(e,t){let n=MF(e,t),r=gI(e),i=_I(e,n);return{vectorNetwork:n,fillGeometry:jF(NF(e.fillGeometry,t),n),strokeGeometry:NF(e.strokeGeometry,t),arcData:WF(e.arcData),strokeCap:r,strokeJoin:i,dashPattern:e.dashPattern??[],borderTopWeight:e.borderTopWeight??0,borderRightWeight:e.borderRightWeight??0,borderBottomWeight:e.borderBottomWeight??0,borderLeftWeight:e.borderLeftWeight??0,independentStrokeWeights:e.borderStrokeWeightsIndependent??!1,strokeMiterLimit:e.miterLimit??4}}function SI(e){let t=IF(e.type);return t===`FRAME`&&UI(e)||eP(e,J.nodeType)===`COMPONENT_SET`?`COMPONENT_SET`:t===`FRAME`&&eP(e,J.nodeType)===`SPEC`?`SPEC`:CI(e)?`GROUP`:t}function CI(e){return IF(e.type)===`FRAME`&&e.resizeToFit===!0&&(e.stackMode===void 0||e.stackMode===`NONE`)}function wI(e){return IF(e.type)===`GROUP`||CI(e)}let TI=new Set([`stackCounterSpacing`]);function EI(e){let t=(e,t)=>typeof e==`number`&&!Number.isFinite(e)&&!(Number.isNaN(e)&&TI.has(t)),n=e;return Object.keys(n).some(e=>t(n[e],e))?rn(e,t):e}function DI(e){return(e.ancestorPathBeforeDeletion??[]).map(Q)}function OI(e,t,n=`source`){let r=EI(e),i=SI(r),a=xI(r,t),o=bI(r,t),s={nodeType:i,name:r.name??i,source:n===`source`?KI(r,t):GI(r),...JF(r),opacity:r.opacity??1,visible:r.visible??!0,locked:r.locked??!1,internalOnly:r.internalOnly===!0||vI(r.styleType)!==null,deletedFrom:DI(r),blendMode:r.blendMode??`PASS_THROUGH`,booleanOperation:LF(r),fills:Vj(r.fillPaints),strokes:Uj(r.strokePaints,r.strokeWeight,r.strokeAlign,a.strokeCap,a.strokeJoin,r.dashPattern??[]),strokeWeight:r.strokeWeight??1,strokeAlign:Hj(r.strokeAlign),effects:qj(r.effects),layoutGrids:yI(r.layoutGrids),guides:tA(r.guides),fillStyleId:iF(r.styleIdForFill),strokeStyleId:iF(r.styleIdForStrokeFill),textStyleId:iF(r.styleIdForText),effectStyleId:iF(r.styleIdForEffect),gridStyleId:iF(r.styleIdForGrid),sharedStyleType:vI(r.styleType),...YF(r),...XF(r),...rI(r,t),...nI(r),horizontalConstraint:UF(r.horizontalConstraint),verticalConstraint:UF(r.verticalConstraint),...hI(r),...a,minWidth:lI(r.minSize,`x`),maxWidth:uI(r.maxSize,`x`),minHeight:lI(r.minSize,`y`),maxHeight:uI(r.maxSize,`y`),targetAspectRatio:dI(r),isMask:r.mask??!1,maskType:r.maskType===`OUTLINE`?`VECTOR`:r.maskType??`ALPHA`,maskIsOutline:r.maskIsOutline??!1,expanded:!0,autoRename:r.autoRename??!0,boundVariables:rP(r),variableAssignmentScales:YM(),variableBindingScales:JM(r),variableModes:PF(r),exportSettings:aP(r),status:KP(r),..._P(r),slide:zP(r),timeline:BN(r),pluginData:dP(r),librarySource:fP(r),libraryLayerId:pP(r),pluginRelaunchData:mP(r),clipsContent:r.frameMaskDisabled===!1&&r.resizeToFit!==!0,componentId:XI(r),componentPropertyDefinitions:i===`INSTANCE`?[]:MI(r),componentPropertyReferences:NI(r),componentPropertyAssignments:FI(r),componentPropertyValues:LI(r),...HI(r)};WN(s,o);let c=nP(r);return c&&s.textPathBox&&(s.textPathBox={x:c.x+s.textPathBox.x,y:c.y+s.textPathBox.y,width:c.width,height:c.height}),s}let kI={VARIANT:`VARIANT`,TEXT:`TEXT`,BOOL:`BOOLEAN`,BOOLEAN:`BOOLEAN`,INSTANCE_SWAP:`INSTANCE_SWAP`,SLOT:`SLOT`};function AI(e){if(!e||typeof e!=`object`)return``;let t=e;return typeof t.boolValue==`boolean`?String(t.boolValue):typeof t.textValue==`string`?t.textValue:t.textValue&&typeof t.textValue==`object`?t.textValue.characters??``:t.guidValue?Q(t.guidValue):``}function jI(e){let t={allowPreferredValuesOnly:e.allowPreferredValuesOnly??!1,displayEmptyByDefault:e.displayByDefault??!1,stretchChildOnInsert:e.stretchChildOnInsert??!1};return e.minChildren!==void 0&&(t.minChildren=e.minChildren),e.maxChildren!==void 0&&(t.maxChildren=e.maxChildren),t}function MI(e){let t=e.componentPropDefs;if(!t?.length)return[];let n=[];for(let r of t){if(!r.id||!r.name)continue;let t=kI[r.type??``]??`VARIANT`,i=e.stateGroupPropertyValueOrders?.find(e=>e.property===r.name)?.values,a={id:Q(r.id),name:r.name,type:t,defaultValue:AI(r.initialValue),variantOptions:t===`VARIANT`?r.preferredValues?.stringValues??i:void 0,preferredValues:t===`INSTANCE_SWAP`||t===`SLOT`?r.preferredValues?.instanceSwapValues?.map(e=>e.key).filter(e=>e!==void 0):void 0};r.description&&(a.description=r.description),t===`SLOT`&&r.slotPropConfig&&(a.slotSettings=jI(r.slotPropConfig)),n.push(a)}return n}function NI(e){let t=e.componentPropRefs;if(!t?.length)return[];let n={0:`VISIBLE`,1:`TEXT`,2:`INSTANCE_SWAP`,4:`SLOT_CONTENT`,VISIBLE:`VISIBLE`,TEXT_DATA:`TEXT`,OVERRIDDEN_SYMBOL_ID:`INSTANCE_SWAP`,SLOT_CONTENT_ID:`SLOT_CONTENT`};return t.flatMap(e=>{let t=n[String(e.componentPropNodeField)];return e.defID&&t&&!e.isDeleted?[{propertyId:Q(e.defID),field:t}]:[]})}function PI(e){if(e.value&&(e.value.boolValue!==void 0||e.value.textValue!==void 0||e.value.guidValue!==void 0))return AI(e.value);let t=e.varValue?.value;return t?.symbolIdValue?.guid?Q(t.symbolIdValue.guid):t?.boolValue===void 0?t?.textValue===void 0?t?.textDataValue?.characters??``:t.textValue:String(t.boolValue)}function FI(e){let t=e.componentPropAssignments;return t?.length?Object.fromEntries(t.flatMap(e=>e.defID?[[Q(e.defID),PI(e)]]:[])):{}}function II(e){let t=e.variantPropSpecs;return t?.length?t.filter(e=>!!e.propDefId).map(e=>({propDefId:Q(e.propDefId),value:e.value??``})):[]}function LI(e){let t=II(e),n=new Map(MI(e).map(e=>[e.id,e.name]));if(t.length>0&&n.size>0){let e={};for(let r of t)e[n.get(r.propDefId)??r.propDefId]=r.value;return e}let r=e.name;return r?.includes(`=`)?aA(r):{}}function RI(e){if(!e||typeof e!=`object`)return null;let t=e;if(typeof t.sessionID!=`number`||typeof t.localID!=`number`)return null;let n={sessionID:t.sessionID,localID:t.localID};return Lk(n)?null:Q(n)}function zI(e){return typeof e==`string`?e:null}function BI(e){return typeof e==`string`?e:``}function VI(e){return typeof e==`boolean`&&e}function HI(e){let t=e.symbolLinks??[];return{componentKey:zI(e.componentKey),sourceLibraryKey:zI(e.sourceLibraryKey),publishId:RI(e.publishID),overrideKey:RI(e.overrideKey),sharedSymbolVersion:zI(e.sharedSymbolVersion),publishedVersion:zI(e.publishedVersion),isPublishable:VI(e.isPublishable),isSymbolPublishable:VI(e.isSymbolPublishable),isExposedInstance:VI(e.propsAreBubbled),symbolDescription:BI(e.symbolDescription),symbolLinks:t.filter(e=>typeof e.uri==`string`).map(e=>({uri:e.uri,displayName:e.displayName,displayText:e.displayText})),variantPropSpecs:II(e)}}function UI(e){return IF(e.type)===`COMPONENT_SET`||!!e.componentPropDefs?.some(e=>e.type===`VARIANT`)||eP(e,J.nodeType)===`COMPONENT_SET`}function WI(e){return{stackMode:e.stackMode,stackSpacing:e.stackSpacing,stackPadding:e.stackPadding,stackPaddingRight:e.stackPaddingRight,stackPaddingBottom:e.stackPaddingBottom,stackCounterAlign:e.stackCounterAlign,stackJustify:e.stackJustify,stackCounterAlignItems:e.stackCounterAlignItems,stackCounterAlignContent:e.stackCounterAlignContent,stackPrimaryAlignItems:e.stackPrimaryAlignItems,stackPrimarySizing:e.stackPrimarySizing,stackCounterSizing:e.stackCounterSizing,stackVerticalPadding:e.stackVerticalPadding,stackHorizontalPadding:e.stackHorizontalPadding,stackWrap:e.stackWrap,stackPositioning:e.stackPositioning,stackChildPrimaryGrow:e.stackChildPrimaryGrow,stackChildAlignSelf:e.stackChildAlignSelf,stackCounterSpacing:e.stackCounterSpacing,bordersTakeSpace:e.bordersTakeSpace,stackReverseZIndex:e.stackReverseZIndex}}function GI(e){let t=ua();return t.fig.layout=WI(e),t}function KI(e,t){return{format:`fig`,id:e.guid?Q(e.guid):null,orderKey:e.parentIndex?.position??null,editedFields:[],fig:{...JI(e,t),...YI(e,t),hiddenSlotAssignments:[],layout:WI(e)}}}let qI=`styleIdForFill.styleIdForStrokeFill.styleIdForText.styleIdForEffect.styleIdForGrid.styleType.componentPropAssignments.backgroundPaints.layoutGrids.exportSettings.componentPropDefs.componentPropRefs.variantPropSpecs.stateGroupPropertyValueOrders.isStateGroup.version.sourceLibraryKey.userFacingVersion.description.key.sortPosition.detachedSymbolId.documentColorProfile.variableConsumptionMap.variableModeBySetMap.parameterConsumptionMap.editInfo.backgroundColor.blendMode.pageType.isPageDivider.guides.handoffStatusMap.annotationCategories.miterLimit.mask.maskType.maskIsOutline.strokeWeight.strokeJoin.borderStrokeWeightsIndependent.borderTopWeight.borderRightWeight.borderBottomWeight.borderLeftWeight.minSize.maxSize.gridRows.gridColumns.gridRowAnchor.gridColumnAnchor.gridColumnsSizing.gridRowsSizing.gridChildVerticalAlign.gridChildHorizontalAlign.textAutoResize.textAlignHorizontal.textAlignVertical.textData.lineHeight.fontName.fontSize.letterSpacing.textTracking.fontVersion.emojiImageSet.textUserLayoutVersion.textExplicitLayoutVersion.fontVariations.detachOpticalSizeFromFontSize.fontVariantCommonLigatures.fontVariantContextualLigatures.toggledOnOTFeatures.toggledOffOTFeatures.leadingTrim.textDecorationFillPaints.textUnderlineOffset.textDecorationThickness.textDecorationStyle.semanticWeight.semanticItalic.maxLines.textPathStart.derivedTextData.fillPaints.strokePaints.effects.sectionStatusInfo.prototypeStartNodeID.prototypeInteractions.transitionInfo.codeSyntax.lockMode.slideThemeMap.objectAnimations.animationPresets.slideSpeakerNotes.codeObjectType.customToolArtifactRef.isSoftDeleted.brushType.scatterStrokeSettings.vectorOperationVersion.vectorData.fillGeometry.strokeGeometry`.split(`.`);function JI(e,t){let n={};for(let r of qI){let i=e[r];i!==void 0&&(n[r]=KN(i,t))}return{rawSize:e.size?{...e.size}:null,rawTransform:e.transform?{...e.transform}:null,rawNodeFields:n}}function YI(e,t){let n=e.symbolData;return{symbolOverrides:KN(n?.symbolOverrides??[],t),componentPropAssignments:KN(e.componentPropAssignments??[],t),derivedSymbolData:KN(e.derivedSymbolData??[],t),derivedSymbolDataLayoutVersion:typeof e.derivedSymbolDataLayoutVersion==`number`?e.derivedSymbolDataLayoutVersion:null,uniformScaleFactor:typeof n?.uniformScaleFactor==`number`?n.uniformScaleFactor:null}}function XI(e){let t=e.symbolData;return t?.symbolID?Q(t.symbolID):null}function ZI(e){let t=Array.from({length:e.text.length}).fill(0),n=new Map,r=1;for(let i of e.styleRuns){let e=JSON.stringify(i.style),a=n.get(e);a||(a={id:r++,style:i.style},n.set(e,a));for(let e=i.start;e<i.start+i.length&&e<t.length;e++)t[e]=a.id}return{charIds:t,styleMap:n}}function QI(e){return[...ZI(e).styleMap.values()]}function $I(e,t){let n=t?.get(e);return n?Q(n):/^\d+:\d+$/.test(e)?Q(Rk(e)):e}function eL(e,t){return Object.fromEntries(Object.entries(e).flatMap(([e,n])=>n&&!BM(e)&&!e.startsWith(`fills/`)?[[e,$I(n,t)]]:[]))}function tL(e,t,n,r){let i=t=>e.nodeIdToGuid?.get(t)??Rk(t),a=r.hyperlink;a&&(n.hyperlink=a.type===`URL`?{url:a.value}:{guid:i(a.value)}),r.textStyleId!==void 0&&(n.styleIdForText=r.textStyleId?vN(e,r.textStyleId,`TEXT`):{guid:{...Ik}}),r.fillStyleId!==void 0&&(n.styleIdForFill=r.fillStyleId?vN(e,r.fillStyleId,`FILL`):{guid:{...Ik}});let o=HM(t,r.boundVariables??{},e.graph,e.varIdToGuid);o.length>0&&(n.parameterConsumptionMap={entries:o}),n.fillPaints&&=n.fillPaints.map((t,n)=>bN(e,t,r.boundVariables?.[`fills/${n}/color`]))}function nL(e,t,n){let r=n.styleOverrideTable;if(!r)return;let i=new Map(QI(t).map(({id:e,style:t})=>[e,t])),a={};for(let n of r){let r=i.get(n.styleID);if(!r)continue;tL(e,t,n,r);let o=eL(r.boundVariables??{},e.varIdToGuid);sn(o)||(a[String(n.styleID)]=o)}t.pluginData=Rs(t.pluginData,J.textRunBindings,sn(a)?void 0:a)}function rL(e,t,n){e.serializeTextProps(t,n,e.graph,e.fontDigestMap,e.blobs),n.textData&&nL(e,t,n.textData)}function iL(e){return{guids:[{sessionID:4e7,localID:e}]}}function aL(e){let t=e.guidPath?.guids;if(!(t?.length!==1||t[0].sessionID!==4e7))return t[0].localID}function oL(e){let t=new Map;for(let n of e?.overrides??[]){let e=aL(n);e!==void 0&&t.set(e,n)}return t}function sL(e){return oL(e.nodeGenerationData)}function cL(e){return oL(e.derivedImmutableFrameData)}function lL(e,t,n){let{guidPath:r,...i}=yj(t??{}),a={...i,type:e};return n?.size&&(a.size=yj(n.size)),n?.transform&&(a.transform=yj(n.transform)),n?.vectorData&&(a.vectorData=yj(n.vectorData)),n?.derivedTextData&&(a.derivedTextData=yj(n.derivedTextData)),a}function uL(e){return{size:{x:e.width,y:e.height},transform:{m00:1,m01:0,m02:e.x,m10:0,m11:1,m12:e.y}}}function dL(e,t,n){let r={};rL(e,n,r);let{derivedTextData:i,...a}=r,o={...a,guidPath:iL(t),visible:n.visible,fillPaints:xN(e,n)},s={guidPath:iL(t),...uL(n)};return i&&(s.derivedTextData=i),{entry:o,derived:s}}function fL(e,t){return e.text===``||(t.derivedTextData?.glyphs?.length??0)>0}let pL={line:0,label:1,labelBackground:2},mL=[`guid`,`parentIndex`,`phase`,`type`,`name`,`visible`,`opacity`,`blendMode`,`locked`,`size`,`transform`,`autoRename`,`frameMaskDisabled`,`exportSettings`,`pluginData`,`pluginRelaunchData`];function hL(e,t){return Array.isArray(e)?e.map(({position:e,axis:n})=>({position:{x:(e?.x??0)-t.x,y:(e?.y??0)-t.y},direction:n?.x?`HORIZONTAL`:`VERTICAL`})):[]}function gL(e,t){let n=hL(e,t),r=n.at(0),i=n.at(1);return r&&i?[r.position,i.position]:null}function _L(e,t){return e.map(({position:e,direction:n})=>({position:{x:e.x+t.x,y:e.y+t.y},axis:n===`HORIZONTAL`?{x:1,y:0}:{x:0,y:1}}))}let vL=new Set([`MIDDLE_TO_START`,`MIDDLE_TO_END`]),yL=new Set([`NONE`,`ABOVE`,`BELOW`]);function bL(e){if(!e||typeof e!=`object`)return null;let{section:t,offset:n,offAxisOffset:r}=e;return!t||!vL.has(t)||typeof n!=`number`?null:{section:t,offset:n,offAxis:r&&yL.has(r)?r:`NONE`}}let xL=new Set([`NONE`,`AUTO`,`AUTO_HORIZONTAL`,`TOP`,`RIGHT`,`BOTTOM`,`LEFT`,`CENTER`,`EDGE`,`ABSOLUTE`]),SL=new Set([`NONE`,`ROUND`,`SQUARE`,`ARROW_LINES`,`ARROW_EQUILATERAL`,`TRIANGLE_FILLED`,`DIAMOND_FILLED`,`CIRCLE_FILLED`]),CL=new Set([`ELBOWED`,`STRAIGHT`,`CURVED`]);function wL(e){return e&&xL.has(e)?e:`NONE`}function TL(e,t){return typeof e==`string`&&SL.has(e)?e:t}function EL(e){let t=e??{},n=t.endpointNodeID;return{sourceId:n&&!Lk(n)?Q(n):null,magnet:wL(t.magnet),position:{x:t.position?.x??0,y:t.position?.y??0}}}function DL(e,t,n){let r=e.sourceId===null?null:n(e.sourceId)??null;return r||e.sourceId===null?{nodeId:r,magnet:e.magnet,position:e.position}:{nodeId:null,magnet:`NONE`,position:t??e.position}}function OL(e,t,n,r){let i=wo(e,t);e.updateNode(t.id,{connectorStart:DL(EL(n.connectorStart),i?.start,r),connectorEnd:DL(EL(n.connectorEnd),i?.end,r)})}function kL(e,t,n,r){let{nodeType:i,name:a,...o}=OI(lL(e,t,n),r,`occurrence`);return o}function AL(e,t,n,r){let i=sL(n),a=cL(n),{line:o,label:s,labelBackground:c}=pL,l=n.connectorLineStyle;e.updateNode(t.id,{fills:[],strokes:[],connectorLineType:typeof l==`string`&&CL.has(l)?l:`ELBOWED`,connectorStartCap:TL(n.connectorStartCap,`ROUND`),connectorEndCap:TL(n.connectorEndCap,`ARROW_LINES`),connectorControlPoints:hL(n.connectorControlPoints,t),connectorCurveHandles:gL(n.connectorBezierControlPoints,t),connectorLabelPosition:bL(n.connectorTextMidpoint)});let u=i.get(s)?.textData?.characters??``,d=kL(`RECTANGLE`,i.get(c),a.get(c),r),f=kL(`TEXT`,i.get(s),a.get(s),r);Co(e,t,{line:kL(`VECTOR`,i.get(o),a.get(o),r),labelBackground:{...d,visible:u!==``},label:{...f,x:(f.x??0)+(d.x??0),y:(f.y??0)+(d.y??0),visible:u!==``}})}function jL(e,t,n){let r=t?.nodeId?e.nodeIdToGuid?.get(t.nodeId):void 0;return t&&(r||!t.nodeId)?{endpointNodeID:r??{...Ik},position:{...t.position},magnet:t.magnet}:{endpointNodeID:{...Ik},position:{...n??{x:0,y:0}},magnet:`NONE`}}function ML(e,t,n){let r=an(n,mL),i=bo(e.graph,t);if(!i)return r;let a=wo(e.graph,t);if(r.connectorStart=jL(e,t.connectorStart,a?.start),r.connectorEnd=jL(e,t.connectorEnd,a?.end),r.connectorLineStyle=t.connectorLineType,r.connectorStartCap=t.connectorStartCap,r.connectorEndCap=t.connectorEndCap,t.connectorControlPoints.length>0&&(r.connectorControlPoints=_L(t.connectorControlPoints,t)),t.connectorCurveHandles&&(r.connectorBezierControlPoints=_L(t.connectorCurveHandles.map(e=>({position:e,direction:`HORIZONTAL`})),t)),t.connectorLabelPosition){let{section:e,offset:n,offAxis:i}=t.connectorLabelPosition;r.connectorTextMidpoint={section:e,offset:n,offAxisOffset:i}}r.connectorType=`MANUAL`,r.connectorVersion=1;let{line:o,label:s,labelBackground:c}=i,l={guidPath:iL(pL.line),strokePaints:SN(e,o),strokeWeight:o.strokes[0]?.weight??o.strokeWeight,strokeCap:`ROUND`,cornerRadius:o.cornerRadius,dashPattern:[...o.dashPattern]},{entry:u,derived:d}=dL(e,pL.label,s);r.nodeGenerationData={overrides:[l,u,{guidPath:iL(pL.labelBackground),visible:c.visible,fillPaints:xN(e,c),cornerRadius:c.cornerRadius}],useFineGrainedSyncing:!1,diffOnlyRemovals:[]};let f={};return e.serializeGeometry(o,f,e.blobs,t=>vN(e,t,`FILL`)),d.transform={m00:1,m01:0,m02:s.x-c.x,m10:0,m11:1,m12:s.y-c.y},f.vectorData&&fL(s,d)&&(r.derivedImmutableFrameData={overrides:[{guidPath:iL(pL.line),...uL(o),vectorData:f.vectorData},d,{guidPath:iL(pL.labelBackground),...uL(c)}],version:1}),r}let NL={read:AL,link:OL,write:ML},PL={background:0,label:1},FL=[`guid`,`parentIndex`,`phase`,`type`,`name`,`visible`,`opacity`,`blendMode`,`locked`,`size`,`transform`,`autoRename`,`frameMaskDisabled`,`exportSettings`,`pluginData`,`pluginRelaunchData`],IL=[`textAutoResize`,`textTruncation`,`maxLines`],LL=[`fillPaints`,`strokePaints`,`strokeWeight`,`strokeAlign`,`strokeCap`,`strokeJoin`,`dashPattern`,`effects`,`styleIdForFill`,`styleIdForStrokeFill`,`styleIdForEffect`];function RL(e,t){if(!e)return{};let{guidPath:n,...r}=yj(e);return an(OI({...r,type:`RECTANGLE`},t,`occurrence`),[`fills`,`strokes`,`strokeWeight`,`strokeAlign`,`strokeCap`,`strokeJoin`,`dashPattern`,`cornerRadius`,`effects`,`fillStyleId`,`strokeStyleId`,`effectStyleId`])}function zL(e,t,n){if(!e)return{};let{nodeType:r,name:i,...a}=OI(lL(`TEXT`,e,t),n,`occurrence`);return{...a,...Ro}}function BL(e,t,n,r){let{background:i,label:a}=PL,o=sL(n);e.updateNode(t.id,{...RL(o.get(i),r),shapeUserHeight:t.shapeUserHeight>0?t.shapeUserHeight:t.height,...zo(t.shapeWithTextType,t.width,t.height)});let s=cL(n).get(a);Uo(e,t,zL(o.get(a),s,r))}function VL(e,t,n){let r=Vo(e.graph,t);if(!r)return n;let i=an(n,FL);i.shapeWithTextType=t.shapeWithTextType,t.shapeUserHeight>0&&(i.shapeUserHeight=t.shapeUserHeight),t.shapeTruncates&&(i.shapeTruncates=!0);let a=PL,o={guidPath:iL(a.background),...an(n,LL),cornerRadius:t.cornerRadius},s=dL(e,a.label,r);return i.nodeGenerationData={overrides:[o,nn(s.entry,IL)],useFineGrainedSyncing:!1,diffOnlyRemovals:[]},fL(r,s.derived)&&(i.derivedImmutableFrameData={overrides:[{guidPath:iL(a.background),...uL({...t,x:0,y:0})},s.derived],version:1}),i}let HL={read:BL,write:VL},UL={background:0,body:1,author:2},WL=[`guid`,`parentIndex`,`phase`,`type`,`name`,`visible`,`opacity`,`blendMode`,`locked`,`size`,`transform`,`effects`,`autoRename`,`frameMaskDisabled`,`exportSettings`,`pluginData`,`pluginRelaunchData`];function GL(e,t,n){let{nodeType:r,name:i,...a}=OI(lL(`TEXT`,e,t),n,`occurrence`);return{...a,...Bl}}function KL(e,t,n,r){let i=sL(n),a=cL(n),{background:o,body:s,author:c}=UL,l=GL(i.get(s),a.get(s),r),u=GL(i.get(c),a.get(c),r),d=i.has(c)?Hl({fontSize:u.fontSize??0}):1;e.updateNode(t.id,{fills:Vj(i.get(o)?.fillPaints),...zl(d)}),Gl(e,t,{scale:d},{body:l,author:u})}function qL(e,t,n){let r=Ul(e.graph,t);if(!r)return n;let i=an(n,WL),a=xN(e,t),o=[{guidPath:iL(UL.background),fillPaints:a,cornerRadius:0}],s=[{guidPath:iL(UL.background),...uL({...t,x:0,y:0})}],c=!0;for(let[t,n]of[[UL.body,r.body],[UL.author,r.author]]){let r=dL(e,t,n);o.push(r.entry),s.push(r.derived),c&&=fL(n,r.derived)}return i.nodeGenerationData={overrides:o,useFineGrainedSyncing:!1,diffOnlyRemovals:[]},c&&(i.derivedImmutableFrameData={overrides:s,version:1}),i}let JL={SHAPE_WITH_TEXT:HL,STICKY:{read:KL,write:qL},CONNECTOR:NL};function YL(e){return JL[e]}function XL(e,t){if(t.type!==`COMPONENT`||!t.parentId)return;let n=e.getNode(t.parentId);return n?.type===`COMPONENT_SET`?n:void 0}function ZL(e,t){let n=e.closest(t.id,n=>n===t?!!XL(e,n):n.type===`INSTANCE`||!!XL(e,n));return n?.type===`INSTANCE`?QL(e,n):n}function QL(e,t){if(t.type!==`INSTANCE`)return;let n=ky(e,t);return n&&XL(e,n)?n:void 0}function $L(e,t){let n=[...t].map(([t,n])=>({id:Rk(t),parentPropDefId:Rk(n),keptBy:e.id}));e.source={...e.source,fig:{...e.source.fig,rawNodeFields:{...e.source.fig.rawNodeFields,componentPropDefs:n}}}}function eR(e,t,n){let r=new Map,i=t=>{let i=r.get(t.id);if(!i){let a=XL(e,t),o=new Set(a?.componentPropertyDefinitions.map(e=>e.id));i=new Map([...n(t)].filter(([,e])=>o.has(e))),r.set(t.id,i)}return i};for(let n of t){let t=XL(e,n)?i(n):void 0;if(t?.size&&(n.componentPropertyDefinitions=n.componentPropertyDefinitions.filter(e=>!t.has(e.id)),$L(n,t)),n.componentPropertyReferences.length>0){let t=ZL(e,n),r=t?i(t):void 0;r?.size&&(n.componentPropertyReferences=n.componentPropertyReferences.map(e=>{let t=r.get(e.propertyId);return t?{...e,propertyId:t}:e}))}let r=QL(e,n),a=r?i(r):void 0;a?.size&&(n.componentPropertyAssignments=Object.fromEntries(Object.entries(n.componentPropertyAssignments).map(([e,t])=>[a.get(e)??e,t])))}}function tR(e){return e.symbolData}function nR(e){return tR(e)?.symbolOverrides??[]}function rR(e){return e.derivedSymbolData??[]}function iR(e){return tR(e)?.uniformScaleFactor??1}function aR(e,t,n){t(e,n);for(let n of nR(e))aR(n,t,n)}function oR(e){let t=e?.slotContentIdValue?.guid;if(t)return Lk(t)?void 0:t}let sR={guid:{...Ik}};function cR(){return tn(nj,e=>({scene:[`fontFeatures`],kind:`node`,absent:e}))}let lR={name:{scene:[`name`],kind:`scalar`},opacity:{scene:[`opacity`],kind:`scalar`},fontSize:{scene:[`fontSize`],kind:`scalar`},visible:{scene:[`visible`],kind:`visible`},variableModeBySetMap:{scene:[`variableModes`],kind:`variable-modes`},textData:{scene:[`text`,`styleRuns`,`textParagraphs`],kind:`text`},styleIdForText:{scene:[`textStyleId`],kind:`text-style`},fillPaints:{scene:[`fills`],kind:`paint`},strokePaints:{scene:[`strokes`],kind:`paint`},size:{scene:[`width`,`height`],kind:`size`},targetAspectRatio:{scene:[`targetAspectRatio`],kind:`node`,absent:{}},stackSpacing:{scene:[`itemSpacing`],kind:`layout-distance`},stackCounterSpacing:{scene:[`counterAxisSpacing`],kind:`layout-distance`},stackHorizontalPadding:{scene:[`paddingLeft`],kind:`layout-distance`},stackVerticalPadding:{scene:[`paddingTop`],kind:`layout-distance`},stackPaddingRight:{scene:[`paddingRight`],kind:`layout-distance`},stackPaddingBottom:{scene:[`paddingBottom`],kind:`layout-distance`},textAutoResize:{scene:[`textAutoResize`],kind:`layout-mode`},stackChildPrimaryGrow:{scene:[`layoutGrow`],kind:`layout-mode`},stackPrimarySizing:{scene:[`primaryAxisSizing`],kind:`layout-mode`},stackCounterSizing:{scene:[`counterAxisSizing`],kind:`layout-mode`},stackChildAlignSelf:{scene:[`layoutAlignSelf`],kind:`layout-mode`},cornerRadius:{scene:[`cornerRadius`],kind:`node`,absent:0},rectangleTopLeftCornerRadius:{scene:[`topLeftRadius`],kind:`node`,absent:0},rectangleTopRightCornerRadius:{scene:[`topRightRadius`],kind:`node`,absent:0},rectangleBottomRightCornerRadius:{scene:[`bottomRightRadius`],kind:`node`,absent:0},rectangleBottomLeftCornerRadius:{scene:[`bottomLeftRadius`],kind:`node`,absent:0},rectangleCornerRadiiIndependent:{scene:[`independentCorners`],kind:`node`,absent:!1},cornerSmoothing:{scene:[`cornerSmoothing`],kind:`node`,absent:0},arcData:{scene:[`arcData`],kind:`node`,absent:{startingAngle:0,endingAngle:2*Math.PI,innerRadius:0}},count:{scene:[`pointCount`],kind:`node`},starInnerScale:{scene:[`starInnerRadius`],kind:`node`},strokeWeight:{scene:[`strokeWeight`],kind:`node`},strokeAlign:{scene:[`strokeAlign`],kind:`node`,absent:`CENTER`},borderTopWeight:{scene:[`borderTopWeight`],kind:`node`},borderRightWeight:{scene:[`borderRightWeight`],kind:`node`},borderBottomWeight:{scene:[`borderBottomWeight`],kind:`node`},borderLeftWeight:{scene:[`borderLeftWeight`],kind:`node`},borderStrokeWeightsIndependent:{scene:[`independentStrokeWeights`],kind:`node`,absent:!1},strokeCap:{scene:[`strokeCap`],kind:`node`,absent:`NONE`},strokeJoin:{scene:[`strokeJoin`],kind:`node`,absent:`MITER`},miterLimit:{scene:[`strokeMiterLimit`],kind:`node`},dashPattern:{scene:[`dashPattern`],kind:`node`,absent:[]},blendMode:{scene:[`blendMode`],kind:`node`,absent:`PASS_THROUGH`},effects:{scene:[`effects`],kind:`node`,absent:[]},locked:{scene:[`locked`],kind:`node`,absent:!1},layoutGrids:{scene:[`layoutGrids`],kind:`node`,absent:[]},minSize:{scene:[`minWidth`,`minHeight`],kind:`node`,absent:{}},maxSize:{scene:[`maxWidth`,`maxHeight`],kind:`node`,absent:{}},stackWrap:{scene:[`layoutWrap`],kind:`scalar`},stackReverseZIndex:{scene:[`itemReverseZIndex`],kind:`scalar`},frameMaskDisabled:{scene:[`clipsContent`],kind:`node`,absent:!0},styleIdForGrid:{scene:[`gridStyleId`],kind:`node`,absent:sR},styleIdForFill:{scene:[`fillStyleId`],kind:`node`,absent:sR},styleIdForStrokeFill:{scene:[`strokeStyleId`],kind:`node`,absent:sR},styleIdForEffect:{scene:[`effectStyleId`],kind:`node`,absent:sR},stackPrimaryAlignItems:{scene:[`primaryAxisAlign`],kind:`node`},stackCounterAlignItems:{scene:[`counterAxisAlign`],kind:`node`},stackPositioning:{scene:[`layoutPositioning`],kind:`node`},bordersTakeSpace:{scene:[`strokesIncludedInLayout`],kind:`scalar`},fontName:{scene:[`fontFamily`,`fontWeight`,`italic`,`fontStyle`],kind:`node`},fontVariations:{scene:[`fontVariations`],kind:`node`,absent:[]},detachOpticalSizeFromFontSize:{scene:[`opticalSizeFromFontSize`],kind:`node`,absent:!1},lineHeight:{scene:[`lineHeight`],kind:`node`,absent:{value:100,units:`PERCENT`}},letterSpacing:{scene:[`letterSpacing`],kind:`node`},paragraphSpacing:{scene:[`paragraphSpacing`],kind:`node`,absent:0},textCase:{scene:[`textCase`],kind:`node`,absent:`ORIGINAL`},textDecoration:{scene:[`textDecoration`],kind:`node`,absent:`NONE`},...cR(),paragraphIndent:{scene:[`paragraphIndent`],kind:`node`,absent:0},listSpacing:{scene:[`listSpacing`],kind:`node`,absent:0},hangingList:{scene:[`hangingList`],kind:`node`,absent:!1},leadingTrim:{scene:[`leadingTrim`],kind:`node`,absent:`NONE`},textDecorationStyle:{scene:[`textDecorationStyle`],kind:`node`,absent:`SOLID`},textDecorationThickness:{scene:[`textDecorationThickness`],kind:`node`,absent:sF},textUnderlineOffset:{scene:[`textUnderlineOffset`],kind:`node`,absent:sF},textDecorationFillPaints:{scene:[`textDecorationFills`],kind:`node`,absent:[]},textDecorationSkipInk:{scene:[`textDecorationSkipInk`],kind:`node`,absent:!0},textAlignHorizontal:{scene:[`textAlignHorizontal`],kind:`node`},textAlignVertical:{scene:[`textAlignVertical`],kind:`node`},textTruncation:{scene:[`textTruncation`],kind:`node`,absent:`DISABLED`},maxLines:{scene:[`maxLines`],kind:`node`}},uR=Object.entries(lR);new Map(Object.entries(Vs(uR.flatMap(([e,t])=>t.scene.map(n=>({scene:n,raw:e,field:t}))),e=>e.scene)).map(([e,t])=>[e,t.map(({raw:e,field:t})=>({raw:e,field:t}))]));function dR(e){return uR.flatMap(([t,n])=>n.kind===e?[t]:[])}let fR=Object.fromEntries(dR(`layout-distance`).map(e=>[lR[e].scene[0],e])),pR=[`componentKey`,`sourceLibraryKey`,`publishID`,`publishedVersion`,`sharedSymbolVersion`,`isSymbolPublishable`,`variantPropSpecs`,`componentPropDefs`,`overrideKey`],mR=[`stackChildAlignSelf`,`stackChildPrimaryGrow`,`stackPositioning`,`horizontalConstraint`,`verticalConstraint`],hR=[...pR,...mR],gR=$t({add:`ADDITION`,subtract:`SUBTRACTION`,multiply:`MULTIPLY`,divide:`DIVIDE`,negate:`NEGATE`,equal:`EQUALS`,notEqual:`NOT_EQUAL`,less:`LESS_THAN`,lessOrEqual:`LESS_THAN_OR_EQUAL`,greater:`GREATER_THAN`,greaterOrEqual:`GREATER_THAN_OR_EQUAL`,and:`AND`,or:`OR`,not:`NOT`,text:`STRINGIFY`,truthy:`IS_TRUTHY`,if:`TERNARY`});function _R(e){return e===void 0?void 0:gR[e]}let{token:vR,modeConditions:yR,modeAttribute:bR,libraryModes:xR}=J;function SR(e){return Ls(e,[vR,yR,bR,xR])}function CR(e){return sn(e)?void 0:e}function wR(e,t){return t!==void 0&&Fr(e,t)}function TR(e,t){let n=eP(e,vR)??{},r=Object.entries(n.expressions??{}).filter(([e,n])=>{if(!Object.hasOwn(t,e))return!1;let r=t[e];return typeof r!=`number`||wR(r,n.resolved)});return{unit:n.unit,expressions:CR(Object.fromEntries(r))}}function ER(e){return eP(e,yR)??{}}function DR(e){return eP(e,bR)}function OR(e){return eP(e,xR)??{}}let kR=e=>mc.includes(e),AR=e=>hc.includes(e);function jR(e){let t=(e.codeSyntax?.entries??[]).flatMap(({platform:e,value:t})=>AR(e)&&t?[[e,t]]:[]);return t.length>0?Object.fromEntries(t):void 0}function MR(e){let t=e.variableScopes?.filter(kR),n=SR(dP(e)),r={description:e.description??e.symbolDescription??``,hiddenFromPublishing:e.isPublishable===!1,scopes:t?.length?t:void 0,codeSyntax:jR(e),pluginData:n.length>0?n:void 0};return typeof e.key==`string`&&(r.key=e.key),typeof e.version==`string`&&(r.version=e.version),r}let NR=B({sessionID:G(V(),ns(),ss(0)),localID:G(V(),ns(),ss(0))}),PR=B({guid:U(NR),assetRef:U(B({key:W(),version:U(W())}))}),FR=bs(()=>B({dataType:U(W()),resolvedDataType:U(W()),value:U(B({alias:U(PR),mapValue:U(B({values:U(z(B({key:U(W()),guidKey:U(NR),value:U(FR)})))})),colorArrayValue:U(B({colors:U(z(FR))})),fontStyleValue:U(B({asString:U(FR),asFloat:U(FR),asVariations:U(FR)})),boolValue:U(vs()),floatValue:U(V()),textValue:U(W()),colorValue:U(B({r:V(),g:V(),b:V(),a:V()})),expressionValue:U(B({expressionFunction:W(),expressionArguments:U(z(FR))}))}))}));function IR(e,t,n=e=>e){let r=0,i=0,a=e=>{let o=e.value;if(!o)return;o.alias&&=t(o.alias,r++)??o.alias;let s=[...o.expressionValue?.expressionArguments??[],...o.colorArrayValue?.colors??[],o.fontStyleValue?.asString,o.fontStyleValue?.asFloat,o.fontStyleValue?.asVariations];for(let e of o.mapValue?.values??[])e.guidKey&&=n(e.guidKey,i++),s.push(e.value);for(let e of s)e&&a(e)};a(e)}function LR(e){return e.layoutScale??1}function RR(e){return YM(e.mainComponentId===null?1:LR(e))}function zR(e,t,n,r){let i=t.boundVariables[n];if(!i||e.variables.has(i)||!FM(r,i))return;let a=t.source.fig.rawNodeFields;t.source.fig.rawNodeFields={...a,...AM(a,{parameterConsumptionMap:{entries:[r]}})}}function BR(e,t,n){for(let r of DM(n)){if(r.variableData&&![`ALIAS`,`EXPRESSION`].includes(r.variableData.dataType??``))continue;let n=r.variableField&&bM[r.variableField];n&&(_y(e,t,Mi(n),t.boundVariables[n]??null),_y(e,t,`boundVariables`),zR(e,t,n,r))}}function VR(e,t){HR(e,t,iR(t))}function HR(e,t,n=1){for(let r of DM(t)){let t=r.variableField&&bM[r.variableField];if(!t)continue;e.variableBindingScales??={};let i=xj(r.variableData),a=i?.reference?i.multiplier:1,o=t===`opacity`?.01:1,s=r.variableData?.value?.expressionValue&&t!==`opacity`&&t!==`rotation`;e.variableBindingScales[t]=a*o/(s?n:1)}}function UR(e){let t=new Map;for(let n of e){if(!n.guid||typeof n.key!=`string`)continue;let e=t.get(n.key)??new Map,r=typeof n.version==`string`?n.version:``,i=e.get(r)??[],a=Q(n.guid);i.includes(a)||i.push(a),e.set(r,i),t.set(n.key,e)}return t}function WR(e){let t=UR(e),n=e=>{if(e?.guid)return[Q(e.guid)];let n=e?.assetRef;if(!n)return[];let r=t.get(n.key);return n.version?r?.get(n.version)??[]:r?.has(``)?r.get(``)??[]:r?.size===1?r.values().next().value??[]:[]};return Object.assign(e=>n(e)[0],{candidates:n})}function GR(e){return[...UR(e).values()].flatMap(e=>[...e.values()].flatMap(e=>e.slice(1)))}var KR=class extends Error{name=`UnsupportedExpressionError`};function qR(e,t,n=0){if(n>64)throw Error(`Variable expression is too deeply nested`);let{value:r,dataType:i,resolvedDataType:a}=e;if(!r)throw Error(`Missing variable value`);let o=i??a;if(o===`ALIAS`){let e=t(r.alias);if(!e)throw Error(`Unresolved variable alias`);return{aliasId:e}}if(o===`COLOR`&&r.colorValue)return structuredClone(r.colorValue);if(o===`BOOLEAN`&&r.boolValue!==void 0)return r.boolValue;if(o===`STRING`&&r.textValue!==void 0)return r.textValue;if(o===`FLOAT`&&r.floatValue!==void 0)return r.floatValue;if(o===`EASING`&&r.easingValue)return sN(r.easingValue);if(o===`EXPRESSION`)return JR(e,t,n);throw Error(`Unsupported variable value ${o}`)}function JR(e,t,n){let r=e.value;if(!r)throw Error(`Missing expression`);if(r.expressionValue?.expressionFunction===`COMPOSE_COLOR`)return ZR(e,t);let i=r.expressionValue,a=_R(i?.expressionFunction);if(!a)throw i?.expressionFunction?new KR(`Unsupported variable expression ${i.expressionFunction}`):Error(`Missing variable expression function`);let o={operator:a,operands:(i?.expressionArguments??[]).map(e=>{if((e.dataType??e.resolvedDataType)===`ALIAS`&&!t(e.value?.alias))throw new KR(`${a} uses a variable this document lacks`);return XR(qR(e,t,n+1))})},s=js(Cs([`FLOAT`,`BOOLEAN`,`STRING`,`COLOR`]),e.resolvedDataType),c=js(tk,{expression:`FORMULA`,type:s.success?s.output:YR(o),value:o});if(!c.success)throw new KR(`Invalid ${a} expression`);return c.output}function YR(e){try{return Ob(e)}catch{return}}function XR(e){if(al(e))throw new KR(`Formulas do not use easings`);if(typeof e!=`object`||!(`expression`in e))return e;if(e.expression===`FORMULA`)return e.value;throw new KR(`Unsupported nested ${e.expression} expression`)}function ZR(e,t){let n=e.value?.expressionValue,r=n?.expressionArguments;if(n?.expressionFunction!==`COMPOSE_COLOR`||r?.length!==2)throw new KR(`Unsupported variable expression ${n?.expressionFunction}`);if(r.some(e=>e.dataType===`EXPRESSION`))throw new KR(`Unsupported nested color expression`);let i=qR(r[0],t),a=qR(r[1],t);return As(yc,{expression:`COMPOSE_COLOR`,color:i,opacity:a})}function QR(e,t,n,r){let i=e.variableDataValues?.entries??[];if(!i.length)throw Error(`Missing mode values`);let a={};for(let o of i){let i=Q(o.modeID);if(!t.includes(i))continue;let s;try{s=qR(o.variableData,n);let t=e.variableResolvedType;if($R(s)&&(t===`TIMING`||t===`EASING`))throw new KR(`A formula cannot give ${e.variableResolvedType}`)}catch(t){if(!(t instanceof KR)||!r)throw t;let a=structuredClone(o.variableData),c=[],l=[];IR(a,e=>{c.push(n(e)??null)},e=>(l.push(Q(e)),e)),s={expression:`UNSUPPORTED`,function:a.value?.expressionValue?.expressionFunction??``,value:{...a},references:c,modes:l},r({sourceId:e.guid?Q(e.guid):``,modeId:i,reason:`unsupported-variable-expression`})}if($R(s)&&s.type!==e.variableResolvedType)throw Error(`Expression result type does not match ${e.variableResolvedType}`);a[i]=s}if(Object.keys(a).length===0)throw Error(`Missing mode values`);return a}function $R(e){return typeof e==`object`&&`expression`in e&&e.expression===`FORMULA`}function ez(e){return qs(e.variableSetModes??[],[e=>!e.sortPosition,e=>e.sortPosition??``])}function tz(e){let t=new Map;for(let n of e){if(n.type!==`VARIABLE_SET`||!n.guid)continue;let e=ez(n).at(0);e&&t.set(Q(n.guid),Q(e.id))}return t}function nz(e){return e.type===`VARIABLE`||e.type===`VARIABLE_SET`}function rz(e,t=e=>e){let n=e.filter(nz),r=WR(n),i=iz(n,t),a=new Map;for(let e of n)e.type===`VARIABLE`&&e.guid&&a.set(Q(e.guid),e);let o=new Map,s=e=>{if(!o.has(e)){let n=a.get(e);o.set(e,n?oz(t(n),r,i):void 0)}return o.get(e)},c=new Map,l;return{get defaultModes(){return l??=tz(n.filter(e=>e.type===`VARIABLE_SET`).map(t)),l},variableIdOf:r,collectionsReachedFrom(e){let t=c.get(e);return t||(t=sz(e,s),c.set(e,t)),t}}}function iz(e,t=e=>e){let n=new Map(e.flatMap(e=>e.type===`VARIABLE_SET`&&e.guid?[[Q(e.guid),e]]:[])),r=new Map;return e=>{let i=n.get(e);if(!i)return;let a=r.get(e);return a||(a=new Set(ez(t(i)).map(e=>Q(e.id))),r.set(e,a)),a}}function az(e,t,n){if(e.variableSetID){let r=t.candidates(e.variableSetID);if(r.length<2)return r[0];let i=e.variableDataValues?.entries?.[0]?.modeID,a=i?Q(i):void 0;return r.find(e=>a!==void 0&&n(e)?.has(a))??r[0]}let r=e.parentIndex?.guid;return r?Q(r):void 0}function oz(e,t,n){let r=az(e,t,n),i=[];for(let n of e.variableDataValues?.entries??[])Ej(n.variableData,e=>{let n=t(e);n&&i.push(n)});return{collection:r||void 0,aliases:i}}function sz(e,t){let n=new Set,r=new Set,i=[e];for(let e=i.pop();e!==void 0;e=i.pop()){if(r.has(e))continue;r.add(e);let a=t(e);a?.collection&&n.add(a.collection),ku(i,a?.aliases??[])}return n}function cz(e,t,{onUnsupported:n,onUnsupportedExpression:r,onUnsupportedType:i}={}){let a=(e,t)=>{if(!n)throw Error(`Unsupported document resource ${e.type}: ${t}`);n(structuredClone(e))};for(let n of t){if(n.type!==`VARIABLE_SET`)continue;let t=ez(n);if(!n.guid||t.length===0){a(n,`missing collection identity or modes`);continue}let r=SR(dP(n)),i=ER(n),o=OR(n);e.addCollection({id:Q(n.guid),name:n.name??`Variables`,modes:t.map(e=>{let t=Q(e.id);return{modeId:t,name:e.name,condition:i[t],libraryModeId:o[t],...e.sortPosition?{sortPosition:e.sortPosition}:{}}}),defaultModeId:Q(t[0].id),variableIds:[],modeAttribute:DR(n),pluginData:r.length>0?r:void 0,key:typeof n.key==`string`?n.key:void 0,version:typeof n.version==`string`?n.version:void 0,...n.isSoftDeleted?{deleted:!0}:{}})}dz(e,t,{report:a,onUnsupportedExpression:r,onUnsupportedType:i})}let lz=new Set([`COLOR`,`BOOLEAN`,`STRING`,`FLOAT`,`EASING`,`TIMING`]);function uz(e){return e!==void 0&&lz.has(e)}function dz(e,t,{report:n,onUnsupportedExpression:r,onUnsupportedType:i}){let a=WR(t),o=iz(t);for(let s of t){if(s.type!==`VARIABLE`)continue;let t=s.variableResolvedType;if(!uz(t)){i?i(structuredClone(s)):n(s,`unsupported type ${String(t)}`);continue}let c=az(s,a,o),l=c&&e.variableCollections.get(c);if(!s.guid||!l||!c){n(s,`unresolved collection or identity`);continue}let u={};try{Object.assign(u,QR(s,l.modes.map(e=>e.modeId),a,r))}catch(e){n(s,e instanceof Error?e.message:`Invalid mode value`);continue}let d=MR(s);e.addVariable({id:Q(s.guid),name:s.name??`Variable`,type:t,collectionId:c,valuesByMode:u,...d,...TR(s,u),...s.isSoftDeleted||l.deleted?{deleted:!0}:{}})}}function fz(e,t,n){let r=[],i=(e,a)=>{if(n(e)){r.push({match:e,top:a});return}if(!t.isInstance(e))for(let n of t.childrenOf(e))i(n,a)};for(let t of e)i(t,t);return r.length===1?{count:1,...r[0]}:{count:r.length}}function*pz(e,t){yield e;for(let n of t(e))yield*pz(n,t)}function mz(e){return e.guid?Q(e.guid):void 0}function hz(e){return e.phase!==`REMOVED`}function gz(e){return e.parentIndex?.guid?Q(e.parentIndex.guid):void 0}function _z(e,t){return RO(e.parentIndex?.position??``,t.parentIndex?.position??``)}function vz(e){let t=new Map,n=new Map;for(let r of e){let e=mz(r);if(e===void 0)continue;if(t.has(e))throw Error(`Duplicate source node ${e}`);t.set(e,r);let i=gz(r);if(i===void 0)continue;let a=n.get(i);a?a.push(r):n.set(i,[r])}for(let e of n.values())e.sort(_z);return{sources:t,children:n}}function yz(e,t){return e?.sessionID===t.sessionID&&e.localID===t.localID}function bz(e){if(!e||typeof e!=`object`||!(`sessionID`in e)||!(`localID`in e)||typeof e.sessionID!=`number`||typeof e.localID!=`number`)return;let t={sessionID:e.sessionID,localID:e.localID};return Lk(t)?void 0:t}function xz(e,t){return yz(e.guid,t)||yz(bz(e.overrideKey),t)}function Sz({children:e}){return{childrenOf:t=>e.get(mz(t)??``)??[],isInstance:e=>e.symbolData?.symbolID!==void 0}}function Cz(e){return e.componentPropRefs??[]}function wz(e){return Cz(e).some(e=>e.componentPropNodeField===`SLOT_CONTENT_ID`&&!e.isDeleted)}function Tz(e,t,n){let{count:r,match:i,top:a}=fz(e.children.get(t)??[],Sz(e),e=>xz(e,n));return{count:r,record:i,topChild:a}}function Ez(e,t,n){let r=Q(t);for(let[t,i]of n.entries()){let a=e.sources.get(r);if(!a)return!1;if(t===0&&xz(a,i))continue;let{record:o}=Tz(e,r,i);if(!o)return!1;if(t===n.length-1)return!0;if(!o.symbolData?.symbolID)return!1;r=Q(o.symbolData.symbolID)}return!1}function Dz({sources:e},t){let n=new Set;for(let r=t;r!==void 0&&!n.has(r);){n.add(r);let t=e.get(r);if(!t)return;if(t.type===`SYMBOL`)return r;r=gz(t)}}function Oz(e,t){let n=t,r=new Set;for(;!r.has(n);){r.add(n);let t=e.sources.get(n);if(t?.type!==`INSTANCE`||!t.symbolData?.symbolID)return n;n=Q(t.symbolData.symbolID)}return n}function kz(e){let t=e.value;if(t&&(t.boolValue!==void 0||t.textValue!==void 0||t.guidValue!==void 0||t.textDataValue!==void 0))return t;let n=e.varValue?.value;if(n?.symbolIdValue?.guid)return{guidValue:n.symbolIdValue.guid};if(n?.boolValue!==void 0)return{boolValue:n.boolValue};if(n?.textValue!==void 0)return{textValue:n.textValue};if(n?.textDataValue!==void 0)return{textDataValue:n.textDataValue};if(n?.slotContentIdValue)return{slotContentIdValue:n.slotContentIdValue}}function Az(e,t,n,r){let i=[...e];for(let e of t){let t=kz(e);if(!e.defID||!t)continue;let a={id:e.defID,value:structuredClone(t),origin:`assignment`};n!==void 0&&(a.rank=n),r!==void 0&&(a.ownerId=r);let o=i.findIndex(e=>yz(e.id,a.id));if(o===-1){i.push(a);continue}let s=i[o];i[o]={...a,superseded:[...s.superseded??[],structuredClone(s.value)]}}return i}function jz(e){return(e.componentPropDefs??[]).flatMap(e=>e.id&&e.initialValue?[{id:e.id,value:structuredClone(e.initialValue),origin:`default`}]:[])}function Mz(e,t,n){let r={...e};for(let i of Cz(e)){if(!i.defID||i.isDeleted)continue;let e=t.find(e=>yz(e.id,i.defID));if(!e)continue;let{value:a,origin:o}=e,s=t=>{n?.({definitionId:structuredClone(e.id),field:t,origin:o},e)};if(i.componentPropNodeField===`VISIBLE`&&a.boolValue!==void 0)r.visible=a.boolValue,s(`visible`);else if(i.componentPropNodeField===`TEXT_DATA`){let e=typeof a.textValue==`string`?a.textValue:a.textValue?.characters??a.textDataValue?.characters;e!==void 0&&(e!==r.textData?.characters&&(r.derivedTextData=void 0),r.textData={...r.textData,characters:e},s(`textData`))}else i.componentPropNodeField===`OVERRIDDEN_SYMBOL_ID`&&a.guidValue?(r.symbolData={...r.symbolData,symbolID:a.guidValue},s(`symbolData`)):i.componentPropNodeField===`SLOT_CONTENT_ID`&&a.slotContentIdValue&&s(`slotContent`)}return r}function Nz(e,t){return e.slice(1).flatMap(e=>e.assignments).filter(t).flatMap(e=>e.defID?[Q(e.defID)]:[])}function Pz(e){let t=e.symbolData?.symbolID;return e.type!==`INSTANCE`||!t||!e.variableModeBySetMap?[]:[{path:[t],props:{variableModeBySetMap:e.variableModeBySetMap}}]}function Fz(e,t){let n=[],r=[];for(let i of nR(e)){let{guidPath:e,overriddenSymbolID:a,componentPropAssignments:o,...s}=i,c=e?.guids??[];if(!c.length)continue;let l=o??[];(a||l.length)&&n.push({owner:t,declaredPath:c,path:c,swap:a,assignments:l}),Object.keys(s).length&&r.push({path:c,props:s})}return{structural:n,claims:r}}function Iz(e,t,n){for(let r of n??[]){let n=kz(r);n?.guidValue&&e.push(n.guidValue);let i=n?.slotContentIdValue?.guid;i&&(e.push(i),t.push(i))}}let Lz=[];function Rz(e,t){let n=[],r=e.symbolData?.symbolID;r&&n.push(r);for(let r of nR(e))r.overriddenSymbolID&&n.push(r.overriddenSymbolID),Iz(n,t,r.componentPropAssignments);return Iz(n,t,e.componentPropAssignments),n}function zz(e){let t=[];for(let n of e){let e=n.initialValue;e?.guidValue&&t.push(Q(e.guidValue))}return t}function*Bz({sources:e,children:t},n){let r=e.get(n);r&&(yield*pz(r,e=>{let n=mz(e);return(n===void 0?void 0:t.get(n))??[]}))}function Vz(e){let t=new Map,n=new Map,r=[],i=new Set,a=new Set,o=e=>{t.set(e,t.size),n.set(e,t.size-1),r.push(e),i.add(e)};for(let s of e.keys()){if(t.has(s))continue;o(s);let c=[{id:s,next:0}];for(;c.length>0;){let s=c[c.length-1],l=e.get(s.id)??[];if(s.next<l.length){let e=l[s.next++];t.has(e)?i.has(e)&&n.set(s.id,Math.min(n.get(s.id)??0,t.get(e)??0)):(o(e),c.push({id:e,next:0}));continue}c.pop();let u=c.at(-1);if(u&&n.set(u.id,Math.min(n.get(u.id)??0,n.get(s.id)??0)),n.get(s.id)!==t.get(s.id))continue;let d=[],f;do{if(f=r.pop(),f===void 0)break;i.delete(f),d.push(f)}while(f!==s.id);if(d.length>1||l.includes(s.id))for(let e of d)a.add(e)}}return a}function*Hz(e,t){let n=new Set;for(let r=t;r!==void 0;r=e(r)){if(n.has(r))return;n.add(r),yield r}}function Uz(e,t){let n=new Map;return r=>{let i=[],a=null;for(let o=r;o!==void 0;o=e(o)){let e=n.get(o);if(e!==void 0){a=e;break}if(i.includes(o))break;if(i.push(o),t.has(o)){a=o;break}}for(let e of i)n.set(e,a);return a}}function Wz(e,t){let n=new Set;for(let[,e]of t)for(let t of e)n.add(t);let r=Uz(e,n),i=new Map,a=(e,t)=>{let n=i.get(e);if(!n)i.set(e,[...t]);else for(let e of t)n.push(e)};for(let[e,n]of t){let t=r(e);t!==null&&a(t,n)}for(let t of n){let n=e(t),i=n===void 0?null:r(n);i!==null&&a(i,[t])}return i}function Gz(e,t){let n=new Map;for(let[t,r]of e)for(let e of r){let r=n.get(e);r?r.push(t):n.set(e,[t])}let r=new Set(t),i=[...t];for(let e=i.pop();e!==void 0;e=i.pop())for(let t of n.get(e)??[])r.has(t)||(r.add(t),i.push(t));return r}function Kz(e){let t=[],n=new Map,r=[],i=new Map;return{add(e){let a=mz(e);if(a===void 0)return;let o=Rz(e,Lz);for(let e of Lz)i.set(Q(e),a);Lz.length=0;let s=e.componentPropDefs;if(!s){o.length>0&&t.push([a,o.map(Q)]);return}let c=zz(s);c.length>0&&n.set(a,c),s.some(e=>e.parentPropDefId)&&r.push(a);let l=[...o.map(Q),...c];l.length>0&&t.push([a,l])},slotAssigners:()=>i,reaching(){let i=[...t],a=new Map,o=(t,r)=>{if(t===void 0||r.has(t))return[];let i=a.get(t);if(i)return i;r.add(t);let s=n.get(t)??[],c=o(e(t),r),l=s;return s.length===0?l=c:c.length>0&&(l=[...s,...c]),a.set(t,l),l};for(let t of r){let n=o(e(t),new Set([t]));n.length>0&&i.push([t,[...n]])}let s=Wz(e,i),c=Vz(s);if(c.size===0)return c;let l=Gz(s,c);for(let[t,n]of i)if(n.some(e=>l.has(e)))for(let n of Hz(e,t))l.add(n);return l}}}function qz(e){let t=Kz(t=>{let n=e.sources.get(t);return n&&gz(n)});for(let n of e.sources.values())t.add(n);return{reaching:t.reaching(),slotAssigners:t.slotAssigners()}}function Jz({sources:e}){let t=[];for(let[n,r]of e){let i=gz(r);(i===void 0||!e.has(i))&&t.push({id:n,document:r.type===`DOCUMENT`})}return[...t.filter(e=>e.document),...t.filter(e=>!e.document)].map(e=>e.id)}function Yz(e,t){let n=[];for(let r of Bz(e,t)){let i=mz(r),a=gz(r);i!==void 0&&i!==t&&r.type===`SYMBOL`&&a!==void 0&&Dz(e,a)===t&&n.push({ownerId:i,componentId:i,held:!0})}return n}function Xz(e){let t=e.whole(),{reaching:n,slotAssigners:r}=e.references(),i=t=>{let n=new Set;for(let i=t;!n.has(i);){if(n.add(i),Dz(e.order,i)!==void 0)return i;let t;for(let n=i;n!==void 0&&t===void 0;){t=r.get(n);let i=e.order.sources.get(n);n=i&&gz(i)}if(t===void 0)return i;i=t}return t},a=new Set,o=new Map,s=[],c=e=>{let t=s.findIndex(t=>t.componentId===e);return s.slice(t+1).find(e=>e.enteredBy!==null)?.enteredBy??void 0},l=(r,u)=>{o.set(r,`walking`),s.push({componentId:r,enteredBy:u});let d=new Map;for(let t of Bz(e.order,r)){let e=mz(t);e!==void 0&&d.set(e,d.size)}let f=Yz(e.order,r),p=()=>[...e.discover(t,r,a).map(e=>({...e,ownerId:i(e.ownerId)})).filter(({ownerId:t})=>Dz(e.order,t)===r),...f].toSorted((e,t)=>(d.get(e.ownerId)??0)-(d.get(t.ownerId)??0)),m=new Set,h=p();for(let e=0;e<h.length;e++){let{ownerId:r,componentId:i,held:s}=h[e],u=`${r} ${i}`;if(a.has(r)||m.has(u))continue;m.add(u);let d=Oz(t,i),f=o.get(d);if(f===`walking`){let e=s?c(d):r;e!==void 0&&a.add(e)}else if(f===void 0&&n.has(d)&&t.sources.get(d)?.type===`SYMBOL`){let t=a.size;l(d,s?null:r),a.size!==t&&(h=p(),e=-1)}}s.pop(),o.set(r,`done`)};for(let t of Jz(e.order))for(let r of Bz(e.order,t)){let e=mz(r);e!==void 0&&r.type===`SYMBOL`&&n.has(e)&&!o.has(e)&&l(e,null)}return a}function Zz(e){let t;return{ensure(n,r){if(!(t||!e.references().reaching.has(n))){t=Xz(e);for(let e of t)r?.(e)}},dropped:()=>t??new Set}}function Qz(e,t){let n=e.properties;t.derivedTextData&&(n.derivedTextData=t.derivedTextData),t.fontSize!==void 0&&(n.fontSize=t.fontSize),t.lineHeight!==void 0&&(n.lineHeight=t.lineHeight),t.letterSpacing!==void 0&&(n.letterSpacing=t.letterSpacing),t.size&&(n.size=t.size,e.derivedSize=t.size),t.transform&&(n.transform=t.transform,e.derivedPlacement=!0);let{fillGeometry:r,strokeGeometry:i,vectorData:a}=t;r&&(n.fillGeometry=r,e.inheritedOutlineScale&&(e.inheritedOutlineScale.fill={x:1,y:1})),i&&(n.strokeGeometry=i,e.inheritedOutlineScale&&(e.inheritedOutlineScale.stroke={x:1,y:1})),a&&(n.vectorData=a)}let $z={styleIdForFill:[`fillPaints`,`backgroundPaints`,`backgroundColor`],styleIdForStrokeFill:[`strokePaints`],styleIdForText:[`fontName`,`fontVersion`,`fontSize`,`semanticWeight`,`semanticItalic`,`lineHeight`,`letterSpacing`,`textTracking`,`textDecoration`,`textCase`,...rj,`paragraphSpacing`,`paragraphIndent`,`listSpacing`,`leadingTrim`],styleIdForEffect:[`effects`],styleIdForGrid:[`layoutGrids`]};function eB(e){if(!Qt(e)||!Qt(e.guid))return!1;let{sessionID:t,localID:n}=e.guid;return t===Ik.sessionID&&n===Ik.localID}function tB(e,t){let n=e?.[t];if(n!==void 0||!(t in lR))return n;let r=lR[t];return`absent`in r?r.absent:void 0}function nB(e,t,n){for(let r of Object.keys($z)){if(!eB(t[r]))continue;let i=$z[r];for(let r of i){if(r in t)continue;let i=tB(n,r);i===void 0?Reflect.deleteProperty(e.properties,r):t[r]=structuredClone(i)}}}let rB={fontSize:[`FONT_SIZE`],fontName:[`FONT_FAMILY`,`FONT_STYLE`],lineHeight:[`LINE_HEIGHT`],letterSpacing:[`LETTER_SPACING`],textDecoration:[],textCase:[],paragraphSpacing:[`PARAGRAPH_SPACING`],paragraphIndent:[`PARAGRAPH_INDENT`],listSpacing:[],leadingTrim:[]};function iB(e){return new Set(DM(e).flatMap(e=>e.variableField===void 0?[]:[e.variableField]))}function aB(e,t){return rB[t].some(t=>e.has(t))}function oB(e,t){return(e??[]).filter(e=>e.variableField===void 0||!t.has(e.variableField))}function sB(e,t){for(let n of xM){let r=e[n];if(!r)continue;let i=oB(r.entries,t);i.length===0?Reflect.deleteProperty(e,n):e[n]={...r,entries:i}}}function cB(e,t,n){let r=DM(t).filter(e=>e.variableField!==void 0&&n.has(e.variableField));if(sB(e.properties,n),r.length===0)return;let i=structuredClone(r),a=e.properties.parameterConsumptionMap?.entries??[];e.properties.parameterConsumptionMap={entries:[...a,...i]},HR(e,{parameterConsumptionMap:{entries:i}})}function lB(e,t,n){if(`styleIdForText`in t)return;let r=iB(t),i=qP.filter(e=>e in t||aB(r,e));if(i.length===0)return;let a=n(e.properties.styleIdForText);if(!a)return;let o=iB(a),s=e=>a[e]??ZP[e],c=i.filter(e=>s(e)!==void 0||aB(o,e));for(let n of c){let r=s(n);Reflect.deleteProperty(t,n),r!==void 0&&Object.assign(e.properties,{[n]:structuredClone(r)})}let l=new Set(c.flatMap(e=>rB[e]));sB(t,l),cB(e,a,l)}let uB=[`fontSize`,`fontName`,`fontVariations`,`detachOpticalSizeFromFontSize`,`letterSpacing`,`lineHeight`,`textCase`,`textAlignHorizontal`,`textAlignVertical`,`textAutoResize`,`styleIdForText`,`fontVariantCommonLigatures`,`fontVariantContextualLigatures`];function dB(e,t){if(`derivedTextData`in t)return;let n=t.textData;(n!==void 0&&Object.entries(n).some(([t,n])=>!L(n,e.textData?.[t]))||uB.some(n=>n in t&&!L(e[n],t[n])))&&(e.derivedTextData=void 0)}function fB(e,t){if(!t)return[];let n=bz(e.get(Q(t))?.overrideKey);return n?[t,n]:[t]}function pB(e,t,n){let r=e.symbolData?.symbolID;return t?[...r?[r]:[],...n].filter(e=>!yz(e,t)):[]}function mB(e,t){return e.type===`INSTANCE`&&!e.symbolData?.symbolID&&yz(e.guid,t)}function hB(e,t,n,r,i,a){let o=n.symbolData?.symbolID,s=pB(t,o,r),c=[...fB(e,t.symbolData?.symbolID),...fB(e,o)],l=e=>c.some(t=>yz(t,e)),u=[{assignments:n.componentPropAssignments??[],rank:a,ownerId:mz(t)}],d=[],f,p=(n,r)=>{if(!mB(t,n)){if(!o&&t.type!==`INSTANCE`)throw Error(`Swap target is not an instance`);o&&!yz(o,n)&&s.push(o),o=n,f=r;for(let t of fB(e,o))l(t)||c.push(t)}};for(let e of i){let t=e.path.length===0||l(e.path[0]);if(!t||e.path.length>1){d.push(t?{...e,path:e.path.slice(1)}:e);continue}e.swap&&p(e.swap,e.owner),e.assignments.length&&u.push({assignments:e.assignments,rank:e.owner.rank,ownerId:e.owner.id})}return{effective:o,replaced:s,swappedBy:f,groups:u,descendant:d}}function gB(e,t){let n=e.get(t.sourceId);if(n?.type===`INSTANCE`)return t.properties.name;let r=n?.parentIndex?.guid,i=r?e.get(Q(r)):void 0;return i?.isStateGroup===!0?i.name:t.properties.name}function _B(e,t){let n=oR(t.varValue?.value);return!!n&&!e.has(Q(n))}function vB(e,t){return t?{mainComponentId:t.mainComponentId??t.sourceId,mainComponentOverrideKey:t.mainComponentOverrideKey??t.overrideKey,propertyClaims:[...t.propertyClaims],variableBindingScales:{...t.variableBindingScales},hasOwnName:e.get(t.sourceId)?.type===`INSTANCE`&&t.hasOwnName}:{mainComponentId:null,mainComponentOverrideKey:void 0,propertyClaims:[],variableBindingScales:{},hasOwnName:!1}}function yB(e){e.scaleSavedInOwnEffectBindings=tR(e.properties)?.uniformScaleFactor}function bB(e,t,n,r,{effective:i,replaced:a,groups:o},{base:s,children:c},l){let u=n.symbolData?.symbolID,[,d]=fB(e,u),f={sourceId:t,sourceComponentId:u,sourceComponentOverrideKey:d,...vB(e,s),bindingClaims:l,overrideKey:bz(r.overrideKey),properties:{...s&&nn(s.properties,hR),...r,...i?{symbolData:{...r.symbolData,symbolID:i}}:{},...jM(s?.properties??{},r)},children:c};return r.effects&&yB(f),r.type===`INSTANCE`&&(f.properties.componentPropAssignments=o.flatMap(e=>e.assignments).filter(t=>!_B(e,t)),f.ownerAssignedProperties=Nz(o,t=>!_B(e,t))),s&&a.length&&!f.hasOwnName&&(f.properties.name=s.defaultInstanceName??s.properties.name),f.defaultInstanceName=gB(e,f),f}let xB={childrenOf:e=>e.children,isInstance:e=>e.mainComponentId!==null};function SB(e){return pz(e,e=>e.children)}var CB=class extends Error{diagnostic;constructor(e,t){super(t),this.diagnostic=e,this.name=`InstancePathError`}},wB=class extends Error{count;constructor(e,t){super(`Expected one instance-path target for ${Q(t)}; found ${e}`),this.count=e,this.name=`SegmentError`}};function TB(e,t,n,r){return new CB({ownerId:e,mainComponentId:t,path:structuredClone(n),reason:r.count===0?`missing-target`:`ambiguous-target`},`Override declared by ${e}, path [${n.map(Q).join(`, `)}]: ${r.message}`)}function EB(e,t){let n=Q(t),{count:r,match:i}=fz(e.children,xB,e=>yz(e.overrideKey,t)||e.sourceId===n);if(!i)throw new wB(r,t);return i}function DB(e,t){return yz(e.properties.symbolData?.symbolID,t)||yz(e.mainComponentOverrideKey,t)||yz(e.sourceComponentOverrideKey,t)||yz(e.sourceComponentId,t)}function OB(e,t){let n=e;for(let[r,i]of t.entries())r===0&&DB(e,i)||(n=EB(n,i));return n}function kB(e,t,n=()=>new Set){return{index:e,options:t,assignedFields:new WeakMap,replacedComponents:new WeakMap,dropped:n}}function AB(e,t,n){let r=t=>{let n=e.sources.get(t);return n&&gz(n)},i=new Set;for(let e=r(n);e!==void 0;e=r(e)){if(e===t)return!0;if(i.has(e))return!1;i.add(e)}return!1}function jB(e){let t=[e.mainComponentId??e.sourceId],n=e=>{if(e.slotContentId!==void 0&&t.push(e.slotContentId),!xB.isInstance(e))for(let t of e.children)n(t)};for(let t of e.children)n(t);return t}function MB({index:e,dropped:t},n,r){let i=t();if(i.size===0)return!1;let a=jB(n);for(let t of i){let n=e.sources.get(t);if(n&&xz(n,r)&&a.some(n=>AB(e,n,t)))return!0}return!1}function NB({index:e,assignedFields:t},n,r,i,a){let o=t.get(i),s=Object.fromEntries(Object.entries(a.props).filter(([e])=>{let t=o?.get(e);return t===void 0||t>r}));lB(i,s,e.textStyle),Object.keys(s).length!==0&&(nB(i,s,e.sources.get(i.sourceId)),HR(i,s),dB(i.properties,s),Object.assign(i.properties,yj(s),MM(i.properties,s)),`name`in s&&(i.hasOwnName=!0),`effects`in s&&yB(i),n.propertyClaims.push({declaredBy:n.sourceId,path:structuredClone(a.path),properties:s}))}function PB(e,t,n){let{index:r,replacedComponents:i}=e,a=t;for(let[t,o]of n.entries()){let s=n.slice(t);if((i.get(a)??[]).some(e=>Ez(r,e,s)))return!0;if(!(t===0&&DB(a,o)))try{a=EB(a,o)}catch(t){if(!(t instanceof wB))throw t;return t.count===0&&MB(e,a,o)}}return!1}function FB(e,t,n){try{return OB(t,n)}catch(r){if(!(r instanceof wB))throw r;let i=TB(t.sourceId,t.mainComponentId,n,r);if(i.diagnostic.reason===`missing-target`&&PB(e,t,n))return;let{options:a}=e;if(!a.onUnresolvedProperty)throw i;a.onUnresolvedProperty(i.diagnostic);return}}function IB(e,t,n,r){for(let i of r){let r=FB(e,t,i.path);r&&NB(e,t,n,r,i)}}function LB(e,t,n){if(!e.options.derivedBounds)return;let r=n.derivedSymbolData;for(let n of r??[]){let r=n.guidPath?.guids;if(!r?.length)continue;let i=FB(e,t,r);!i||i===t||Qz(i,n)}}function RB(e,t,n){if(t===1&&n===1)return;let r=e.inheritedOutlineScale??{fill:{x:1,y:1},stroke:{x:1,y:1}};e.inheritedOutlineScale={fill:{x:r.fill.x*t,y:r.fill.y*n},stroke:{x:r.stroke.x*t,y:r.stroke.y*n}}}function zB(e,t,n){if(!t?.properties.size||!n.size)return;let r=iR(n);BB(e,{x:t.properties.size.x*r,y:t.properties.size.y*r},n.size)}function BB(e,t,n){if(t.x===n.x&&t.y===n.y)return;let r=e.properties.stackMode&&e.properties.stackMode!==`NONE`;for(let i of e.children){let e=i.properties;if(r&&e.stackPositioning!==`ABSOLUTE`||!e.size)continue;let a=e.transform??{m00:1,m01:0,m02:0,m10:0,m11:1,m12:0},o=L_({x:a.m02,y:a.m12,width:e.size.x,height:e.size.y},{width:t.x,height:t.y},{width:n.x,height:n.y},UF(e.horizontalConstraint),UF(e.verticalConstraint),pI(e)),s={x:o.width,y:o.height};BB(i,e.size,s),e.type===`VECTOR`&&e.size.x>0&&e.size.y>0&&RB(i,s.x/e.size.x,s.y/e.size.y),e.size=s,e.transform=VB(a,o)}}function VB(e,t){let n={...e,m02:t.x,m12:t.y};return t.flipsX&&(n.m00=-e.m00,n.m10=-e.m10,n.m02+=t.width*e.m00,n.m12+=t.width*e.m10),t.flipsY&&(n.m01=-e.m01,n.m11=-e.m11,n.m02+=t.height*e.m01,n.m12+=t.height*e.m11),n}let HB={x:!1,y:!1};function UB(e){let{layoutMode:t,primaryAxisSizing:n,counterAxisSizing:r}=mI(e);if(t!==`HORIZONTAL`&&t!==`VERTICAL`)return HB;let[i,a]=t===`HORIZONTAL`?[n,r]:[r,n];return{x:i===`HUG`,y:a===`HUG`}}function WB(e,t){if(e.stackPositioning===`ABSOLUTE`||t!==`HORIZONTAL`&&t!==`VERTICAL`)return HB;let n=(e.stackChildPrimaryGrow??0)>0,r=e.stackChildAlignSelf===`STRETCH`;return t===`HORIZONTAL`?{x:n,y:r}:{x:r,y:n}}function GB(e,t){let{occurrence:n,replacementSize:r,ownBound:i,laidOutAt:a,childrenAt:o}=e,s=n.properties,c=s.size??a,l=UB(s),u=WB(s,t?.properties.stackMode),d=(e,t)=>l[e]&&!u[e]&&!i.has(t)&&c[e]===a[e],f={x:d(`x`,gM.width)?r.x:c.x,y:d(`y`,gM.height)?r.y:c.y};BB(n,o,f),s.size=f}function KB(e,t){let n=e.map(({occurrence:e})=>e.properties.size);t(),e.forEach((e,t)=>{let r=n[t],i=e.occurrence.properties.size;!r||!i||r.x===i.x&&r.y===i.y||(e.childrenAt={x:r.x>0?e.childrenAt.x*i.x/r.x:e.childrenAt.x,y:r.y>0?e.childrenAt.y*i.y/r.y:e.childrenAt.y})})}function qB({x:e,y:t},n){return{x:e*n,y:t*n}}function JB(e){let t=new Map;for(let n of SB(e))for(let e of n.children)t.set(e,n);return t}function YB(e,t,n){let r=new Map(t.map(e=>[e.occurrence,e])),i=new Map;for(let t of n)for(let n=e.get(t.occurrence);n;n=e.get(n)){let e=r.get(n);if(!e)continue;let a=i.get(e);a?a.push(t):i.set(e,[t])}return i}function XB(){let e=[],t=t=>e.slice(t);return{mark:()=>e.length,wait(t){t.ownerRank<0?GB(t,void 0):e.push(t)},fit(n,r,i){let a=t(i),o=a.filter(({ownerRank:e})=>e>=r);if(!o.length)return;let s=a.filter(({ownerRank:e})=>e<r);e.length=i;for(let t of s)e.push(t);let c=JB(n),l=YB(c,o,a);for(let e of o.reverse())KB(l.get(e)??[],()=>GB(e,c.get(e.occurrence)))},scale(e,n,r){if(r(),n!==1)for(let r of t(e))r.replacementSize=qB(r.replacementSize,n),r.laidOutAt=qB(r.laidOutAt,n),r.childrenAt=qB(r.childrenAt,n)},resize(e,n){KB(t(e),n)}}}let ZB=new Set,QB=new WeakMap;function $B(e,t,n){for(let r of DM(e))Ej(r.variableData,e=>{let r=t(e);r&&n.add(r)});for(let r of e.textData?.styleOverrideTable??[])$B(r,t,n);for(let r of nR(e))$B(r,t,n)}function eV(e){let t=tR(e)?.symbolID,n=nR(e).flatMap(({overriddenSymbolID:e})=>e?[e]:[]);return t?[t,...n]:n}function tV({sources:e,children:t,variables:n}){let r=i=>{let a=QB.get(i);if(a)return a;QB.set(i,ZB);let o=new Set;$B(i,n.variableIdOf,o);let s=new Set;for(let e of o)for(let t of n.collectionsReachedFrom(e))s.add(t);let c=e=>{for(let t of e?r(e):ZB)s.add(t)},l=mz(i),u=l?t.get(l):void 0;for(let e of u??[])c(e);for(let t of eV(i))c(e.get(Q(t)));let d=s.size?s:ZB;return QB.set(i,d),d};return r}let nV=new WeakMap;function rV(e,t,n){let r=nV.get(e)??new Map;r.set(t,n),nV.set(e,r)}function iV(e,t){return Reflect.get(e,t)??nV.get(e)?.get(t)}function aV(e,t){let n=nV.get(e);n&&nV.set(t,new Map(n))}let oV=(e,t)=>({x:e.x*t,y:e.y*t}),sV=[`paragraphSpacing`,`paragraphIndent`,`listSpacing`],cV=[`lineHeight`,`letterSpacing`],lV=[`textDecorationThickness`,`textUnderlineOffset`],uV=[...cV,...lV];function dV(e,t){for(let n of sV){let r=e[n];r!==void 0&&(e[n]=r*t)}for(let n of cV){let r=e[n];r?.units===`PIXELS`&&(e[n]={...r,value:Nr(r.value,t)})}for(let n of lV){let r=e[n];r?.units===`PIXELS`&&r.value!==void 0&&(e[n]={...r,value:r.value*t})}}function fV(e,t){if(e.fontSize!==void 0&&(e.fontSize=Nr(e.fontSize,t)),dV(e,t),e.textData?.styleOverrideTable){e.textData=structuredClone(e.textData);for(let n of e.textData.styleOverrideTable??[])fV(n,t)}if(!e.derivedTextData)return;let n=structuredClone(e.derivedTextData);n.layoutSize&&=oV(n.layoutSize,t),n.truncatedHeight!==void 0&&(n.truncatedHeight*=t);for(let e of n.glyphs??[])e.position=oV(e.position,t),e.fontSize=Nr(e.fontSize,t);for(let e of n.baselines??[])e.position=oV(e.position,t),e.width*=t,e.lineHeight*=t,e.lineAscent*=t,e.lineY!==void 0&&(e.lineY*=t);e.derivedTextData=n}let pV=[`stackPadding`,...Object.values(fR)],mV=[`strokeWeight`,`cornerRadius`,`rectangleTopLeftCornerRadius`,`rectangleTopRightCornerRadius`,`rectangleBottomLeftCornerRadius`,`rectangleBottomRightCornerRadius`],hV=[`fontSize`,...sV,...uV,`textData`,`derivedTextData`],gV=[`minSize`,`maxSize`],_V=[...pV,...mV,...hV,...gV,`dashPattern`,`effects`,`size`,`transform`];function vV(e,t){for(let n of mV){let r=e[n];typeof r==`number`&&(e[n]=r*t)}for(let n of gV){let r=e[n]?.value;r&&(e[n]={value:{x:r.x*t,y:r.y*t}})}e.dashPattern&&=e.dashPattern.map(e=>e*t),e.effects&&=e.effects.map(e=>({...e,offset:e.offset?{x:e.offset.x*t,y:e.offset.y*t}:e.offset,radius:typeof e.radius==`number`?e.radius*t:e.radius,spread:typeof e.spread==`number`?e.spread*t:e.spread}))}function yV(e,t){let n=iR(t);if(!Number.isFinite(n)||n<=0)throw Error(`Invalid instance uniform scale`);if(n!==1){for(let t of SB(e)){t.layoutScale=(t.layoutScale??1)*n;for(let e of Object.keys(t.variableBindingScales??{}))t.variableBindingScales&&e!==`opacity`&&e!==`rotation`&&(t.variableBindingScales[e]*=n);let e=t.properties;fV(e,n),vV(e,n);for(let t of pV){let r=e[t];typeof r==`number`&&(e[t]=r*n)}e.type===`VECTOR`&&RB(t,n,n),e.size&&={x:e.size.x*n,y:e.size.y*n},e.transform&&={...e.transform,m02:e.transform.m02*n,m12:e.transform.m12*n},t.derivedSize&&={x:t.derivedSize.x*n,y:t.derivedSize.y*n}}for(let n of _V){let r=t[n];r!==void 0&&Object.assign(e.properties,{[n]:structuredClone(r)})}}}let bV=[`fillPaints`,`styleIdForFill`];function xV(e,t){let n=t?dM(t):[];return dM(e).filter(e=>!n.some(t=>L(t,e)))}function SV(e,t,n){let r=xV(e,t);return r.length===0?{}:{variableModeBySetMap:mM(n??{},{variableModeBySetMap:{entries:r}}).variableModeBySetMap}}function CV(e,t){return e.type===`INSTANCE`&&!!t&&!yz(e.symbolData?.symbolID,t)}function wV(e,t){return t?e.get(Q(t)):void 0}function TV(e,t,n){return CV(t,n)?SV(t,wV(e,t.symbolData?.symbolID),wV(e,n)):t}function EV(e,t){let n=xV(e.props,t),r=n.length?{...e.props,variableModeBySetMap:{entries:n}}:nn(e.props,[`variableModeBySetMap`]);return sn(r)?[]:[{...e,props:r}]}function DV(e,t,n,r,i){if(!CV(t,n))return r;let a=wV(e,t.symbolData?.symbolID);return r.flatMap(e=>e.path.length===1&&i(e.path[0])&&e.props.variableModeBySetMap?EV(e,a):[e])}function OV(e,t){let n=DM(t);return DM(e).filter(e=>!n.some(t=>L(t,e)))}function kV(e,t){let n=new Set(t.map(({variableField:e})=>e));return new Set(DM(e).filter(({variableData:e})=>CM(e?.dataType)).map(({variableField:e})=>e).filter(e=>!n.has(e)))}function AV(e,t,n){let r=e.size,i=t.size;if(!r||!i)return e;let a=kV(t,n),o=iR(e);return{...e,size:{x:a.has(gM.width)?i.x*o:r.x,y:a.has(gM.height)?i.y*o:r.y}}}function jV(e,t,n){let r=t?OV(e,t):[...DM(e)],i=AV({...nn(e,[...bV,`variableModeBySetMap`]),...SV(e,t,n)},n,r);if(!t)return i;let a=nn(i,xM);return r.length?{...a,parameterConsumptionMap:{entries:r}}:a}let MV=new Set([`guid`,`parentIndex`,`type`,`phase`,`name`,`overrideKey`,`symbolData`,`transform`,`size`,`horizontalConstraint`,`verticalConstraint`,`stackPositioning`,...xM]),NV=new Set(_V),PV={CORNER_RADIUS:[`cornerRadius`],RECTANGLE_TOP_LEFT_CORNER_RADIUS:[`rectangleTopLeftCornerRadius`],RECTANGLE_TOP_RIGHT_CORNER_RADIUS:[`rectangleTopRightCornerRadius`],RECTANGLE_BOTTOM_LEFT_CORNER_RADIUS:[`rectangleBottomLeftCornerRadius`],RECTANGLE_BOTTOM_RIGHT_CORNER_RADIUS:[`rectangleBottomRightCornerRadius`],STROKE_WEIGHT:[`strokeWeight`],BORDER_TOP_WEIGHT:[`borderTopWeight`],BORDER_BOTTOM_WEIGHT:[`borderBottomWeight`],BORDER_LEFT_WEIGHT:[`borderLeftWeight`],BORDER_RIGHT_WEIGHT:[`borderRightWeight`],STACK_SPACING:[`stackSpacing`],STACK_COUNTER_SPACING:[`stackCounterSpacing`],STACK_PADDING_LEFT:[`stackHorizontalPadding`,`stackPadding`],STACK_PADDING_TOP:[`stackVerticalPadding`,`stackPadding`],STACK_PADDING_RIGHT:[`stackPaddingRight`],STACK_PADDING_BOTTOM:[`stackPaddingBottom`],GRID_ROW_GAP:[`gridRowGap`],GRID_COLUMN_GAP:[`gridColumnGap`],MIN_WIDTH:[`minSize`],MIN_HEIGHT:[`minSize`],MAX_WIDTH:[`maxSize`],MAX_HEIGHT:[`maxSize`],VISIBLE:[`visible`],OPACITY:[`opacity`],TEXT_DATA:[`textData`],FONT_FAMILY:[`fontName`],FONT_STYLE:[`fontName`],FONT_SIZE:[`fontSize`],LETTER_SPACING:[`letterSpacing`],LINE_HEIGHT:[`lineHeight`],PARAGRAPH_SPACING:[`paragraphSpacing`],PARAGRAPH_INDENT:[`paragraphIndent`]},FV=new Set([`styleIdForFill`,`styleIdForStrokeFill`,`styleIdForEffect`,`styleIdForGrid`,`styleIdForText`]),IV={styleIdForStrokeFill:[`strokePaints`],styleIdForEffect:[`effects`],styleIdForGrid:[`layoutGrids`],styleIdForText:qP};function LV(e){return MV.has(e)||e.startsWith(`stackChild`)}function RV(e,t,n,r){let i=iR(t)!==1,a=(e,t)=>FV.has(t)?iV(e,t):Reflect.get(e,t),o=(e,o)=>!LV(o)&&!r.has(o)&&!(i&&NV.has(o))&&L(e,Reflect.get(t,o))&&L(a(t,o),a(n,o)),s=new Set(Object.entries(IV).flatMap(([t,n])=>{let r=Reflect.get(e,t);return r!==void 0&&!o(r,t)?n:[]})),c=new Set(DM(e).flatMap(({variableField:e})=>e&&PV[e]||[]));return rn(e,(e,t)=>!s.has(t)&&!c.has(t)&&o(e,t))}function zV(e,t){return e&&t?{component:t,properties:e.properties}:void 0}function BV(e,t){return!t||yz(e.symbolData?.symbolID,t.component)}function VV(e,t,n,r,i){if(!r||n.type!==`INSTANCE`||BV(t,r))return n;let a=t.symbolData?.symbolID,o=a&&e.get(Q(a)),s=jV(n,o,r.properties);return o?RV(s,t,o,new Set(i.map(e=>e.field))):s}function HV(e,t,n,r,i,a){let o=i?.properties.size,s=r.properties.size;if(n.type!==`INSTANCE`||BV(t,i)||!o||!s)return;let c=wV(e,t.symbolData?.symbolID),l=c?OV(n,c):DM(n),u=iR(n);return{occurrence:r,ownerRank:a,replacementSize:{x:o.x*u,y:o.y*u},ownBound:new Set(l.map(({variableField:e})=>e)),laidOutAt:structuredClone(s),childrenAt:structuredClone(s)}}let UV=new Map,WV=[],GV=new WeakMap,KV=new WeakMap;function qV(e){let t=e?.variableModeBySetMap;if(!e||typeof t!=`object`||!t)return;let n=GV.get(t);if(n)return n;let r=pM(e);return GV.set(t,r),r}function JV(e,...t){let n=t.filter(e=>!!e?.size);if(n.length===0)return e;let r=new Map(e);for(let[t,i]of n.flatMap(e=>[...e])){let n=i??e.get(t);n?r.set(t,n):r.delete(t)}return r}function YV(e){let t=KV.get(e);if(t)return t;let n=new Map;return KV.set(e,n),n}function XV(e){return e.flatMap(({path:e,props:t})=>{let n=qV(t);return n&&e.length?[{path:e,modes:n}]:[]})}function ZV(e,t){return e.flatMap(e=>{let n=t(e.path[0])?e.path.slice(1):e.path;return n.length?[{path:n,modes:e.modes}]:[]})}function QV(e){if(e.length<2)return e[0];let t=new Map;for(let[n,r]of e.flatMap(e=>[...e]))t.has(n)||t.set(n,r);return t}function $V(e,t){let n=[],r=[],i=[];for(let a of e)if(!xz(t,a.path[0]))i.push(a);else if(a.path.length===1)n.push(a.modes);else{let e={path:a.path.slice(1),modes:a.modes};r.push(e),i.push(e)}if(!(n.length===0&&r.length===0))return{ending:QV(n),continuing:r,passing:i}}function eH(e){let{sources:t,variables:n}=e,r=YV(t),i=tV(e),a=e=>e?t.get(Q(e)):void 0,o=e=>{let n=r.get(e);if(n)return n;let i=t.get(e),s=i?gz(i):void 0,c=s?o(s):UV,l=i?.type===`INSTANCE`?a(i.symbolData?.symbolID):void 0,u=JV(c,qV(i)??qV(l));return r.set(e,u),u},s=(e,t)=>e.get(t)??n.defaultModes.get(t),c=(e,t,n)=>{let r=o(n);if(e.placed===r)return!1;let a=i(t),c=e.expandedComponent?i(e.expandedComponent):a,l=t=>(a.has(t)||c.has(t))&&s(e.placed,t)!==s(r,t);return[...e.placed.keys(),...r.keys()].some(l)},l=(e,t)=>{let n=e.symbolData?.symbolID,r=[a(t),a(n)];return e=>yz(e,t)||yz(n,e)||r.some(t=>t!==void 0&&xz(t,e))},u=(e,n,r,i)=>{let a=r.filter(({path:e})=>e.length===1&&i(e[0]));return a.length===0?[]:XV(DV(t,e,n,a,i)).map(({modes:e})=>e)};return{atParentOf(e){let n=t.get(e),r=n?gz(n):void 0;return{placed:r?o(r):UV,descendantClaims:WV}},enter(e,n,r,i){if(e.expandedComponent===n)return e;let o=e.descendantClaims.length?$V(e.descendantClaims,n):void 0,s=a(r),c=s?r:void 0,d=qV(TV(t,n,c)),f=o?.ending;if(!r)return!d&&!o?e:{placed:JV(e.placed,d,f),descendantClaims:o?.passing??e.descendantClaims};let p=l(n,r),m=u(n,c,i,p),h=[...o?.continuing??WV,...XV(i)];return{placed:JV(e.placed,d??qV(s),...m,f),descendantClaims:h.length?ZV(h,p):WV,expandedComponent:s}},applySavedSize(e,t,n,{pinsSize:r}){t.type!==`INSTANCE`||!t.size||(e.properties.size=structuredClone(t.size),r&&!c(n,t,e.sourceId)&&(e.derivedSize=structuredClone(t.size)))}}}function tH(e){let t=e.componentLoops??Zz({order:e,references:rH(()=>qz(e)),whole:()=>e,discover:aH}),n=n=>(r,i={})=>oH(e,r,n,i,{loops:t,dropped:t.dropped});return{instance:n(`INSTANCE`),component:n(`SYMBOL`),page:n(`CANVAS`)}}function nH(e){return Zz({...e,discover:aH})}function rH(e){let t;return()=>(t??={current:e()}).current}let iH=()=>void 0;function aH(e,t,n){let r=[];return oH(e,t,`SYMBOL`,{onUnresolvedProperty:iH,onUnresolvedAssignment:iH,onMissingComponent:iH,onMissingSlotContent:iH},{dropped:()=>n,onChoice:e=>r.push(e)}),r}function oH(e,t,n,r,i){let{sources:a,children:o}=e,s=[],c=eH(e),l=kB(e,r,i.dropped),u=XB(),d=e=>{let{raw:t,source:n,occurrence:r,expanded:i,choice:o,rank:s,chosenAt:c}=e;if(c!==void 0)return;let l=Math.min(o?.rank??s,s-1),d=HV(a,t,n,r,i,l);d&&u.wait(d)},f=({boundary:t})=>t?.replaced.some(n=>Ez(e,n,t.path))??!1,p=(e,t)=>{if(t.count===0&&f(e))return;let n=TB(e.owner.id,e.owner.mainComponentId,e.declaredPath,t);if(t.count!==0&&!e.slotSearch||!r.onUnresolvedAssignment)throw n;e.owner.unresolved.push({...n.diagnostic,assignments:structuredClone(e.assignments)})},m=(t,n)=>{let r=new Map,i=(e,t)=>{let n=r.get(e);n?n.push(t):r.set(e,[t])};for(let r of n){let[n]=r.path,{count:a,topChild:o}=Tz(e,t,n);if(!o?.guid){let e=a===0?h(t):[],o=r.slotSearch;if(e.length>0){let t=o??{open:0,found:!1};t.open+=o?e.length-1:e.length;for(let n of e)i(n,{...r,slotSearch:t})}else a!==0||!o?p(r,new wB(a,n)):(--o.open,o.open===0&&!o.found&&p(r,new wB(a,n)));continue}if(r.slotSearch){if(r.slotSearch.found){p(r,new wB(2,n));continue}r.slotSearch.found=!0}let s=xz(o,n);i(Q(o.guid),{...r,path:s?r.path.slice(1):r.path,slotSearch:void 0})}return r},h=t=>{let n=Sz(e),r=e=>wz(e)||!n.isInstance(e)&&n.childrenOf(e).some(r);return(o.get(t)??[]).flatMap(e=>e.guid&&r(e)?[Q(e.guid)]:[])},g=(e,t)=>{let n=[],i=new Map,o=[],s,c,l=Mz(e,t,(e,t)=>{if(n.push(e),t.origin===`assignment`&&t.rank!==void 0&&i.set(e.field,t.rank),e.field===`symbolData`&&t.rank!==void 0&&t.ownerId&&(c={ownerId:t.ownerId,rank:t.rank}),e.field===`symbolData`)for(let e of t.superseded??[])e.guidValue&&o.push(e.guidValue);if(e.field===`slotContent`){let e=oR(t.value);s=e?Q(e):void 0}});if(s&&!a.has(s)){if(!r.onMissingSlotContent)throw Error(`Missing slot content ${s}`);r.onMissingSlotContent({slotId:mz(e)??``,slotContentId:s}),s=void 0}return{source:l,claims:n,bound:i,symbolOwner:c,superseded:o,slotContent:s}},_=(e,t)=>{let n=s.length-1;for(;n>=0&&s[n].componentId!==e;)n--;if(n<0)return!1;let{rank:r}=s[n];return t<r?!1:s.slice(n+1).every(e=>e.chosenAt>=r)},v=e=>r.onCyclicComponent?.({instanceId:e}),y=(e,{effective:t,swappedBy:n},r,a)=>{if(!t)return;let o=Q(t),s=n?{ownerId:n.id,rank:n.rank}:r??{ownerId:e,rank:a};return i.onChoice?.({ownerId:s.ownerId,componentId:o}),i.loops?.ensure(o,v),_(o,s.rank)?(i.loops&&v(e),null):s},b=(e,t,n,o,f,p)=>{r.onProgress?.();let m=a.get(e);if(!m)throw Error(`Missing source node ${e}`);p===void 0&&i.loops?.ensure(e,v);let h=u.mark(),_=g(m,t),{source:b}=_,C=m.type===`SYMBOL`||p!==void 0;C&&s.push({componentId:e,rank:o,chosenAt:p??o});try{let i={id:e,rank:o,mainComponentId:null,unresolved:[]},s=Fz(b,i),u=[...s.structural,...n].sort((e,t)=>t.owner.rank-e.owner.rank),g=hB(a,m,b,_.superseded,u,o),v=y(e,g,_.symbolOwner,o);if(v===null)return null;let C=c.enter(f,m,g.effective,s.claims),w;w=g.effective&&v?x(i,{...g,effective:g.effective},o,v.rank,C):_.slotContent?ee(_.slotContent,g.descendant,o,C):S(e,b,t,g.groups,g.descendant,o,C);let T=zV(w.base,g.effective),E=VV(a,m,b,T,_.claims),ne=bB(a,e,m,E,g,w,_.claims);_.slotContent&&(ne.slotContentId=_.slotContent),l.assignedFields.set(ne,_.bound),w.base&&g.replaced.length&&l.replacedComponents.set(ne,g.replaced),VR(ne,E);let D=e=>DB(ne,e),O=w.dangling?s.claims.filter(({path:e})=>e.length===1&&D(e[0])):s.claims,k=DV(a,m,T?.component,O,D),A=[...Pz(E),...k],j=BV(m,T);te(ne,w.base,E,A,o,!w.dangling,C,{pinsSize:j,fitsFrom:h,fits:p===void 0}),d({raw:m,source:E,occurrence:ne,expanded:T,choice:v,rank:o,chosenAt:p});for(let e of i.unresolved)r.onUnresolvedAssignment?.({...e,mainComponentId:ne.mainComponentId});return ne}finally{C&&s.pop()}},x=(t,{effective:n,replaced:o,groups:s,descendant:c},l,u,d)=>{let f=Q(n);if(!a.has(f)||i.dropped().has(f)){if(!r.onMissingComponent)throw Error(`Missing source node ${f}`);return r.onMissingComponent({ownerId:t.id,componentId:f}),{base:null,children:[],dangling:!0}}t.mainComponentId=Oz(e,f);let p=c.map(e=>o.length?{...e,boundary:{replaced:o,path:e.path}}:e),m=s.filter(e=>e.assignments.length).map(e=>({owner:{...t,id:e.ownerId??t.id,rank:e.rank},declaredPath:[],path:[],assignments:e.assignments})),h=b(f,[],[...m,...p],l+1,d,u);return h?{base:h,children:h.children}:{base:null,children:[],dangling:!0}},S=(e,t,n,r,i,a,o)=>{let s=t.type===`SYMBOL`?r.reduce((e,t)=>Az(e,t.assignments,t.rank,t.ownerId),jz(t)):n;return C(e,s,i,a,o)},ee=(e,t,n,r)=>C(e,[],t,n,r),C=(e,t,n,r,a)=>{let s=m(e,n);return{base:null,children:(o.get(e)??[]).flatMap(e=>{if(!e.guid)throw Error(`Indexed child has no GUID`);let n=Q(e.guid);return i.dropped().has(n)?[]:b(n,t,s.get(n)??[],r+1,a)??[]})}},te=(e,t,n,r,i,a,o,{fitsFrom:s,fits:d,...f})=>{IB(l,e,i,r),d&&u.fit(e,i,s),u.scale(s,iR(n),()=>yV(e,n)),u.resize(s,()=>zB(e,t,n)),c.applySavedSize(e,n,o,f),a&&LB(l,e,n)};if(a.get(t)?.type!==n){let e={INSTANCE:`an instance`,SYMBOL:`a component`,CANVAS:`a page`}[n];throw Error(`Expected ${e} source`)}let w=b(t,[],[],0,c.atParentOf(t));if(!w)throw Error(`Instance ${t} would contain its own component`);return w}function sH(e,t){let n=ua();return n.orderKey=e.properties.parentIndex?.position??null,n.fig.layout=t.source?.fig.layout??null,n.fig.uniformScaleFactor=tR(e.properties)?.uniformScaleFactor??null,n}let cH=new Set([`childIds`,`source`,`instanceOverrides`]);function lH(e){return e instanceof Map||e instanceof Set?!0:typeof e!=`object`||!e||ArrayBuffer.isView(e)?!1:Object.values(e).some(lH)}let uH=new WeakSet;function dH(e){return uH.has(e)?!0:lH(e)?!1:(uH.add(e),!0)}function fH(e,t){for(let n of Object.keys(e)){if(cH.has(n))continue;let r=Reflect.get(e,n);if(typeof r!=`object`||!r)continue;let i=Reflect.get(t,n);r===i||typeof i!=`object`||!i||!(Array.isArray(r)&&Array.isArray(i)&&r.length+i.length===0)&&(!L(r,i)||!dH(i))||Reflect.set(e,n,i)}let n=e.source.fig.layout,r=t.source.fig.layout;n&&n!==r&&L(n,r)&&(e.source.fig.layout=r)}function pH(e,t){let n=t.inheritedOutlineScale;if(!n)return;e.fillGeometry&&=$a(e.fillGeometry,n.fill.x,n.fill.y),e.strokeGeometry&&=$a(e.strokeGeometry,n.stroke.x,n.stroke.y);let r=e.keyframeTracks?.[k_];if(r&&e.keyframeTracks){let t=[n.fill.x,0,0,0,n.fill.y,0,0,0,1];e.keyframeTracks={...e.keyframeTracks,[k_]:{...r,keyframes:r.keyframes.map(e=>e.value.type===`PATH`?{...e,value:{type:`PATH`,value:lv([...t],e.value.value)}}:e)}}}}function mH(e){if(e===`DOCUMENT`||e===`VARIABLE`)throw Error(`Cannot materialize ${e} as an instance descendant`)}function hH(e,t,n,r,i={}){let{blobs:a=[],sourceChildren:o=new Map,existingNodes:s=new Map,recordId:c,motion:l}=i;if(!e.getNode(t))throw Error(`Missing materialization parent`);let u=new Map,d=t=>{if(u.has(t))throw Error(`Repeated or cyclic instance occurrence`);let n=OI(t.properties,a,`occurrence`);l&&Object.assign(n,l(t.properties,n.vectorNetwork??null)),pH(n,t),n.nodeType===`TEXT`&&t.derivedSize&&(n.derivedLayout={width:t.derivedSize.x,height:t.derivedSize.y}),mH(n.nodeType);let i=s.get(t);if(i&&(e.getNode(i.id)!==i||i.type!==n.nodeType))throw Error(`Invalid preallocated occurrence ${t.sourceId}`);u.set(t,n);let c=o.get(t)?.id;if(c&&e.getNode(c)?.type!==n.nodeType)throw Error(`Invalid source child for ${t.sourceId}`);if(t.mainComponentId!==null){let n=r.get(t.mainComponentId);if(!n||e.getNode(n)?.type!==`COMPONENT`)throw Error(`Missing materialized component ${t.mainComponentId}`)}for(let e of t.children)d(e)};d(n);let f=new Map(s),p=(t,n)=>{for(let r of t.bindingClaims)r.origin===`assignment`&&r.field===`visible`&&_y(e,n,`visible`,n.visible)},m=(t,n,r)=>{let i=o.get(t),a=i&&(f.get(i.scope)??n);return n&&i&&a?Di(e,Ei(a),i):!n||r?c?.(t):void 0},h=(t,n,r,i,a,o)=>{let s=m(t,a,o);return s?e.createNodeWithId(s,n,r,i):e.createNode(n,r,i)},g=(t,i,a,c=!1)=>{let l=u.get(t);if(!l)throw Error(`Missing prepared occurrence`);let{nodeType:d,...m}=l;mH(d);let _=sH(t,l),v=Object.assign(m,{variableAssignmentScales:RR(t),componentScale:LR(t),variableBindingScales:{...XM(m.boundVariables??{},t.layoutScale??1,t.variableBindingScales),...lM(m.variableBindingScales,t.scaleSavedInOwnEffectBindings)},componentId:t.mainComponentId===null?null:r.get(t.mainComponentId),source:_}),y=s.get(t);if(y&&y.parentId!==i)throw Error(`Preallocated occurrence has wrong parent ${t.sourceId}`);let b=y??h(t,d,i,v,a,c);y&&e.updateNode(y.id,v);let x=e.getNode(o.get(t)?.id??``);if(x&&fH(b,x),f.set(t,b),y&&t!==n&&b.type===`COMPONENT`)return b;p(t,b),yH(e,b,t),gH(e,b);let S=vH(t,b,c);return b.childIds=t.children.map(e=>g(e,b.id,b.type===`INSTANCE`?b:a,S).id),b},_=g(n,t);return wH(e,f),{root:_,nodes:f}}function gH(e,t){if(t.type!==`INSTANCE`||!xi(t.id))return;let n=Ey(e,t);n&&n.componentId!==t.componentId&&_y(e,t,`componentId`,t.componentId)}function _H(e,t){for(let n of t){let t=My(n),r=t&&n.parentId?e.closest(n.parentId,e=>e.type===`INSTANCE`):void 0,i=r&&bi(r.id);if(!t||!r||!i||!Object.hasOwn(r.componentPropertyAssignments,t))continue;let a=e.getChildren(n.id);if(a.length>0?a.every(e=>bi(e.id)?.owner===i.owner):Object.hasOwn(Ey(e,r)?.componentPropertyAssignments??{},t))continue;let o=r.componentPropertyAssignments[t];_y(e,r,Wi(t),o)}}function vH(e,t,n){return e.slotContentId!==void 0||n&&t.type!==`INSTANCE`}function yH(e,t,{ownerAssignedProperties:n=[]}){if(xi(t.id))for(let r of n)Object.hasOwn(t.componentPropertyAssignments,r)&&_y(e,t,Wi(r),t.componentPropertyAssignments[r])}function bH(e,t,n){return e.kind===`text`?typeof t==`object`&&!!t&&`characters`in t:e.kind!==`text-style`||!!n.textStyleId||eB(t)}function xH(e,t,n,r){if(!Array.isArray(r))return;let i=!1;for(let[a,o]of r.entries())o.colorVar?.value?.alias&&(_y(e,t,Mi(`${n}/${a}/color`),t.boundVariables[`${n}/${a}/color`]??null),i=!0);i&&_y(e,t,`boundVariables`)}function SH(e,t,n){if(n.variableModeBySetMap)for(let r of pM(n).keys())_y(e,t,qi(r))}function CH(e,t,n){if(!Array.isArray(n))return;let r=!1,i=Kj(n);for(let[a,o]of n.entries()){let n=i[a];if(n!==null)for(let i of Cn){if(!nM(o,i))continue;let a=En(n,i);_y(e,t,Mi(a),t.boundVariables[a]??null),r=!0}}r&&_y(e,t,`boundVariables`)}function wH(e,t){for(let[n,r]of t)if(!(r.type!==`INSTANCE`||xi(r.id)))for(let r of n.propertyClaims){let i=OB(n,r.path),a=t.get(i);if(!a)throw Error(`Unmaterialized property claim target`);for(let t of Object.keys(lR)){if(!(t in r.properties))continue;let n=lR[t];if(bH(n,r.properties[t],a)){for(let t of n.scene)_y(e,a,t);n.kind===`paint`&&xH(e,a,n.scene[0],r.properties[t]),t===`effects`&&CH(e,a,r.properties[t])}}BR(e,a,r.properties),SH(e,a,r.properties)}}function TH(e,t=new Set){for(let n of e.children)n.slotContentId!==void 0&&t.add(n.slotContentId),TH(n,t);return t}function EH(e,t){let n={records:[],hidden:[]},r=(e,r)=>{let i=t.get(r);i&&n.records.push([e,i.id])},i=e=>{let r=t.get(e),i=e.properties.componentPropAssignments??[],a=TH(e),o=i.filter(e=>{let t=oR(e.varValue?.value);return t!==void 0&&!a.has(Q(t))});r&&o.length>0&&n.hidden.push([r.id,o])},a=e=>{for(let t of e.children){if(t.slotContentId===void 0){a(t);continue}r(t.slotContentId,t);for(let e of t.children)o(e,!0)}},o=(e,t)=>{if(t&&r(e.sourceId,e),e.mainComponentId===null){for(let n of e.children)o(n,t);return}i(e),a(e)};return o(e,!1),n}function DH(e,t,n){if(e.mainComponentId===null){for(let r of e.children)DH(r,t,n);return}let r=n.get(e.mainComponentId);if(!r)throw Error(`Missing component occurrence ${e.mainComponentId}`);let i=r.materialized.nodes,a=(e,r)=>{let o=i.get(r),s=new Map((o?t.getChildren(o.id):[]).map((e,t)=>[e.id,t])),c=new Map(r.children.map(e=>[e.sourceId,e])),l=e=>{let t=c.get(e.sourceId),n=t&&i.get(t);return n&&s.get(n.id)};e.children=e.children.filter(e=>l(e)!==void 0).toSorted((e,t)=>(l(e)??0)-(l(t)??0));for(let r of e.children){let e=c.get(r.sourceId);r.mainComponentId!==null||r.slotContentId||!e?DH(r,t,n):a(r,e)}};a(e,r.occurrence)}function*OH(e,t){let n=new Map;for(let e of t.children){if(n.has(e.sourceId))throw Error(`Ambiguous source child ${e.sourceId}`);n.set(e.sourceId,e)}for(let t of e.children){let e=n.get(t.sourceId);if(!e)throw Error(`Missing source child ${t.sourceId}`);yield[t,e]}}function kH(e,t){let n=new Map,r=(e,i)=>{let a=t.materialized.nodes.get(i);if(a){n.set(e,a);for(let[t,n]of OH(e,i))r(t,n)}};return r(e,t.occurrence),n}function AH(e,t,n){let r=new Map(t.children.map(e=>[e.sourceId,e]));return e.children.every(e=>{let t=r.get(e.sourceId);return!t||!n.has(t)?!1:e.mainComponentId!==null||AH(e,t,n)})}function jH(e,t){let n=new Map,r=(e,t,s,c)=>{for(let[l,u]of OH(e,t)){let e=s.get(u);if(!e)throw Error(`Unmaterialized source child ${u.sourceId}`);if(n.set(l,{id:e.id,scope:c}),l.mainComponentId!==null)a(l),i(l,u,s,c);else if(l.slotContentId)for(let e of l.children)o(e);else r(l,u,s,c)}},i=(e,t,n,a)=>{let o=new Map(t.children.map(e=>[e.sourceId,e]));for(let t of e.children){let e=o.get(t.sourceId);e&&(t.slotContentId===void 0?i(t,e,n,a):t.slotContentId===e.slotContentId&&AH(t,e,n)&&r(t,e,n,a))}},a=e=>{if(e.mainComponentId===null)throw Error(`Expected instance occurrence`);let n=t.get(e.mainComponentId);if(!n)throw Error(`Missing component occurrence ${e.mainComponentId}`);r(e,n.occurrence,n.materialized.nodes,e)},o=e=>{if(e.mainComponentId!==null)a(e);else for(let t of e.children)o(t)};return o(e),n}function MH(e,t){for(let n of t){let t=LS(e,n);t.effects&&e.updateNode(n.id,t)}}let NH=[`width`,`height`];function PH(e,t){return t===void 0||Math.abs(t-e)<.001}function FH(e,t,n){let r=e.get(t)??new Set;r.add(n),e.set(t,r)}function IH(e,t){let n=0;for(let r=t.parentId;r;r=e.getNode(r)?.parentId??null)n++;return n}function LH(e,t,n,r){let i=new Map;for(let[a,o]of t){let t=e.getNode(a)?.boundVariables??{},s=n.leftToConstraints.get(a),c=r.has(a)?NH:NH.filter(e=>e in t&&!s?.has(e)),l=Object.fromEntries(c.map(e=>[e,o[e]]));sn(l)||i.set(a,l)}return i}function RH(e,t,n,r,i){let a={width:t.width,height:t.height};if(PH(a.width,n.width)&&PH(a.height,n.height)){e.updateNode(t.id,n);return}let o=Z_(e,t.id);e.updateNode(t.id,n);let s=e.getNode(t.id);if(!o||!s)return;for(let e of o.keys())r.placements.has(e)&&o.delete(e);let c=LH(e,o,i,r.sizes),l=cv(e,t.id,a,s,o,c);for(let[t,n]of l)e.updateNode(t,n);Lf(e,o)}function zH(e,t,n,r){let i=e.resolveNumberVariableForNode(t.id,t.boundVariables[n]);if(i!==void 0)return n===`opacity`?i:qx(e,t,n,i,r[n])}function BH(e,t,n,r=new Map){let i=[],a={leftToConstraints:new Map};for(let o of n){let n={...XM(o.boundVariables,r.get(o.id)??1,o.variableBindingScales),...lM(o.variableBindingScales)};e.updateNode(o.id,{variableBindingScales:n});let s=t=>yy(e,o,t);for(let r in o.boundVariables){if(Zx(r)&&t.sizes.has(o.id)||Zx(r)&&s(r))continue;let c=zH(e,o,r,n);if(c===void 0)continue;let l=ZM(r,c);if(l){if(Zx(r)&&PH(o[r],c)){FH(a.leftToConstraints,o.id,r);continue}Zx(r)&&Object.assign(l,Qx(e,o,r,c,s)),i.push({node:o,field:r,updates:l})}}}let o=qs(i,[({node:t})=>IH(e,t)]);for(let{node:n,field:r,updates:i}of o)Zx(r)?RH(e,n,i,t,a):e.updateNode(n.id,i)}function VH(e,t){for(let n of t)if(wx(e,n,{fills:n.fills,strokes:n.strokes}),HH(e,n))for(let t of Object.keys(n.boundVariables))Sn(t)&&bx(e,n,t)}function HH(e,t){return e.closest(t.id,e=>e.type===`INSTANCE`)!==void 0}function UH(e){return e.styleRuns.find(e=>e.start===0)?.style.fontSize??e.fontSize}function WH(e,t){let n=UH({...e,...t});return n!==UH(e)&&e.derivedTextGlyphs?.[0]?.fontSize===n}function GH(e,t){return WH(e,t)?{...t,derivedLayout:e.derivedLayout,derivedTextGlyphs:e.derivedTextGlyphs}:t}function KH(e,t){let n=fS(e);for(let r of t){let t=PS(e,r,n);sn(t)||e.updateNode(r.id,GH(r,t))}}function qH(e,t){for(let n of t){if(n.boundVariables.visible){let{visible:t}=jS(e,n);t!==void 0&&e.updateNode(n.id,{visible:t})}if(n.type!==`TEXT`)continue;let t=n.boundVariables.text;if(!t)continue;let r=tb(e.resolveVariableForNode(n.id,t));r===void 0||r===n.text||e.updateNode(n.id,{text:r})}}function JH({properties:e,mainComponentId:t}){return e.type===`INSTANCE`&&t===null&&!!e.symbolData?.symbolID}function YH(e){return JH(e)?{componentId:null,componentScale:LR(e)}:{}}function XH(e){return Array.isArray(e)?e.length>0:e!==void 0}function ZH(e,t,{properties:n}){let r=n.symbolData?.symbolID,i=Ey(e,t);r&&i&&!yz(Mx(e,i),r)&&_y(e,t,`componentId`,ki(r))}function QH(e,t,n,r){if(!JH(n))return;if(xi(t.id)){ZH(e,t,n);return}let{properties:i,sourceComponentId:a}=n,o=tR(i),s=Bs([a,o?.symbolID]),c=({guidPath:e})=>{let[t,...n]=e?.guids??[];return n.length>0||!s.some(e=>yz(t,e))},l=on({...an(i,[...kx]),symbolData:on({...o,symbolOverrides:o?.symbolOverrides?.filter(c)},XH),derivedSymbolData:i.derivedSymbolData&&rR(i).filter(c)},XH);t.source.fig.rawNodeFields={...t.source.fig.rawNodeFields,...tn(l,e=>KN(e,r))}}function $H(e,t,n,r){let i=r??new Map;if(!r)for(let t of e.getAllNodes())for(let e of t.componentPropertyDefinitions)i.set(e.id,e.type);for(let e of n){let n;e.componentPropertyDefinitions.forEach((r,a)=>{if(i.set(r.id,r.type),r.type!==`INSTANCE_SWAP`)return;let o=t.get(r.defaultValue);o&&(n??=[...e.componentPropertyDefinitions],n[a]={...r,defaultValue:o})}),n&&(e.componentPropertyDefinitions=n)}for(let e of n){let n;for(let r in e.componentPropertyAssignments){if(i.get(r)!==`INSTANCE_SWAP`)continue;let a=t.get(e.componentPropertyAssignments[r]);a&&(n??={...e.componentPropertyAssignments},n[r]=a)}n&&(e.componentPropertyAssignments=n)}}function eU(e,t){for(let n of t){if(n.type!==`COMPONENT`||!n.parentId||n.variantPropSpecs.length===0)continue;let t=e.getNode(n.parentId);if(t?.type!==`COMPONENT_SET`)continue;let r=new Map(t.componentPropertyDefinitions.map(e=>[e.id,e.name])),i={};for(let e of n.variantPropSpecs)i[r.get(e.propDefId)??e.propDefId]=e.value;e.updateNode(n.id,{componentPropertyValues:i})}}function tU(e,t){let n=e.getNode(e.rootId);if(!n||!t)return;n.source.format=`fig`,n.pluginData=t.pluginData?.map(e=>({pluginId:e.pluginID,key:e.key,value:e.value}))??[],n.source.fig.rawNodeFields={...n.source.fig.rawNodeFields,strokeJoin:t.strokeJoin,strokeWeight:t.strokeWeight},e.documentColorSpace=t.documentColorProfile===`DISPLAY_P3`?`display-p3`:`srgb`;let r=eP(t,J.enabledLibraries);for(let t of r??[])e.enabledLibraries.set(t.libraryId,t)}function nU(e){for(let t of e){if(t.pluginData&&t.pluginData.length>1){let e=new Map;for(let n of t.pluginData)e.set(`${n.pluginID}\0${n.key}\0${n.value}`,n);e.size<t.pluginData.length&&(t.pluginData=[...e.values()])}if(t.pluginRelaunchData&&t.pluginRelaunchData.length>1){let e=new Map;for(let n of t.pluginRelaunchData)e.set(`${n.pluginID}\0${n.command}\0${n.message}\0${n.isDeleted}`,n);e.size<t.pluginRelaunchData.length&&(t.pluginRelaunchData=[...e.values()])}}}function rU(e){let t=Ot(e);if(!t)return null;let n=new DataView(e.buffer,e.byteOffset,e.byteLength),r=n.getUint32(8,!0),i=12,a=[];for(;i<e.length&&!(i+4>e.length);){let t=n.getUint32(i,!0);if(i+=4,i+t>e.length)throw Error(`Corrupted .fig file: chunk at offset ${i-4} declares length ${t} but only ${e.length-i} bytes remain`);a.push(e.slice(i,i+t)),i+=t}return a.length<2?null:{schemaDeflated:a[0],dataRaw:Vt(a[1]),version:r,kind:t}}function iU(e){return typeof e==`object`&&!!e&&!Array.isArray(e)&&!(e instanceof Uint8Array)}function aU(e,t,n){let r=rU(e);if(!r)throw Error(`Invalid fig-kiwi container`);let i=EA(jA(new fA(ve(r.schemaDeflated))),n);if(t)try{let e=tj(i.schema,r.dataRaw);e.length>0&&t(e)}catch(e){console.warn(`Failed to scan FIG page manifest; continuing with full decode:`,e)}if(!i.decodeMessage)throw Error(`The fig-kiwi schema has no Message`);let a=i.decodeMessage(r.dataRaw),o=a.nodeChanges;if(!Array.isArray(o)||o.length===0)throw Error(`No nodes found in .fig file`);let s=o;return nU(s),{nodeChanges:s,blobs:(Array.isArray(a.blobs)?a.blobs:[]).map(e=>{let t=iU(e)?e.bytes:void 0;return t instanceof Uint8Array?t:new Uint8Array(Object.values(t??{}))}),figKiwiVersion:r.version,figSchemaDeflated:r.schemaDeflated,kind:r.kind}}function oU(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}function sU(e){let t=oU(e);for(let n=e.byteLength-22;n>=0;n--)if(t.getUint32(n,!0)===101010256)return{entriesOnDisk:t.getUint16(n+8,!0),entryCount:t.getUint16(n+10,!0),size:t.getUint32(n+12,!0),offset:t.getUint32(n+16,!0),endRecordOffsetInTail:n};return null}function cU(e){let t=oU(e),n=new TextDecoder,r=[];for(let i=0;i+46<=e.byteLength;){if(t.getUint32(i,!0)!==33639248)return null;let a=t.getUint16(i+28,!0),o=i+46+a+t.getUint16(i+30,!0)+t.getUint16(i+32,!0);if(o>e.byteLength)return null;let s=i+46;r.push({name:n.decode(e.subarray(s,s+a)),method:t.getUint16(i+10,!0),compressedSize:t.getUint32(i+20,!0),size:t.getUint32(i+24,!0),localOffset:t.getUint32(i+42,!0)}),i=o}return r}function lU(e,t){if(t.byteLength<30)return null;let n=oU(t);return n.getUint32(0,!0)===67324752?e.localOffset+30+n.getUint16(26,!0)+n.getUint16(28,!0):null}function uU(e){let t=Math.max(0,e.byteLength-65557),n=sU(e.subarray(t));if(!n||n.offset+n.size>e.byteLength)return null;let r=n.offset+n.size,i=cU(e.subarray(n.offset,r));return i?{entries:i,complete:r===t+n.endRecordOffsetInTail&&i.length===n.entryCount&&n.entriesOnDisk===n.entryCount}:null}function dU(e,t){let n=pU(e,t);if(n===null)throw Error(`ZIP entry ${t.name} is not where the central directory places it`);return e.subarray(n,n+t.compressedSize)}function fU(e,t){return pU(e,t)!==null}function pU(e,t){let n=lU(t,e.subarray(t.localOffset,t.localOffset+30));return n===null||n+t.compressedSize>e.byteLength?null:n}function mU(e,t){let n=dU(e,t);if(t.method===0)return n;if(t.method===8)return ve(n,{out:new Uint8Array(t.size)});throw Error(`ZIP entry ${t.name} uses compression method ${t.method}`)}function hU(e){return EE(e)?.type===`image/png`}function gU(){return new Date(1980,0,1)}function*_U(e){let t=[],n=new Ne((e,n)=>{if(e)throw e;t.push(n)});for(let r of e){let e=r.deflate?new Me(r.name):new je(r.name);e.mtime=gU(),n.add(e);let i=0;do{let n=Math.min(i+1048576,r.data.byteLength);e.push(r.data.subarray(i,n),n===r.data.byteLength),yield*t.splice(0),i=n}while(i<r.data.byteLength)}n.end(),yield*t.splice(0)}function vU(e){return new ReadableStream({pull(t){let n=e.next();n.done?t.close():t.enqueue(n.value)},cancel(){e.return?.()}},{highWaterMark:0})}function yU(e){return vU(_U(e))}function bU(e){let t=e.toLowerCase();return t.endsWith(`.png`)||t.endsWith(`.jpg`)||t.endsWith(`.json`)}function xU(e){for(let t of[`canvas.fig`,`canvas`])if(e.some(([e])=>e===t))return t;let t=null;for(let[n,r]of e)bU(n)||t&&t.size>=r||(t={name:n,size:r});return t?.name??null}function SU(e){let t=xU(Object.entries(e).flatMap(([e,t])=>t?[[e,t.byteLength]]:[]));return t===null?null:e[t]??null}function CU(e,t,n){let r=Bt(e);if(!r)return null;let i=aU(e,t,n),a=r.slice(2).find(hU)??null;return{...i,images:[],thumbnailPNG:a,metaJSON:null}}function wU(e,t,n){let r=new Uint8Array(e),i=CU(r,t,n);if(i)return i;let a=OU(r);if(!a?.readableInPlace())return TU(r,t,n);let o=a.contents(`meta.json`);return{...aU(a.canvas(),t,n),images:a.folder(`images/`),thumbnailPNG:a.contents(`thumbnail.png`),metaJSON:o?new TextDecoder().decode(o):null}}function TU(e,t,n){let r=Pe(e),i=SU(r);if(!i)throw Error(`No canvas data found in .fig file. Entries: ${Object.keys(r).join(`, `)}`);let a=r[`meta.json`];return{...aU(i,t,n),images:EU(r,`images/`),thumbnailPNG:r[`thumbnail.png`]??null,metaJSON:Object.hasOwn(r,`meta.json`)?new TextDecoder().decode(a):null}}function EU(e,t){return Object.entries(e).filter(([e])=>e.startsWith(t)&&e!==t).map(([e,n])=>[e.slice(t.length),n])}function DU(e){let t=rU(e);if(!t)throw Error(`Invalid fig-kiwi container`);return{schemaDeflated:t.schemaDeflated,dataRaw:t.dataRaw,figKiwiVersion:t.version,kind:t.kind}}function OU(e){let t=uU(e);if(!t)return null;let{entries:n,complete:r}=t,i=new Map(n.map(e=>[e.name,e])),a=t=>{let n=t===null?void 0:i.get(t);return n?mU(e,n):null};return{contents:a,readableInPlace:()=>r&&n.every(t=>fU(e,t)),canvas(){let e=a(xU(n.map(e=>[e.name,e.size])));if(e)return e;throw Error(`No canvas data found in .fig file. Entries: ${n.map(e=>e.name).join(`, `)}`)},folder:t=>n.filter(e=>e.name.startsWith(t)&&e.name!==t).map(n=>[n.name.slice(t.length),mU(e,n)])}}function kU(e){let t=new Uint8Array(e),n=Bt(t);if(n){let e=n.slice(2).find(hU)??null;return{...DU(t),images:[],videos:[],thumbnailPNG:e,metaJSON:null}}let r=OU(t);if(!r)throw Error(`Not a .fig file: neither a ZIP archive nor a fig-kiwi container`);let i=r.contents(`meta.json`);return{...DU(r.canvas()),images:r.folder(`images/`),videos:r.folder(`videos/`),thumbnailPNG:r.contents(`thumbnail.png`),metaJSON:i?new TextDecoder().decode(i):null}}function AU(e){return[{name:`canvas.fig`,data:e.canvasFig},{name:`thumbnail.png`,data:e.thumbnailPNG},{name:`meta.json`,data:new TextEncoder().encode(e.metaJSON),deflate:!0},...(e.images??[]).map(e=>({name:e.name,data:e.data}))]}function jU(e){return yU(AU(e))}let MU=new Set([`VISIBLE`,`TEXT_DATA`,`OVERRIDDEN_SYMBOL_ID`,`SLOT_CONTENT_ID`]);function NU(e){for(let t of e.componentPropDefs??[]){let e=t.varValue?.value;t.initialValue||!e||(t.initialValue=e.symbolIdValue?.guid?{guidValue:structuredClone(e.symbolIdValue.guid)}:structuredClone(e))}}function PU(e){NU(e);let t=[];for(let n of e.parameterConsumptionMap?.entries??[]){let e=n.variableData?.value?.propRefValue?.defId;n.variableData?.dataType!==`PROP_REF`||!e||!n.variableField||MU.has(n.variableField)&&t.push({defID:structuredClone(e),componentPropNodeField:n.variableField})}t.length?e.componentPropRefs=t:Reflect.deleteProperty(e,`componentPropRefs`)}let FU=[`styleIdForFill`,`styleIdForStrokeFill`,`styleIdForText`,`styleIdForEffect`,`styleIdForGrid`];function IU(e){return e.vectorData?.styleOverrideTable??[]}function LU(e,t,n){let r=new Set;return aR(e,e=>{for(let i of[e,...e.textData?.styleOverrideTable??[],...IU(e)])for(let e of FU){let a=i[e];if(!a)continue;let o=a.guid?Q(a.guid):t(a);o&&n.has(o)&&r.add(o)}}),r}function RU(e,t,n){for(let r of nR(e))n(r,[...t,...r.guidPath?.guids??[]]);for(let r of e.derivedSymbolData??[])n(r,[...t,...r.guidPath?.guids??[]])}function zU(e){return(t,n,r)=>{let i=(t,i,a)=>{if(!t?.assetRef||t.guid)return;let o=e(t);if(!o){r?.({sourceId:n,field:i,key:t.assetRef.key,path:structuredClone(a)});return}t.guid=Rk(o)},a=(e,t)=>{PU(e);for(let n of DM(e))Ej(n.variableData,e=>i(e,n.variableField??`unknown`,t));for(let[n,r]of[[`fillPaints`,e.fillPaints],[`strokePaints`,e.strokePaints]])for(let e of r??[])i(e.colorVar?.value?.alias,n,t);for(let n of e.effects??[])for(let e of rM(n))i(e,`effects`,t);for(let n of EP(e))i(n,`prototypeInteractions`,t);let n=e.variableModeBySetMap;for(let e of n?.entries??[])i(e.variableSetID,`variableModeBySetMap`,t);for(let n of FU)i(e[n],n,t);for(let n of e.textData?.styleOverrideTable??[])a(n,t);for(let n of IU(e))a(n,t);RU(e,t,a)};a(t,[])}}function BU(e){let t=zU(WR(e));return(e,n)=>t(e,e.guid?Q(e.guid):`unknown`,n)}function VU(e,t){let n=new Map;for(let[r,i]of e.children){let a=i.flatMap(e=>{let t=mz(e);return e.type===`SYMBOL`&&t?[t]:[]}),o=e.sources.get(r);a.length>0&&o&&t(o)&&n.set(r,a)}return n}function HU(e){let t=t=>{let n=e.header(t);return{id:t,name:n?.name??``,specs:n?II(n):[],layerId:e.isBuilt(t)?e.layerOf().get(t):void 0}},n=n=>{let r=e.sets().get(n)??[];return r.every(e.isBuilt)?[]:r.map(t)};return{ofSetLayer(t){let r=e.layerOf();for(let i of e.sets().keys())if(r.get(i)===t)return n(i);return[]},bySetLayer(){let t=e.layerOf();return[...e.sets().keys()].flatMap(e=>{let r=t.get(e),i=r?n(e):[];return r&&i.length>0?[[r,i]]:[]})}}}function UU(e,t,n,r=()=>!1,i=()=>!0){let a=n,o=new Map,s=e=>{if(e.mainComponentId===null){e.properties.type===`SYMBOL`&&o.set(e.sourceId,e);for(let t of e.children)s(t)}};for(let t of e)s(t);let c=[],l=new Set,u=new Set,d=e=>{let t=new Set,n=e;for(;n;){if(t.has(n))throw Error(`Cyclic source hierarchy at ${n}`);t.add(n);let e=a.get(n);if(!e)throw Error(`Missing source ancestor ${n}`);if(e.type===`CANVAS`)return n;n=gz(e)}throw Error(`Component ${e} has no source page`)},f=e=>{for(let t of SB(e))t.mainComponentId!==null&&p(t.mainComponentId),t.properties.type===`SYMBOL`&&i(t.sourceId)&&p(t.sourceId)},p=e=>{if(l.has(e))return;if(r(e)){l.add(e);return}if(u.has(e))throw Error(`Cyclic component dependency ${e}`);u.add(e);let n=a.get(e);if(!n?.parentIndex?.guid)throw Error(`Missing component parent ${e}`);let i=d(e),s=o.get(e)??t(e);for(let e of s.children)f(e);c.push({sourceId:e,parentSourceId:Q(n.parentIndex.guid),pageSourceId:i,occurrence:s}),l.add(e),u.delete(e)};for(let t of e)f(t);return c}var WU=class{source;decode;constructor(e,t){this.source=e,this.decode=t}get size(){return this.source.size}get(e){let t=this.source.get(e);return t===void 0?void 0:this.decode(t)}has(e){return this.source.has(e)}keys(){return this.source.keys()}*values(){for(let e of this.source.values())yield this.decode(e)}*entries(){for(let[e,t]of this.source)yield[e,this.decode(t)]}forEach(e){for(let[t,n]of this.entries())e(n,t,this)}[Symbol.iterator](){return this.entries()}};function GU(e,t,n){let r=new Set,i=e=>{e&&r.add(Q(e))},a=e=>{i(e.value?.guidValue),i(e.varValue?.value?.symbolIdValue?.guid)};return aR(e,(e,o)=>{i(tR(e)?.symbolID),i(o?.overriddenSymbolID);for(let i of e.componentPropDefs??[])if(i.type===`INSTANCE_SWAP`&&a({value:i.initialValue,varValue:i.varValue}),i.type===`INSTANCE_SWAP`||i.type===`SLOT`)for(let e of i.preferredValues?.instanceSwapValues??[]){if(!e.key)continue;let i=t?.({assetRef:{key:e.key,version:e.version}});if(!i){if(!n)throw Error(`Unresolved preferred component ${e.key}`);n(e.key);continue}r.add(i)}for(let t of e.componentPropAssignments??[])a(t)}),r}function KU(e){let t=new Set;return aR(e,e=>{for(let n of e.componentPropAssignments??[]){let e=oR(n.varValue?.value);e&&t.add(Q(e))}}),t}function qU(e,t){for(let n of e??[])n.type===`PATTERN`&&n.sourceNodeId&&t.add(Q(n.sourceNodeId))}function JU(e){let t=new Set;return aR(e,e=>{qU(e.fillPaints,t),qU(e.strokePaints,t),qU(e.textDecorationFillPaints,t);for(let n of IU(e))qU(n.fillPaints,t);for(let n of e.textData?.styleOverrideTable??[])qU(n.fillPaints,t),qU(n.textDecorationFillPaints,t)}),t}function YU(e,t){aR(e,e=>{for(let n of[e,...e.textData?.styleOverrideTable??[],...IU(e)]){let e=[...n.fillPaints??[],...n.strokePaints??[],...n.textDecorationFillPaints??[],...n.effects??[]];for(let n of e)n.type===`CUSTOM`&&n.customEffectId&&t(n)}})}function XU(e,t,n){let r=new Set;return YU(e,e=>{let i=e.customEffectId?t(e.customEffectId):void 0;i&&n.has(i)&&r.add(i)}),r}function ZU(e,t){return{index:t,resolveReference:WR(e),ids:new Set(t.sources.keys()),pages:e.filter(e=>e.type===`CANVAS`)}}function QU(e,t){if(t){for(let n of t)if(e.get(n)?.type!==`CANVAS`)throw Error(`Unknown page ${n}`)}}function $U(e,t,n,r){for(let i of t){let t=new Set([i]),a=e.get(i),o=a?gz(a):void 0;for(;o!==void 0;){if(t.has(o))throw Error(`Cyclic source hierarchy at ${o}`);if(t.add(o),n.has(o))break;if(n.add(o),a=e.get(o),!a){r.add(o);break}o=gz(a)}}}function eW(e){return!!e.styleType&&e.isSoftDeleted===!0}function tW(e,t,n=e=>e,r=[]){let{resolveReference:i,ids:a}=e,{sources:o,children:s}=e.index,c=new Set,l=new Set,u=new Set,d=new Set,f=new Set,p=new Set,m=new Set,h=new Set;QU(o,t);let g=new Set,_=e=>{let t=e,n=new Set;for(;t&&t.type!==`CANVAS`;){let e=gz(t);if(e===void 0||n.has(e))return!1;n.add(e),t=o.get(e)}return t?.internalOnly===!0},v=e=>{let t=e.type===`SYMBOL`?gz(e):void 0;if(t===void 0||g.has(t))return[];g.add(t);let r=o.get(t);return!r||_(r)||!UI(n(r))?[]:(s.get(t)??[]).flatMap(e=>e.type===`SYMBOL`?mz(e)??[]:[])},y=e.pages.filter(e=>t?t.has(mz(e)??``):e.internalOnly!==!0).flatMap(e=>mz(e)??[]);for(ku(y,r);y.length;){let e=y.pop();if(!e||c.has(e))continue;let t=o.get(e);if(!t){p.has(e)?f.add(e):m.has(e)?h.add(e):d.add(e);continue}if(eW(t))continue;c.add(e);let r=n(t),l=GU(r,i,e=>u.add(e));for(let e of l)p.add(e);let g=KU(r);for(let e of g)m.add(e);let _=[...JU(r)].filter(e=>a.has(e));for(let t of s.get(e)??[]){let e=mz(t);e!==void 0&&y.push(e)}for(let e of[v(t),LU(r,i,a),XU(r,i,a),l,g,_])for(let t of e)y.push(t)}return $U(o,c,l,d),{contentIds:c,ancestorIds:l,missingIds:d,missingComponentIds:f,missingSlotContentIds:h,externalPreferredKeys:u}}function nW(e,t){let n=e.componentPropDefs;n&&(e.componentPropDefs=n.map(e=>{if(!e.parentPropDefId)return e;let n=Q(e.parentPropDefId);for(let r of t){let t=(r.componentPropDefs??[]).filter(e=>e.id&&Q(e.id)===n);if(t.length>1)throw Error(`Ambiguous parent property ${n}`);if(t.length===1)return{...structuredClone(t[0]),...e}}throw Error(`Missing parent property ${n}`)}))}function rW(e){let t=new Map;for(let n of e.componentPropDefs??[])n.id&&n.parentPropDefId&&t.set(Q(n.id),Q(n.parentPropDefId));return t}function iW(e){return Error(`Cyclic source hierarchy at ${mz(e)??`a record without an ID`}`)}function aW(e,t){let n=new Set(e.flatMap(e=>e.type===`CANVAS`&&e.internalOnly&&e.guid?[Q(e.guid)]:[])),r=Vs(e,e=>e.parentIndex?Q(e.parentIndex.guid):``),i=e=>[t(e),...(e.guid?r[Q(e.guid)]??[]:[]).flatMap(i)];return[...n].flatMap(e=>(r[e]??[]).filter(e=>e.type===`FRAME`&&t(e).isSlotContent===!0).flatMap(i))}let oW=[`guid`,`parentIndex`,`type`,`phase`,`name`,`internalOnly`,`key`,`version`,`styleType`,`isSoftDeleted`,`overrideKey`,`codeObjectType`,`componentPropDefs`,`variantPropSpecs`];function sW(e,t){let n=wU(e,void 0,{NodeChange:oW}),r=mW(n.nodeChanges);return{figKiwiVersion:n.figKiwiVersion,figSchemaDeflated:n.figSchemaDeflated,kind:n.kind,reader:vW(r,t,cW(r.records)),blobs:n.blobs,images:n.images,records:n.nodeChanges}}function cW(e){return e.flatMap(e=>e.styleType&&!e.isSoftDeleted&&e.guid?[Q(e.guid)]:[])}function lW(e,t,n){if(!t.styleType){rF(e,t,n),dW(e,t,n);for(let r of IU(t))rF(e,r,n);for(let r of[t,...t.textData?.styleOverrideTable??[],...IU(t)])uW(e,r,n);for(let r of nR(t))lW(e,r,n)}}function uW(e,t,n){for(let r of FU){let i=JP(e,t[r],n);i?.isSoftDeleted&&(r===`styleIdForText`&&Object.assign(t,AM(t,i)),rV(t,r,t[r]),t[r]=void 0)}}function dW(e,t,n){for(let r of t.textData?.styleOverrideTable??[])$P(e,r,n)}function fW(e){return e.type===`VARIABLE`||e.type===`VARIABLE_SET`}function pW(e){let t=bA(e);if(!t)throw Error(`Record header has no archive bytes to read it whole`);return nU([t]),t}function mW(e){let t=e.filter(hz),n=vz(t),r=BU(t),i=YP(t),a=[],o=Kz(e=>{let t=n.sources.get(e);return t&&gz(t)});for(let e of t){let t=pW(e);r(t,e=>a.push(e)),o.add(t)}let s={reaching:o.reaching(),slotAssigners:o.slotAssigners()},c=new Map,l=new WU(n.sources,e=>e.styleType?f(e):e),u=new Set,d=(e,t)=>{if(u.has(e))throw iW(e);u.add(e);try{let a=pW(e);r(a);let o=[];for(let r=n.sources.get(gz(e)??``);r;r=n.sources.get(gz(r)??``))o.push(t(r));return nW(a,o),lW(l,a,i),a}finally{u.delete(e)}},f=e=>{let t=c.get(e);return t||(t=d(e,f),c.set(e,t)),t},p=rz(t,pW),m=XP(l,i);return{records:t,index:n,bindingDiagnostics:a,loopReferences:()=>s,scope:()=>{let e=new Map,t=n=>{let r=c.get(n)??e.get(n);if(r)return r;let i=d(n,t);return e.set(n,i),i};return t},shared:f,interpreterIndex:(e=f)=>{let{sources:n,children:r}=vz(t.filter(e=>!fW(e))),i=new WeakMap;return{variables:p,textStyle:m,sources:new WU(n,e),children:new WU(r,t=>{let n=i.get(t);return n||(n=t.map(e),i.set(t,n)),n})}},variables:p,textStyle:m}}function hW(e){let t=ZU(e.records,e.index),n=t.pages.toSorted(_z).map(e=>{if(!e.guid)throw Error(`Page has no GUID`);return{id:Q(e.guid),name:e.name??``,position:e.parentIndex?.position??null,internalOnly:e.internalOnly===!0}});return{scene:t,resources:e.records.filter(fW),recordIds:e.records.map(e=>e.guid&&Q(e.guid)),pages:n,pageIds:new Set(n.map(e=>e.id))}}function gW(e){let t=e.scope();return VU(e.index,e=>UI(e)||UI(t(e)))}function _W(e){let t,n,r,i,a=()=>(t??=nH({order:e.index,references:()=>e.loopReferences(),whole:()=>e.interpreterIndex(e.scope())}),t);return{records:e,get componentLoops(){return a()},droppedRecords:()=>t?.dropped()??new Set,get sourceInterpreter(){let t=a();return n??=tH({...e.interpreterIndex(),componentLoops:t}),n},get componentSetVariants(){return r??=gW(e),r},get document(){return i??=hW(e),i}}}function vW(e,t,n=[]){let r=`sourceInterpreter`in e?e:_W(e),{records:i,index:a,bindingDiagnostics:o}=r.records,s=i,c=r.records.scope(),{scene:l,resources:u,recordIds:d,pages:f,pageIds:p}=r.document,m=tW(l,t,c,n);if(m.missingIds.size)throw Error(`Missing reachable sources: ${[...m.missingIds].join(`, `)}`);let h=s.filter((e,t)=>{if(fW(e))return!1;if(e.type===`CANVAS`)return!0;let n=d[t];return n!==void 0&&(m.contentIds.has(n)||m.ancestorIds.has(n))}).map(c),g=r.sourceInterpreter,_=tH({...vz(h),variables:r.records.variables,textStyle:r.records.textStyle,componentLoops:r.componentLoops}),v,y;return{selectPages(e){return vW(r,e)},selectComponents(e){return vW(r,new Set,e)},get componentSetVariants(){return r.componentSetVariants},droppedRecords:r.droppedRecords,recordHeader(e){return a.sources.get(e)},savedChildIds(e){return(a.children.get(e)??[]).flatMap(e=>mz(e)??[])},get sourceRecords(){let e=s.map(c),t=structuredClone(e);return e.forEach((e,n)=>aV(e,t[n])),t},get recordIds(){return v??=new Set(d.filter(e=>e!==void 0)),v},get documentRecord(){let e=s.find(e=>e.type===`DOCUMENT`);return structuredClone(e&&c(e))},dependencyClosure:m,pages:f,get resources(){return structuredClone(u.map(c))},get slotContent(){return structuredClone(aW(s,c))},bindingDiagnostics:o,motionPreset(e){let t=a.sources.get(e);if(t?.type!==`ANIMATION_PRESET_INSTANCE`)return;let n=c(t);y??=s.filter(e=>e.type===`CODE_COMPONENT`&&e.codeObjectType===`ANIMATION_PRESET`);let r=y.find(e=>dN(n,c(e)));return r?{instance:n,definition:c(r)}:void 0},keyframeTrack(e){let t=a.sources.get(e);if(t?.type!==`KEYFRAME_TRACK`)return;let n=(a.children.get(e)??[]).filter(e=>e.type===`KEYFRAME`);return{track:c(t),keyframes:n.map(c)}},propertyCopies(e){let t=a.sources.get(e);return t?rW(t):new Map},readPage(e,t={}){if(!p.has(e))throw Error(`Unknown page ${e}`);let n=_.page(e,t);return n.children=n.children.filter(e=>e.properties.isSlotContent!==!0),n},planComponents(e,t={},n){return UU(e,e=>g.component(e,t),a.sources,n,e=>m.contentIds.has(e))},readComponent:g.component}}function yW(e,t,n){let r=e.get(t);r?r.push(n):e.set(t,[n])}function bW(e,t,n,r){let i=new Set(n),a=t.filter(e=>r.has(e));if(a.length===0)return[...i,...t.filter(e=>!i.has(e))];let o=t=>e.getNode(t)?.source.orderKey??null,s=new Set(a),c=a.flatMap(e=>{let t=o(e);return t===null?[]:[{id:e,key:t}]}).sort((e,t)=>RO(e.key,t.key)),l=new Map,u=new Map,d=[],f=[...i].filter(e=>!s.has(e));for(let e of f){let t=o(e);if(t===null||c.length===0){d.push(e);continue}let n=0,r=c.length;for(;n<r;){let e=n+r>>1;RO(c[e].key,t)<0?n=e+1:r=e}n===0?yW(l,c[0].id,e):yW(u,c[n-1].id,e)}let p=e=>e.sort((e,t)=>RO(o(e)??``,o(t)??``)),m=[];for(let e of a)ku(m,p(l.get(e)??[])),m.push(e),ku(m,p(u.get(e)??[]));ku(m,d);for(let e of t)!s.has(e)&&!i.has(e)&&m.push(e);return m}function xW(e,t){return{type:`SHADER`,color:{...fi},offset:{x:0,y:0},radius:0,spread:0,visible:t,shader:{image:e}}}function SW(e){let t=new Map;for(let n of e){if(Ps(n.pluginData,J.shaderFrame)===void 0)continue;let e=n.fills.find(e=>e.type===`IMAGE`)?.imageHash;e&&t.set(e,n)}return t}function CW(e,t){let n=SW(t),r=new Set;for(let i of t){let t=ME(i),a=t.flatMap(e=>e.baked?[{shader:e,...e.baked}]:[]);if(a.length===0)continue;let o=[...i.effects],s=i.boundVariables;for(let{shader:e,index:t,visible:n}of a.sort((e,t)=>e.index-t.index)){let r=Math.min(t,o.length);o.splice(r,0,xW(e.image,n)),s=On(s,r)}let c=a.map(({shader:e})=>n.get(e.image)).find(e=>e!==void 0);c&&r.add(c.id);let l=c?.boundVariables.opacity;l&&(s={...s,opacity:l});let u=c?c.opacity:a[0].opacity,d=t.map(({baked:e,...t})=>t);e.updateNode(i.id,{effects:o,boundVariables:s,...i.boundVariables.opacity?{}:{opacity:u},pluginData:PE(i,[...i.fills,...i.strokes],d,o)})}for(let t of r)e.deleteNode(t)}function wW(e,t,n){let r=t.map(t=>Object.getOwnPropertyDescriptor(e,t));for(let r of t){let t=Reflect.get(e,r);if(typeof t!=`function`)throw Error(`No ${r} to record`);Object.defineProperty(e,r,{configurable:!0,value:(r,...i)=>(n(r),Reflect.apply(t,e,[r,...i]))})}return()=>t.forEach((t,n)=>{let i=r[n];i?Object.defineProperty(e,t,i):Reflect.deleteProperty(e,t)})}function TW(e){let t=new Map;return{prior:t,stop:wW(e,[`set`,`delete`],n=>{let r=n;if(t.has(r))return;let i=e.get(r);t.set(r,e.has(r)&&i!==void 0?{had:!0,value:i}:{had:!1})}),added:()=>[...t].flatMap(([e,t])=>t.had?[]:[e]),undo:()=>{for(let[n,r]of t)r.had?Map.prototype.set.call(e,n,r.value):Map.prototype.delete.call(e,n)}}}function EW(e){let t=new Map;return{stop:wW(e,[`add`,`delete`],n=>{let r=n;t.has(r)||t.set(r,e.has(r))}),undo:()=>{for(let[n,r]of t)r?Set.prototype.add.call(e,n):Set.prototype.delete.call(e,n)}}}function DW(e,t){return e.images?e:{...e,archiveImages:t}}function OW({graph:e,components:t}){for(let[n,r]of t)e.getNode(r.materialized.root.id)||t.delete(n)}function kW(e,t){let n=[t],r=e.getNode(t)?.parentId;for(;r&&r!==e.rootId;)n.unshift(r),r=e.getNode(r)?.parentId;return n}function AW(e){let t=new Map;for(let n of e.getAllNodes())for(let e of n.componentPropertyDefinitions)t.set(e.id,e.type);return t}function jW(e){let t;do t=`0:${e.nextImportedId++}`;while(e.recordIds.has(t));return t}function MW(e,t){let n=!0,r=e,i={nextImportedId:1,recordIds:t},a=new Nk(()=>{if(!n)return Gd();let e=r??jW(i);return r=void 0,e});return n=!1,{graph:a,nextImportedId:i.nextImportedId}}function NW(e,t){let n=eP(e,J.documentId);return n&&!t.has(n)?n:e.guid&&Q(e.guid)}function PW(e,t){let n=e.documentRecord,{recordIds:r}=e,i=MW(n&&NW(n,r),r),{graph:a}=i,o={graph:a,nextImportedId:i.nextImportedId,recordIds:r,sources:new Map,components:new Map,componentIds:new Map,savedSizeNodes:new Set,propertyCopies:t=>e.propertyCopies(t),keyframeTrack:t=>e.keyframeTrack(t),motionPreset:t=>e.motionPreset(t)};tU(a,n);for(let[e,n]of t.images??[])a.images.set(e,n.slice());for(let[e,n]of t.archiveImages??[])a.images.set(e,n);a.applyImportedStateDuring(()=>cz(a,e.resources,{onUnsupported:t.onUnsupportedResource,onUnsupportedExpression:t.onUnsupportedVariableExpression,onUnsupportedType:t.onUnsupportedVariableType}),()=>jW(o));for(let e of a.getPages())a.deleteNode(e.id);return o}function FW(e,t){e.preserveSourceMetadataDuring(()=>{for(let[n,r]of t){let t=e.getNode(n);if(!t)continue;let i=new Set(qk(e,t).flatMap(e=>e.source.editedFields)),a={};t.width!==r.width&&!i.has(`width`)&&(a.width=r.width),t.height!==r.height&&!i.has(`height`)&&(a.height=r.height),Object.keys(a).length>0&&e.updateNode(n,a)}})}function IW(e,t,n,r,i={edited:!1}){for(let t of e.bindingDiagnostics){if(!n.onUnresolvedBinding)throw Error(`Unresolved binding ${t.sourceId}: ${t.field}`);n.onUnresolvedBinding(t)}let a=i.onProgress?{...n,onProgress:i.onProgress}:n,o=e.pages.map(t=>e.readPage(t.id,a)),s=r??PW(e,n);OW(s);let c=e.planComponents(o,a,e=>s.components.has(e));return s.graph.applyImportedStateDuring(()=>RW(o,c,t,s,i),()=>jW(s))}function LW(e,t){return e.children.flatMap(e=>e.properties.type===`SYMBOL`?[]:e.mainComponentId===null?LW(e,t):t.get(e)?.id??[])}function RW(e,t,n,r,i){let a=TW(r.graph.nodes),o={has:e=>a.prior.get(e)?.had!==!1,created:()=>a.added().flatMap(e=>r.graph.getNode(e)??[])};try{return zW(e,t,n,r,i,o)}finally{a.stop()}}function zW(e,t,n,r,{edited:i,onProgress:a,loadedPageIds:o},s){let{graph:c,sources:l,components:u,savedSizeNodes:d,componentIds:f}=r,p=new Map,m=new Set,h=new Map,g=e=>{for(let[t,r]of e)QH(c,r,t,n),t.derivedSize&&(d.add(r.id),h.set(r.id,{width:r.width,height:r.height})),t.derivedPlacement&&m.add(r.id),t.layoutScale!==void 0&&p.set(r.id,t.layoutScale)},_=({sourceId:e})=>c.isEntityIdTaken(e)?void 0:e,v=[],y=[],b=(e,t)=>{let n=RN(e,r.keyframeTrack),i=tP(e,t);i&&(n[k_]=i);let a=_N(e,r.motionPreset);return{...Object.keys(n).length>0&&{keyframeTracks:n},...a.length>0&&{motionPresets:a}}},x=(e,t)=>{if(e.mainComponentId!==null||iN.has(e.properties.type??``))return;let r=l.get(e.sourceId);if(r){for(let t of e.children)x(t,r);return}let{nodeType:i,...a}=OI(e.properties,n);if(Object.assign(a,b(e.properties,a.vectorNetwork??null)),Object.assign(a,YH(e)),i===`DOCUMENT`||i===`VARIABLE`)throw Error(`Unsupported scene type ${i}`);let o=_(e),s=o?c.createNodeWithId(o,i,t,a):c.createNode(i,t,a);l.set(e.sourceId,s.id),QH(c,s,e,n),s.type===`COMPONENT`&&f.set(e.sourceId,s.id);let u=YL(s.type);u?.read(c,s,e.properties,n),u?.link&&v.push({node:s,record:e.properties}),s.type===`SLIDE`&&y.push(e.properties);for(let t of e.children)x(t,s.id)};for(let t of e)x(t,c.rootId);let S=new Set,ee=(e,t)=>{let{records:n,hidden:r}=EH(e,t);for(let[e,t]of n)l.has(e)||l.set(e,t);for(let[e,t]of r){let n=c.getNode(e);n&&(n.source.fig.hiddenSlotAssignments=structuredClone(t))}},C=e=>{i&&DH(e.occurrence,c,u);let t=f.get(e.sourceId),r=t!==void 0&&!c.getNode(t)&&o?.has(e.pageSourceId)===!0,a=l.get(e.parentSourceId),s=r?oS(c).id:a;if(!s)throw Error(`Unmaterialized component parent ${e.parentSourceId}`);let d=new Map,p=[],m=[],h=(e,t)=>{let n=l.get(e.sourceId),r=n?c.getNode(n):void 0,i=r?.parentId===t?r:void 0;i?d.set(e,i):r||m.push(e);let a=i&&e.properties.type===`SYMBOL`?u.get(e.sourceId):void 0;if(a)p.push([e,a]);else if(e.mainComponentId===null)for(let t of e.children)h(t,i?.id)};h(e.occurrence,s);let v=hH(c,s,e.occurrence,f,{blobs:n,motion:b,sourceChildren:jH(e.occurrence,u),existingNodes:d,recordId:_});g(v.nodes);for(let e of m){let t=v.nodes.get(e);t&&l.set(e.sourceId,t.id)}if(r&&a&&(v.root.deletedFrom=kW(c,a)),i){Jk(c,v);for(let t of LW(e.occurrence,v.nodes))S.add(t)}let y=new Map(v.nodes);for(let[e,t]of p)for(let[n,r]of kH(e,t))y.set(n,r);let x={root:v.root,nodes:y};ee(e.occurrence,v.nodes),u.set(e.sourceId,{occurrence:e.occurrence,materialized:x}),f.set(e.sourceId,x.root.id),l.set(e.sourceId,x.root.id)};for(let e of t)a?.(),u.has(e.sourceId)||C(e);let te=e=>{if(e.properties.type===`SYMBOL`)return;let t=l.get(e.sourceId);if(!t)throw Error(`Missing source container ${e.sourceId}`);let r=[];for(let o of e.children){if(iN.has(o.properties.type??``))continue;if(i&&DH(o,c,u),o.mainComponentId!==null&&!l.has(o.sourceId)){a?.();let e=hH(c,t,o,f,{blobs:n,motion:b,sourceChildren:jH(o,u),recordId:_});g(e.nodes),ee(o,e.nodes),i&&(Jk(c,e),e.root.componentId&&S.add(e.root.id)),l.set(o.sourceId,e.root.id)}else o.mainComponentId===null&&o.properties.type!==`SYMBOL`&&te(o);let e=l.get(o.sourceId);if(!e)throw Error(`Missing assembled child ${o.sourceId}`);c.getNode(e)?.parentId===t&&r.push(e)}let o=c.getNode(t);o&&(o.childIds=bW(c,o.childIds,r,s))};for(let t of e)te(t);let w=new Map([...f].map(([e,t])=>[t,e]));eR(c,s.created(),e=>r.propertyCopies(w.get(e.id)??e.id));for(let e of S)c.syncInstance(e);S.size>0&&FW(c,h);let T=e=>l.get(e);for(let{node:e,record:t}of v)YL(e.type)?.link?.(c,e,t,T);for(let e of y)kP(c,e,T);for(let e of s.created())e.styleRuns.length!==0&&(e.styleRuns=_i(e.styleRuns,{variable:e=>e,style:e=>e,node:e=>l.get(e)??e}));let E=s.created();r.definitionTypes??=AW(c),$H(c,l,E,r.definitionTypes),_H(c,E),c.preserveSourceMetadataDuring(()=>{eU(c,E),BH(c,{sizes:d,placements:m},E,p),KH(c,E),VH(c,E),MH(c,E),qH(c,E),CW(c,E)});for(let e of E)e.type===`INSTANCE`&&!xi(e.id)&&hy(c,e);return r}function BW(e){let t=jA(new fA(ve(e))),n=ZA(t,QA);return n?{schema:n,deflated:I(MA(n))}:{schema:t,deflated:e}}let VW=new Set([`VARIABLE`,`VARIABLE_SET`]);function HW(e){return e?Q(e):void 0}function UW(e){return{id:HW(e.guid),parent:HW(e.parentIndex?.guid),type:e.type,parentIndex:e.parentIndex,value:e}}let WW=e=>!!e.type&&VW.has(e.type);function GW(e){return(e??[]).map(Q).join(`/`)}function KW(e,t){let n=new Set(t.removed.map(GW)),r=e.filter(e=>!n.has(GW(e.guidPath?.guids))),i=new Map(r.map((e,t)=>[GW(e.guidPath?.guids),t]));for(let e of t.entries){let t=GW(e.path),n=i.get(t),a={...n===void 0?{guidPath:{guids:e.path}}:r[n],...structuredClone(e.set)};for(let t of e.unset)Reflect.deleteProperty(a,t);n===void 0?(i.set(t,r.length),r.push(a)):r[n]=a}return r}function qW(e,t){let n={...e,...structuredClone(t.set)};for(let e of t.unset)Reflect.deleteProperty(n,e);let r=tR(n);return t.symbolOverrides&&r&&(n.symbolData={...r,symbolOverrides:KW(r.symbolOverrides??[],t.symbolOverrides)}),t.derivedSymbolData&&(n.derivedSymbolData=KW(rR(n),t.derivedSymbolData)),n}function JW(e,t,n){let r=new Map;for(let t of e){if(!t.id||!t.parent)continue;let e=r.get(t.parent)??[];e.push(t.id),r.set(t.parent,e)}let i=new Set,a=t.map(Q);for(let e=a.pop();e!==void 0;e=a.pop())if(!(i.has(e)||n.has(e))){i.add(e);for(let t of r.get(e)??[])a.push(t)}return i}function YW(e,t){let n=[],r=new Set,i=new Map,a=n=>!!n&&!r.has(n)&&e.has(n)&&!t.has(n),o=e=>{if(a(e.parent)){i.set(e.parent,[...i.get(e.parent)??[],e]);return}if(n.push(e),!e.id)return;r.add(e.id);let t=i.get(e.id)??[];i.delete(e.id);for(let e of t)o(e)};return{emit:o,emitted:e=>r.has(e),finish(){for(let e of i.values())for(let t of e)n.push(t);return n}}}function XW(e,t){let n=new Map;for(let r of e){let e=r.parentIndex?.position,i=WW(r)&&!(r.id&&t.has(r.id));!r.parent||!e||i||e>(n.get(r.parent)??``)&&n.set(r.parent,e)}return n}function ZW(e,t){let n=XW(e,t);for(let r of e){if(!WW(r)||r.value instanceof Uint8Array)continue;let e=r.value,i=r.id?t.get(r.id):void 0;if(i)e.parentIndex=structuredClone(i);else if(r.parent&&e.parentIndex){let t=HO(n.get(r.parent)??null,null);e.parentIndex={...e.parentIndex,position:t},n.set(r.parent,t)}}}function QW(e,t,n,r){let i=new Map((t.fields??[]).map(e=>[Q(e.guid),e])),a=[...i].flatMap(([e,t])=>`parentIndex`in t.set?[e]:[]),o=JW(e,t.removed,new Set([...n.keys(),...a]));for(let t of e){if(!t.id||n.has(t.id)||o.has(t.id))continue;let e=i.get(t.id);e&&n.set(t.id,UW(qW(r(t.value),e)))}return o}function $W(e,t,n){let r=new Map;for(let e of t.records){let t=UW(e);t.id&&r.set(t.id,t)}let i=QW(e,t,r,n),a=new Set(e.flatMap(e=>e.id??[])),o=new Map,s=YW(r,a);for(let n of e){if(n.id&&i.has(n.id))continue;let e=n.id?r.get(n.id):void 0;if(t.replaceVariables&&WW(n)){n.id&&o.set(n.id,n.parentIndex),e&&s.emit(e);continue}s.emit(e??n)}for(let e of r.values())e.id&&!s.emitted(e.id)&&!a.has(e.id)&&s.emit(e);let c=s.finish();return t.replaceVariables&&ZW(c,o),c}function eG(e,t,n,r){let{schema:i}=e,a={id:void 0,parent:void 0,type:void 0,parentIndex:void 0};for(let e=n.readVarUint();e!==0;e=n.readVarUint()){let o=t.byId[e];if(!o)throw Error(`Attempted to parse invalid message`);let s=o.isArray?``:o.name;if(s===`guid`)a.guid=i.read(o,n),a.id=HW(a.guid);else if(s===`parentIndex`){let e=i.read(o,n);a.parentIndex=e,a.parent=HW(e?.guid)}else s===`type`?a.type=o.definition?.names[n.readVarUint()]:s===`symbolData`&&r?a.symbolData=i.read(o,n):o.isArray&&o.name===`componentPropAssignments`&&r?a.componentPropAssignments=i.read(o,n):o.isArray&&o.name===`componentPropDefs`&&r?a.componentPropDefs=i.read(o,n):i.skip(o,n)}return a}function tG(e,t,n=!1){let{schema:r}=e,i=r.definition(`Message`).byId,a=new fA(t),o={parts:[],records:[],blobs:[],hasBlobs:!1};for(;;){let s=a.offset,c=a.readVarUint();if(c===0)break;let l=i[c];if(!l)throw Error(`Attempted to parse invalid message`);let u=l.name===`nodeChanges`&&l.isArray,d=l.name===`blobs`&&l.isArray;if(!u&&!d){r.skip(l,a),o.parts.push({kind:`bytes`,bytes:t.subarray(s,a.offset)});continue}let f=l.definition;if(!f)throw Error(`Kiwi ${l.name} holds no messages`);let p=f.name,m={...l,isArray:!1};for(let i=a.readVarUint();i>0;i--){let i=a.offset;if(u){let r=eG(e,f,a,n);o.records.push({...r,value:t.subarray(i,a.offset)})}else r.skip(m,a),o.blobs.push(t.subarray(i,a.offset))}o.hasBlobs||=d,o.parts.push({kind:u?`records`:`blobs`,fieldId:c,type:p})}if(o.records.length===0)throw Error(`No nodes found in .fig file`);return o}function nG(e){return EA(jA(new fA(ve(e))))}function rG(e){let t=kU(e);return tG(nG(t.schemaDeflated),t.dataRaw,!0).records.map(e=>({guid:e.guid,parentIndex:e.parentIndex,type:e.type,symbolData:e.symbolData,componentPropAssignments:e.componentPropAssignments,componentPropDefs:e.componentPropDefs}))}function*iG(e,t){let n=new Set;for(let r=e.get(t);r;){let t=HW(r.guid);if(!t||n.has(t))return;n.add(t),yield[t,r];let i=HW(r.parentIndex?.guid);r=i?e.get(i):void 0}}function aG(e,t,n){for(let[r,i]of iG(e,t))if(i.type===n)return r}function oG(e){let t=new Map;for(let n of e){let e=HW(n.guid);e&&t.set(e,n)}return t}function sG(e){let t=new Map;for(let n of e){let e=HW(n.guid),r=HW(n.parentIndex?.guid);if(!e||!r||n.type!==`SYMBOL`)continue;let i=t.get(r);i?i.push(e):t.set(r,[e])}return t}function cG(e){let t=new Map,n=new Map,r=sG(e),i=()=>void 0;for(let a of e){let e=HW(a.guid),o=a.type===`INSTANCE`;if(!e||!o&&!a.componentPropDefs)continue;let s=o||a.type===`SYMBOL`?[e]:r.get(e)??[];for(let e of GU(a,void 0,i)){let n=t.get(e)??[];ku(n,s),t.set(e,n)}if(o)for(let t of KU(a)){let r=n.get(t)??[];r.push(e),n.set(t,r)}}return{byId:oG(e),usersOf:t,slotUsers:n}}function lG({byId:e,usersOf:t,slotUsers:n},r){let i=(t,n)=>aG(e,t,n),a=new Set,o=new Set,s=[...r],c=new Set,l=[];for(;s.length>0||l.length>0;){let r=s.pop();if(r!==void 0){if(o.has(r))continue;o.add(r);for(let e of t.get(r)??[])l.push(e);continue}let u=l.pop();if(u===void 0||c.has(u))continue;c.add(u);let d=i(u,`CANVAS`);d&&a.add(d);let f=i(u,`SYMBOL`);if(f&&s.push(f),n.size!==0)for(let[t]of iG(e,u))for(let e of n.get(t)??[])l.push(e)}return[...a]}let uG=new WeakMap;function dG(e){let t=uG.get(e);return t||(t=cG(rG(e)),uG.set(e,t)),t}function fG(e,t){return lG(dG(e),t)}function pG(e,t){let{byId:n}=dG(e);return t.map(e=>aG(n,e,`CANVAS`))}function mG(e){return`sessionID`in e&&`localID`in e&&typeof e.sessionID==`number`&&typeof e.localID==`number`}function hG(e){let t=0,n=e=>{if(!(!e||typeof e!=`object`||ArrayBuffer.isView(e))){if(Array.isArray(e)){for(let t of e)n(t);return}mG(e)&&(e.sessionID===0||e.sessionID===1)&&(t=Math.max(t,e.localID));for(let t of Object.values(e))n(t)}};return n(e),t}function gG(e){return{recordIds:e.records.flatMap(e=>e.guid?[Q(e.guid)]:[]),blobCount:e.blobs.length,nextLocalId:hG(e.records)+1,imageHashes:[...e.imageHashes],documentId:HW(e.records.find(e=>e.type===`DOCUMENT`)?.guid)??null,slotContent:_G(e.slotContent,e.blobs),unreadVariables:vG(e.resources),duplicateResources:GR(e.records)}}function _G(e,t){let n=new Map,r=[];return{records:e.map(e=>Zk(e,e=>{let i=n.get(e);return i===void 0?(n.set(e,r.length),r.push(t[e]??new Uint8Array),r.length-1):i})),blobs:r}}function vG(e){let t=WR(e),n=iz(e);return e.filter(e=>e.type===`VARIABLE`&&!uz(e.variableResolvedType)).map(e=>{let r=az(e,t,n);return r?{record:e,collectionId:r}:{record:e}})}function yG(e){let t=new fA;return t.writeVarUint(e),t.toUint8Array().slice()}function bG(e,t,n){let r=new fA;return e.schema.encode(e.schema.definition(t),n,r),r.toUint8Array().slice()}function xG(e){let t=0;for(let n of e)t+=n.byteLength;let n=new Uint8Array(t),r=0;for(let t of e)n.set(t,r),r+=t.byteLength;return n}function SG(e,t,n){let r=EA(e),{schema:i}=r,a=tG(r,t),o=a.parts.find(e=>e.kind===`records`),s=$W(a.records,n,e=>{if(o?.kind!==`records`)throw Error(`The archive has no records`);return i.decode(i.definition(o.type),new fA(e))}),c=e=>[...a.blobs,...n.blobs.map(t=>bG(r,e,{bytes:t}))],l=[],u=(e,t)=>{l.push(yG(e),yG(t.length));for(let e of t)l.push(e)};for(let e of a.parts)e.kind===`bytes`?l.push(e.bytes):e.kind===`blobs`?u(e.fieldId,c(e.type)):u(e.fieldId,s.map(t=>t.value instanceof Uint8Array?t.value:bG(r,e.type,t.value)));if(!a.hasBlobs&&n.blobs.length>0){let e=i.definition(`Message`).fields.find(e=>e.name===`blobs`);if(!e?.definition)throw Error(`The archive schema has no blobs`);u(e.id,c(e.definition.name))}return l.push(yG(0)),xG(l)}function CG(e,t,n,r){let i=kU(e),a=BW(i.schemaDeflated),o=SG(a.schema,i.dataRaw,t),s=new Set(i.images.map(([e])=>e));return jU({canvasFig:Ht(a.deflated,o,i.figKiwiVersion,r,n.kind??i.kind),thumbnailPNG:n.thumbnailPNG,metaJSON:n.metaJSON,images:[...i.images.map(([e,t])=>({name:`images/${e}`,data:t})),...i.videos.map(([e,t])=>({name:`videos/${e}`,data:t})),...n.images.filter(e=>!s.has(e.name.replace(/^images\//,``)))]})}function wG(e){let t=[],n=(r,i)=>{let a=e.materialized.nodes.get(r);if(!a&&i.length>0)return;if(!a)throw Error(`Missing checkpoint occurrence`);t.push({path:i,nodeId:a.id,mainComponentId:r.mainComponentId});let o=new Set;for(let e of r.children){if(o.has(e.sourceId))throw Error(`Ambiguous checkpoint child ${e.sourceId}`);o.add(e.sourceId),n(e,[...i,e.sourceId])}};return n(e.occurrence,[]),{rootId:e.materialized.root.id,nodes:t}}function TG(e,t,n){let r=e.getNode(n.rootId);if(!r)throw Error(`Missing resumed component ${n.rootId}`);let i=new Map,a=(t,n)=>{i.set(n.join(`/`),t);for(let r of e.getChildren(t.id)){let e=r.source.id;e&&a(r,[...n,e])}};a(r,[]);let o=new Map;for(let r of n.nodes){let n=t;for(let e of r.path){let t=n.children.filter(t=>t.sourceId===e);if(t.length!==1)throw Error(`Invalid checkpoint source path ${e}`);n=t[0]}let a=e.getNode(r.nodeId)??i.get(r.path.join(`/`));if(a){if(o.has(n)||n.mainComponentId!==r.mainComponentId)throw Error(`Invalid checkpoint occurrence ${r.nodeId}`);o.set(n,a)}}let s=e=>{if(o.has(e))for(let t of e.children)s(t)};if(s(t),o.get(t)!==r)throw Error(`Invalid checkpoint root`);return{occurrence:t,materialized:{root:r,nodes:o}}}function EG(e,t,n){let{graph:r}=e,i=new Map,a=new Set([r.rootId,...r.getPages(!0).map(e=>e.id)]);for(let n of[...t.contentIds,...t.ancestorIds]){let t=e.sources.get(n);t&&a.add(t)}for(let e of a){let t=r.getNode(e);t&&i.set(t,structuredClone(t))}let o=TW(r.nodes),s=[TW(e.sources),TW(e.components),TW(e.componentIds)],c=[EW(e.savedSizeNodes),EW(r.connectorIds)],l=[o,...s,...c],u=e.nextImportedId;r.withBufferedEvents(()=>{try{n()}catch(t){for(let e of l)e.stop();for(let[e,t]of o.prior){if(t.had)continue;let n=r.nodes.get(e);n?.componentId&&r.instanceIndex.get(n.componentId)?.delete(e)}for(let e of l)e.undo();for(let[e,t]of i)if(e.componentId&&r.instanceIndex.get(e.componentId)?.delete(e.id),Object.assign(e,t),e.type===`INSTANCE`&&e.componentId){let t=r.instanceIndex.get(e.componentId)??new Set;t.add(e.id),r.instanceIndex.set(e.componentId,t)}e.nextImportedId=u;for(let[e,t]of r.instanceIndex)t.size||r.instanceIndex.delete(e);throw r.clearAbsPosCache(),r.sharedStyleIndex.invalidate(),t}finally{for(let e of l)e.stop()}})}function DG(e,t,n){let r=new Map(n.map((e,t)=>[e,t])),i=new Set(t),a=new Set(e),o=new Set(t.filter(e=>!a.has(e))),s=[],c=0;function l(e){for(;c<e;){let e=n[c];r.get(e)===c&&o.delete(e)&&s.push(e),c++}}for(let t of e)i.has(t)&&(l(r.get(t)??-1),s.push(t));let u=[],d=c-1;for(let e of o){let t=r.get(e);t===void 0?u.push({id:e,after:d}):d=Math.max(d,t)}for(let{id:e,after:t}of u)l(t+1),s.push(e);return l(n.length),s}function OG(e,t,n,r){let i=[...new Set(n)].flatMap(t=>{let n=e.graph.getNode(e.sources.get(t)??``);return n&&n.childIds.length>0?[{sourceId:t,layer:n,previous:[...n.childIds]}]:[]});r();for(let{sourceId:n,layer:r,previous:a}of i){let i=t.savedChildIds(n).flatMap(t=>e.sources.get(t)??[]);i.length>0&&(r.childIds=DG(a,r.childIds,i))}}function kG(e,t,n){let{graph:r,checkpoint:i}=e,a=new Map;for(let[e,o]of i.components)r.getNode(o.rootId)&&a.set(e,TG(r,t.readComponent(e,n),o));return{graph:r,nextImportedId:i.nextImportedId??MG(r),recordIds:t.recordIds,components:a,sources:new Map(i.sources),componentIds:new Map(i.componentIds),savedSizeNodes:new Set(i.savedSizeNodeIds),propertyCopies:e=>t.propertyCopies(e),keyframeTrack:e=>t.keyframeTrack(e),motionPreset:e=>t.motionPreset(e)}}function AG(e,t={},n){let r=sW(e,new Set),i=DW(t,r.images),a=n?kG(n,r.reader,i):IW(r.reader,r.blobs,i);a.graph.figKiwiVersion=r.figKiwiVersion,n||(a.graph.documentKind=r.kind),a.graph.figSchemaDeflated=r.figSchemaDeflated;let o=new Set(n?.checkpoint.loadedPageIds),s=jG(a.graph,n!==void 0),c,l=HU({sets:()=>r.reader.componentSetVariants,layerOf:()=>a.sources,isBuilt:e=>a.components.has(e),header:e=>r.reader.recordHeader(e)}),u=e=>{let t=new Set;for(let n=e;n!==void 0&&!t.has(n);){t.add(n);let e=r.reader.recordHeader(n);if(e?.type===`CANVAS`)return n;n=e&&gz(e)}},d=(e,t)=>t!==void 0&&!a.graph.getNode(t)&&!o.has(u(e)??``),f=({contentIds:e,ancestorIds:t})=>[...e].some(e=>d(e,a.componentIds.get(e)))||[...t].some(e=>d(e,a.sources.get(e)));return{checkpoint(){return structuredClone({nextImportedId:a.nextImportedId,sources:[...a.sources],componentIds:[...a.componentIds],savedSizeNodeIds:[...a.savedSizeNodes],loadedPageIds:[...o],components:[...a.components].map(([e,t])=>[e,wG(t)]),savedVariants:l.bySetLayer(),droppedRecordIds:Js([...n?.checkpoint.droppedRecordIds??[],...r.reader.droppedRecords()])})},savedVariants(e){return l.ofSetLayer(e)},layerOf(e){return a.sources.get(e)},loadComponents:(e,t=()=>void 0,n)=>{let c=e.filter(e=>!a.components.has(e));if(c.length===0)return!0;let l=r.reader.selectComponents(c);return f(l.dependencyClosure)?!1:(EG(a,l.dependencyClosure,()=>{OG(a,l,l.dependencyClosure.ancestorIds,()=>IW(l,r.blobs,i,a,{edited:s.edited,onProgress:n,loadedPageIds:o})),t()}),!0)},graph:a.graph,graphPageId(e){return r.reader.pages.some(t=>t.id===e)?a.sources.get(e):void 0},pages:r.reader.pages,archiveRecordInfo(){return c??=gG({records:r.records,resources:r.reader.resources,slotContent:r.reader.slotContent,blobs:r.blobs,imageHashes:r.images.map(([e])=>e)}),c},loadPage(e,t){if(o.has(e))return;let n=r.reader.selectPages(new Set([e])),{contentIds:c,ancestorIds:l}=n.dependencyClosure,u=r.reader.pages.find(t=>t.id===e)?.internalOnly;if(u&&f(n.dependencyClosure))throw Error(`Page ${e} nests a component that was deleted after the file opened`);let d=u?[...c,...l]:[];EG(a,n.dependencyClosure,()=>OG(a,n,d,()=>{IW(n,r.blobs,i,a,{edited:s.edited,onProgress:t,loadedPageIds:o}),o.add(e)}))},get loadedPageIds(){return new Set(o)}}}function jG(e,t){let n=t;if(n)return{edited:n};let r=()=>!e.isApplyingImportedState&&!e.isApplyingDerivedLayout,i=()=>{r()&&(n=!0,a())},a=e.observeNodeChanges({before:i,created:i});return{get edited(){return n}}}function MG(e){let t=3,n=[...e.nodes.keys(),...e.variables.keys(),...e.variableCollections.keys(),...[...e.variableCollections.values()].flatMap(e=>e.modes.map(e=>e.modeId))];for(let e of n)/^0:\d+$/.test(e)&&(t=Math.max(t,Number(e.slice(2))+1));return t}function NG(e,t){let n=e.getReader(),r=(e,n=[])=>t.postMessage(e,n);t.onmessage=async e=>{if(e.data.type===`cancel`){t.close(),await n.cancel();return}try{let e=await n.read();if(e.done){r({type:`done`}),t.close();return}let i=e.value.slice();r({type:`chunk`,bytes:i},[i.buffer])}catch(e){r({type:`error`,message:Ut(e)}),t.close()}}}function PG(e,t){return{original:()=>new Uint8Array(e.slice(0)),info:t,componentPages:t=>fG(e,t),recordPages:t=>pG(e,t).map(e=>e??null),patch:async(t,n)=>CG(e,t,n,await It(n.compressionLevel))}}function FG(e){let t=new Set(e.nodes.keys()),n=new Map,r=new Set,i=new Set,a={createNode:e.createNode.bind(e),createNodeWithId:e.createNodeWithId.bind(e),updateNode:e.updateNode.bind(e),deleteNode:e.deleteNode.bind(e)};function o(t,i){if(!t||r.has(t))return;let a=e.getNode(t);if(!a)return;let o=n.get(t)??{};n.set(t,o);for(let e of i)e in o||Object.assign(o,{[e]:structuredClone(a[e])})}return e.createNode=(e,t,n,i)=>{o(t,[`childIds`]);let s=a.createNode(e,t,n,i);return r.add(s.id),s},e.createNodeWithId=(e,t,n,i)=>{o(n,[`childIds`]);let s=a.createNodeWithId(e,t,n,i);return r.add(s.id),s},e.updateNode=(t,n)=>{let i=r.has(t)?void 0:e.getNode(t);if(i){let e=Object.keys(n).filter(e=>!L(i[e],n[e]));e.length>0&&e.push(`source`),`componentId`in n&&e.push(`componentId`),(`fills`in n||`strokes`in n)&&e.push(`boundVariables`),o(t,e)}a.updateNode(t,n)},e.deleteNode=s=>{let c=e.getNode(s);o(c?.parentId,[`childIds`]);let l=c?[s]:[];for(;l.length>0;){let a=l.pop();if(!a)continue;let o=e.getNode(a);if(o)for(let e of o.childIds)l.push(e);t.has(a)?i.add(a):(r.delete(a),n.delete(a))}a.deleteNode(s)},{before:n,created:r,deleted:i,stop(){e.createNode=a.createNode,e.createNodeWithId=a.createNodeWithId,e.updateNode=a.updateNode,e.deleteNode=a.deleteNode}}}function IG(e,t,n){let r=[];for(let[n,i]of t.before){let a=e.getNode(n);if(!a||t.deleted.has(n))continue;let o={};for(let e of Object.keys(i))L(i[e],a[e])||Object.assign(o,{[e]:a[e]});Object.keys(o).length>0&&r.push([n,o])}return{created:[...t.created].map(t=>e.getNode(t)).filter(e=>e!==void 0).map(e=>[e.id,e]),updated:r,deleted:[...t.deleted],populatedRootIds:[...n]}}let LG=new WeakMap;function RG(e,t){let n=LG.get(e);n||(n=new Set(e.map(e=>JSON.stringify(e))),LG.set(e,n));let r=JSON.stringify(t);n.has(r)||(n.add(r),e.push(t))}function zG(e){return{derivedBounds:!0,onUnresolvedProperty:t=>RG(e,{kind:`property`,diagnostic:t}),onUnresolvedAssignment:t=>RG(e,{kind:`assignment`,diagnostic:t}),onUnresolvedBinding:t=>RG(e,{kind:`binding`,diagnostic:t}),onUnsupportedVariableExpression:t=>RG(e,{kind:`variable-expression`,diagnostic:t}),onMissingComponent:t=>RG(e,{kind:`component`,diagnostic:t}),onCyclicComponent:t=>RG(e,{kind:`cycle`,diagnostic:t}),onMissingSlotContent:t=>RG(e,{kind:`slot-content`,diagnostic:t}),onUnsupportedVariableType:t=>RG(e,{kind:`variable-type`,diagnostic:t})}}function BG(e,t=`all`){let n=[],r=AG(e,zG(n)),i=r.pages.map(e=>({sourceId:e.id,name:e.name,position:e.position,internalOnly:e.internalOnly})),a=new Map;for(let e of r.pages){let t=r.graphPageId(e.id);t&&a.set(t,e.id)}let o=()=>[...r.loadedPageIds].flatMap(e=>{let t=r.graphPageId(e);return t?[t]:[]});if(t===`all`)for(let e of i)e.internalOnly||r.loadPage(e.sourceId);else if(t===`first-page`){let e=i.find(e=>!e.internalOnly);e&&r.loadPage(e.sourceId)}let s=e=>{let t=FG(r.graph);try{let n=e();return{checkpoint:r.checkpoint(),populated:n,delta:IG(r.graph,t,o())}}finally{t.stop()}};return{session:r,diagnostics:n,checkpoint:()=>r.checkpoint(),graph:r.graph,pages:i,populate(e,t){let n=a.get(e);if(!n)throw Error(`Unknown graph page ${e}`);let i=!r.loadedPageIds.has(n);return s(()=>(r.loadPage(n,t),t?.(),i))},loadComponents(e,t){return s(()=>r.loadComponents(e,void 0,t))}}}let VG,HG,UG,WG=1e3;function GG(e,t,n){return e.map(([e,r])=>[e,r.buffer===t?new Uint8Array(n,r.byteOffset,r.byteLength):r])}function KG(e,t=[]){UG?.postMessage(e,t)}function qG(e){if(!VG)throw Error(`FIG session has no retained reader`);let{requestId:t}=e,n=performance.now(),r=()=>{let e=performance.now();e-n<1e3||(n=e,KG({type:`population-progress`,requestId:t}))},i=e.type===`populate`?VG.populate(e.pageId,r):VG.loadComponents(e.componentIds,r),{created:a,...o}=i.delta;for(let e=0;e<a.length;e+=WG)KG({type:`population-chunk`,requestId:t,created:a.slice(e,e+WG).map(([,e])=>e)});KG({type:`population-result`,requestId:t,baseRevision:e.baseRevision,populated:i.populated,checkpoint:i.checkpoint,delta:{...o,created:[]}})}async function JG(e){let{requestId:t}=e;try{if(!HG)throw Error(`FIG session has no original archive`);if(e.type===`original-archive`){let e=HG.original();UG?.postMessage({type:`original-archive-result`,requestId:t,bytes:e},[e.buffer])}else e.type===`archive-info`?KG({type:`archive-info-result`,requestId:t,info:HG.info()}):e.type===`component-pages`?KG({type:`component-pages-result`,requestId:t,pageIds:HG.componentPages(e.componentIds)}):e.type===`record-pages`?KG({type:`record-pages-result`,requestId:t,pageIds:HG.recordPages(e.recordIds)}):(NG(await HG.patch(e.patch,e.input),e.port),KG({type:`patch-archive-result`,requestId:t}))}catch(e){KG({type:`archive-error`,requestId:t,error:Ut(e)})}}function YG(e){try{if(e.type===`original-archive`||e.type===`archive-info`||e.type===`component-pages`||e.type===`record-pages`||e.type===`patch-archive`){JG(e);return}if(e.type===`dispose`){VG=void 0,HG=void 0,KG({type:`disposed`}),UG?.close(),UG=void 0,self.close();return}if(e.type===`cancel`)return;if(e.type===`retire`){VG=void 0;return}if(e.type===`edits`){VG&&Fk(VG.graph,e.edits);return}qG(e)}catch(t){KG({type:`population-error`,requestId:e.type===`populate`||e.type===`load-components`?e.requestId:void 0,error:Ut(t)})}}self.onmessage=async e=>{let t=e.data;UG=t.port,UG.onmessage=e=>YG(e.data),UG.start();try{await Lt();let e=BG(t.buffer,t.options?.populate),n=e.session.archiveRecordInfo();HG=PG(t.buffer,()=>n),KG({type:`page-manifest`,pages:e.pages});let r=t.options?.populate===`first-page`||t.options?.populate===`none`;VG=r?e:void 0;let i=r?t.buffer.slice(0):t.buffer,a=Pk(e.graph);KG({type:`graph`,graph:{...a,images:GG(a.images,t.buffer,i)},checkpoint:e.checkpoint(),archiveInfo:n,archive:r?i:void 0},[i])}catch(e){KG({type:`graph`,error:Ut(e)})}}})();