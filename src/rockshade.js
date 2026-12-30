import*as o from"three";import{HALF as e,CELL as R,N as p,WORLD as k}from"./config.js";import{H as D}from"./world.js";const a=.5,n=k/a;function m(l,s,u){const t=new o.DataTexture(l,s,s,o.RedFormat,u);return t.magFilter=t.minFilter=o.LinearFilter,t.needsUpdate=!0,t}export const rockShade={uRockMask:{value:m(new Uint8Array(1),1,o.UnsignedByteType)},uGroundH:{value:m(new Uint16Array(1),1,o.HalfFloatType)}};export function shadeRocks(l){const s=new Uint8Array(n*n);for(const t of l){const h=t.s*1.15,r=h*1.45,d=Math.max(0,Math.floor((t.x-r+e)/a)),M=Math.min(n-1,Math.floor((t.x+r+e)/a)),y=Math.max(0,Math.floor((t.z-r+e)/a)),z=Math.min(n-1,Math.floor((t.z+r+e)/a));for(let i=y;i<=z;i++)for(let f=d;f<=M;f++){const H=Math.hypot((f+.5)*a-e-t.x,(i+.5)*a-e-t.z),x=Math.round(255*(1-o.MathUtils.smoothstep(H,h*.75,r)));x>s[i*n+f]&&(s[i*n+f]=x)}}const u=new Uint16Array(p*p);for(let t=0;t<u.length;t++)u[t]=o.DataUtils.toHalfFloat(D[t]);for(const[t,h,r,d]of[[rockShade.uRockMask,s,n,o.UnsignedByteType],[rockShade.uGroundH,u,p,o.HalfFloatType]])t.value.dispose(),t.value=m(h,r,d)}const c=l=>l.toFixed(4);export const ROCK_SHADE_GLSL=`
uniform sampler2D uRockMask; uniform sampler2D uGroundH;
float rockMask(vec2 xz) { return texture2D(uRockMask, (xz + ${c(e)}) / ${c(k)}).r; }
float groundShade(vec2 xz) { return 1.0 - 0.55 * rockMask(xz); }


float footShade(vec3 p) {
  float h = p.y - texture2D(uGroundH, ((p.xz + ${c(e)}) / ${c(R)} + 0.5) / ${c(p)}).r;
  return 1.0 - 0.6 * (1.0 - smoothstep(0.0, 0.55, h)) * smoothstep(0.0, 0.1, rockMask(p.xz));
}`;
