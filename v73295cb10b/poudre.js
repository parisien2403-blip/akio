// Étincelles, halos, anneaux et volutes : tout ce qui brille un instant
import * as T from 'three';
import * as W from './world.js';
const AD={blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor};
export function makePoudre(scene,K=420,partout=false){
  const mg=new T.PlaneGeometry(1,1),g=new T.InstancedBufferGeometry(),at=n=>{const a=new T.InstancedBufferAttribute(new Float32Array(K*n),n);a.setUsage(T.DynamicDrawUsage);return a},q=at(4),k=at(4),z=at(2);
  g.index=mg.index;g.setAttribute('position',mg.attributes.position);g.setAttribute('uv',mg.attributes.uv);g.setAttribute('q',q);g.setAttribute('k',k);g.setAttribute('z',z);
  // z.x : 0 halo, 1 étincelle, 2 anneau au sol, 3 pétale de lumière, 4 disque au sol, 5 trait au sol
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:!partout,side:T.DoubleSide,...AD,vertexShader:'attribute vec4 q,k;attribute vec2 z;varying vec2 u,Z;varying vec4 c;void main(){u=uv*2.-1.;c=k;Z=z;vec4 p;vec2 o=position.xy;float a=cos(z.y),b=sin(z.y);if(z.x>1.5&&z.x<2.5||z.x>3.5){if(z.x>4.5)o*=vec2(.34,1.);o=vec2(a*o.x+b*o.y,-b*o.x+a*o.y);p=viewMatrix*vec4(q.xyz+vec3(o.x,0.,o.y)*q.w,1.);}else{if(z.x>2.5)o=vec2(a*o.x+b*o.y*.45,-b*o.x+a*o.y*.45);p=viewMatrix*vec4(q.xyz,1.);p.xy+=o*q.w;}gl_Position=projectionMatrix*p;}',
    fragmentShader:'varying vec2 u,Z;varying vec4 c;void main(){float d=length(u),h=0.;vec3 w=vec3(0.);if(c.a<.004)discard;if(Z.x<.5)h=pow(max(0.,1.-d),3.2)*1.25;else if(Z.x<1.5){h=pow(max(0.,1.-d),2.)*1.5+(smoothstep(.10,.0,abs(u.x))*pow(max(0.,1.-abs(u.y)),3.)+smoothstep(.10,.0,abs(u.y))*pow(max(0.,1.-abs(u.x)),3.))*.8;w=vec3(1.,.98,.92)*smoothstep(.36,.0,d)*1.3;}else if(Z.x<2.5){h=smoothstep(.17,.0,abs(d-.80))*.9+smoothstep(.45,.80,d)*step(d,.80)*.22;w=vec3(1.)*smoothstep(.035,.0,abs(d-.80))*.55;}else if(Z.x<3.5){float e=length(u*vec2(1.,1.+.9*abs(u.x)));h=smoothstep(1.,.55,e)*(.55+.45*u.x);w=vec3(.35)*smoothstep(.5,.0,e);}else if(Z.x<4.5){h=smoothstep(1.,.86,d)*(.30+.55*smoothstep(.62,.98,d));}else{h=smoothstep(1.,.7,abs(u.x))*smoothstep(1.,.82,abs(u.y))*(.30+.5*(.5+.5*u.y));}gl_FragColor=vec4((c.rgb*h+w)*c.a,1.);}'});
  const ms=new T.Mesh(g,m);ms.frustumCulled=false;ms.renderOrder=8;ms.visible=false;scene.add(ms);const L=[];let fixe=[];
  const P={mesh:ms,
    // une gerbe : n grains autour de (x,y,z)
    jet(x,y,z,c,o={}){const n=o.n||16;for(let i=0;i<n&&L.length<K-24;i++){const a=Math.random()*6.283,r=(o.r||0)*Math.sqrt(Math.random()),v=(o.v??1.2)*(.4+.8*Math.random()),s=Math.random();L.push({x:x+Math.sin(a)*r,y:y+(o.h||0)*Math.random(),z:z+Math.cos(a)*r,vx:Math.sin(a)*v,vz:Math.cos(a)*v,vy:(o.up??.9)*(.4+Math.random()),g:o.g??-.3,f:o.f??1.9,t:-(o.d||0)*Math.random(),l:(o.vie||.95)*(.6+.7*Math.random()),s:(o.s||.10)*(.6+.8*s),c,k:o.k??1,a:Math.random()*6.28,w:(Math.random()-.5)*(o.w||4),tr:o.tour||0,cx:x,cz:z,al:o.al??1,vers:o.vers})}return P},
    pose(x,y,z,c,o){L.push({x,y,z,vx:0,vy:0,vz:0,g:0,f:0,t:0,l:.5,s:1,s1:1,c,k:0,a:0,w:0,al:1,...o});return P},
    // un repère qui dure tant qu'on le redemande à chaque image
    repere(x,y,z,s,c,al,k,a=0){fixe.push([x,y,z,s,c,al,k,a])},
    update(dt){let n=0;for(let i=L.length-1;i>=0;i--){const e=L[i];e.t+=dt;if(e.t>=e.l)L.splice(i,1)}
      for(const e of L){if(e.t<0||n>=K)continue;const u=e.t/e.l;if(e.vers){const p=e.vers(),h=Math.min(1,dt*(1.5+7*u));e.x+=(p[0]-e.x)*h;e.y+=(p[1]-e.y)*h;e.z+=(p[2]-e.z)*h}else{const f=Math.exp(-e.f*dt);e.vx*=f;e.vz*=f;e.vy=e.vy*f-e.g*dt;e.x+=e.vx*dt;e.y+=e.vy*dt;e.z+=e.vz*dt;if(e.tr){const a=e.tr*dt,X=e.x-e.cx,Z=e.z-e.cz,c=Math.cos(a),s=Math.sin(a);e.x=e.cx+X*c-Z*s;e.z=e.cz+X*s+Z*c}}e.a+=e.w*dt;
        const s=e.s1!==undefined?e.s+(e.s1-e.s)*(1-Math.pow(1-u,2.2)):e.s*(e.k==0?1+.6*u:1-.55*u),al=e.al*(e.s1!==undefined?Math.pow(1-u,1.3):Math.min(1,u*7)*Math.pow(1-u,.8));q.setXYZW(n,e.x,e.y,e.z,s*2);k.setXYZW(n,e.c.r,e.c.g,e.c.b,al);z.setXY(n,e.k,e.a);n++}
      for(const e of fixe){if(n>=K)break;q.setXYZW(n,e[0],e[1],e[2],e[3]*2);k.setXYZW(n,e[4].r,e[4].g,e[4].b,e[5]);z.setXY(n,e[6],e[7]);n++}fixe=[];
      g.instanceCount=n;ms.visible=n>0;if(n)q.needsUpdate=k.needsUpdate=z.needsUpdate=true},
    vide(){L.length=0;fixe=[]}};
  return P}
