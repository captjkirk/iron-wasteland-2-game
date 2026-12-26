import*as p from"three";import{mulberry32 as _}from"./noise.js";const z=e=>e<0?0:e>1?1:e,h=(e,t,n)=>{const o=z((n-e)/(t-e));return o*o*(3-2*o)};function w(e,t){const n=_(e),o=Float32Array.from({length:t*t},n);return(v,m)=>{const r=v*t,a=m*t,s=Math.floor(r),u=Math.floor(a),i=r-s,c=a-u,l=i*i*(3-2*i),d=c*c*(3-2*c),f=(s%t+t)%t,g=(u%t+t)%t,b=(f+1)%t,x=(g+1)%t,R=o[g*t+f]+(o[g*t+b]-o[g*t+f])*l,y=o[x*t+f]+(o[x*t+b]-o[x*t+f])*l;return R+(y-R)*d}}function C(e,t){const n=_(e),o=Float32Array.from({length:t*t*3},n),v={f1:0,f2:0,id:0};return(m,r)=>{const a=m*t,s=r*t,u=Math.floor(a),i=Math.floor(s);let c=9,l=9,d=0;for(let f=-1;f<=1;f++)for(let g=-1;g<=1;g++){const b=u+g,x=i+f,R=((x%t+t)%t*t+(b%t+t)%t)*3,y=Math.hypot(b+o[R]-a,x+o[R+1]-s);y<c?(l=c,c=y,d=o[R+2]):y<l&&(l=y)}return v.f1=c,v.f2=l,v.id=d,v}}function E(e,t,n=!1){const o=new p.DataTexture(t,e,e,p.RGBAFormat);return o.wrapS=o.wrapT=p.RepeatWrapping,o.magFilter=p.LinearFilter,o.minFilter=p.LinearMipmapLinearFilter,o.generateMipmaps=!0,o.anisotropy=8,n&&(o.colorSpace=p.SRGBColorSpace),o.needsUpdate=!0,o}function D(e,t,n){const o=new Float32Array(e*e),v=new Uint8Array(e*e*4),m=new Uint8Array(e*e*4);for(let r=0;r<e;r++)for(let a=0;a<e;a++){const s=n(a/e,r/e),u=r*e+a;o[u]=s.h,v.set(s.rgba,u*4)}for(let r=0;r<e;r++)for(let a=0;a<e;a++){const s=(d,f)=>o[(f+e)%e*e+(d+e)%e],u=(s(a+1,r)-s(a-1,r))*t*e*.5,i=(s(a,r+1)-s(a,r-1))*t*e*.5,c=Math.hypot(u,i,1),l=(r*e+a)*4;m[l]=-u/c*127.5+127.5,m[l+1]=-i/c*127.5+127.5,m[l+2]=1/c*127.5+127.5,m[l+3]=z(s(a,r))*255}return{color:E(e,v),normal:E(e,m)}}function G(e=768){const t=w(1,7),n=w(2,7),o=w(3,64),v=w(4,256),m=w(5,5),r=C(6,6),a=C(7,27),s=C(8,90);return D(e,.022,(u,i)=>{const c=u+(t(u,i)-.5)*.1+(o(u,i)-.5)*.012,l=i+(n(u,i)-.5)*.1+(o(i,u)-.5)*.012,d=r(c,l),f=d.f2-d.f1,g=d.id,b=h(0,.55,f),x=1-h(.015,.085,f),R=a(c,l),y=R.f2-R.f1,F=1-h(.02,.13,y),N=h(0,.5,y),I=s(c,l),P=1-h(.08,.3,I.f1),q=v(u,i),T=o(c,l),V=.42+b*.3+N*.11+T*.09+q*.035-x*.3-F*.07-P*.04,B=h(.55,.95,N*.6+b*.4+(T-.5));let M=.5+(g-.5)*.2+(m(u,i)-.5)*.3+(q-.5)*.16+B*.18;M*=1-x*.62-F*.25-P*.2;const S=h(.66,.82,m(i,u)*.6+T*.4),A=z(.86-B*.3+x*.12);return{h:V,rgba:[z(M+S*.1)*255,z(M+S*.13)*255,z(M+S*.1)*255,A*255]}})}function j(e=512){const t=w(11,6),n=w(12,23),o=w(13,4),v=w(14,40),m=w(15,160),r=C(16,26),a=C(17,70),s=C(18,5),u=C(19,9);return D(e,.012,(i,c)=>{const l=i+(t(i,c)-.5)*.16+(n(i,c)-.5)*.03,d=c+(t(c,i)-.5)*.16+(n(c,i)-.5)*.03,f=r(l,d),g=1-h(.04,.15*f.id+.05,f.f1),b=a(l,d),x=(1-h(.08,.22,b.f1))*(b.id>.55?1:0),R=s(l,d),y=(1-h(0,.05,R.f2-R.f1))*h(.35,.75,t(d,l)),F=u(l,d),N=h(.45,.8,v(i,c)*.65+m(i,c)*.35);return{h:.5+h(0,.7,F.f2-F.f1)*.22+N*.06+m(i,c)*.025-y*.08,rgba:[z(g+x*.8)*255,z(y)*255,o(l,d)*255,N*255]}})}function L(e=384){const t=w(21,48),n=w(22,6),o=w(23,128),v=C(24,22),m=C(25,5);return D(e,.014,(r,a)=>{const s=t(r*1+(n(r,a)-.5)*.05,a*.18),u=v(r,a),i=(1-h(.08,.25,u.f1))*(u.id>.6?1:0),c=m(r+(n(a,r)-.5)*.2,a*.4),l=1-h(0,.04,c.f2-c.f1),d=o(r,a),f=z(.52+(s-.5)*.5+(d-.5)*.2-i*.3-l*.35);return{h:.5+s*.2+d*.05-i*.2-l*.2,rgba:[f*255,f*250,f*238,120+i*90]}})}function O(e=128,t=384){const n=document.createElement("canvas");n.width=e,n.height=t;const o=n.getContext("2d"),v=_(31);for(let r=0;r<95;r++){const a=e*(.18+v()*.64),s=t*(.45+v()*.55),u=(v()-.5)*e*.7,i=120+v()*135;let c=a,l=t;for(let d=1;d<=12;d++){const f=d/12,g=a+(e/2-a)*f*f*.85+u*f*(1-f)+Math.sin(f*7+r)*3,b=t-s*f;o.strokeStyle=`rgb(${i},${i},${i})`,o.lineWidth=Math.max(.6,4.2*(1-f*.85)),o.beginPath(),o.moveTo(c,l),o.lineTo(g,b),o.stroke(),c=g,l=b}}const m=new p.CanvasTexture(n);return m.anisotropy=8,m.colorSpace=p.SRGBColorSpace,m}let W=null;export function trollMaps(){return W??={hide:G(),ice:j(),horn:L(),hair:O()},W}const $=`
varying vec3 vRest; varying vec3 vRestN;
vec3 ftW(vec3 n){ vec3 w = pow(abs(n), vec3(4.)); return w / (w.x + w.y + w.z); }
vec4 ftTri(sampler2D t, vec3 p, vec3 w){ return texture2D(t, p.zy) * w.x + texture2D(t, p.xz) * w.y + texture2D(t, p.xy) * w.z; }
vec3 ftTriNormal(sampler2D t, vec3 p, vec3 n, float k){
  vec3 w = ftW(n);
  vec3 a = texture2D(t, p.zy).xyz * 2. - 1., b = texture2D(t, p.xz).xyz * 2. - 1., c = texture2D(t, p.xy).xyz * 2. - 1.;
  return vec3(0., a.y, a.x) * k * w.x + vec3(b.x, 0., b.y) * k * w.y + vec3(c.x, c.y, 0.) * k * w.z;
}
vec3 ftMap(vec3 v, vec3 a1, vec3 a2, vec3 a3, vec3 b1, vec3 b2, vec3 b3){
  vec3 r1 = cross(a2, a3), r2 = cross(a3, a1), r3 = cross(a1, a2); float det = dot(a1, r1);
  if (abs(det) < 1e-12) return vec3(0.);
  return (b1 * dot(v, r1) + b2 * dot(v, r2) + b3 * dot(v, r3)) / det;
}
`;function k(e,t,n,o,v,m=null){return e.onBeforeCompile=r=>{Object.assign(r.uniforms,n),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRest; varying vec3 vRestN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest = position; vRestN = normal;`),m&&m(r),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+$+o);for(const[a,s]of v)r.fragmentShader=r.fragmentShader.replace(a,s.includes("@before")?s.replace("@before","")+`
`+a:a+`
`+s)},e.customProgramCacheKey=()=>t,e}const H=e=>`
{ vec3 tilt = ${e};
  vec3 q1 = dFdx(vRest), q2 = dFdy(vRest), p1 = dFdx(-vViewPosition), p2 = dFdy(-vViewPosition);
  vec3 rn = normalize(vRestN), gn = normalize(cross(p1, p2));
  vec3 d = ftMap(tilt - rn * dot(tilt, rn), q1, q2, normalize(cross(q1, q2)) * length(q1), p1, p2, gn * length(p1));
  normal = normalize(normal + d); }`;export function hideMaterial(e){const{hide:t}=trollMaps(),n=new p.MeshStandardMaterial({vertexColors:!0,roughness:1,metalness:0});return k(n,"iwtroll-hide",{...e,tHide:{value:t.color},tHideN:{value:t.normal}},`uniform sampler2D tHide; uniform sampler2D tHideN; uniform float uFrost; uniform float uFlash; uniform float uFreeze; varying float vCav;
float ftRough; float ftCav;`,[["#include <color_fragment>",`vec3 w = ftW(vRestN);
         vec4 macro = ftTri(tHide, vRest * 0.29, w), micro = ftTri(tHide, vRest * 1.37 + 0.31, w), huge = ftTri(tHide, vRest * 0.071 + 0.6, w);
         float hm = ftTri(tHideN, vRest * 0.29, w).a;
         diffuseColor.rgb *= (0.35 + macro.rgb * 1.3) * (0.55 + micro.rgb * 0.9) * (0.7 + huge.rgb * 0.6);

         diffuseColor.rgb *= 1.0 - 0.6 * clamp(-vCav, 0., 1.);
         diffuseColor.rgb *= 1.0 + 0.55 * clamp(vCav, 0., 1.);
         ftRough = clamp(macro.a * 0.85 + (micro.a - 0.8) * 0.4, 0.35, 1.); ftCav = max(clamp(-vCav, 0., 1.), 1. - smoothstep(0.3, 0.55, hm));`],["#include <lights_fragment_begin>",`float ftRim = pow(1. - clamp(abs(dot(normalize(vViewPosition), normal)), 0., 1.), 3.);
        totalEmissiveRadiance += vec3(0.035, 0.06, 0.095) * ftRim;`],["#include <roughnessmap_fragment>","roughnessFactor = ftRough;"],["#include <normal_fragment_maps>",H("ftTriNormal(tHideN, vRest * 0.29, vRestN, 1.1) + ftTriNormal(tHideN, vRest * 1.37 + 0.31, vRestN, 0.8)")],["#include <lights_physical_fragment>",`@before { float up = dot(normal, normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz));
           float n = ftTri(tHide, vRest * 0.83, ftW(vRestN)).g, fine = ftTri(tHide, vRest * 3.1, ftW(vRestN)).g;

           float frost = smoothstep(0.55, 1.0, up * 0.75 + (n - 0.5) * 1.4 + ftCav * 0.45 + (fine - 0.5) * 0.9);
           frost = max(frost * 0.85, uFrost * clamp(0.45 + n, 0., 1.));
           vec3 snow = vec3(0.5, 0.6, 0.7) * (0.6 + fine * 0.85);

           float fzM = vRest.y - 0.8 * smoothstep(1.9, 2.6, abs(vRest.x));
           float fz = 1. - smoothstep(uFreeze - 0.5, uFreeze + 0.1, fzM + (n - 0.5) * 0.7);
           frost = max(frost, fz);
           snow = mix(snow, vec3(0.55, 0.72, 0.86) * (0.75 + fine * 0.5), fz);
           diffuseColor.rgb = mix(diffuseColor.rgb, snow, frost);
           roughnessFactor = mix(roughnessFactor, 0.55 + 0.4 * fine, frost);
           diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.), uFlash); }`]],o=>{o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute float cav; varying float vCav;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCav = cav;`)})}export function iceMaterial({opacity:e=1,deep:t=669008,pale:n=12576500,side:o=p.FrontSide}={}){const{ice:v}=trollMaps(),m=new p.MeshStandardMaterial({color:16777215,roughness:.1,metalness:0,vertexColors:!0,transparent:e<1,opacity:e,depthWrite:e>=1,side:o});return k(m,"iwtroll-ice"+(e<1?"c":""),{tIce:{value:v.color},tIceN:{value:v.normal},uDeep:{value:new p.Color(t)},uPale:{value:new p.Color(n)}},`uniform sampler2D tIce; uniform sampler2D tIceN; uniform vec3 uDeep; uniform vec3 uPale;
float ftRough; vec3 ftGlow; float ftEdge;`,[["#include <color_fragment>",`vec3 w = ftW(vRestN);
         vec3 v = normalize(vViewPosition);
         vec3 q1 = dFdx(vRest), q2 = dFdy(vRest), p1 = dFdx(-vViewPosition), p2 = dFdy(-vViewPosition);
         vec3 into = -ftMap(v, p1, p2, normalize(cross(p1, p2)) * length(p1), q1, q2, normalize(cross(q1, q2)) * length(q1));
         float bub = 0., veil = 0., band = 0.;
         for (int i = 0; i < 3; i++) {
           float d = 0.06 + float(i) * 0.17;
           vec4 s = ftTri(tIce, (vRest + into * d) * (0.55 + float(i) * 0.12) + float(i) * 0.37, w);
           float fade = 1. - float(i) * 0.25;
           bub += s.r * fade; veil += s.g * fade; band += s.b / 3.;
         }
         vec4 top = ftTri(tIce, vRest * 0.9, w);
         float face = clamp(abs(dot(v, normalize(vNormal))), 0., 1.);
         ftEdge = pow(1. - face, 2.2);
         float root = vColor.r;
         vec3 body = mix(uDeep, uPale, clamp((band - 0.35) * 1.7 + root * 0.75 - 0.35 + ftEdge * 0.7, 0., 1.));
         body += vec3(0.7, 0.85, 0.92) * clamp(bub * 0.55 + veil * 0.5, 0., 1.);
         float rime = smoothstep(0.35, 1., top.a) * 0.75 + (1. - smoothstep(0.3, 0.55, root)) * 0.2;
         diffuseColor.rgb = mix(body * 0.8, vec3(0.72, 0.82, 0.9), rime);
         ftRough = mix(0.06, 0.7, rime);
         ftGlow = body * (0.08 + 0.22 * ftEdge) + uPale * veil * 0.06;
         float cloud = smoothstep(0.35, 0.75, band + veil * 0.6);
         diffuseColor.a = clamp(opacity < 0.99 ? opacity * (0.35 + 1.1 * cloud) + ftEdge * 0.25 + rime * 0.3 : 1., 0., 1.);`],["#include <roughnessmap_fragment>","roughnessFactor = ftRough;"],["#include <normal_fragment_maps>",H("ftTriNormal(tIceN, vRest * 0.9, vRestN, 1.0) + ftTriNormal(tIceN, vRest * 3.3, vRestN, 0.35)")],["#include <emissivemap_fragment>","totalEmissiveRadiance += ftGlow;"]])}export function hornMaterial(e=14208174){const{horn:t}=trollMaps(),n=new p.MeshStandardMaterial({color:e,roughness:1,metalness:0,vertexColors:!0});return k(n,"iwtroll-horn",{tHorn:{value:t.color},tHornN:{value:t.normal}},"uniform sampler2D tHorn; uniform sampler2D tHornN; float ftRough;",[["#include <color_fragment>",`vec4 s = ftTri(tHorn, vRest * vec3(2.6, 0.9, 2.6), ftW(vRestN));
         diffuseColor.rgb *= 0.25 + s.rgb * 1.45; ftRough = 0.18 + s.a * 0.55;`],["#include <roughnessmap_fragment>","roughnessFactor = ftRough;"],["#include <normal_fragment_maps>",H("ftTriNormal(tHornN, vRest * vec3(2.6, 0.9, 2.6), vRestN, 1.0)")]])}export function hairMaterial(e){const{hair:t}=trollMaps(),n=new p.MeshStandardMaterial({map:t,vertexColors:!0,roughness:.78,metalness:0,side:p.DoubleSide,alphaTest:.32});return n.onBeforeCompile=o=>{Object.assign(o.uniforms,e),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute float tip; attribute float phase; uniform vec3 uSway; uniform float uTime; varying float vTip; varying float vFz;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFz = position.y - 0.8 * smoothstep(1.9, 2.6, abs(position.x));`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
         { float k = tip * tip;
           transformed += uSway * k + vec3(sin(uTime * 2.3 + phase), 0., cos(uTime * 1.7 + phase * 1.3)) * 0.035 * k;
           vTip = tip; }`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying float vTip; varying float vFz; uniform float uFrost; uniform float uFreeze;`).replace("#include <color_fragment>",`#include <color_fragment>
         float rime = max(max(smoothstep(0.72, 0.95, vTip) * 0.92, uFrost * 0.75), (1. - smoothstep(uFreeze - 0.5, uFreeze + 0.1, vFz)) * 0.95);
         diffuseColor.rgb = mix(diffuseColor.rgb * mix(0.45, 1., vTip), vec3(0.66, 0.75, 0.84) * sampledDiffuseColor.r, rime);`).replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
         float ftRim = pow(1. - clamp(abs(dot(normalize(vViewPosition), normal)), 0., 1.), 3.);
         totalEmissiveRadiance += vec3(0.035, 0.06, 0.095) * ftRim * (0.3 + vTip);`).replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")},n.customProgramCacheKey=()=>"iwtroll-hair",n}
