import*as H from"three";import{mulberry32 as T,clamp01 as $,smooth as p}from"./noise.js";function F(t,e,r=e){const i=T(t),g=Float32Array.from({length:e*r},i);return(M,a)=>{const l=M*e,m=a*r,u=Math.floor(l),o=Math.floor(m),s=l-u,n=m-o,f=s*s*(3-2*s),h=n*n*(3-2*n),d=(u%e+e)%e,S=(o%r+r)%r,x=(d+1)%e,b=(S+1)%r,c=g[S*e+d]+(g[S*e+x]-g[S*e+d])*f,w=g[b*e+d]+(g[b*e+x]-g[b*e+d])*f;return c+(w-c)*h}}function B(t,e){const r=T(t),i=Float32Array.from({length:e*e*3},r);return(g,M)=>{const a=g*e,l=M*e,m=Math.floor(a),u=Math.floor(l);let o=9,s=9,n=0;for(let f=-1;f<=1;f++)for(let h=-1;h<=1;h++){const d=((u+f)%e+e)%e*e*3+((m+h)%e+e)%e*3,S=Math.hypot(m+h+i[d]-a,u+f+i[d+1]-l);S<o?(s=o,o=S,n=i[d+2]):S<s&&(s=S)}return[o,s-o,n]}}function j(t,e,r){const i=new H.DataTexture(r,t,e,H.RGBAFormat);return i.wrapS=i.wrapT=H.RepeatWrapping,i.magFilter=H.LinearFilter,i.minFilter=H.LinearMipmapLinearFilter,i.generateMipmaps=!0,i.anisotropy=8,i.needsUpdate=!0,i}const L=t=>Math.round($(t)*255),W=4;function P(t,e,r){const i=new Float32Array(t*e),g=new Uint8Array(t*e*4),M=new Uint8Array(t*e*4);for(let a=0,l=0;a<e;a++)for(let m=0;m<t;m++,l++){const u=r(m/t,a/e);i[l]=u[0];for(let o=0;o<4;o++)g[l*4+o]=L(u[o+1])}for(let a=0,l=0;a<e;a++)for(let m=0;m<t;m++,l++){const u=(o,s)=>i[(s+e)%e*t+(o+t)%t];M[l*4]=L(.5+(u(m+1,a)-u(m-1,a))*t*.5/(2*W)),M[l*4+1]=L(.5+(u(m,a+1)-u(m,a-1))*e*.5/(2*W)),M[l*4+2]=L(i[l]*8),M[l*4+3]=255}return{color:j(t,e,g),slope:j(t,e,M)}}const _=16,A=28,U=_/A;function V(t=1024){const e=T(41),r=Array.from({length:_*A},()=>{const a=(e()-.5)*.4,l=.94+e()*.26;return{x:(e()-.5)*.17,y:(e()-.5)*.2,cos:Math.cos(a),sin:Math.sin(a),wide:1/(.58*l),long:1/(.64*l*(.88+e()*.24)),lost:e()>.965,shade:e(),lift:.75+e()*.5,worn:e()**2,chip:e()>.7?.3:.06}}),i=F(42,192),g=F(44,70),M=F(43,9);return P(t,t,(a,l)=>{const m=a*_+(M(a,l)-.5)*.7,u=l*_+(M(l,a)-.5)*.6,o=Math.floor(u/U),s=i(a,l),n=g(a,l);let f=0;for(let h=o-3;h<=o+1;h++){const d=(h%2+2)%2?.5:0,S=Math.round(m-d);for(let x=0;x<2;x++){const b=x?S+(m-d>S?1:-1):S,c=r[(h%A+A)%A*_+(b%_+_)%_];if(c.lost)continue;const w=m-d-b-c.x,v=u-h*U-.42-c.y,y=(w*c.cos+v*c.sin)*c.wide,k=(v*c.cos-w*c.sin)*c.long;if(k<-1.4)continue;const R=Math.hypot(y,Math.max(0,k))+n*c.chip;if(R>1){f=Math.max(f,p(.42,0,R-1));continue}const D=p(.8,.97,R),C=.5+.5*Math.sin(R*34+n*3);return[(c.lift*(.5+.34*k-.3*y*y-.3*D*D)+C*.022*p(.2,.6,R)+s*.05)*.0135,D*p(-.1,.7,k)*(.12+.88*c.worn)*(.5+.5*s),f,c.shade,C*.5+s*.5]}}return[0,0,1,.3,.5]})}function Y(t=512){const e=F(51,6),r=F(52,6),i=F(53,80),g=F(54,200),M=F(55,5),a=B(56,13),l=B(57,38),m=B(58,6);return P(t,t,(u,o)=>{const s=u+(e(u,o)-.5)*.12+(i(u,o)-.5)*.008,n=o+(r(u,o)-.5)*.12+(i(o,u)-.5)*.008,[f,h,d]=a(s,n),[S,x,b]=l(s,n),c=d>.62?p(.42,.08,f):0,w=1-p(0,.2,h),v=1-p(.02,.24,x),y=b>.7?p(.22,.1,S):0,k=g(u,o),R=1-p(0,.07,m(s,n)[1]);return[(.5+c*.75+p(0,.5,x)*.28-w*.42-y*.25+k*.08)*.014,.5+(M(u,o)-.5)*.5+(k-.5)*.22+c*.12+(b-.5)*.12,Math.max(w*.9,v*.5,y*.8),c,R]})}const K=[[.66,.085,-.13,.115,3,.02,.35],[.33,.2,.05,.1,2,.022,-.4],[.42,.44,.19,.055,4,.016,.3],[.72,.5,-.05,.1,3,.02,-.3],[.26,.6,.13,.07,1,0,.5],[.6,.7,.15,.03,5,.013,.2],[.31,.82,.08,.05,3,.017,-.3]];function q(t=512,e=1024){const r=new Float32Array(t*e),i=T(61),g=(o,s,n,f,h)=>{const d=n*(h?s<.36?.36:.22:s<.36?1.1:.5),S=Math.floor((o-2.2*n)*t),x=Math.ceil((o+2.2*n)*t);for(let b=Math.max(0,Math.floor((s-2.2*d)*e));b<Math.min(e,(s+2.2*d)*e);b++)for(let c=S;c<=x;c++){const w=Math.hypot((c/t-o)/n,(b/e-s)/d),v=w<1?-f*(1-w*w):w<2.2?f*.55*Math.sin((w-1)/1.2*Math.PI):0,y=b*t+(c%t+t)%t;(v<0?v<r[y]:r[y]>=0&&v>r[y])&&(r[y]=v)}};for(const[o,s,n,f,h,d,S]of K)for(let x=0;x<h;x++){const b=i()*.18,c=1-i()*.25,w=(h===1?.009:.0038)*(.8+i()*.5);for(let v=b;v<c;v+=.006){const y=Math.sin((v-b)/(c-b)*Math.PI)**.6,k=x*d+S*.12*Math.sin(v*Math.PI)*Math.abs(f)*4;g(o+n*v+k*(Math.abs(f)>.04?1:.3),s+f*v+k*.5+(i()-.5)*.0015,w*(.35+.65*y),y)}}for(const[o,s,n,f]of[[.37,.52,.06,.4],[.63,.62,.075,-.5],[.585,.3,.05,.7]])for(const h of[1,-1])for(let d=0;d<7;d++){const S=(d/6-.5)*1.9+(i()-.5)*.16,x=n*(.9+i()*.25),b=.0022+i()*.0026,c=(h>0?.012:.004)*(.4+i()*1.6),w=f+(i()-.5)*.5;if(!(i()<.2))for(let v=0;v<=1;v+=.15)g(o+Math.sin(S)*x+Math.sin(w)*c*v,s+(h*Math.cos(S)*n*.8+Math.cos(w)*c*v)*.36,b*(1-.65*v),.9-.4*v,!0)}const M=F(62,5,14),a=F(63,14,40),l=F(64,60,170),m=F(65,190,400),u=B(66,30);return P(t,e,(o,s)=>{const n=Math.min(e-1,Math.round(s*e))*t+Math.round(o*t)%t,f=1-Math.abs(o-.5)*2,h=p(.22,.4,f)*p(.97,.75,f),d=o+(a(o,s)-.5)*.02,S=s*(s<.36?.9:2.6),[x,,b]=u(d*.8,((S+d*.12)%1+1)%1),c=p(.42,.2,x+(l(o,s)-.5)*.2)*p(.25,.45,b),w=p(.62,.74,M(o*.4,s)*.55+a(o,s)*.45)*p(.45,.7,f),v=$(c*h*p(.12,.3,s)+w*.45),y=p(.36,.3,s),k=p(.58,.8,M(o,s)*(.42-.2*y)+a(s,o)*.33+l(o,s*.4)*(.25+.2*y)+p(.55,1,f)*.17-.06-.09*p(.24,.12,s))*p(.45,.75,f),R=r[n];return[R*.0035+k*l(o,s)*.003,v,k*(.55+.45*m(o,s)),.5+R*.5,M(o,s)*.5+a(o,s)*.3+m(o,s)*.2]})}function J(t=1024,e=256){const r=T(71),i=46,g=Array.from({length:i},()=>[r(),r(),r()]),M=F(72,64,4),a=F(73,256,64),l=F(74,9,5),m=Array.from({length:7},()=>[r(),.2+r()**2*.55,.004+r()*.012]),u=Array.from({length:6},()=>[r(),.25+r()*.35,.004+r()*.009]);return P(t,e,(o,s)=>{if(s>.77&&o>.5){const k=(s-.8)/.19,R=(o+(a(o*.2,s*.35)-.5)*.03*k)*250,D=Math.floor(R),[C,z,I]=g[D*7%i],E=Math.abs(R-D-.5-(C-.5)*.5*k);return[.002*(.5-E),.3+I*.35+k*.12,.5,.5,E<.4-.22*k&&k>I*.3&&k<.35+z*.62?1:0]}if(s>.77){const k=(s-.8)/.18,R=a(o*1.6,s*.12),D=Math.sin(k*46+R*4)*p(.6,.1,k);return[R*.003+D*8e-4,.34+R*.3+D*.06,.5,.4,1]}const n=s/.745,f=(o+(l(o,s)-.5)*.006)*i,h=Math.floor(f),[d,S,x]=g[(h%i+i)%i],b=Math.abs(f-h-.5-(d-.5)*.3*n),c=p(.2-.12*n,.06,b)*p(.995,.93,n/(.86+S*.14)),w=.8+.12*x-.09*Math.sin((f-h)*Math.PI)-.1*M(o,.3)-.05*a(o,.5);let v=n<w||c>.25&&n<.88+S*.12?1:0;for(const[k,R,D]of m){const C=Math.abs((o-.53-k*.44+1.5)%1-.5+.012*Math.sin(n*9+k*40)),z=D*p(1-R,1,n);C<z+(a(o,s)-.5)*.003&&n>1-R&&(v=0)}for(const[k,R,D]of u)Math.hypot((o-.53-k*.44+1.5)%1-.5,(n-R)*.16)<D*(.7+.6*a(o*.4,s))&&(v=0);const y=.42+c*.22+(l(o,s)-.5)*.35+(a(o,s)-.5)*.18-p(.25,0,n)*.12;return[c*.0035+a(o,s)*6e-4,y,1-c,1-c*.8,v]})}function Q(t=192){const e=T(81),r=Array.from({length:220},e),i=new Uint8Array(t*t*4);for(let M=0;M<t;M++)for(let a=0;a<t;a++){const l=(a/t-.5)*2,m=(M/t-.5)*2,u=Math.abs(l)/(.1*Math.max(.02,1-(m/.66)**2)),o=Math.hypot(l,m),s=r[Math.floor((Math.atan2(m,l)/Math.PI/2+.5)*219.9%220)],n=p(.9,.7,o),f=p(.95,1.4,u),h=(.72+.28*s)*f*(1-.4*p(.5,.9,o)),d=.1+.1*s;i.set([L(h*n*1.05+(1-n)*d),L(h*n*.96+(1-n)*d*.85),L(h*n*.5+(1-n)*d*.6),255],(M*t+a)*4)}const g=j(t,t,i);return g.wrapS=g.wrapT=H.ClampToEdgeWrapping,g.colorSpace=H.SRGBColorSpace,g}const X="varying vec3 vRest; varying vec3 vRestN; varying vec2 vRound; varying vec2 vHide; varying vec4 vMask; varying float vCav; varying float vTile; varying float vLake;",Z=`
${X}
uniform sampler2D tScale, tScaleS, tSkin, tSkinS, tHide, tHideS;
float ftRough, ftShine = 1., ftWet = 1., ftNight = 0., ftMoss = 0., ftOpen = 1.; vec2 ftBump;
vec3 ftW(vec3 n){ vec3 w = pow(abs(n), vec3(4.)); return w / (w.x + w.y + w.z); }
vec4 ftTri(sampler2D t, vec3 p, vec3 w){ return texture2D(t, p.zy) * w.x + texture2D(t, p.xz) * w.y + texture2D(t, p.xy) * w.z; }
vec2 ftSlope(sampler2D t, vec2 u){ return (texture2D(t, u).xy - .5) * ${(2*W).toFixed(1)}; }

vec2 ftRise(vec2 slope, vec2 u){ return vec2(dot(slope, dFdx(u)), dot(slope, dFdy(u))); }
vec2 ftTriRise(sampler2D t, vec3 p, vec3 w){ return ftRise(ftSlope(t, p.zy), p.zy) * w.x + ftRise(ftSlope(t, p.xz), p.xz) * w.y + ftRise(ftSlope(t, p.xy), p.xy) * w.z; }
`,ee=`{
  vec3 w = ftW(vRestN);
  float scales = vMask.x, flesh = vMask.y, tooth = vMask.z, fold = vMask.w, skin = 1. - max(flesh, tooth);
  vec4 sk = ftTri(tSkin, vRest * 2.3, w), fineSk = ftTri(tSkin, vRest * 6.1 + .37, w);

  vec4 hide = texture2D(tHide, vHide + (vec2(sk.r + fineSk.r, sk.b * .3 + fineSk.g) - vec2(1., .5)) * vec2(.011, .0045));

  float small = smoothstep(.4, .6, smoothstep(.37, .29, vHide.y) + (sk.r - .5) * .5);
  vec4 sc = mix(texture2D(tScale, vRound * .5), texture2D(tScale, vRound + .13), small);
  scales = smoothstep(.2, .7, scales + (sk.r - .5) * .7 * (1. - scales));

  float scar = (hide.b - .5) * 2.;
  scales *= 1. - smoothstep(.12, .45, abs(scar));
  vec3 c = diffuseColor.rgb;

  vec3 scaled = c * (.62 + sc.b * .7 + sc.a * .12) * (1. - .72 * sc.g);
  scaled = mix(scaled, c * 1.6 + vec3(.01, .01, .005), sc.r * .6);

  vec3 bare = c * (.45 + sk.r * 1.1) * (1. - .55 * sk.g) * (1. - .3 * fineSk.g) * (1. + .35 * sk.b);
  c = mix(bare, scaled, scales * skin);
  if (skin > .01) {
    c *= .72 + hide.a * .56;

    float pale = mix(hide.r, smoothstep(.3, .62, hide.r + (sc.b - .5) * .5), scales * .75);
    c = mix(c, c * 1.35 + vec3(.085, .078, .036), pale * .6 * skin);
    c = mix(c, vec3(.15, .135, .1) * (.4 + 1.1 * sk.r), smoothstep(.1, .7, scar) * .5 * skin);
    c = mix(c, vec3(.062, .04, .034) * (.5 + sk.r), smoothstep(.12, .75, -scar) * .75 * skin);

    vec4 fur = ftTri(tSkin, vRest * 15.3 + .61, w), combed = texture2D(tSkin, vec2(vRound.x * 1.9, vRound.y * .22) + sk.r * .05);
    float at = hide.g * smoothstep(-.1, .45, vRestN.y) * skin, grip = (sk.r - .5) * .7 + (fineSk.r - .5) * .6 + (combed.r - .5) * .8 + (sc.g * .35 - sc.r * .4) * scales - clamp(vCav, 0., 1.) * .35 + clamp(-vCav, 0., 1.) * .3,
      stain = smoothstep(.04, .4, at + grip * .3 * step(.01, at)), moss = smoothstep(.42, .66, at + grip * step(.02, at));
    c = mix(c, c * .45 + vec3(.008, .012, .003), stain * .7);
    vec3 green = mix(vec3(.012, .017, .007), mix(vec3(.066, .062, .022), vec3(.036, .052, .02), smoothstep(.35, .65, sk.r)), smoothstep(.36, .64, combed.r * .45 + fineSk.r * .35 + fur.r * .2));
    c = mix(c, green * (1. - .35 * fur.g - .45 * combed.g) * (.7 + .5 * hide.a), moss * .9);
    ftMoss = moss;
    ftRough = mix(mix(.6, .5, scales) + sc.g * .25 * scales, .95, moss);
    ftShine = mix(1., .4, scales) * (1. - .75 * sc.g * scales) * (1. - .8 * moss) * (1. - .6 * clamp(-vCav, 0., 1.));
  }
  if (flesh > .01) {
    vec3 wet = diffuseColor.rgb * (.62 + sk.r * .7) * (1. - .45 * sk.g) * (1. - .28 * ftTri(tSkin, vRest * 4.7 + .2, w).a);
    c = mix(c, wet, flesh); ftRough = mix(ftRough, .38, flesh);
  }
  if (tooth > .01) {
    vec4 g = texture2D(tSkin, vec2(vRound.x * 1.7 + vRest.z * 3.1, vRound.y * .16 + vRest.z));
    c = mix(c, diffuseColor.rgb * (.66 + g.r * .62) * (1. - .5 * g.g * (1. - vRound.y * .6)), tooth);
    ftRough = mix(ftRough, .46, tooth);
  }

  float inside = max(flesh, tooth * smoothstep(.36, .3, abs(vRest.x) - .1 * smoothstep(2.6, 1.6, vRest.z)));
  ftOpen = 1. - inside * mix(.4, .82, smoothstep(2.9, 1.7, vRest.z)); ftShine *= mix(1., .55, flesh);
  c *= 1. - .62 * clamp(-vCav, 0., 1.);

float onHead = smoothstep(.36, .27, vHide.y) * skin * (1. - ftMoss), proud = clamp(vCav * 1.6 - .1, 0., 1.) * onHead;
  c *= 1. + .4 * clamp(vCav, 0., 1.) * skin + 1.3 * proud; c += vec3(.024, .024, .012) * proud;

  ftWet = 1. + 3. * max(onHead, .6 * smoothstep(.6, .3, vHide.y) * skin * (1. - ftMoss)); 

  float under = smoothstep(.21, .1, min(vHide.x, 1. - vHide.x)), spineLine = smoothstep(.36, .47, min(vHide.x, 1. - vHide.x));
  ftNight = (.45 + .5 * under + 3. * spineLine * (1. - .75 * onHead)) * skin * (1. - .4 * ftMoss) + 2.6 * tooth + 1.3 * flesh; ftRough = mix(ftRough, .42, onHead * .6);

  float round = min(vHide.x, 1. - vHide.x), row = vRound.y * 2.3 + round * round * 26. + (sk.r - .5) * .16 + (fineSk.r - .5) * .1, at = fract(row), one = fract(sin(floor(row) * 12.9898) * 43758.5453),
    seen = smoothstep(.45, .15, fwidth(row)), side = .108 + .012 * one + (fineSk.r - .5) * .012,
    plate = smoothstep(side + .006, side - .006, round) * smoothstep(.505, .53, vHide.y) * skin;
  if (plate > .01) {
    float gap = smoothstep(.9, .97, at) * seen, lip = smoothstep(.6, .86, at) * (1. - gap) * seen, edge = smoothstep(side - .03, side, round);
    vec3 horny = diffuseColor.rgb * (.42 + .5 * one + .9 * (sk.r - .3)) * (.62 + .5 * at * seen) * (1. - .45 * sk.g);
    horny = mix(horny, vec3(.05, .052, .026), smoothstep(.42, .62, hide.a * .6 + sk.r * .45) * .7);
    horny = mix(horny, horny * 1.45 + vec3(.02, .017, .01), lip * .6) * (1. - .85 * gap) * (1. - .6 * edge);
    c = mix(c, horny, plate); scales *= 1. - plate; ftRough = mix(ftRough, .46 + .2 * sk.g, plate); ftShine = mix(ftShine, .8 * (1. - gap), plate);
  }

  float wetBand = smoothstep(.34, .1, vLake + (sk.r - .5) * .22 + (fineSk.r - .5) * .1) * smoothstep(-.3, -.05, vLake);
  c *= 1. - .6 * wetBand; ftRough = mix(ftRough, .28, wetBand * .7);

  float s = scales * skin;
  ftBump = mix(ftRise(ftSlope(tScaleS, vRound * .5), vRound), ftRise(ftSlope(tScaleS, vRound + .13), vRound), small) * vTile * s * 1.5
    + ftTriRise(tSkinS, vRest * 2.3, w) / 2.3 * (.6 + .5 * fold) * (1. - .7 * s) * (1. - tooth)
    + ftTriRise(tSkinS, vRest * 6.1 + .37, w) / 6.1 * (.7 - .3 * s) * (1. - tooth)
    + ftRise(ftSlope(tHideS, vHide), vHide) * 1.6 * skin
    + plate * seen * .013 * (at < .9 ? 2.4 * at : -10.) * vec2(dFdx(vRound.y), dFdy(vRound.y)) * 2.3
    - plate * .5 * smoothstep(side - .035, side, round) * vec2(dFdx(round), dFdy(round))
    + ftTriRise(tSkinS, vRest * 15.3 + .61, w) / 15.3 * 1.6 * ftMoss;
  diffuseColor.rgb = max(c, vec3(.0015));
}`,G=`{
  vec3 p1 = dFdx(-vViewPosition), p2 = dFdy(-vViewPosition), r1 = cross(p2, normal), r2 = cross(normal, p1);
  float det = dot(p1, r1) * faceDirection;
  normal = normalize(abs(det) * normal - sign(det) * (ftBump.x * r1 + ftBump.y * r2)); }`,te="{ vec3 a = dFdx(normal), b = dFdy(normal); roughnessFactor = sqrt(min(1., roughnessFactor * roughnessFactor + min(.5, .5 * (dot(a, a) + dot(b, b))))); }",N=(t,e="0.",r="1.",i="0.")=>`
#if NUM_DIR_LIGHTS > 0
{ float night = smoothstep(.8, .25, dot(directionalLights[0].color, vec3(.333))), k = 1. + (${t} + ${e} * pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 2.5)) * night;
  float all = k * mix(1., ${r}, night); reflectedLight.directDiffuse *= k; reflectedLight.indirectDiffuse *= all;
  float g = ${i} * night; reflectedLight.directDiffuse = mix(reflectedLight.directDiffuse, dot(reflectedLight.directDiffuse, vec3(.2126, .7152, .0722)) * vec3(.9, 1., 1.3), g); reflectedLight.indirectDiffuse = mix(reflectedLight.indirectDiffuse, dot(reflectedLight.indirectDiffuse, vec3(.2126, .7152, .0722)) * vec3(.9, 1., 1.3), g);
  reflectedLight.directSpecular *= k; reflectedLight.indirectSpecular *= k; }
#endif`;function oe(){const t=new H.MeshPhysicalMaterial({map:Q(),roughness:.3,metalness:0,clearcoat:1,clearcoatRoughness:.08});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>","#include <lights_fragment_end>"+N("4.5","0.","2."))},t.customProgramCacheKey=()=>"iwserpent-eye",t}function se(t){const e=new H.MeshStandardMaterial({vertexColors:!0,roughness:1,metalness:0});return e.onBeforeCompile=r=>{for(const[i,g]of[["tScale",t.scale.color],["tScaleS",t.scale.slope],["tSkin",t.skin.color],["tSkinS",t.skin.slope],["tHide",t.hide.color],["tHideS",t.hide.slope]])r.uniforms[i]={value:g};r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 map2; attribute vec4 mask; attribute float cav; attribute float tile;
${X}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest = position; vRestN = normal; vRound = uv; vHide = map2; vMask = mask; vCav = cav; vTile = tile;`).replace("#include <project_vertex>",`#include <project_vertex>
vLake = (modelMatrix * vec4(transformed, 1.)).y;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+Z).replace("#include <color_fragment>",`#include <color_fragment>
`+ee).replace("#include <roughnessmap_fragment>","float roughnessFactor = ftRough;").replace("#include <normal_fragment_maps>",G+te).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directSpecular *= ftShine * ftWet; reflectedLight.indirectSpecular *= ftShine * ftOpen; reflectedLight.indirectDiffuse *= ftOpen;
`+N("ftNight","2.","2.7",".12"))},e.customProgramCacheKey=()=>"iwserpent-skin",e}function re(t){const e=new H.MeshStandardMaterial({vertexColors:!0,roughness:.55,metalness:0,side:H.DoubleSide,alphaTest:.45});return e.onBeforeCompile=r=>{r.uniforms.tFin={value:t.fin.color},r.uniforms.tFinS={value:t.fin.slope},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vFin;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFin = uv;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vFin; uniform sampler2D tFin, tFinS; vec2 ftBump; float ftThin, ftWeed;`).replace("#include <color_fragment>",`#include <color_fragment>
         { vec4 f = texture2D(tFin, vFin);
           diffuseColor.rgb *= f.r * 2.1; diffuseColor.a = f.a; ftThin = f.b;
           ftWeed = step(.77, vFin.y) * step(.5, vFin.x);
           ftBump = (texture2D(tFinS, vFin).xy - .5) * ${(2*W).toFixed(1)};
           ftBump = vec2(dot(ftBump, dFdx(vFin)), dot(ftBump, dFdy(vFin))) * 1.8; }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(roughness, .95, ftWeed);").replace("#include <normal_fragment_maps>",G).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
         reflectedLight.directSpecular *= 1. - .85 * ftWeed; reflectedLight.indirectSpecular *= 1. - .85 * ftWeed;
         #if NUM_DIR_LIGHTS > 0
           reflectedLight.directDiffuse += diffuseColor.rgb * directionalLights[0].color * clamp(-dot(normal, directionalLights[0].direction), 0., 1.) * ftThin * .16;
         #endif`+N("1.2","1.2","1.6",".12"))},e.customProgramCacheKey=()=>"iwserpent-fin",e}let O=null;export function serpentMaterials(){if(!O){const t={scale:V(),skin:Y(),hide:q(),fin:J()};O={skin:se(t),eye:oe(),fin:re(t)}}return O}
